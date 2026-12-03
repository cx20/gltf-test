var r=`/* shaderity: @{definitions} */
/* shaderity: @{vertexOutput} */
/* shaderity: @{prerequisites} */

/* shaderity: @{getters} */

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

  var diffuseColor = vec4<f32>(1, 1, 1, 1);
#ifdef RN_USE_COLOR_0
  diffuseColor = input.color_0;
#endif
  let diffuseColorFactor = get_diffuseColorFactor(materialSID, 0u);
  diffuseColor *= diffuseColorFactor;

  let envRotation: f32 = get_envRotation(materialSID, 0u);
  let rot = envRotation;
  let rotEnvMatrix = mat3x3<f32>(cos(rot), 0.0, -sin(rot), 0.0, 1.0, 0.0, sin(rot), 0.0, cos(rot));
  var envNormal: vec3f = normalize(rotEnvMatrix * input.position_inWorld.xyz);

  if (get_inverseEnvironment(materialSID, 0)) {
    envNormal.x *= -1.0;
  }

  let diffuseTexel = textureSampleLevel(colorEnvTexture, colorEnvSampler, envNormal, 0.0);
  var textureColor: vec3f;
  let EnvHdriFormat: i32 = get_envHdriFormat(materialSID, 0);
  if (EnvHdriFormat == 0) { // LDR_SRGB
    textureColor = srgbToLinear(diffuseTexel.rgb);
  } else if (EnvHdriFormat == 3) { // RGBE
    textureColor = diffuseTexel.rgb * pow(2.0, diffuseTexel.a*255.0-128.0);
  } else {
    textureColor = diffuseTexel.rgb;
  }
  diffuseColor *= vec4f(textureColor, 1.0);

  var rt0 = diffuseColor;

  /* shaderity: @{outputSrgb} */

  return rt0;
}
`,t="fragment",i=!0,a={code:r,shaderStage:t,isFragmentShader:i};export{r as code,a as default,i as isFragmentShader,t as shaderStage};
