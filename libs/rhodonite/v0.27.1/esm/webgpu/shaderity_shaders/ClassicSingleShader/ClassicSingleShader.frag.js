var o=`/* shaderity: @{definitions} */
/* shaderity: @{vertexOutput} */
/* shaderity: @{prerequisites} */

/* shaderity: @{getters} */
/* shaderity: @{matricesGetters} */

/* shaderity: @{opticalDefinition} */
/* shaderity: @{shadowDefinition} */

// #param shadingModel: u32; // initialValue=0, min=0, max=3, valueStep=1
// #param alphaCutoff: f32; // initialValue=0.01, min=0, max=1, valueStep=0.001
// #param shininess: f32; // initialValue=5, min=0, max=100, valueStep=0.1
// #param diffuseColorFactor: vec4<f32>; // initialValue=(1,1,1,1), min=0, max=1, valueStep=0.001
@group(1) @binding(1) var diffuseColorTexture: texture_2d<f32>; // initialValue=white
@group(2) @binding(1) var diffuseColorSampler: sampler;
@group(1) @binding(2) var normalTexture: texture_2d<f32>; // initialValue=blue
@group(2) @binding(2) var normalSampler: sampler;
// #param diffuseColorTextureTransform: vec4<f32>; // initialValue=(1,1,0,0), min=-10, max=10, valueStep=0.001
// #param diffuseColorTextureRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001

fn classicShader(vertexColor: vec4<f32>, diffuseColorFactor: vec4<f32>, diffuseTextureColor: vec4<f32>, shadingModel: u32, shininess: f32, positionInWorld: vec4<f32>, normalInWorld: vec3<f32>, outColor: ptr<function, vec4<f32>>) {
  var diffuseColor = vertexColor * diffuseColorFactor * diffuseTextureColor;
  var shadingColor = vec4<f32>(0.0, 0.0, 0.0, diffuseColor.a);
  if (shadingModel >= 1u && shadingModel <= 3u) {
    let cameraSID = uniformDrawParameters.cameraSID;
    let materialSID = uniformDrawParameters.materialSid;
    let lightList = getLightList(positionInWorld.xyz, cameraSID);
    for (var n = 0u; n < lightList.count; n++) {
      let lightRef = getLightRef(lightList, n);
      let i = u32(lightRef.x); // light component SID
      var specular = vec3<f32>(0.0, 0.0, 0.0);
      let light: Light = getLight(i, positionInWorld.xyz);
      // A light at the border of the cluster can be outside its range. Its contribution is exactly
      // zero, so skip the shading and the shadow lookup without changing the result.
      if (all(light.attenuatedIntensity == vec3f(0.0))) {
        continue;
      }

      // Diffuse
      let albedo = diffuseColor.rgb / 2.0;
      let specColor = diffuseColor.rgb / 2.0;
      var diffuse = albedo * RECIPROCAL_PI * max(0.0, dot(normalInWorld, light.direction)) * light.attenuatedIntensity;

      let viewPosition = get_viewPosition(cameraSID);

      // Specular
      if (shadingModel == 2u) {// BLINN
        // ViewDirection
        let viewDirection = normalize(viewPosition - positionInWorld.xyz);
        let halfVector = normalize(light.direction + viewDirection);
        let normalizationFactor = (shininess + 2.0) / (2.0 * M_PI);
        specular += specColor * normalizationFactor * pow(max(0.0, dot(halfVector, normalInWorld)), shininess) * light.attenuatedIntensity;
      } else if (shadingModel == 3u) { // PHONG
        let viewDirection = normalize(viewPosition - positionInWorld.xyz);
        let R = reflect(-light.direction, normalInWorld);
        let normalizationFactor = (shininess + 2.0) / (2.0 * M_PI);
        specular += specColor * normalizationFactor * pow(max(0.0, dot(R, viewDirection)), shininess) * light.attenuatedIntensity;
      } else {
        diffuse *= 2.0; // for energy conservation
      }

      #ifdef RN_USE_SHADOW_MAPPING
        // The shadow data of the light is at its shadow slot (-1: no shadow data).
        // Everything is read only when the light has shadow data: most lights do not, and the
        // texture samples and the matrix fetch would otherwise run for every light in every
        // fragment (the WebGL2 shader reads them in the same order for the same reason).
        if (lightRef.y >= 0) {
          let shadowSlot = u32(lightRef.y);
          let depthTextureIndex = get_depthTextureIndexList(materialSID, shadowSlot);
          if (depthTextureIndex >= 0) {
            if (light.lightType == 1) { // Point Light
              let pointLightFarPlane = get_pointLightFarPlane(materialSID, shadowSlot);
              let pointLightShadowMapUvScale = get_pointLightShadowMapUvScale(materialSID, 0);
              let shadowContributionParaboloid = varianceShadowContributionParaboloid(positionInWorld.xyz, light.position, pointLightFarPlane, pointLightShadowMapUvScale, u32(depthTextureIndex));
              diffuse *= shadowContributionParaboloid;
              specular *= shadowContributionParaboloid;
            } else if (light.lightType == 0 || light.lightType == 2) { // Directional Light or Spot Light
              let v_shadowCoord = get_depthBiasPV(materialSID, shadowSlot) * positionInWorld;
              let shadowCoord = v_shadowCoord.xy / v_shadowCoord.w;
              let normalizedDepth = v_shadowCoord.z / v_shadowCoord.w;

              // Slope-scaled bias in normalized depth space to reduce shadow acne
              let NdotL = max(dot(normalInWorld, light.direction), 0.0);
              let baseBias = 0.001;
              let slopeBias = 0.005 * sqrt(1.0 - NdotL * NdotL) / max(NdotL, 0.05);
              let bias = min(baseBias + slopeBias, 0.05);  // Clamp to prevent excessive bias

              let lightDirection = normalize(get_lightDirection(i));
              let lightPosToWorldPos = normalize(positionInWorld.xyz - light.position);
              let dotProduct = dot(lightPosToWorldPos, lightDirection);

              if (dotProduct > 0.0 && shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0) {
                let shadowContribution = varianceShadowContribution(shadowCoord, normalizedDepth - bias, u32(depthTextureIndex));
                diffuse *= shadowContribution;
                specular *= shadowContribution;
              }
            }
          }
        }
      #endif

      shadingColor += vec4<f32>(diffuse + specular, 0.0);
    }

    // Ambient lights: a uniform diffuse term with the same scale as the diffuse term of the lights above.
    var ambientAlbedo = diffuseColor.rgb / 2.0;
    if (shadingModel == 1u) { // LAMBERT
      ambientAlbedo *= 2.0; // for energy conservation, as above
    }
    shadingColor += vec4<f32>(ambientAlbedo * get_ambientLightIntensity(0, 0), 0.0);
  } else {
    shadingColor = diffuseColor;
  }

  *outColor = shadingColor;
}


@fragment
fn main (
  input: VertexOutput,
) -> @location(0) vec4<f32> {

/* shaderity: @{mainPrerequisites} */

  // Normal
  let normal_inWorld = normalize(input.normal_inWorld);

  let diffuseColorFactor = get_diffuseColorFactor(materialSID, 0);

  var textureColor = vec4f(1.0, 1.0, 1.0, 1.0);
#ifdef RN_USE_TEXCOORD_0
  // diffuseColorTexture (Considered to be premultiplied alpha)
  let diffuseColorTextureTransform = get_diffuseColorTextureTransform(materialSID, 0);
  let diffuseColorTextureRotation = get_diffuseColorTextureRotation(materialSID, 0);
  let diffuseColorTexUv = uvTransform(diffuseColorTextureTransform.xy, diffuseColorTextureTransform.zw, diffuseColorTextureRotation, input.texcoord_0);
  textureColor = textureSample(diffuseColorTexture, diffuseColorSampler, diffuseColorTexUv);
#endif

  // Lighting
  var shadingColor = vec4f(0.0, 0.0, 0.0, 1.0);
  let shadingModel = get_shadingModel(materialSID, 0);
  let shininess = get_shininess(materialSID, 0);
  classicShader(input.color_0, diffuseColorFactor, textureColor, shadingModel, shininess, input.position_inWorld, normal_inWorld, &shadingColor);

  // Alpha Test
  var alpha = shadingColor.a;
  /* shaderity: @{alphaProcess} */
  shadingColor.a = alpha;

  // Pre-multiplied alpha
  shadingColor = vec4f(shadingColor.rgb * shadingColor.a, shadingColor.a);

  return shadingColor;
}
`,i="fragment",t=!0,a={code:o,shaderStage:i,isFragmentShader:t};export{o as code,a as default,t as isFragmentShader,i as shaderStage};
