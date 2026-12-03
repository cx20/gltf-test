var o=`

/* shaderity: @{glslPrecision} */

/* shaderity: @{definitions} */

/* shaderity: @{vertexIn} */

/* shaderity: @{prerequisites} */

uniform vec3 u_wireframe; // initialValue=(0,0,1), min=0, max=1, valueStep=0.001

uniform vec4 u_baseColorFactor; // initialValue=(1,1,1,1), min=0, max=1, valueStep=0.001
uniform sampler2D u_baseColorTexture; // initialValue=(1,white)
uniform float u_metallicFactor; // initialValue=1, min=0, max=1, valueStep=0.001
uniform float u_roughnessFactor; // initialValue=1, min=0, max=1, valueStep=0.001
uniform sampler2D u_metallicRoughnessTexture; // initialValue=(2,white)
uniform bool u_isOutputHDR; // initialValue=0, min=0, max=1, valueStep=1
uniform bool u_makeOutputSrgb; // initialValue=1, min=0, max=1, valueStep=1
uniform vec4 u_iblParameter; // initialValue=(1,1,1,1), isInternalSetting=true, min=0, max=10, valueStep=0.001
uniform float u_iblMipLevelSkip; // initialValue=0, isInternalSetting=true, min=0, max=10, valueStep=0.1
uniform ivec2 u_hdriFormat; // initialValue=(0,0), isInternalSetting=true, min=0, max=5, valueStep=1
uniform samplerCube u_diffuseEnvTexture; // initialValue=(6,black), isInternalSetting=true
uniform samplerCube u_specularEnvTexture; // initialValue=(7,black), isInternalSetting=true
uniform vec2 u_baseColorTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
uniform vec2 u_baseColorTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
uniform float u_baseColorTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
uniform vec2 u_metallicRoughnessTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
uniform vec2 u_metallicRoughnessTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
uniform float u_metallicRoughnessTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
uniform int u_baseColorTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
uniform int u_metallicRoughnessTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
#ifdef RN_USE_OCCLUSION_TEXTURE
  uniform int u_occlusionTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
  uniform vec2 u_occlusionTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_occlusionTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_occlusionTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  uniform sampler2D u_occlusionTexture; // initialValue=(4,white)
  uniform float u_occlusionStrength; // initialValue=1, min=0, max=1, valueStep=0.001
#endif
#ifdef RN_USE_EMISSIVE_TEXTURE
  uniform sampler2D u_emissiveTexture; // initialValue=(5,white)
  uniform int u_emissiveTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
  uniform vec2 u_emissiveTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_emissiveTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_emissiveTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
#endif
uniform vec3 u_emissiveFactor; // initialValue=(0,0,0), min=0, max=1, valueStep=0.001
#ifdef RN_USE_EMISSIVE_STRENGTH
  uniform float u_emissiveStrength; // initialValue=1, min=0, max=100, valueStep=0.01
#endif

uniform bool u_inverseEnvironment; // initialValue=false, min=0, max=1, valueStep=1
uniform float u_ior; // initialValue=1.5, min=1, max=2.5, valueStep=0.001

#ifdef RN_USE_NORMAL_TEXTURE
  uniform sampler2D u_normalTexture; // initialValue=(3,black)
  uniform float u_normalScale; // initialValue=(1), min=0, max=2, valueStep=0.01
#endif
  uniform vec2 u_normalTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_normalTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_normalTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  uniform int u_normalTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1

#ifdef RN_USE_CLEARCOAT
  uniform float u_clearcoatFactor; // initialValue=0, min=0, max=1, valueStep=0.001
  uniform float u_clearcoatRoughnessFactor; // initialValue=0, min=0, max=1, valueStep=0.001
  uniform vec2 u_clearcoatTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_clearcoatTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_clearcoatTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  uniform vec2 u_clearcoatRoughnessTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_clearcoatRoughnessTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_clearcoatRoughnessTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  uniform vec2 u_clearcoatNormalTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_clearcoatNormalTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_clearcoatNormalTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  uniform int u_clearcoatTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
  uniform int u_clearcoatRoughnessTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
  uniform int u_clearcoatNormalTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
#endif

#ifdef RN_USE_TRANSMISSION
  uniform float u_transmissionFactor; // initialValue=(0), min=0, max=1, valueStep=0.001
  uniform vec2 u_transmissionTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_transmissionTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_transmissionTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  uniform int u_transmissionTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
#endif

#if defined(RN_USE_VOLUME) || defined(RN_USE_TRANSMISSION)
  uniform float u_thicknessFactor; // initialValue=(0), min=0, max=10, valueStep=0.001
  uniform float u_attenuationDistance; // initialValue=(0.000001), min=0, max=100, valueStep=0.000001
  uniform vec3 u_attenuationColor; // initialValue=(1,1,1), min=0, max=1, valueStep=0.001
  uniform vec2 u_thicknessTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_thicknessTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_thicknessTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  uniform int u_thicknessTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
#endif

#ifdef RN_USE_SHEEN
  uniform vec3 u_sheenColorFactor; // initialValue=(0,0,0), min=0, max=1, valueStep=0.001
  uniform float u_sheenRoughnessFactor; // initialValue=(0), min=0, max=1, valueStep=0.001
  uniform vec2 u_sheenColorTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_sheenColorTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_sheenColorTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  uniform int u_sheenColorTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
  uniform vec2 u_sheenRoughnessTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_sheenRoughnessTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_sheenRoughnessTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  uniform int u_sheenRoughnessTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
#endif

#ifdef RN_USE_SPECULAR
  uniform float u_specularFactor; // initialValue=1.0, min=0, max=1, valueStep=0.001
  uniform vec3 u_specularColorFactor; // initialValue=(1,1,1), min=0, max=2, valueStep=0.001
  uniform vec2 u_specularTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_specularTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_specularTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  uniform int u_specularTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
  uniform vec2 u_specularColorTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_specularColorTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_specularColorTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  uniform int u_specularColorTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
#endif

#ifdef RN_USE_IRIDESCENCE
  uniform float u_iridescenceFactor; // initialValue=0, min=0, max=1, valueStep=0.001
  uniform float u_iridescenceIor; // initialValue=1.3, min=1, max=2.5, valueStep=0.001
  uniform float u_iridescenceThicknessMinimum; // initialValue=100, min=0, max=1000, valueStep=1
  uniform float u_iridescenceThicknessMaximum; // initialValue=400, min=0, max=1000, valueStep=1
  uniform vec2 u_iridescenceTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_iridescenceTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_iridescenceTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  uniform int u_iridescenceTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
  uniform vec2 u_iridescenceThicknessTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_iridescenceThicknessTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_iridescenceThicknessTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  uniform int u_iridescenceThicknessTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
#endif

#ifdef RN_USE_ANISOTROPY
  uniform float u_anisotropyStrength; // initialValue=0, min=0, max=1, valueStep=0.001
  uniform vec2 u_anisotropyRotation; // initialValue=(1,0), min=-1, max=1, valueStep=0.001
  uniform vec2 u_anisotropyTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_anisotropyTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_anisotropyTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  uniform int u_anisotropyTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
#endif

#ifdef RN_USE_DIFFUSE_TRANSMISSION
  uniform float u_diffuseTransmissionFactor; // initialValue=0, min=0, max=1, valueStep=0.001
  uniform vec3 u_diffuseTransmissionColorFactor; // initialValue=(1,1,1), min=0, max=1, valueStep=0.001
  uniform vec2 u_diffuseTransmissionTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_diffuseTransmissionTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_diffuseTransmissionTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  uniform int u_diffuseTransmissionTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
  uniform vec2 u_diffuseTransmissionColorTextureTransformScale; // initialValue=(1,1), min=0, max=10, valueStep=0.001
  uniform vec2 u_diffuseTransmissionColorTextureTransformOffset; // initialValue=(0,0), min=-10, max=10, valueStep=0.001
  uniform float u_diffuseTransmissionColorTextureTransformRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
  uniform int u_diffuseTransmissionColorTexcoordIndex; // initialValue=0, min=0, max=7, valueStep=1
#endif

#ifdef RN_USE_DISPERSION
  uniform float u_dispersion; // initialValue=0, min=0, max=10, valueStep=0.01
#endif

uniform float u_alphaCutoff; // initialValue=(0.01), min=0, max=1, valueStep=0.001

/* shaderity: @{renderTargetBegin} */

/* shaderity: @{getters} */

/* shaderity: @{matricesGetters} */

/* shaderity: @{opticalDefinition} */

/* shaderity: @{shadowDefinition} */

/* shaderity: @{pbrDefinition} */
/* shaderity: @{iblDefinition} */

vec2 getTexcoord(int texcoordIndex) {
  vec2 texcoord;
  if(texcoordIndex == 2){
    texcoord = v_texcoord_2;
  } else if(texcoordIndex == 1){
    texcoord = v_texcoord_1;
  }else{
    texcoord = v_texcoord_0;
  }
  return texcoord;
}

void pbrShader(
  in vec4 positionInWorld, in vec3 normalInWorld, in vec3 geomNormalInWorld, in mat3 TBN,
  in vec4 baseColor, in float metallic, in float perceptualRoughness,
  in OcclusionProps occlusionProps,
  in EmissiveProps emissiveProps,
  in float ior,
  in float transmission,
  in SpecularProps specularProps,
  in VolumeProps volumeProps,
  in ClearcoatProps clearcoatProps,
  in AnisotropyProps anisotropyProps,
  in SheenProps sheenProps,
  in IridescenceProps iridescenceProps,
  in DiffuseTransmissionProps diffuseTransmissionProps,
  in float dispersion,
  out vec4 outColor) {
  vec4 shadingColor = vec4(0.0, 0.0, 0.0, baseColor.a);

    // F0, F90
  float outsideIor = 1.0;
  vec3 dielectricF0 = vec3(sq((ior - outsideIor) / (ior + outsideIor)));
  dielectricF0 = min(dielectricF0 * specularProps.specularColor, vec3(1.0));
  vec3 dielectricF90 = vec3(specularProps.specularWeight);

  uint cameraSID = uint(u_currentComponentSIDs[/* shaderity: @{WellKnownComponentTIDs.CameraComponentTID} */]);
  #if defined(WEBGL2_MULTI_VIEW) && defined(RN_IS_VERTEX_SHADER)
    cameraSID += uint(gl_ViewID_OVR);
  #endif

  LightList lightList;
  lightList.count = 0;
  #ifdef RN_IS_LIGHTING
    lightList = getLightList(positionInWorld.xyz, cameraSID);
  #endif

  uint materialSID = uint(u_currentComponentSIDs[0]); // index 0 data is the materialSID

  vec3 viewPosition = get_viewPosition(cameraSID);
  vec3 viewDirection = normalize(viewPosition - positionInWorld.xyz);
  float NdotV = saturate(dot(normalInWorld, viewDirection));

  // Roughness
  #if defined(RN_IS_PIXEL_SHADER) && !defined(RN_DISABLE_SPECULAR_AA)
    float alphaRoughness = perceptualRoughness * perceptualRoughness;
    float alphaRoughness2 = alphaRoughness * alphaRoughness;
    // filter NDF for specular AA --- https://jcgt.org/published/0010/02/02/
    float filteredRoughness2 = IsotropicNDFFiltering(normalInWorld, alphaRoughness2);
    perceptualRoughness = sqrt(sqrt(filteredRoughness2));
  #endif // RN_IS_PIXEL_SHADER

  // Fragment-invariant terms of the light loop (see lightingWithPunctualLight).
  float lightAlphaRoughness = perceptualRoughness * perceptualRoughness;
  float lightAlphaRoughness2 = lightAlphaRoughness * lightAlphaRoughness;
  float sqrtNdotVTerm = sqrt(NdotV * NdotV * (1.0 - lightAlphaRoughness2) + lightAlphaRoughness2);
  vec3 diffuseBrdf = baseColor.rgb * RECIPROCAL_PI;

  // Anisotropy
  #ifdef RN_USE_ANISOTROPY
    anisotropyProps.anisotropicT = normalize(TBN * vec3(anisotropyProps.direction, 0.0));
    anisotropyProps.anisotropicB = normalize(cross(geomNormalInWorld, anisotropyProps.anisotropicT));
    anisotropyProps.BdotV = dot(anisotropyProps.anisotropicB, viewDirection);
    anisotropyProps.TdotV = dot(anisotropyProps.anisotropicT, viewDirection);
  #else
    anisotropyProps.anisotropy = 0.0;
    anisotropyProps.anisotropicT = vec3(0.0, 0.0, 0.0);
    anisotropyProps.anisotropicB = vec3(0.0, 0.0, 0.0);
    anisotropyProps.BdotV = 0.0;
    anisotropyProps.TdotV = 0.0;
  #endif // RN_USE_ANISOTROPY

  // Clearcoat
  #ifdef RN_USE_CLEARCOAT
    clearcoatProps.clearcoatNormal_inWorld = normalize(TBN * clearcoatProps.clearcoatNormal_inTangent);
    clearcoatProps.VdotNc = saturate(dot(viewDirection, clearcoatProps.clearcoatNormal_inWorld));
    clearcoatProps.clearcoatF0 = vec3(pow((ior - 1.0) / (ior + 1.0), 2.0));
    clearcoatProps.clearcoatF90 = vec3(1.0);
    clearcoatProps.clearcoatFresnel = fresnelSchlick(clearcoatProps.clearcoatF0, clearcoatProps.clearcoatF90, clearcoatProps.VdotNc);
  #else
    clearcoatProps.clearcoatNormal_inWorld = vec3(0.0);
    clearcoatProps.VdotNc = 0.0;
    clearcoatProps.clearcoatF0 = vec3(0.0);
    clearcoatProps.clearcoatF90 = vec3(0.0);
    clearcoatProps.clearcoatFresnel = vec3(0.0);
  #endif // RN_USE_CLEARCOAT

  // Sheen
  #ifdef RN_USE_SHEEN
    #ifdef RN_RAYMARCHING_SHADING
      // Raymarching shades hit points in non-uniform control flow (implicit derivatives are unsafe).
      sheenProps.albedoSheenScalingNdotV = 1.0 - max3(sheenProps.sheenColor) * textureLod(u_sheenLutTexture, vec2(NdotV, sheenProps.sheenRoughness), 0.0).r;
    #else
      sheenProps.albedoSheenScalingNdotV = 1.0 - max3(sheenProps.sheenColor) * texture(u_sheenLutTexture, vec2(NdotV, sheenProps.sheenRoughness)).r;
    #endif
  #else
    sheenProps.albedoSheenScalingNdotV = 1.0;
  #endif // RN_USE_SHEEN

  // Iridescence
  #ifdef RN_USE_IRIDESCENCE
    iridescenceProps.fresnelDielectric = calcIridescence(1.0, iridescenceProps.iridescenceIor, NdotV, iridescenceProps.iridescenceThickness, dielectricF0);
    iridescenceProps.fresnelMetal = calcIridescence(1.0, iridescenceProps.iridescenceIor, NdotV, iridescenceProps.iridescenceThickness, baseColor.rgb);
  #else
    iridescenceProps.fresnelDielectric = vec3(0.0);
    iridescenceProps.fresnelMetal = vec3(0.0);
  #endif // RN_USE_IRIDESCENCE

  for (int n = 0; n < lightList.count; n++) {
    ivec2 lightRef = getLightRef(lightList, n);
    int i = lightRef.x; // light component SID
    // Get Light
    Light light = getLight(i, positionInWorld.xyz);
    // A light at the border of the cluster can be outside its range. Its contribution is exactly
    // zero, so skip the BRDF and the shadow lookup without changing the result. With transmission
    // the attenuation is recomputed from the refracted light position, so keep the old behavior.
    #ifndef RN_USE_TRANSMISSION
      if (all(equal(light.attenuatedIntensity, vec3(0.0)))) {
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
    vec3 lighting = lightingWithPunctualLight(light, normalInWorld, viewDirection, NdotV, baseColor.rgb,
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
    int shadowSlot = lightRef.y;
    int depthTextureIndex = shadowSlot >= 0 ? get_depthTextureIndexList(materialSID, uint(shadowSlot)) : -1;
    if (light.type == 1 && depthTextureIndex >= 0) { // Point Light
      float pointLightFarPlane = get_pointLightFarPlane(materialSID, uint(shadowSlot));
      float pointLightShadowMapUvScale = get_pointLightShadowMapUvScale(materialSID, 0u);
      float shadowContribution = varianceShadowContributionParaboloid(positionInWorld.xyz, light.position, pointLightFarPlane, pointLightShadowMapUvScale, depthTextureIndex);
      lighting *= shadowContribution;
    } else if ((light.type == 0 || light.type == 2) && depthTextureIndex >= 0) { // Spot Light
      vec4 shadowCoordVec4 = get_depthBiasPV(materialSID, uint(shadowSlot)) * positionInWorld;
      vec2 shadowCoord = shadowCoordVec4.xy / shadowCoordVec4.w;
      float normalizedDepth = shadowCoordVec4.z / shadowCoordVec4.w;

      // Slope-scaled bias in normalized depth space to reduce shadow acne
      float NdotL = max(dot(normalInWorld, light.direction), 0.0);
      float baseBias = 0.001;
      float slopeBias = 0.005 * sqrt(1.0 - NdotL * NdotL) / max(NdotL, 0.05);
      float bias = min(baseBias + slopeBias, 0.05);  // Clamp to prevent excessive bias

      vec3 lightDirection = normalize(get_lightDirection(uint(i)));
      vec3 lightPosToWorldPos = normalize(positionInWorld.xyz - light.position);
      float dotProduct = dot(lightPosToWorldPos, lightDirection);
      float shadowContribution = 1.0;
      if (dotProduct > 0.0 && shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0) {
        shadowContribution = varianceShadowContribution(shadowCoord, normalizedDepth - bias, depthTextureIndex);
      }
      lighting *= shadowContribution;
    }
    #endif

    shadingColor.rgb += lighting;
  }

  // Image-based Lighting
  vec3 ibl = IBLContribution(materialSID, cameraSID,
    normalInWorld, NdotV, viewDirection, geomNormalInWorld, positionInWorld.xyz,
    baseColor.rgb, perceptualRoughness, metallic,
    specularProps.specularWeight, dielectricF0, ior,
    clearcoatProps,
    transmission,
    volumeProps,
    sheenProps,
    iridescenceProps,
    anisotropyProps,
    diffuseTransmissionProps,
    dispersion);

  // Ambient lights: a uniform diffuse term, occluded like the IBL below.
  #ifdef RN_IS_LIGHTING
    ibl += ambientLightContribution(NdotV, baseColor.rgb, perceptualRoughness, metallic,
      specularProps.specularWeight, dielectricF0,
      clearcoatProps,
      transmission,
      volumeProps,
      sheenProps,
      iridescenceProps,
      diffuseTransmissionProps);
  #endif

  #ifdef RN_USE_OCCLUSION_TEXTURE
    float occlusion = occlusionProps.occlusionTexture.r;
    float occlusionStrength = occlusionProps.occlusionStrength;
    // Occlusion to Indirect Lights
    vec3 indirectLight = ibl * (1.0 + occlusionStrength * (occlusion - 1.0));
  #else
    vec3 indirectLight = ibl;
  #endif

  shadingColor.rgb += indirectLight;

  // Emissive
  vec3 emissive = emissiveProps.emissive * emissiveProps.emissiveStrength;

#ifdef RN_USE_CLEARCOAT
  vec3 coated_emissive = emissive * mix(vec3(1.0), vec3(0.04 + (1.0 - 0.04) * pow(1.0 - NdotV, 5.0)), clearcoatProps.clearcoat * clearcoatProps.clearcoatFresnel);
  shadingColor.rgb += coated_emissive;
#else
  shadingColor.rgb += emissive;
#endif // RN_USE_CLEARCOAT

  outColor = shadingColor;
}


void main ()
{

/* shaderity: @{mainPrerequisites} */

  // View direction
  vec3 viewPosition = get_viewPosition(cameraSID);
  vec3 viewVector = viewPosition - v_position_inWorld.xyz;
  vec3 viewDirection = normalize(viewVector);

  // BaseColor
  vec4 baseColor = vec4(1.0, 1.0, 1.0, 1.0);
  vec4 baseColorFactor = get_baseColorFactor(materialSID, 0u);
  if (v_color != baseColor && baseColorFactor != baseColor) {
    baseColor = v_color * baseColorFactor;
  } else if (v_color == baseColor) {
    baseColor = baseColorFactor;
  } else if (baseColorFactor == baseColor) {
    baseColor = v_color;
  } else {
    baseColor = vec4(1.0, 1.0, 1.0, 1.0);
  }
  vec2 baseColorTextureTransformScale = get_baseColorTextureTransformScale(materialSID, 0u);
  vec2 baseColorTextureTransformOffset = get_baseColorTextureTransformOffset(materialSID, 0u);
  float baseColorTextureTransformRotation = get_baseColorTextureTransformRotation(materialSID, 0u);
  int baseColorTexcoordIndex = get_baseColorTexcoordIndex(materialSID, 0u);
  vec2 baseColorTexcoord = getTexcoord(baseColorTexcoordIndex);
  vec2 baseColorTexUv = uvTransform(baseColorTextureTransformScale, baseColorTextureTransformOffset, baseColorTextureTransformRotation, baseColorTexcoord);
  vec4 textureColor = texture(u_baseColorTexture, baseColorTexUv);
  baseColor.rgb *= srgbToLinear(textureColor.rgb);
  baseColor.a *= textureColor.a;

  float alpha = baseColor.a;
/* shaderity: @{alphaProcess} */
  baseColor.a = alpha;

  // Normal
  vec3 normal_inWorld = normalize(v_normal_inWorld);
  vec3 geomNormal_inWorld = normal_inWorld;
  vec2 normalTextureTransformScale = get_normalTextureTransformScale(materialSID, 0u);
  vec2 normalTextureTransformOffset = get_normalTextureTransformOffset(materialSID, 0u);
  float normalTextureTransformRotation = get_normalTextureTransformRotation(materialSID, 0u);
  int normalTexcoordIndex = get_normalTexcoordIndex(materialSID, 0u);
  vec2 normalTexcoord = getTexcoord(normalTexcoordIndex);
  vec2 normalTexUv = uvTransform(normalTextureTransformScale, normalTextureTransformOffset, normalTextureTransformRotation, normalTexcoord);
  mat3 TBN = getTBN(normal_inWorld, v_tangent_inWorld, v_bitangent_inWorld, viewVector, normalTexUv);
  #ifdef RN_USE_NORMAL_TEXTURE
    vec3 normalTexValue = texture(u_normalTexture, normalTexUv).xyz;
    if(normalTexValue.b >= 128.0 / 255.0) {
      // normal texture is existence
      vec3 normalTex = normalTexValue * 2.0 - 1.0;
      float normalScale = get_normalScale(materialSID, 0u);
      vec3 scaledNormal = normalize(normalTex * vec3(normalScale, normalScale, 1.0));
      normal_inWorld = normalize(TBN * scaledNormal);
    }
  #endif

#ifdef RN_IS_LIGHTING
  // Metallic & Roughness
  vec2 metallicRoughnessTextureTransformScale = get_metallicRoughnessTextureTransformScale(materialSID, 0u);
  vec2 metallicRoughnessTextureTransformOffset = get_metallicRoughnessTextureTransformOffset(materialSID, 0u);
  float metallicRoughnessTextureTransformRotation = get_metallicRoughnessTextureTransformRotation(materialSID, 0u);
  int metallicRoughnessTexcoordIndex = get_metallicRoughnessTexcoordIndex(materialSID, 0u);
  vec2 metallicRoughnessTexcoord = getTexcoord(metallicRoughnessTexcoordIndex);
  vec2 metallicRoughnessTexUv = uvTransform(metallicRoughnessTextureTransformScale, metallicRoughnessTextureTransformOffset, metallicRoughnessTextureTransformRotation, metallicRoughnessTexcoord);
  vec4 ormTexel = texture(u_metallicRoughnessTexture, metallicRoughnessTexUv);
  float perceptualRoughness = ormTexel.g * get_roughnessFactor(materialSID, 0u);
  float metallic = ormTexel.b * get_metallicFactor(materialSID, 0u);
  metallic = clamp(metallic, 0.0, 1.0);
  perceptualRoughness = clamp(perceptualRoughness, c_MinRoughness, 1.0);

  // NdotV
  float NdotV = saturate(dot(normal_inWorld, viewDirection));

  AnisotropyProps anisotropyProps;
  #ifdef RN_USE_ANISOTROPY
    float anisotropy = get_anisotropyStrength(materialSID, 0u);
    vec2 anisotropyRotation = get_anisotropyRotation(materialSID, 0u);
    vec2 direction = anisotropyRotation;
    vec2 anisotropyTextureTransformScale = get_anisotropyTextureTransformScale(materialSID, 0u);
    vec2 anisotropyTextureTransformOffset = get_anisotropyTextureTransformOffset(materialSID, 0u);
    float anisotropyTextureTransformRotation = get_anisotropyTextureTransformRotation(materialSID, 0u);
    int anisotropyTexcoordIndex = get_anisotropyTexcoordIndex(materialSID, 0u);
    vec2 anisotropyTexcoord = getTexcoord(anisotropyTexcoordIndex);
    vec2 anisotropyTexUv = uvTransform(anisotropyTextureTransformScale, anisotropyTextureTransformOffset, anisotropyTextureTransformRotation, anisotropyTexcoord);
    vec3 anisotropyTex = texture(u_anisotropyTexture, anisotropyTexUv).rgb;
    direction = anisotropyTex.rg * 2.0 - vec2(1.0);
    direction = mat2(anisotropyRotation.x, anisotropyRotation.y, -anisotropyRotation.y, anisotropyRotation.x) * normalize(direction);
    anisotropy *= anisotropyTex.b;
    anisotropyProps.anisotropy = anisotropy;
    anisotropyProps.direction = direction;
  #else
    anisotropyProps.anisotropy = 0.0;
    anisotropyProps.direction = vec2(0.0, 0.0);
  #endif

  float ior = get_ior(materialSID, 0u);

    // Transmission
  #ifdef RN_USE_TRANSMISSION
    float transmissionFactor = get_transmissionFactor(materialSID, 0u);
    vec2 transmissionTextureTransformScale = get_transmissionTextureTransformScale(materialSID, 0u);
    vec2 transmissionTextureTransformOffset = get_transmissionTextureTransformOffset(materialSID, 0u);
    float transmissionTextureTransformRotation = get_transmissionTextureTransformRotation(materialSID, 0u);
    int transmissionTexcoordIndex = get_transmissionTexcoordIndex(materialSID, 0u);
    vec2 transmissionTexcoord = getTexcoord(transmissionTexcoordIndex);
    vec2 transmissionTexUv = uvTransform(transmissionTextureTransformScale, transmissionTextureTransformOffset, transmissionTextureTransformRotation, transmissionTexcoord);
    float transmissionTexture = texture(u_transmissionTexture, transmissionTexUv).r;
    float transmission = transmissionFactor * transmissionTexture;
    // alpha *= transmission;
  #else
    float transmission = 0.0;
  #endif // RN_USE_TRANSMISSION

  SpecularProps specularProps;
  #ifdef RN_USE_SPECULAR
    vec2 specularTextureTransformScale = get_specularTextureTransformScale(materialSID, 0u);
    vec2 specularTextureTransformOffset = get_specularTextureTransformOffset(materialSID, 0u);
    float specularTextureTransformRotation = get_specularTextureTransformRotation(materialSID, 0u);
    int specularTexcoordIndex = get_specularTexcoordIndex(materialSID, 0u);
    vec2 specularTexcoord = getTexcoord(specularTexcoordIndex);
    vec2 specularTexUv = uvTransform(specularTextureTransformScale, specularTextureTransformOffset, specularTextureTransformRotation, specularTexcoord);
    float specularTexture = texture(u_specularTexture, specularTexUv).a;
    float specularWeight = get_specularFactor(materialSID, 0u) * specularTexture;
    vec2 specularColorTextureTransformScale = get_specularColorTextureTransformScale(materialSID, 0u);
    vec2 specularColorTextureTransformOffset = get_specularColorTextureTransformOffset(materialSID, 0u);
    float specularColorTextureTransformRotation = get_specularColorTextureTransformRotation(materialSID, 0u);
    int specularColorTexcoordIndex = get_specularColorTexcoordIndex(materialSID, 0u);
    vec2 specularColorTexcoord = getTexcoord(specularColorTexcoordIndex);
    vec2 specularColorTexUv = uvTransform(specularColorTextureTransformScale, specularColorTextureTransformOffset, specularColorTextureTransformRotation, specularColorTexcoord);
    vec3 specularColorTexture = srgbToLinear(texture(u_specularColorTexture, specularColorTexUv).rgb);
    vec3 specularColor = get_specularColorFactor(materialSID, 0u) * specularColorTexture;
    specularProps.specularWeight = specularWeight;
    specularProps.specularColor = specularColor;
  #else
    specularProps.specularWeight = 1.0;
    specularProps.specularColor = vec3(1.0, 1.0, 1.0);
  #endif // RN_USE_SPECULAR

  // F0, F90
  float outsideIor = 1.0;
  vec3 dielectricF0 = vec3(sq((ior - outsideIor) / (ior + outsideIor)));
  dielectricF0 = min(dielectricF0 * specularProps.specularColor, vec3(1.0));
  vec3 dielectricF90 = vec3(specularProps.specularWeight);

  // Iridescence
  IridescenceProps iridescenceProps;
  #ifdef RN_USE_IRIDESCENCE
    float iridescenceFactor = get_iridescenceFactor(materialSID, 0u);
    vec2 iridescenceTextureTransformScale = get_iridescenceTextureTransformScale(materialSID, 0u);
    vec2 iridescenceTextureTransformOffset = get_iridescenceTextureTransformOffset(materialSID, 0u);
    float iridescenceTextureTransformRotation = get_iridescenceTextureTransformRotation(materialSID, 0u);
    int iridescenceTexcoordIndex = get_iridescenceTexcoordIndex(materialSID, 0u);
    vec2 iridescenceTexcoord = getTexcoord(iridescenceTexcoordIndex);
    vec2 iridescenceTexUv = uvTransform(iridescenceTextureTransformScale, iridescenceTextureTransformOffset, iridescenceTextureTransformRotation, iridescenceTexcoord);
    float iridescenceTexture = texture(u_iridescenceTexture, iridescenceTexUv).r;
    float iridescence = iridescenceFactor * iridescenceTexture;
    iridescenceProps.iridescence = iridescence;

    vec2 iridescenceThicknessTextureTransformScale = get_iridescenceThicknessTextureTransformScale(materialSID, 0u);
    vec2 iridescenceThicknessTextureTransformOffset = get_iridescenceThicknessTextureTransformOffset(materialSID, 0u);
    float iridescenceThicknessTextureTransformRotation = get_iridescenceThicknessTextureTransformRotation(materialSID, 0u);
    int iridescenceThicknessTexcoordIndex = get_iridescenceThicknessTexcoordIndex(materialSID, 0u);
    vec2 iridescenceThicknessTexcoord = getTexcoord(iridescenceThicknessTexcoordIndex);
    vec2 iridescenceThicknessTexUv = uvTransform(iridescenceThicknessTextureTransformScale, iridescenceThicknessTextureTransformOffset, iridescenceThicknessTextureTransformRotation, iridescenceThicknessTexcoord);
    float thicknessRatio = texture(u_iridescenceThicknessTexture, iridescenceThicknessTexUv).g;
    float iridescenceThicknessMinimum = get_iridescenceThicknessMinimum(materialSID, 0u);
    float iridescenceThicknessMaximum = get_iridescenceThicknessMaximum(materialSID, 0u);
    float iridescenceThickness = mix(iridescenceThicknessMinimum, iridescenceThicknessMaximum, thicknessRatio);

    float iridescenceIor = get_iridescenceIor(materialSID, 0u);
    iridescenceProps.iridescenceIor = iridescenceIor;
    iridescenceProps.iridescenceThickness = iridescenceThickness;
    if (iridescenceThickness == 0.0) {
      iridescenceProps.iridescence = 0.0;
    }
  #else
    iridescenceProps.iridescence = 0.0;
    iridescenceProps.iridescenceIor = 0.0;
    iridescenceProps.iridescenceThickness = 0.0;
  #endif // RN_USE_IRIDESCENCE

  ClearcoatProps clearcoatProps;
  #ifdef RN_USE_CLEARCOAT
    // Clearcoat
    float clearcoatFactor = get_clearcoatFactor(materialSID, 0u);
    vec2 clearcoatTextureTransformScale = get_clearcoatTextureTransformScale(materialSID, 0u);
    vec2 clearcoatTextureTransformOffset = get_clearcoatTextureTransformOffset(materialSID, 0u);
    float clearcoatTextureTransformRotation = get_clearcoatTextureTransformRotation(materialSID, 0u);
    int clearcoatTexcoordIndex = get_clearcoatTexcoordIndex(materialSID, 0u);
    vec2 clearcoatTexcoord = getTexcoord(clearcoatTexcoordIndex);
    vec2 clearcoatTexUv = uvTransform(clearcoatTextureTransformScale, clearcoatTextureTransformOffset, clearcoatTextureTransformRotation, clearcoatTexcoord);
    float clearcoatTexture = texture(u_clearcoatTexture, clearcoatTexUv).r;
    clearcoatProps.clearcoat = clearcoatFactor * clearcoatTexture;

    float clearcoatRoughnessFactor = get_clearcoatRoughnessFactor(materialSID, 0u);
    int clearcoatRoughnessTexcoordIndex = get_clearcoatRoughnessTexcoordIndex(materialSID, 0u);
    vec2 clearcoatRoughnessTexcoord = getTexcoord(clearcoatRoughnessTexcoordIndex);
    vec2 clearcoatRoughnessTextureTransformScale = get_clearcoatRoughnessTextureTransformScale(materialSID, 0u);
    vec2 clearcoatRoughnessTextureTransformOffset = get_clearcoatRoughnessTextureTransformOffset(materialSID, 0u);
    float clearcoatRoughnessTextureTransformRotation = get_clearcoatRoughnessTextureTransformRotation(materialSID, 0u);
    vec2 clearcoatRoughnessTexUv = uvTransform(clearcoatRoughnessTextureTransformScale, clearcoatRoughnessTextureTransformOffset, clearcoatRoughnessTextureTransformRotation, clearcoatRoughnessTexcoord);
    float textureRoughnessTexture = texture(u_clearcoatRoughnessTexture, clearcoatRoughnessTexUv).g;
    clearcoatProps.clearcoatRoughness = clearcoatRoughnessFactor * textureRoughnessTexture;

    int clearcoatNormalTexcoordIndex = get_clearcoatNormalTexcoordIndex(materialSID, 0u);
    vec2 clearcoatNormalTexcoord = getTexcoord(clearcoatNormalTexcoordIndex);
    vec2 clearcoatNormalTextureTransformScale = get_clearcoatNormalTextureTransformScale(materialSID, 0u);
    vec2 clearcoatNormalTextureTransformOffset = get_clearcoatNormalTextureTransformOffset(materialSID, 0u);
    float clearcoatNormalTextureTransformRotation = get_clearcoatNormalTextureTransformRotation(materialSID, 0u);
    vec2 clearcoatNormalTexUv = uvTransform(clearcoatNormalTextureTransformScale, clearcoatNormalTextureTransformOffset, clearcoatNormalTextureTransformRotation, clearcoatNormalTexcoord);
    vec3 textureNormal_tangent = texture(u_clearcoatNormalTexture, clearcoatNormalTexUv).xyz * vec3(2.0) - vec3(1.0);
    clearcoatProps.clearcoatNormal_inTangent = textureNormal_tangent;
  #else
    clearcoatProps.clearcoat = 0.0;
    clearcoatProps.clearcoatRoughness = 0.0;
    clearcoatProps.clearcoatNormal_inTangent = vec3(0.0, 0.0, 0.0);
  #endif // RN_USE_CLEARCOAT

  VolumeProps volumeProps;
  #ifdef RN_USE_VOLUME
    // Volume
    float thicknessFactor = get_thicknessFactor(materialSID, 0u);
    vec2 thicknessTextureTransformScale = get_thicknessTextureTransformScale(materialSID, 0u);
    vec2 thicknessTextureTransformOffset = get_thicknessTextureTransformOffset(materialSID, 0u);
    float thicknessTextureTransformRotation = get_thicknessTextureTransformRotation(materialSID, 0u);
    int thicknessTexcoordIndex = get_thicknessTexcoordIndex(materialSID, 0u);
    vec2 thicknessTexcoord = getTexcoord(thicknessTexcoordIndex);
    vec2 thicknessTexUv = uvTransform(thicknessTextureTransformScale, thicknessTextureTransformOffset, thicknessTextureTransformRotation, thicknessTexcoord);
    float thicknessTexture = texture(u_thicknessTexture, thicknessTexUv).g;
    volumeProps.attenuationDistance = get_attenuationDistance(materialSID, 0u);
    volumeProps.attenuationColor = get_attenuationColor(materialSID, 0u);
    volumeProps.thickness = thicknessFactor * thicknessTexture;
  #else
    volumeProps.thickness = 0.0;
    volumeProps.attenuationColor = vec3(1.0);
    volumeProps.attenuationDistance = 1e20;
  #endif // RN_USE_VOLUME

  SheenProps sheenProps;
  #ifdef RN_USE_SHEEN
    // Sheen
    vec3 sheenColorFactor = get_sheenColorFactor(materialSID, 0u);
    vec2 sheenColorTextureTransformScale = get_sheenColorTextureTransformScale(materialSID, 0u);
    vec2 sheenColorTextureTransformOffset = get_sheenColorTextureTransformOffset(materialSID, 0u);
    float sheenColorTextureTransformRotation = get_sheenColorTextureTransformRotation(materialSID, 0u);
    int sheenColorTexcoordIndex = get_sheenColorTexcoordIndex(materialSID, 0u);
    vec2 sheenColorTexcoord = getTexcoord(sheenColorTexcoordIndex);
    vec2 sheenColorTexUv = uvTransform(sheenColorTextureTransformScale, sheenColorTextureTransformOffset, sheenColorTextureTransformRotation, sheenColorTexcoord);
    vec3 sheenColorTexture = texture(u_sheenColorTexture, sheenColorTexUv).rgb;

    float sheenRoughnessFactor = get_sheenRoughnessFactor(materialSID, 0u);
    vec2 sheenRoughnessTextureTransformScale = get_sheenRoughnessTextureTransformScale(materialSID, 0u);
    vec2 sheenRoughnessTextureTransformOffset = get_sheenRoughnessTextureTransformOffset(materialSID, 0u);
    float sheenRoughnessTextureTransformRotation = get_sheenRoughnessTextureTransformRotation(materialSID, 0u);
    int sheenRoughnessTexcoordIndex = get_sheenRoughnessTexcoordIndex(materialSID, 0u);
    vec2 sheenRoughnessTexcoord = getTexcoord(sheenRoughnessTexcoordIndex);
    vec2 sheenRoughnessTexUv = uvTransform(sheenRoughnessTextureTransformScale, sheenRoughnessTextureTransformOffset, sheenRoughnessTextureTransformRotation, sheenRoughnessTexcoord);
    float sheenRoughnessTexture = texture(u_sheenRoughnessTexture, sheenRoughnessTexUv).a;

    sheenProps.sheenColor = sheenColorFactor * sheenColorTexture;
    sheenProps.sheenRoughness = clamp(sheenRoughnessFactor * sheenRoughnessTexture, 0.000001, 1.0);
  #else
    sheenProps.sheenColor = vec3(0.0);
    sheenProps.sheenRoughness = 0.000001;
  #endif // RN_USE_SHEEN

  DiffuseTransmissionProps diffuseTransmissionProps;
  #ifdef RN_USE_DIFFUSE_TRANSMISSION
    float diffuseTransmissionFactor = get_diffuseTransmissionFactor(materialSID, 0u);
    vec2 diffuseTransmissionTextureTransformScale = get_diffuseTransmissionTextureTransformScale(materialSID, 0u);
    vec2 diffuseTransmissionTextureTransformOffset = get_diffuseTransmissionTextureTransformOffset(materialSID, 0u);
    float diffuseTransmissionTextureTransformRotation = get_diffuseTransmissionTextureTransformRotation(materialSID, 0u);
    int diffuseTransmissionTexcoordIndex = get_diffuseTransmissionTexcoordIndex(materialSID, 0u);
    vec2 diffuseTransmissionTexcoord = getTexcoord(diffuseTransmissionTexcoordIndex);
    vec2 diffuseTransmissionTexUv = uvTransform(diffuseTransmissionTextureTransformScale, diffuseTransmissionTextureTransformOffset, diffuseTransmissionTextureTransformRotation, diffuseTransmissionTexcoord);
    float diffuseTransmissionTexture = texture(u_diffuseTransmissionTexture, diffuseTransmissionTexUv).a;
    diffuseTransmissionProps.diffuseTransmission = diffuseTransmissionFactor * diffuseTransmissionTexture;

    vec3 diffuseTransmissionColorFactor = get_diffuseTransmissionColorFactor(materialSID, 0u);
    vec2 diffuseTransmissionColorTextureTransformScale = get_diffuseTransmissionColorTextureTransformScale(materialSID, 0u);
    vec2 diffuseTransmissionColorTextureTransformOffset = get_diffuseTransmissionColorTextureTransformOffset(materialSID, 0u);
    float diffuseTransmissionColorTextureTransformRotation = get_diffuseTransmissionColorTextureTransformRotation(materialSID, 0u);
    int diffuseTransmissionColorTexcoordIndex = get_diffuseTransmissionColorTexcoordIndex(materialSID, 0u);
    vec2 diffuseTransmissionColorTexcoord = getTexcoord(diffuseTransmissionColorTexcoordIndex);
    vec2 diffuseTransmissionColorTexUv = uvTransform(diffuseTransmissionColorTextureTransformScale, diffuseTransmissionColorTextureTransformOffset, diffuseTransmissionColorTextureTransformRotation, diffuseTransmissionColorTexcoord);
    vec3 diffuseTransmissionColorTexture = texture(u_diffuseTransmissionColorTexture, diffuseTransmissionColorTexUv).rgb;
    diffuseTransmissionProps.diffuseTransmissionColor = diffuseTransmissionColorFactor * diffuseTransmissionColorTexture;

    diffuseTransmissionProps.diffuseTransmissionThickness = 1.0;
  #ifdef RN_USE_VOLUME
    mat4 worldMatrix = get_worldMatrix(v_instanceIds.x);
    diffuseTransmissionProps.diffuseTransmissionThickness = volumeProps.thickness * (length(worldMatrix[0].xyz) * length(worldMatrix[1].xyz) * length(worldMatrix[2].xyz)) / 3.0;
  #endif // RN_USE_VOLUME

  #else
    diffuseTransmissionProps.diffuseTransmission = 0.0;
    diffuseTransmissionProps.diffuseTransmissionColor = vec3(0.0);
    diffuseTransmissionProps.diffuseTransmissionThickness = 0.0;
  #endif // RN_USE_DIFFUSE_TRANSMISSION

#ifdef RN_USE_DISPERSION
  float dispersion = get_dispersion(materialSID, 0u);
#else
  float dispersion = 0.0;
#endif

  OcclusionProps occlusionProps;
#ifdef RN_USE_OCCLUSION_TEXTURE
  int occlusionTexcoordIndex = get_occlusionTexcoordIndex(materialSID, 0u);
  vec2 occlusionTexcoord = getTexcoord(occlusionTexcoordIndex);
  vec2 occlusionTextureTransformScale = get_occlusionTextureTransformScale(materialSID, 0u);
  vec2 occlusionTextureTransformOffset = get_occlusionTextureTransformOffset(materialSID, 0u);
  float occlusionTextureTransformRotation = get_occlusionTextureTransformRotation(materialSID, 0u);
  vec2 occlusionTexUv = uvTransform(occlusionTextureTransformScale, occlusionTextureTransformOffset, occlusionTextureTransformRotation, occlusionTexcoord);
  occlusionProps.occlusionTexture = texture(u_occlusionTexture, occlusionTexUv);
  occlusionProps.occlusionStrength = get_occlusionStrength(materialSID, 0u);
#else
  occlusionProps.occlusionTexture = vec4(1.0);
  occlusionProps.occlusionStrength = 1.0;
#endif

EmissiveProps emissiveProps;
vec3 emissiveFactor = get_emissiveFactor(materialSID, 0u);
#ifdef RN_USE_EMISSIVE_TEXTURE
  int emissiveTexcoordIndex = get_emissiveTexcoordIndex(materialSID, 0u);
  vec2 emissiveTexcoord = getTexcoord(emissiveTexcoordIndex);
  vec2 emissiveTextureTransformScale = get_emissiveTextureTransformScale(materialSID, 0u);
  vec2 emissiveTextureTransformOffset = get_emissiveTextureTransformOffset(materialSID, 0u);
  float emissiveTextureTransformRotation = get_emissiveTextureTransformRotation(materialSID, 0u);
  vec2 emissiveTexUv = uvTransform(emissiveTextureTransformScale, emissiveTextureTransformOffset, emissiveTextureTransformRotation, emissiveTexcoord);
  vec3 emissive = emissiveFactor * srgbToLinear(texture(u_emissiveTexture, emissiveTexUv).xyz);
#else
  vec3 emissive = emissiveFactor;
#endif
  emissiveProps.emissive = emissive;
#ifdef RN_USE_EMISSIVE_STRENGTH
  float emissiveStrength = get_emissiveStrength(materialSID, 0u);
  emissiveProps.emissiveStrength = emissiveStrength;
#else
  emissiveProps.emissiveStrength = 1.0;
#endif // RN_USE_EMISSIVE_STRENGTH

  rt0 = vec4(0.0, 0.0, 0.0, baseColor.a);

  pbrShader(
    v_position_inWorld, normal_inWorld, geomNormal_inWorld, TBN,
    baseColor, metallic, perceptualRoughness,
    occlusionProps, emissiveProps,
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
    rt0);
#else
  rt0 = baseColor;
#endif // RN_IS_LIGHTING

  bool isOutputHDR = get_isOutputHDR(materialSID, 0u);
  if(isOutputHDR){

    return;
  }


  // Wireframe
  /* shaderity: @{wireframe} */

  /* shaderity: @{outputSrgb} */

rt0.rgb = rt0.rgb * rt0.a; // alpha premultiplied
rt1 = rt0;
rt2 = rt0;
rt3 = rt0;


}
`,r="fragment",i=!0,a={code:o,shaderStage:r,isFragmentShader:i};export{o as code,a as default,i as isFragmentShader,r as shaderStage};
