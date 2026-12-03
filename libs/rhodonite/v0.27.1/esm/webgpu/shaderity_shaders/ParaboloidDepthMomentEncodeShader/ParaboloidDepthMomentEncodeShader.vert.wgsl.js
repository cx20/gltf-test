var t=`/* shaderity: @{definitions} */
/* shaderity: @{vertexOutput} */
/* shaderity: @{prerequisites} */

/* shaderity: @{getters} */
/* shaderity: @{matricesGetters} */
/* shaderity: @{processGeometry} */

// #param frontHemisphere: bool; // initialValue=true, min=0, max=1, valueStep=1, isHiddenInEditor=true
// #param lightIndex: u32; // initialValue=0, min=0, max=1023, valueStep=1, isHiddenInEditor=true
// #param farPlane: f32; // initialValue=1000.0, min=0, max=10000, valueStep=1, isHiddenInEditor=true

@vertex
fn main(
/* shaderity: @{vertexInput} */
) -> VertexOutput {
/* shaderity: @{mainPrerequisites} */
  var output : VertexOutput;

  let instanceId = u32(instanceIds.x);
  let visibility: bool = get_isVisible(instanceId);
  if (!visibility)
  {
    output.position = vec4(2.0, 2.0, 2.0, 1.0);
    return output;
  }

#ifdef RN_USE_NORMAL
#else
  let normal = vec3<f32>(0.0, 0.0, 0.0);
#endif

#ifdef RN_USE_JOINTS_0
  let joint = joints_0;
#else
  let joint = vec4<u32>(0, 0, 0, 0);
#endif
#ifdef RN_USE_WEIGHTS_0
  let weight = weights_0;
#else
  let weight = vec4<f32>(0.0, 0.0, 0.0, 0.0);
#endif
#ifdef RN_USE_BARY_CENTRIC_COORD
#else
  let baryCentricCoord = vec4<f32>(0.0, 0.0, 0.0, 0.0);
#endif

  let worldMatrix = get_worldMatrix(u32(instanceIds.x));
  var normalMatrix = get_normalMatrix(instanceId);
  let isBillboard = get_isBillboard(instanceId);
  let viewMatrix = get_viewMatrix(cameraSID);
  let skeletalComponentSID = i32(instanceIds.y);
  let blendShapeComponentSID = u32(instanceIds.z);

  var position_inWorld = vec4<f32>(0.0, 0.0, 0.0, 1.0);
  var normal_inWorld = vec3<f32>(0.0, 0.0, 0.0);
  let isSkinning = processGeometry(
    worldMatrix,
    normalMatrix,
    viewMatrix,
    position,
    normal,
    joint,
    weight,
    isBillboard,
    &normalMatrix,
    &position_inWorld,
    &normal_inWorld
  );

  output.position_inWorld = position_inWorld;
  let lightIndex = get_lightIndex(materialSID, 0);
  let lightPosition: vec3<f32> = get_lightPosition(lightIndex);
  var L: vec3<f32> = output.position_inWorld.xyz - lightPosition;
  let dist: f32 = length(L);
  L = normalize(L);

  let frontHemisphere: bool = get_frontHemisphere(materialSID, 0);
  let signHemisphere: f32 = select(-1.0, 1.0, frontHemisphere);
  let denom: f32 = 1.0 + signHemisphere * L.z;

  let uv: vec2<f32> = L.xy / denom;

  if (abs(denom) < 1e-6) {
    output.position = vec4(0.0, 0.0, -1000000.0, 1.0);
    return output;
  }
  // if ((u_frontHemisphere && L.z < 0.0) ||
  //      (!u_frontHemisphere && L.z > 0.0))
  // {
  //   gl_Position = vec4(0.0, 0.0, -1000000.0, 1.0);
  //   return;
  // }

  let farPlane: f32 = get_farPlane(materialSID, 0);
  output.position = vec4(uv, dist / farPlane, 1.0);
  output.color_0= vec4(uv, dist / farPlane, signHemisphere * L.z);

  return output;
}
`,i="vertex",r=!1,o={code:t,shaderStage:i,isFragmentShader:r};export{t as code,o as default,r as isFragmentShader,i as shaderStage};
