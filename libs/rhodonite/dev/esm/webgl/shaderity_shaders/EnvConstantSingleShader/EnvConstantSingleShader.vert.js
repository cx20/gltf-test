var i=`
/* shaderity: @{enableVertexExtensions} */
/* shaderity: @{glslPrecision} */

/* shaderity: @{definitions} */

#ifdef WEBGL2_MULTI_VIEW
  layout(num_views=2) in;
#endif

/* shaderity: @{vertexInOut} */

uniform bool u_enableViewMatrix; // initialValue=true, min=0, max=1, valueStep=1

/* shaderity: @{prerequisites} */

/* shaderity: @{getters} */

/* shaderity: @{matricesGetters} */

void main(){
/* shaderity: @{mainPrerequisites} */

  mat4 worldMatrix = get_worldMatrix(uint(a_instanceIds.x));
  mat4 viewMatrix = get_viewMatrix(cameraSID);
  mat4 projectionMatrix = get_projectionMatrix(cameraSID);

  if (get_enableViewMatrix(materialSID, 0u)) {
    mat4 rotateMatrix = viewMatrix;
    rotateMatrix[3][0] = 0.0;
    rotateMatrix[3][1] = 0.0;
    rotateMatrix[3][2] = 0.0;
    gl_Position = projectionMatrix * rotateMatrix * worldMatrix * a_position;
  } else {
    gl_Position = projectionMatrix * worldMatrix * a_position;
  }

  mat3 normalMatrix = get_normalMatrix(uint(a_instanceIds.x));
  v_normal_inWorld = normalMatrix * a_normal;

  v_color = a_color;
  v_position_inWorld = (worldMatrix * a_position);
  v_texcoord_0 = a_texcoord_0;

}
`,a="vertex",e=!1,r={code:i,shaderStage:a,isFragmentShader:e};export{i as code,r as default,e as isFragmentShader,a as shaderStage};
