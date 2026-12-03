var r=`/* shaderity: @{glslPrecision} */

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

/* shaderity: @{matricesGetters} */

void main() {
/* shaderity: @{mainPrerequisites} */

#ifdef WEBGL2_MULTI_VIEW
  // In multiview one pass draws both eye layers, so each layer has to read its own camera.
  cameraSID += uint(v_displayIdx);
#endif

  mat4 viewMatrix = get_viewMatrix(cameraSID);
  mat4 projectionMatrix = get_projectionMatrix(cameraSID);

  // Rebuild the world-space view direction for this pixel. The background has no
  // geometry and no depth, so it must not depend on the camera's near / far planes.
  vec2 ndc = v_texcoord_0 * 2.0 - 1.0;

  vec3 viewDir;
  if (abs(projectionMatrix[3][3] - 1.0) < 1e-6) {
    // Orthographic camera: all rays share the view direction.
    viewDir = vec3(0.0, 0.0, -1.0);
  } else {
    // Perspective camera: recover the view-space ray at the near plane from the
    // projection matrix, which is independent of the near / far distances. Each
    // WebXR eye has an off-center (asymmetric) frustum encoded in the third column,
    // so add that offset back before dividing by the scale terms.
    viewDir = normalize(vec3(
      (ndc.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
      (ndc.y + projectionMatrix[2][1]) / projectionMatrix[1][1],
      -1.0
    ));
  }

  // The upper-left 3x3 of the view matrix is a rotation, so its transpose maps
  // a view-space direction to world space without a full matrix inverse.
  vec3 dirWorld = normalize(transpose(mat3(viewMatrix)) * viewDir);

  // Apply the same environment rotation as the environment sphere shader.
  float envRotation = get_envRotation(materialSID, 0u);
  float rot = envRotation;
  mat3 rotEnvMatrix = mat3(cos(rot), 0.0, -sin(rot), 0.0, 1.0, 0.0, sin(rot), 0.0, cos(rot));
  vec3 envDir = normalize(rotEnvMatrix * dirWorld);

  if (get_inverseEnvironment(materialSID, 0u)) {
    envDir.x *= -1.0;
  }

  vec4 diffuseColorFactor = get_diffuseColorFactor(materialSID, 0u);
  vec4 diffuseTexel = texture(u_colorEnvTexture, envDir);
  vec3 textureColor;
  int envHdriFormat = get_envHdriFormat(materialSID, 0u);
  if (envHdriFormat == 0) { // LDR_SRGB
    textureColor = srgbToLinear(diffuseTexel.rgb);
  } else if (envHdriFormat == 3) { // RGBE
    textureColor = diffuseTexel.rgb * pow(2.0, diffuseTexel.a*255.0-128.0);
  } else {
    textureColor = diffuseTexel.rgb;
  }

  rt0 = vec4(diffuseColorFactor.rgb * textureColor, diffuseColorFactor.a);

  /* shaderity: @{outputSrgb} */

}
`,t="fragment",i=!0,a={code:r,shaderStage:t,isFragmentShader:i};export{r as code,a as default,i as isFragmentShader,t as shaderStage};
