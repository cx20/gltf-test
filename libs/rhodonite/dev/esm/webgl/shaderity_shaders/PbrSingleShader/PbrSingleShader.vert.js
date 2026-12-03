var e=`
/* shaderity: @{enableVertexExtensions} */
/* shaderity: @{glslPrecision} */

/* shaderity: @{definitions} */

#ifdef WEBGL2_MULTI_VIEW
  layout(num_views=2) in;
#endif

/* shaderity: @{vertexInOut} */

uniform float u_pointSize; // initialValue=30, soloDatum=true, min=0, max=100, valueStep=0.1
uniform vec3 u_pointDistanceAttenuation; // initialValue=(0.0, 0.1, 0.01), soloDatum=true, min=0, max=1, valueStep=0.001

#ifdef RN_USE_SHADOW_MAPPING
  uniform int u_lightIndex; // initialValue=0, min=0, max=1023, valueStep=1, isHiddenInEditor=true
#endif

#ifdef RN_IS_MORPHING
uniform int u_currentPrimitiveIdx; // initialValue=0, isInternalSetting=true, soloDatum=false, needUniformInDataTextureMode=true, min=0, max=1024, valueStep=1
#endif


/* shaderity: @{prerequisites} */

/* shaderity: @{getters} */

/* shaderity: @{matricesGetters} */

/* shaderity: @{processGeometry} */

void main()
{

/* shaderity: @{mainPrerequisites} */

  mat4 worldMatrix = get_worldMatrix(uint(a_instanceIds.x));
  mat4 viewMatrix = get_viewMatrix(cameraSID);
  mat4 projectionMatrix = get_projectionMatrix(cameraSID);
  mat3 normalMatrix = get_normalMatrix(uint(a_instanceIds.x));
  bool isBillboard = get_isBillboard(uint(a_instanceIds.x));

  v_color = a_color;

  bool isSkinning = false;

  isSkinning = processGeometry(
    worldMatrix,
    normalMatrix,
    viewMatrix,
    a_position,
    a_normal,
    uvec4(a_joint),
    a_weight,
    isBillboard,
    normalMatrix,
    v_position_inWorld,
    v_normal_inWorld
  );

  gl_Position = projectionMatrix * viewMatrix * v_position_inWorld;

  v_texcoord_0 = a_texcoord_0;
  v_texcoord_1 = a_texcoord_1;
  v_texcoord_2 = a_texcoord_2;

  #ifdef RN_USE_TANGENT
    v_tangent_inWorld = vec3(worldMatrix * vec4(a_tangent.xyz, 0.0));
    v_bitangent_inWorld = cross(v_normal_inWorld, v_tangent_inWorld) * a_tangent.w;
  #endif
  v_baryCentricCoord = a_baryCentricCoord.xyz;

  v_instanceIds = a_instanceIds;

#ifdef WEBGL2_MULTI_VIEW
  v_displayIdx = float(gl_ViewID_OVR);
#endif

  bool visibility = get_isVisible(uint(a_instanceIds.x));
  if (!visibility)
  {
    gl_Position = vec4(0.0);
  }



}
`,t="vertex",a=!1,r={code:e,shaderStage:t,isFragmentShader:a};export{e as code,r as default,a as isFragmentShader,t as shaderStage};
