var t=`/* shaderity: @{definitions} */
/* shaderity: @{vertexOutput} */
/* shaderity: @{prerequisites} */

/* shaderity: @{getters} */
/* shaderity: @{matricesGetters} */

// #param envHdriFormat: i32; // initialValue=0, min=0, max=5, valueStep=1
// #param envRotation: f32; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
// #param diffuseColorFactor: vec4<f32>; // initialValue=(1,1,1,1), min=0, max=1, valueStep=0.001
@group(1) @binding(1) var colorEnvTexture: texture_cube<f32>; // initialValue=black
@group(2) @binding(1) var colorEnvSampler: sampler;
// #param makeOutputSrgb: bool; // initialValue=1, min=0, max=1, valueStep=1
// #param inverseEnvironment: bool; // initialValue=false, min=0, max=1, valueStep=1

@fragment
fn main(
  input: VertexOutput,
) -> @location(0) vec4<f32> {
/* shaderity: @{mainPrerequisites} */

  let viewMatrix = get_viewMatrix(cameraSID);
  let projectionMatrix = get_projectionMatrix(cameraSID);

  // Rebuild the world-space view direction for this pixel. The background has no
  // geometry and no depth, so it must not depend on the camera's near / far planes.
  var ndc = (input.texcoord_0 - 0.5) * 2.0;
  ndc.y = -ndc.y; // WebGPU texture space has y pointing down

  var viewDir: vec3f;
  if (abs(projectionMatrix[3][3] - 1.0) < 1e-6) {
    // Orthographic camera: all rays share the view direction.
    viewDir = vec3f(0.0, 0.0, -1.0);
  } else {
    // Perspective camera: recover the view-space ray at the near plane from the
    // projection matrix, which is independent of the near / far distances. Each
    // WebXR eye has an off-center (asymmetric) frustum encoded in the third column,
    // so add that offset back before dividing by the scale terms.
    viewDir = normalize(vec3f(
      (ndc.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
      (ndc.y + projectionMatrix[2][1]) / projectionMatrix[1][1],
      -1.0
    ));
  }

  // The upper-left 3x3 of the view matrix is a rotation, so its transpose maps
  // a view-space direction to world space without a full matrix inverse.
  let invViewRot = mat3x3<f32>(
    viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0],
    viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1],
    viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]
  );
  let dirWorld = normalize(invViewRot * viewDir);

  // Apply the same environment rotation as the environment sphere shader.
  let envRotation: f32 = get_envRotation(materialSID, 0u);
  let rot = envRotation;
  let rotEnvMatrix = mat3x3<f32>(cos(rot), 0.0, -sin(rot), 0.0, 1.0, 0.0, sin(rot), 0.0, cos(rot));
  var envDir = normalize(rotEnvMatrix * dirWorld);

  if (get_inverseEnvironment(materialSID, 0)) {
    envDir.x *= -1.0;
  }

  let diffuseColorFactor = get_diffuseColorFactor(materialSID, 0u);
  let diffuseTexel = textureSampleLevel(colorEnvTexture, colorEnvSampler, envDir, 0.0);
  var textureColor: vec3f;
  let envHdriFormat: i32 = get_envHdriFormat(materialSID, 0);
  if (envHdriFormat == 0) { // LDR_SRGB
    textureColor = srgbToLinear(diffuseTexel.rgb);
  } else if (envHdriFormat == 3) { // RGBE
    textureColor = diffuseTexel.rgb * pow(2.0, diffuseTexel.a*255.0-128.0);
  } else {
    textureColor = diffuseTexel.rgb;
  }

  var rt0 = vec4f(diffuseColorFactor.rgb * textureColor, diffuseColorFactor.a);

  /* shaderity: @{outputSrgb} */

  return rt0;

}
`,r="fragment",i=!0,a={code:t,shaderStage:r,isFragmentShader:i};export{t as code,a as default,i as isFragmentShader,r as shaderStage};
