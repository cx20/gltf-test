var o=`

/* shaderity: @{glslPrecision} */

/* shaderity: @{definitions} */

/* shaderity: @{prerequisites} */

/* shaderity: @{vertexIn} */

uniform int u_envHdriFormat; // initialValue=0, min=0, max=5, valueStep=1
uniform float u_envRotation; // initialValue=0, min=-6.2832, max=6.2832, valueStep=0.001
uniform vec4 u_diffuseColorFactor; // initialValue=(1,1,1,1), min=0, max=1, valueStep=0.001
uniform samplerCube u_colorEnvTexture; // initialValue=(1,black)
uniform bool u_makeOutputSrgb; // initialValue=true, min=0, max=1, valueStep=1
uniform bool u_inverseEnvironment; // initialValue=false, min=0, max=1, valueStep=1

/* shaderity: @{renderTargetBegin} */

/* shaderity: @{getters} */

void main() {
/* shaderity: @{mainPrerequisites} */

  // diffuseColor
  vec4 diffuseColor = vec4(1.0, 1.0, 1.0, 1.0);
  vec4 diffuseColorFactor = get_diffuseColorFactor(materialSID, 0u);
  if (v_color != diffuseColor && diffuseColorFactor != diffuseColor) {
    diffuseColor = v_color * diffuseColorFactor;
  } else if (v_color == diffuseColor) {
    diffuseColor = diffuseColorFactor;
  } else if (diffuseColorFactor == diffuseColor) {
    diffuseColor = v_color;
  } else {
    diffuseColor = vec4(1.0, 1.0, 1.0, 1.0);
  }

  // diffuseColorTexture

  // adapt OpenGL (RenderMan) CubeMap convention
  float envRotation = get_envRotation(materialSID, 0u);
  float rot = envRotation;
  mat3 rotEnvMatrix = mat3(cos(rot), 0.0, -sin(rot), 0.0, 1.0, 0.0, sin(rot), 0.0, cos(rot));
  vec3 envNormal = normalize(rotEnvMatrix * v_position_inWorld.xyz);

  if (get_inverseEnvironment(materialSID, 0u)) {
    envNormal.x *= -1.0;
  }

  vec4 diffuseTexel = texture(u_colorEnvTexture, envNormal);
  vec3 textureColor;
  int EnvHdriFormat = get_envHdriFormat(materialSID, 0u);
  if (EnvHdriFormat == 0) { // LDR_SRGB
    textureColor = srgbToLinear(diffuseTexel.rgb);
  } else if (EnvHdriFormat == 3) { // RGBE
    textureColor = diffuseTexel.rgb * pow(2.0, diffuseTexel.a*255.0-128.0);
  } else {
    textureColor = diffuseTexel.rgb;
  }
  diffuseColor.rgb *= textureColor;

  rt0 = vec4(diffuseColor.rgb, diffuseColor.a);

  /* shaderity: @{outputSrgb} */


}
`,r="fragment",i=!0,t={code:o,shaderStage:r,isFragmentShader:i};export{o as code,t as default,i as isFragmentShader,r as shaderStage};
