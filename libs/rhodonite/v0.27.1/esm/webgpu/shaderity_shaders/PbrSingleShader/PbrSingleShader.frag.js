var r=`/* shaderity: @{definitions} */
/* shaderity: @{vertexOutput} */
/* shaderity: @{prerequisites} */

/* shaderity: @{getters} */
/* shaderity: @{matricesGetters} */

/* shaderity: @{opticalDefinition} */

// #param wireframe: vec3<f32>; // initialValue=(0,0,1), min=0, max=1, valueStep=0.001

// #param makeOutputSrgb: bool; // initialValue=1, min=0, max=1, valueStep=1

// Color
// #param baseColorFactor: vec4<f32>; // initialValue=(1,1,1,1), min=0, max=1, valueStep=0.001
@group(1) @binding(1) var baseColorTexture: texture_2d<f32>; // initialValue=white
@group(2) @binding(1) var baseColorSampler: sampler;
// #param baseColorTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
// #param baseColorTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
// #param baseColorTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param baseColorTexcoordIndex: f32; // initialValue=0, min=0, max=7, valueStep=1

// #param ior: f32; // initialValue=1.5, min=1, max=2.5, valueStep=0.001

// #param metallicFactor: f32; // initialValue=1, min=0, max=1, valueStep=0.001
// #param roughnessFactor: f32; // initialValue=1, min=0, max=1, valueStep=0.001
@group(1) @binding(2) var metallicRoughnessTexture: texture_2d<f32>; // initialValue=white
@group(2) @binding(2) var metallicRoughnessSampler: sampler;
// #param metallicRoughnessTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
// #param metallicRoughnessTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
// #param metallicRoughnessTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param metallicRoughnessTexcoordIndex: f32; // initialValue=0, min=0, max=7, valueStep=1

#ifdef RN_USE_NORMAL_TEXTURE
  @group(1) @binding(3) var normalTexture: texture_2d<f32>; // initialValue=black
  @group(2) @binding(3) var normalSampler: sampler;
  // #param normalScale: f32; // initialValue=(1), min=0, max=2, valueStep=0.01
#endif
  // #param normalTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  // #param normalTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  // #param normalTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  // #param normalTexcoordIndex: f32; // initialValue=(0), min=0, max=7, valueStep=1

#ifdef RN_USE_OCCLUSION_TEXTURE
  @group(1) @binding(4) var occlusionTexture: texture_2d<f32>; // initialValue=white
  @group(2) @binding(4) var occlusionSampler: sampler;
  // #param occlusionTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  // #param occlusionTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  // #param occlusionTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  // #param occlusionTexcoordIndex: u32; // initialValue=0, min=0, max=7, valueStep=1
  // #param occlusionStrength: f32; // initialValue=1, min=0, max=1, valueStep=0.001
#endif

#ifdef RN_USE_EMISSIVE_TEXTURE
  // #param emissiveTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  // #param emissiveTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  // #param emissiveTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  // #param emissiveTexcoordIndex: u32; // initialValue=0, min=0, max=7, valueStep=1
  @group(1) @binding(5) var emissiveTexture: texture_2d<f32>; // initialValue=white
  @group(2) @binding(5) var emissiveSampler: sampler;
#endif
  // #param emissiveFactor: vec3<f32>; // initialValue=(0,0,0), min=0, max=1, valueStep=0.001
#ifdef RN_USE_EMISSIVE_STRENGTH
  // #param emissiveStrength: f32; // initialValue=1, min=0, max=100, valueStep=0.01
#endif

#ifdef RN_USE_CLEARCOAT
// #param clearcoatFactor: f32; // initialValue=0, min=0, max=1, valueStep=0.001
// #param clearcoatRoughnessFactor: f32; // initialValue=0, min=0, max=1, valueStep=0.001
// #param clearcoatTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
// #param clearcoatTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
// #param clearcoatTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param clearcoatRoughnessTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
// #param clearcoatRoughnessTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
// #param clearcoatRoughnessTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param clearcoatNormalTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
// #param clearcoatNormalTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
// #param clearcoatNormalTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param clearcoatTexcoordIndex: u32; // initialValue=(0), min=0, max=7, valueStep=1
// #param clearcoatRoughnessTexcoordIndex: u32; // initialValue=(0), min=0, max=7, valueStep=1
// #param clearcoatNormalTexcoordIndex: u32; // initialValue=(0), min=0, max=7, valueStep=1
#endif // RN_USE_CLEARCOAT


#ifdef RN_USE_TRANSMISSION
// #param transmissionFactor: f32; // initialValue=(0), min=0, max=1, valueStep=0.001
// #param transmissionTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
// #param transmissionTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
// #param transmissionTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param transmissionTexcoordIndex: u32; // initialValue=0, min=0, max=7, valueStep=1
#endif // RN_USE_TRANSMISSION

#if defined(RN_USE_VOLUME) || defined(RN_USE_TRANSMISSION)
// #param thicknessFactor: f32; // initialValue=(0), min=0, max=10, valueStep=0.001
// #param attenuationDistance: f32; // initialValue=(0.000001), min=0, max=100, valueStep=0.000001
// #param attenuationColor: vec3<f32>; // initialValue=(1,1,1), min=0, max=1, valueStep=0.001
// #param thicknessTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
// #param thicknessTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
// #param thicknessTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param thicknessTexcoordIndex: u32; // initialValue=0, min=0, max=7, valueStep=1
#endif

#ifdef RN_USE_SHEEN
// #param sheenColorFactor: vec3<f32>; // initialValue=(0,0,0), min=0, max=1, valueStep=0.001
// #param sheenRoughnessFactor: f32; // initialValue=(0), min=0, max=1, valueStep=0.001
// #param sheenColorTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
// #param sheenColorTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
// #param sheenColorTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param sheenColorTexcoordIndex: u32; // initialValue=0, min=0, max=7, valueStep=1
// #param sheenRoughnessTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
// #param sheenRoughnessTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
// #param sheenRoughnessTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param sheenRoughnessTexcoordIndex: u32; // initialValue=0, min=0, max=7, valueStep=1
#endif

#ifdef RN_USE_SPECULAR
// #param specularFactor: f32; // initialValue=1.0, min=0, max=1, valueStep=0.001
// #param specularColorFactor: vec3<f32>; // initialValue=(1,1,1), min=0, max=2, valueStep=0.001
// #param specularTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
// #param specularTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
// #param specularTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param specularTexcoordIndex: u32; // initialValue=0, min=0, max=7, valueStep=1
// #param specularColorTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
// #param specularColorTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
// #param specularColorTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param specularColorTexcoordIndex: u32; // initialValue=0, min=0, max=7, valueStep=1
#endif

#ifdef RN_USE_IRIDESCENCE
// #param iridescenceFactor: f32; // initialValue=0, min=0, max=1, valueStep=0.001
// #param iridescenceIor: f32; // initialValue=1.3, min=1, max=2.5, valueStep=0.001
// #param iridescenceThicknessMinimum: f32; // initialValue=100, min=0, max=1000, valueStep=1
// #param iridescenceThicknessMaximum: f32; // initialValue=400, min=0, max=1000, valueStep=1
// #param iridescenceTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
// #param iridescenceTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
// #param iridescenceTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param iridescenceTexcoordIndex: u32; // initialValue=0, min=0, max=7, valueStep=1
// #param iridescenceThicknessTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
// #param iridescenceThicknessTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
// #param iridescenceThicknessTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param iridescenceThicknessTexcoordIndex: u32; // initialValue=0, min=0, max=7, valueStep=1
#endif

#ifdef RN_USE_ANISOTROPY
// #param anisotropyStrength: f32; // initialValue=0, min=0, max=1, valueStep=0.001
// #param anisotropyRotation: vec2<f32>; // initialValue=(1,0), min=-1, max=1, valueStep=0.001
// #param anisotropyTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
// #param anisotropyTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
// #param anisotropyTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param anisotropyTexcoordIndex: u32; // initialValue=0, min=0, max=7, valueStep=1
#endif

#ifdef RN_USE_DIFFUSE_TRANSMISSION
// #param diffuseTransmissionFactor: f32; // initialValue=0, min=0, max=1, valueStep=0.001
// #param diffuseTransmissionColorFactor: vec3<f32>; // initialValue=(1,1,1), min=0, max=1, valueStep=0.001
// #param diffuseTransmissionTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
// #param diffuseTransmissionTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
// #param diffuseTransmissionTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param diffuseTransmissionTexcoordIndex: u32; // initialValue=0, min=0, max=7, valueStep=1
// #param diffuseTransmissionColorTextureTransformScale: vec2<f32>; // initialValue=(1,1), min=0, max=10, valueStep=0.001
// #param diffuseTransmissionColorTextureTransformOffset: vec2<f32>; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
// #param diffuseTransmissionColorTextureTransformRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param diffuseTransmissionColorTexcoordIndex: u32; // initialValue=0, min=0, max=7, valueStep=1
#endif

#ifdef RN_USE_DISPERSION
// #param dispersion: f32; // initialValue=0, min=0, max=10, valueStep=0.01
#endif

// #param alphaCutoff: f32; // initialValue=0.01, min=0, max=1, valueStep=0.001

@group(1) @binding(17) var diffuseEnvTexture: texture_cube<f32>; // initialValue=black, isInternalSetting=true
@group(2) @binding(17) var diffuseEnvSampler: sampler;
@group(1) @binding(18) var specularEnvTexture: texture_cube<f32>; // initialValue=black, isInternalSetting=true
@group(2) @binding(18) var specularEnvSampler: sampler;


// #param iblParameter: vec4<f32>; // initialValue=(1,1,1,1), isInternalSetting=true, min=0, max=10, valueStep=0.001
// #param iblMipLevelSkip: f32; // initialValue=0, isInternalSetting=true, min=0, max=10, valueStep=0.1
// #param hdriFormat: vec2<i32>; // initialValue=(0,0), isInternalSetting=true, min=0, max=5, valueStep=1
// #param inverseEnvironment: bool; // initialValue=false, min=0, max=1, valueStep=1

/* shaderity: @{shadowDefinition} */
/* shaderity: @{pbrDefinition} */
/* shaderity: @{iblDefinition} */

fn pbrShader(
  positionInWorld: vec4<f32>, normalInWorld: vec3<f32>, geomNormalInWorld: vec3<f32>, TBN: mat3x3<f32>,
  baseColor: vec4<f32>, metallic: f32, perceptualRoughness_: f32,
  occlusionProps: OcclusionProps,
  emissiveProps: EmissiveProps,
  ior: f32,
  transmission: f32,
  specularProps: SpecularProps,
  volumeProps: VolumeProps,
  clearcoatProps_: ClearcoatProps,
  anisotropyProps_: AnisotropyProps,
  sheenProps_: SheenProps,
  iridescenceProps_: IridescenceProps,
  diffuseTransmissionProps: DiffuseTransmissionProps,
  dispersion: f32,
  outColor: ptr<function, vec4<f32>>
) {
  var shadingColor = vec4<f32>(0.0, 0.0, 0.0, baseColor.a);

  // F0, F90
  let outsideIor = 1.0;
  var dielectricF0 = vec3f(sqF32((ior - outsideIor) / (ior + outsideIor)));
  dielectricF0 = min(dielectricF0 * specularProps.specularColor, vec3f(1.0));
  let dielectricF90 = vec3f(specularProps.specularWeight);

  let cameraSID = uniformDrawParameters.cameraSID;
  let materialSID = uniformDrawParameters.materialSid;
  let lightList = getLightList(positionInWorld.xyz, cameraSID);

  let viewPosition = get_viewPosition(cameraSID);
  let viewDirection = normalize(viewPosition - positionInWorld.xyz);
  let NdotV = saturate(dot(normalInWorld, viewDirection));

  // Roughness
  // Raymarching shades only hit points (non-uniform control flow), where WGSL forbids
  // derivatives, so it disables the derivative-based specular AA with RN_DISABLE_SPECULAR_AA.
  #if defined(RN_IS_PIXEL_SHADER) && !defined(RN_DISABLE_SPECULAR_AA)
    let alphaRoughness = perceptualRoughness_ * perceptualRoughness_;
    let alphaRoughness2 = alphaRoughness * alphaRoughness;
    // filter NDF for specular AA --- https://jcgt.org/published/0010/02/02/
    let filteredRoughness2 = IsotropicNDFFiltering(normalInWorld, alphaRoughness2);
    let perceptualRoughness = sqrt(sqrt(filteredRoughness2));
  #else
    let perceptualRoughness = perceptualRoughness_;
  #endif

  // Fragment-invariant terms of the light loop (see lightingWithPunctualLight).
  let lightAlphaRoughness = perceptualRoughness * perceptualRoughness;
  let lightAlphaRoughness2 = lightAlphaRoughness * lightAlphaRoughness;
  let sqrtNdotVTerm = sqrt(NdotV * NdotV * (1.0 - lightAlphaRoughness2) + lightAlphaRoughness2);
  let diffuseBrdf = baseColor.rgb * RECIPROCAL_PI;

  // Anisotropy
  var anisotropyProps: AnisotropyProps = anisotropyProps_;
  #ifdef RN_USE_ANISOTROPY
    anisotropyProps.anisotropicT = normalize(TBN * vec3f(anisotropyProps.direction, 0.0));
    anisotropyProps.anisotropicB = normalize(cross(geomNormalInWorld, anisotropyProps.anisotropicT));
    anisotropyProps.BdotV = dot(anisotropyProps.anisotropicB, viewDirection);
    anisotropyProps.TdotV = dot(anisotropyProps.anisotropicT, viewDirection);
  #else
    anisotropyProps.anisotropy = 0.0;
    anisotropyProps.anisotropicT = vec3f(0.0, 0.0, 0.0);
    anisotropyProps.anisotropicB = vec3f(0.0, 0.0, 0.0);
    anisotropyProps.BdotV = 0.0;
    anisotropyProps.TdotV = 0.0;
  #endif // RN_USE_ANISOTROPY

  // Clearcoat
  var clearcoatProps: ClearcoatProps = clearcoatProps_;
  #ifdef RN_USE_CLEARCOAT
    clearcoatProps.clearcoatNormal_inWorld = normalize(TBN * clearcoatProps.clearcoatNormal_inTangent);
    clearcoatProps.VdotNc = saturate(dot(viewDirection, clearcoatProps.clearcoatNormal_inWorld));
    clearcoatProps.clearcoatF0 = vec3f(pow((ior - 1.0) / (ior + 1.0), 2.0));
    clearcoatProps.clearcoatF90 = vec3f(1.0);
    clearcoatProps.clearcoatFresnel = fresnelSchlick(clearcoatProps.clearcoatF0, clearcoatProps.clearcoatF90, clearcoatProps.VdotNc);
  #else
    clearcoatProps.clearcoatNormal_inWorld = vec3f(0.0, 0.0, 0.0);
    clearcoatProps.VdotNc = 0.0;
    clearcoatProps.clearcoatF0 = vec3f(0.0);
    clearcoatProps.clearcoatF90 = vec3f(0.0);
    clearcoatProps.clearcoatFresnel = vec3f(0.0);
  #endif // RN_USE_CLEARCOAT

  // Sheen
  var sheenProps: SheenProps = sheenProps_;
  #ifdef RN_USE_SHEEN
    #ifdef RN_RAYMARCHING_SHADING
      // Raymarching shades hit points in non-uniform control flow, where implicit derivatives are not allowed.
      sheenProps.albedoSheenScalingNdotV = 1.0 - max3(sheenProps.sheenColor) * textureSampleLevel(sheenLutTexture, sheenLutSampler, vec2(NdotV, sheenProps.sheenRoughness), 0.0).r;
    #else
      sheenProps.albedoSheenScalingNdotV = 1.0 - max3(sheenProps.sheenColor) * textureSample(sheenLutTexture, sheenLutSampler, vec2(NdotV, sheenProps.sheenRoughness)).r;
    #endif
  #else
    sheenProps.albedoSheenScalingNdotV = 1.0;
  #endif // RN_USE_SHEEN

  var iridescenceProps: IridescenceProps = iridescenceProps_;
  #ifdef RN_USE_IRIDESCENCE
    iridescenceProps.fresnelDielectric = calcIridescence(1.0, iridescenceProps.iridescenceIor, NdotV, iridescenceProps.iridescenceThickness, dielectricF0);
    iridescenceProps.fresnelMetal = calcIridescence(1.0, iridescenceProps.iridescenceIor, NdotV, iridescenceProps.iridescenceThickness, baseColor.rgb);
  #else
    iridescenceProps.fresnelDielectric = vec3f(0.0);
    iridescenceProps.fresnelMetal = vec3f(0.0);
  #endif // RN_USE_IRIDESCENCE

  for (var n = 0u; n < lightList.count; n++) {
    let lightRef = getLightRef(lightList, n);
    let i = u32(lightRef.x); // light component SID
    let light: Light = getLight(i, positionInWorld.xyz);
    // A light at the border of the cluster can be outside its range. Its contribution is exactly
    // zero, so skip the BRDF and the shadow lookup without changing the result. With transmission
    // the WebGL2 path recomputes the attenuation from the refracted light position, so keep the
    // old behavior there to keep both backends identical.
    #ifndef RN_USE_TRANSMISSION
      if (all(light.attenuatedIntensity == vec3f(0.0))) {
        continue;
      }
    #endif
    // A light behind the surface does not contribute: the diffuse term is zero, and the specular
    // term is proportional to NdotL, which lightingWithPunctualLight clamps to Epsilon. Skip the
    // BRDF without changing the result. Transmission shaders can receive light from behind the
    // surface, and a clearcoat normal map can make such a light visible to the coat, so those
    // shaders keep the old behavior.
    #if !defined(RN_USE_TRANSMISSION) && !defined(RN_USE_DIFFUSE_TRANSMISSION) && !defined(RN_USE_CLEARCOAT)
      if (dot(normalInWorld, light.direction) <= 0.0) {
        continue;
      }
    #endif
    var lighting = lightingWithPunctualLight(light, normalInWorld, viewDirection, NdotV, baseColor.rgb,
                      lightAlphaRoughness, lightAlphaRoughness2, sqrtNdotVTerm, diffuseBrdf,
                      metallic, specularProps.specularWeight, dielectricF0, dielectricF90, ior,
                      transmission,
                      volumeProps,
                      clearcoatProps,
                      anisotropyProps,
                      sheenProps,
                      iridescenceProps,
                      diffuseTransmissionProps);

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
            lighting *= varianceShadowContributionParaboloid(positionInWorld.xyz, light.position, pointLightFarPlane, pointLightShadowMapUvScale, u32(depthTextureIndex));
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
              lighting *= varianceShadowContribution(shadowCoord, normalizedDepth - bias, u32(depthTextureIndex));
            }
          }
        }
      }
    #endif

    shadingColor += vec4<f32>(lighting, 0.0);
  }

  // Image-based Lighting
  let ibl: vec3f = IBLContribution(materialSID, cameraSID,
    normalInWorld, NdotV, viewDirection, geomNormalInWorld, positionInWorld.xyz,
    baseColor.rgb, perceptualRoughness, metallic, specularProps.specularWeight, dielectricF0, ior,
    clearcoatProps,
    transmission,
    volumeProps,
    sheenProps,
    iridescenceProps,
    anisotropyProps,
    diffuseTransmissionProps,
    dispersion
  );

  // Ambient lights: a uniform diffuse term, occluded like the IBL below.
  let ambient: vec3f = ambientLightContribution(NdotV, baseColor.rgb, perceptualRoughness, metallic,
    specularProps.specularWeight, dielectricF0,
    clearcoatProps,
    transmission,
    volumeProps,
    sheenProps,
    iridescenceProps,
    diffuseTransmissionProps
  );

  #ifdef RN_USE_OCCLUSION_TEXTURE
    let occlusion = occlusionProps.occlusionTexture.r;
    let occlusionStrength = occlusionProps.occlusionStrength;
    // Occlusion to Indirect Lights
    let indirectLight = (ibl + ambient) * (1.0 + occlusionStrength * (occlusion - 1.0));
  #else
    let indirectLight = ibl + ambient;
  #endif

  shadingColor += vec4<f32>(indirectLight, 0.0);

  // Emissive
  let emissive = emissiveProps.emissive * emissiveProps.emissiveStrength;

  #ifdef RN_USE_CLEARCOAT
    let coated_emissive = emissive * mix(vec3f(1.0), vec3f(0.04 + (1.0 - 0.04) * pow(1.0 - NdotV, 5.0)), clearcoatProps.clearcoat * clearcoatProps.clearcoatFresnel);
    shadingColor += vec4<f32>(coated_emissive, 0.0);
  #else
    shadingColor += vec4<f32>(emissive, 0.0);
  #endif // RN_USE_CLEARCOAT


  *outColor = shadingColor;
}


@fragment
fn main(
  input: VertexOutput,
) -> @location(0) vec4<f32> {
/* shaderity: @{mainPrerequisites} */

  let viewPosition = get_viewPosition(cameraSID);
  let viewVector = viewPosition - input.position_inWorld.xyz;
  let viewDirection = normalize(viewVector);

// BaseColor
  var baseColor = vec4<f32>(1, 1, 1, 1);
  var baseColorFactor = get_baseColorFactor(materialSID, 0u);

#ifdef RN_USE_COLOR_0
  baseColor = input.color_0;
#endif

  baseColor *= baseColorFactor;

#ifdef RN_USE_TEXCOORD_0
  let baseColorTextureTransformScale: vec2f = get_baseColorTextureTransformScale(materialSID, 0);
  let baseColorTextureTransformOffset: vec2f = get_baseColorTextureTransformOffset(materialSID, 0);
  let baseColorTextureTransformRotation: f32 = get_baseColorTextureTransformRotation(materialSID, 0);
  let baseColorTexcoordIndex: u32 = u32(get_baseColorTexcoordIndex(materialSID, 0));
  let baseColorTexcoord = getTexcoord(baseColorTexcoordIndex, input);
  let baseColorTexUv = uvTransform(baseColorTextureTransformScale, baseColorTextureTransformOffset, baseColorTextureTransformRotation, baseColorTexcoord);
  let textureColor = textureSample(baseColorTexture, baseColorSampler, baseColorTexUv);
  baseColor *= vec4(srgbToLinear(textureColor.rgb), textureColor.a);
#else
  let baseColorTexUv = vec2f(0.0, 0.0);
#endif

  var alpha = baseColor.a;
/* shaderity: @{alphaProcess} */
  baseColor.a = alpha;

// Normal
  var normal_inWorld = normalize(input.normal_inWorld);
  let geomNormal_inWorld = normal_inWorld;
  let normalTextureTransformScale: vec2f = get_normalTextureTransformScale(materialSID, 0);
  let normalTextureTransformOffset: vec2f = get_normalTextureTransformOffset(materialSID, 0);
  let normalTextureTransformRotation: f32 = get_normalTextureTransformRotation(materialSID, 0);
  let normalTexcoordIndex: u32 = u32(get_normalTexcoordIndex(materialSID, 0));
  let normalTexcoord: vec2f = getTexcoord(normalTexcoordIndex, input);
  let normalTexUv: vec2f = uvTransform(normalTextureTransformScale, normalTextureTransformOffset, normalTextureTransformRotation, normalTexcoord);
  let TBN: mat3x3<f32> = getTBN(normal_inWorld, input.tangent_inWorld, input.bitangent_inWorld, viewVector, normalTexUv);
  #ifdef RN_USE_NORMAL_TEXTURE
    let normalTexValue: vec3f = textureSample(normalTexture, normalSampler, normalTexUv).xyz;
    if(normalTexValue.b >= 128.0 / 255.0) {
      // normal texture is existence
      let normalTex = normalTexValue * 2.0 - 1.0;
      let normalScale = get_normalScale(materialSID, 0);
      let scaledNormal = normalize(normalTex * vec3(normalScale, normalScale, 1.0));
      normal_inWorld = normalize(TBN * scaledNormal);
    }
  #endif

#ifdef RN_IS_LIGHTING
  // Metallic & Roughness
  let metallicRoughnessTextureTransformScale: vec2f = get_metallicRoughnessTextureTransformScale(materialSID, 0);
  let metallicRoughnessTextureTransformOffset: vec2f = get_metallicRoughnessTextureTransformOffset(materialSID, 0);
  let metallicRoughnessTextureTransformRotation: f32 = get_metallicRoughnessTextureTransformRotation(materialSID, 0);
  let metallicRoughnessTexcoordIndex = u32(get_metallicRoughnessTexcoordIndex(materialSID, 0));
  let metallicRoughnessTexcoord = getTexcoord(metallicRoughnessTexcoordIndex, input);
  let metallicRoughnessTexUv = uvTransform(metallicRoughnessTextureTransformScale, metallicRoughnessTextureTransformOffset, metallicRoughnessTextureTransformRotation, metallicRoughnessTexcoord);
  let ormTexel = textureSample(metallicRoughnessTexture, metallicRoughnessSampler, metallicRoughnessTexUv);
  var perceptualRoughness = ormTexel.g * get_roughnessFactor(materialSID, 0);
  var metallic = ormTexel.b * get_metallicFactor(materialSID, 0);
  metallic = clamp(metallic, 0.0, 1.0);
  perceptualRoughness = clamp(perceptualRoughness, c_MinRoughness, 1.0);

  // NdotV
  let NdotV = saturate(dot(normal_inWorld, viewDirection));

  var anisotropyProps: AnisotropyProps;
#ifdef RN_USE_ANISOTROPY
  // Anisotropy
  var anisotropy: f32 = get_anisotropyStrength(materialSID, 0);
  let anisotropyRotation: vec2f = get_anisotropyRotation(materialSID, 0);
  var direction: vec2f = anisotropyRotation;
  let anisotropyTexcoordIndex = u32(get_anisotropyTexcoordIndex(materialSID, 0));
  let anisotropyTexcoord = getTexcoord(anisotropyTexcoordIndex, input);
  let anisotropyTextureTransformScale: vec2f = get_anisotropyTextureTransformScale(materialSID, 0);
  let anisotropyTextureTransformOffset: vec2f = get_anisotropyTextureTransformOffset(materialSID, 0);
  let anisotropyTextureTransformRotation: f32 = get_anisotropyTextureTransformRotation(materialSID, 0);
  let anisotropyTexUv = uvTransform(anisotropyTextureTransformScale, anisotropyTextureTransformOffset, anisotropyTextureTransformRotation, anisotropyTexcoord);
  let anisotropyTex = textureSample(anisotropyTexture, anisotropySampler, anisotropyTexUv);
  direction = anisotropyTex.rg * 2.0 - vec2f(1.0);
  direction = mat2x2<f32>(anisotropyRotation.x, anisotropyRotation.y, -anisotropyRotation.y, anisotropyRotation.x) * normalize(direction);
  anisotropy *= anisotropyTex.b;
  anisotropyProps.anisotropy = anisotropy;
  anisotropyProps.direction = direction;
#else
  anisotropyProps.anisotropy = 0.0;
  anisotropyProps.direction = vec2f(0.0, 0.0);
#endif

let ior = get_ior(materialSID, 0);

  // Transmission
#ifdef RN_USE_TRANSMISSION
  let transmissionFactor = get_transmissionFactor(materialSID, 0);
  let transmissionTextureTransformScale: vec2f = get_transmissionTextureTransformScale(materialSID, 0);
  let transmissionTextureTransformOffset: vec2f = get_transmissionTextureTransformOffset(materialSID, 0);
  let transmissionTextureTransformRotation: f32 = get_transmissionTextureTransformRotation(materialSID, 0);
  let transmissionTexcoordIndex = get_transmissionTexcoordIndex(materialSID, 0);
  let transmissionTexcoord = getTexcoord(transmissionTexcoordIndex, input);
  let transmissionTexUv = uvTransform(transmissionTextureTransformScale, transmissionTextureTransformOffset, transmissionTextureTransformRotation, transmissionTexcoord);
  let transmissionTexture = textureSample(transmissionTexture, transmissionSampler, transmissionTexUv).r;
  let transmission = transmissionFactor * transmissionTexture;
    // alpha *= transmission;
#else
  let transmission = 0.0;
#endif // RN_USE_TRANSMISSION

var specularProps: SpecularProps;
#ifdef RN_USE_SPECULAR
  let specularTextureTransformScale: vec2f = get_specularTextureTransformScale(materialSID, 0);
  let specularTextureTransformOffset: vec2f = get_specularTextureTransformOffset(materialSID, 0);
  let specularTextureTransformRotation: f32 = get_specularTextureTransformRotation(materialSID, 0);
  let specularTexcoordIndex = get_specularTexcoordIndex(materialSID, 0);
  let specularTexcoord = getTexcoord(specularTexcoordIndex, input);
  let specularTexUv = uvTransform(specularTextureTransformScale, specularTextureTransformOffset, specularTextureTransformRotation, specularTexcoord);
  let specularTexture: f32 = textureSample(specularTexture, specularSampler, specularTexUv).a;
  let specularWeight: f32 = get_specularFactor(materialSID, 0) * specularTexture;
  let specularColorTextureTransformScale: vec2f = get_specularColorTextureTransformScale(materialSID, 0);
  let specularColorTextureTransformOffset: vec2f = get_specularColorTextureTransformOffset(materialSID, 0);
  let specularColorTextureTransformRotation: f32 = get_specularColorTextureTransformRotation(materialSID, 0);
  let specularColorTexcoordIndex = get_specularColorTexcoordIndex(materialSID, 0);
  let specularColorTexcoord = getTexcoord(specularColorTexcoordIndex, input);
  let specularColorTexUv = uvTransform(specularColorTextureTransformScale, specularColorTextureTransformOffset, specularColorTextureTransformRotation, specularColorTexcoord);
  let specularColorTexture: vec3f = srgbToLinear(textureSample(specularColorTexture, specularColorSampler, specularColorTexUv).rgb);
  let specularColor: vec3f = get_specularColorFactor(materialSID, 0) * specularColorTexture;
  specularProps.specularWeight = specularWeight;
  specularProps.specularColor = specularColor;
#else
  specularProps.specularWeight = 1.0;
  specularProps.specularColor = vec3f(1.0, 1.0, 1.0);
#endif // RN_USE_SPECULAR

  // F0, F90
  let outsideIor = 1.0;
  var dielectricF0 = vec3f(sqF32((ior - outsideIor) / (ior + outsideIor)));
  dielectricF0 = min(dielectricF0 * specularProps.specularColor, vec3f(1.0));
  let dielectricF90 = vec3f(specularProps.specularWeight);

// Iridescence
  var iridescenceProps: IridescenceProps;
#ifdef RN_USE_IRIDESCENCE
  let iridescenceFactor: f32 = get_iridescenceFactor(materialSID, 0);
  let iridescenceTextureTransformScale: vec2f = get_iridescenceTextureTransformScale(materialSID, 0);
  let iridescenceTextureTransformOffset: vec2f = get_iridescenceTextureTransformOffset(materialSID, 0);
  let iridescenceTextureTransformRotation: f32 = get_iridescenceTextureTransformRotation(materialSID, 0);
  let iridescenceTexcoordIndex = get_iridescenceTexcoordIndex(materialSID, 0);
  let iridescenceTexcoord = getTexcoord(iridescenceTexcoordIndex, input);
  let iridescenceTexUv = uvTransform(iridescenceTextureTransformScale, iridescenceTextureTransformOffset, iridescenceTextureTransformRotation, iridescenceTexcoord);
  let iridescenceTexture: f32 = textureSample(iridescenceTexture, iridescenceSampler, iridescenceTexUv).r;
  let iridescence: f32 = iridescenceFactor * iridescenceTexture;

  let iridescenceThicknessTextureTransformScale: vec2f = get_iridescenceThicknessTextureTransformScale(materialSID, 0);
  let iridescenceThicknessTextureTransformOffset: vec2f = get_iridescenceThicknessTextureTransformOffset(materialSID, 0);
  let iridescenceThicknessTextureTransformRotation: f32 = get_iridescenceThicknessTextureTransformRotation(materialSID, 0);
  let iridescenceThicknessTexcoordIndex = get_iridescenceThicknessTexcoordIndex(materialSID, 0);
  let iridescenceThicknessTexcoord = getTexcoord(iridescenceThicknessTexcoordIndex, input);
  let iridescenceThicknessTexUv = uvTransform(iridescenceThicknessTextureTransformScale, iridescenceThicknessTextureTransformOffset, iridescenceThicknessTextureTransformRotation, iridescenceThicknessTexcoord);
  let thicknessRatio: f32 = textureSample(iridescenceThicknessTexture, iridescenceThicknessSampler, iridescenceThicknessTexUv).g;
  let iridescenceThicknessMinimum: f32 = get_iridescenceThicknessMinimum(materialSID, 0);
  let iridescenceThicknessMaximum: f32 = get_iridescenceThicknessMaximum(materialSID, 0);
  let iridescenceThickness: f32 = mix(iridescenceThicknessMinimum, iridescenceThicknessMaximum, thicknessRatio);

  let iridescenceIor: f32 = get_iridescenceIor(materialSID, 0);
  let iridescenceFresnel_dielectric: vec3f = calcIridescence(1.0, iridescenceIor, NdotV, iridescenceThickness, dielectricF0);
  let iridescenceFresnel_metal: vec3f = calcIridescence(1.0, iridescenceIor, NdotV, iridescenceThickness, baseColor.rgb);

  iridescenceProps.iridescence = iridescence;
  iridescenceProps.iridescenceIor = iridescenceIor;
  iridescenceProps.iridescenceThickness = iridescenceThickness;
#else
  iridescenceProps.iridescence = 0.0;
  iridescenceProps.iridescenceIor = 0.0;
  iridescenceProps.iridescenceThickness = 0.0;
#endif // RN_USE_IRIDESCENCE

// Clearcoat
  var clearcoatProps: ClearcoatProps;
#ifdef RN_USE_CLEARCOAT
  let clearcoatFactor = get_clearcoatFactor(materialSID, 0);
  let clearcoatTextureTransformScale: vec2f = get_clearcoatTextureTransformScale(materialSID, 0);
  let clearcoatTextureTransformOffset: vec2f = get_clearcoatTextureTransformOffset(materialSID, 0);
  let clearcoatTextureTransformRotation: f32 = get_clearcoatTextureTransformRotation(materialSID, 0);
  let clearcoatTexcoordIndex = get_clearcoatTexcoordIndex(materialSID, 0);
  let clearcoatTexcoord = getTexcoord(clearcoatTexcoordIndex, input);
  let clearcoatTexUv = uvTransform(clearcoatTextureTransformScale, clearcoatTextureTransformOffset, clearcoatTextureTransformRotation, clearcoatTexcoord);
  let clearcoatTexture = textureSample(clearcoatTexture, clearcoatSampler, clearcoatTexUv).r;
  let clearcoat = clearcoatFactor * clearcoatTexture;

  let clearcoatRoughnessFactor = get_clearcoatRoughnessFactor(materialSID, 0);
  let clearcoatRoughnessTexcoordIndex = get_clearcoatRoughnessTexcoordIndex(materialSID, 0);
  let clearcoatRoughnessTexcoord = getTexcoord(clearcoatRoughnessTexcoordIndex, input);
  let clearcoatRoughnessTextureTransformScale: vec2f = get_clearcoatRoughnessTextureTransformScale(materialSID, 0);
  let clearcoatRoughnessTextureTransformOffset: vec2f = get_clearcoatRoughnessTextureTransformOffset(materialSID, 0);
  let clearcoatRoughnessTextureTransformRotation: f32 = get_clearcoatRoughnessTextureTransformRotation(materialSID, 0);
  let clearcoatRoughnessTexUv = uvTransform(clearcoatRoughnessTextureTransformScale, clearcoatRoughnessTextureTransformOffset, clearcoatRoughnessTextureTransformRotation, clearcoatRoughnessTexcoord);
  let textureRoughnessTexture = textureSample(clearcoatRoughnessTexture, clearcoatRoughnessSampler, clearcoatRoughnessTexUv).g;
  let clearcoatRoughness = clearcoatRoughnessFactor * textureRoughnessTexture;

  let clearcoatNormalTexcoordIndex = get_clearcoatNormalTexcoordIndex(materialSID, 0);
  let clearcoatNormalTexcoord = getTexcoord(clearcoatNormalTexcoordIndex, input);
  let clearcoatNormalTextureTransformScale: vec2f = get_clearcoatNormalTextureTransformScale(materialSID, 0);
  let clearcoatNormalTextureTransformOffset: vec2f = get_clearcoatNormalTextureTransformOffset(materialSID, 0);
  let clearcoatNormalTextureTransformRotation: f32 = get_clearcoatNormalTextureTransformRotation(materialSID, 0);
  let clearcoatNormalTexUv = uvTransform(clearcoatNormalTextureTransformScale, clearcoatNormalTextureTransformOffset, clearcoatNormalTextureTransformRotation, clearcoatNormalTexcoord);
  let textureNormal_tangent = textureSample(clearcoatNormalTexture, clearcoatNormalSampler, clearcoatNormalTexUv).xyz * vec3(2.0) - vec3(1.0);
  clearcoatProps.clearcoatNormal_inTangent = textureNormal_tangent;
  clearcoatProps.clearcoat = clearcoat;
  clearcoatProps.clearcoatRoughness = clearcoatRoughness;
#else
  clearcoatProps.clearcoat = 0.0;
  clearcoatProps.clearcoatRoughness = 0.0;
  clearcoatProps.clearcoatNormal_inTangent = vec3f(0.0, 0.0, 0.0);
#endif // RN_USE_CLEARCOAT

  var volumeProps: VolumeProps;
#ifdef RN_USE_VOLUME
  // Volume
  let thicknessFactor: f32 = get_thicknessFactor(materialSID, 0);
  let thicknessTexcoordIndex = get_thicknessTexcoordIndex(materialSID, 0);
  let thicknessTexcoord = getTexcoord(thicknessTexcoordIndex, input);
  let thicknessTextureTransformScale: vec2f = get_thicknessTextureTransformScale(materialSID, 0);
  let thicknessTextureTransformOffset: vec2f = get_thicknessTextureTransformOffset(materialSID, 0);
  let thicknessTextureTransformRotation: f32 = get_thicknessTextureTransformRotation(materialSID, 0);
  let thicknessTexUv = uvTransform(thicknessTextureTransformScale, thicknessTextureTransformOffset, thicknessTextureTransformRotation, thicknessTexcoord);
  let thicknessTexture: f32 = textureSample(thicknessTexture, thicknessSampler, thicknessTexUv).g;
  let attenuationDistance: f32 = get_attenuationDistance(materialSID, 0);
  let attenuationColor: vec3f = get_attenuationColor(materialSID, 0);
  let thickness: f32 = thicknessFactor * thicknessTexture;
  volumeProps.thickness = thickness;
  volumeProps.attenuationColor = attenuationColor;
  volumeProps.attenuationDistance = attenuationDistance;
#else
  volumeProps.thickness = 0.0;
  volumeProps.attenuationColor = vec3f(1.0);
  volumeProps.attenuationDistance = 1e20;
#endif // RN_USE_VOLUME

  var sheenProps: SheenProps;
#ifdef RN_USE_SHEEN
  // Sheen
  let sheenColorFactor: vec3f = get_sheenColorFactor(materialSID, 0);
  let sheenColorTextureTransformScale: vec2f = get_sheenColorTextureTransformScale(materialSID, 0);
  let sheenColorTextureTransformOffset: vec2f = get_sheenColorTextureTransformOffset(materialSID, 0);
  let sheenColorTextureTransformRotation: f32 = get_sheenColorTextureTransformRotation(materialSID, 0);
  let sheenColorTexcoordIndex = get_sheenColorTexcoordIndex(materialSID, 0);
  let sheenColorTexcoord = getTexcoord(sheenColorTexcoordIndex, input);
  let sheenColorTexUv = uvTransform(sheenColorTextureTransformScale, sheenColorTextureTransformOffset, sheenColorTextureTransformRotation, sheenColorTexcoord);
  let sheenColorTexture: vec3f = textureSample(sheenColorTexture, sheenColorSampler, sheenColorTexUv).rgb;

  let sheenRoughnessFactor: f32 = get_sheenRoughnessFactor(materialSID, 0);
  let sheenRoughnessTextureTransformScale: vec2f = get_sheenRoughnessTextureTransformScale(materialSID, 0);
  let sheenRoughnessTextureTransformOffset: vec2f = get_sheenRoughnessTextureTransformOffset(materialSID, 0);
  let sheenRoughnessTextureTransformRotation: f32 = get_sheenRoughnessTextureTransformRotation(materialSID, 0);
  let sheenRoughnessTexcoordIndex = get_sheenRoughnessTexcoordIndex(materialSID, 0);
  let sheenRoughnessTexcoord = getTexcoord(sheenRoughnessTexcoordIndex, input);
  let sheenRoughnessTexUv = uvTransform(sheenRoughnessTextureTransformScale, sheenRoughnessTextureTransformOffset, sheenRoughnessTextureTransformRotation, sheenRoughnessTexcoord);
  let sheenRoughnessTexture: f32 = textureSample(sheenRoughnessTexture, sheenRoughnessSampler, sheenRoughnessTexUv).a;

  let sheenColor: vec3f = sheenColorFactor * sheenColorTexture;
  let sheenRoughness: f32 = clamp(sheenRoughnessFactor * sheenRoughnessTexture, 0.000001, 1.0);
  sheenProps.sheenColor = sheenColor;
  sheenProps.sheenRoughness = sheenRoughness;
#else
  sheenProps.sheenColor = vec3f(0.0);
  sheenProps.sheenRoughness = 0.000001;
#endif // RN_USE_SHEEN

var diffuseTransmissionProps: DiffuseTransmissionProps;
#ifdef RN_USE_DIFFUSE_TRANSMISSION
  let diffuseTransmissionFactor = get_diffuseTransmissionFactor(materialSID, 0);
  let diffuseTransmissionTextureTransformScale = get_diffuseTransmissionTextureTransformScale(materialSID, 0);
  let diffuseTransmissionTextureTransformOffset = get_diffuseTransmissionTextureTransformOffset(materialSID, 0);
  let diffuseTransmissionTextureTransformRotation = get_diffuseTransmissionTextureTransformRotation(materialSID, 0);
  let diffuseTransmissionTexcoordIndex = get_diffuseTransmissionTexcoordIndex(materialSID, 0);
  let diffuseTransmissionTexcoord = getTexcoord(diffuseTransmissionTexcoordIndex, input);
  let diffuseTransmissionTexUv = uvTransform(diffuseTransmissionTextureTransformScale, diffuseTransmissionTextureTransformOffset, diffuseTransmissionTextureTransformRotation, diffuseTransmissionTexcoord);
  let diffuseTransmissionTexture = textureSample(diffuseTransmissionTexture, diffuseTransmissionSampler, diffuseTransmissionTexUv).a;
  let diffuseTransmission = diffuseTransmissionFactor * diffuseTransmissionTexture;

  let diffuseTransmissionColorFactor = get_diffuseTransmissionColorFactor(materialSID, 0);
  let diffuseTransmissionColorTextureTransformScale = get_diffuseTransmissionColorTextureTransformScale(materialSID, 0);
  let diffuseTransmissionColorTextureTransformOffset = get_diffuseTransmissionColorTextureTransformOffset(materialSID, 0);
  let diffuseTransmissionColorTextureTransformRotation = get_diffuseTransmissionColorTextureTransformRotation(materialSID, 0);
  let diffuseTransmissionColorTexcoordIndex = get_diffuseTransmissionColorTexcoordIndex(materialSID, 0);
  let diffuseTransmissionColorTexcoord = getTexcoord(diffuseTransmissionColorTexcoordIndex, input);
  let diffuseTransmissionColorTexUv = uvTransform(diffuseTransmissionColorTextureTransformScale, diffuseTransmissionColorTextureTransformOffset, diffuseTransmissionColorTextureTransformRotation, diffuseTransmissionColorTexcoord);
  let diffuseTransmissionColorTexture = textureSample(diffuseTransmissionColorTexture, diffuseTransmissionColorSampler, diffuseTransmissionColorTexUv).rgb;
  let diffuseTransmissionColor = diffuseTransmissionColorFactor * diffuseTransmissionColorTexture;
  var diffuseTransmissionThickness = 1.0;

  diffuseTransmissionProps.diffuseTransmission = diffuseTransmission;
  diffuseTransmissionProps.diffuseTransmissionColor = diffuseTransmissionColor;
  diffuseTransmissionProps.diffuseTransmissionThickness = diffuseTransmissionThickness;

#ifdef RN_USE_VOLUME
  let worldMatrix = get_worldMatrix(u32(input.instanceIds.x));
  diffuseTransmissionProps.diffuseTransmissionThickness = volumeProps.thickness * (length(worldMatrix[0].xyz) * length(worldMatrix[1].xyz) * length(worldMatrix[2].xyz)) / 3.0;
#endif // RN_USE_VOLUME

#else
  diffuseTransmissionProps.diffuseTransmission = 0.0;
  diffuseTransmissionProps.diffuseTransmissionColor = vec3f(0.0);
  diffuseTransmissionProps.diffuseTransmissionThickness = 0.0;
#endif // RN_USE_DIFFUSE_TRANSMISSION

#ifdef RN_USE_DISPERSION
  let dispersion = get_dispersion(materialSID, 0);
#else
  let dispersion = 0.0;
#endif

var occlusionProps: OcclusionProps;
#ifdef RN_USE_OCCLUSION_TEXTURE
  let occlusionTexcoordIndex = get_occlusionTexcoordIndex(materialSID, 0);
  let occlusionTexcoord = getTexcoord(occlusionTexcoordIndex, input);
  let occlusionTextureTransformScale: vec2f = get_occlusionTextureTransformScale(materialSID, 0);
  let occlusionTextureTransformOffset: vec2f = get_occlusionTextureTransformOffset(materialSID, 0);
  let occlusionTextureTransformRotation: f32 = get_occlusionTextureTransformRotation(materialSID, 0);
  let occlusionTexUv = uvTransform(occlusionTextureTransformScale, occlusionTextureTransformOffset, occlusionTextureTransformRotation, occlusionTexcoord);
  occlusionProps.occlusionTexture = textureSample(occlusionTexture, occlusionSampler, occlusionTexUv);
  occlusionProps.occlusionStrength = get_occlusionStrength(materialSID, 0);
#else
  occlusionProps.occlusionTexture = vec4f(1.0);
  occlusionProps.occlusionStrength = 1.0;
#endif

var emissiveProps: EmissiveProps;
let emissiveFactor = get_emissiveFactor(materialSID, 0);
#ifdef RN_USE_EMISSIVE_TEXTURE
  let emissiveTexcoordIndex = get_emissiveTexcoordIndex(materialSID, 0);
  let emissiveTexcoord = getTexcoord(emissiveTexcoordIndex, input);
  let emissiveTextureTransformScale: vec2f = get_emissiveTextureTransformScale(materialSID, 0);
  let emissiveTextureTransformOffset: vec2f = get_emissiveTextureTransformOffset(materialSID, 0);
  let emissiveTextureTransformRotation: f32 = get_emissiveTextureTransformRotation(materialSID, 0);
  let emissiveTexUv = uvTransform(emissiveTextureTransformScale, emissiveTextureTransformOffset, emissiveTextureTransformRotation, emissiveTexcoord);
  let emissive = emissiveFactor * srgbToLinear(textureSample(emissiveTexture, emissiveSampler, emissiveTexUv).xyz);
#else
  let emissive = emissiveFactor;
#endif
  emissiveProps.emissive = emissive;
#ifdef RN_USE_EMISSIVE_STRENGTH
  let emissiveStrength = get_emissiveStrength(materialSID, 0);
  emissiveProps.emissiveStrength = emissiveStrength;
#else
  emissiveProps.emissiveStrength = 1.0;
#endif // RN_USE_EMISSIVE_STRENGTH

  var rt0 = vec4<f32>(0.0, 0.0, 0.0, baseColor.a);

  pbrShader(
    input.position_inWorld, normal_inWorld, geomNormal_inWorld, TBN,
    baseColor, metallic, perceptualRoughness,
    occlusionProps,
    emissiveProps,
    ior,
    transmission,
    specularProps,
    volumeProps,
    clearcoatProps,
    anisotropyProps,
    sheenProps,
    iridescenceProps,
    diffuseTransmissionProps,
    dispersion,
    &rt0);
#else
  var rt0 = baseColor;
#endif // RN_IS_LIGHTING

  /* shaderity: @{wireframe} */

  /* shaderity: @{outputSrgb} */

  rt0 = vec4f(rt0.rgb * rt0.a, rt0.a);

  return rt0;
}
`,a="fragment",o=!0,t={code:r,shaderStage:a,isFragmentShader:o};export{r as code,t as default,o as isFragmentShader,a as shaderStage};
