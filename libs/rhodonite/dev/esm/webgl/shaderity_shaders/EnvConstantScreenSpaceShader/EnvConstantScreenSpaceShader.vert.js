var t=`/* shaderity: @{enableVertexExtensions} */
/* shaderity: @{glslPrecision} */

/* shaderity: @{definitions} */

#ifdef WEBGL2_MULTI_VIEW
  // The background is drawn into the multiview framebuffer, whose color attachment covers
  // both eye layers. Without this declaration the program is not a multiview program and
  // the draw leaves the background black.
  layout(num_views=2) in;
#endif

/* shaderity: @{vertexInOut} */

/* shaderity: @{prerequisites} */

/* shaderity: @{getters} */

/* shaderity: @{matricesGetters} */

void main()
{

/* shaderity: @{mainPrerequisites} */
/* shaderity: @{fullscreen} */

#ifdef WEBGL2_MULTI_VIEW
  // One multiview draw writes both eye layers. The fragment shader can not read
  // gl_ViewID_OVR, so pass the eye index down with the other varyings.
  v_displayIdx = float(gl_ViewID_OVR);
#endif

}
`,i="vertex",r=!1,a={code:t,shaderStage:i,isFragmentShader:r};export{t as code,a as default,r as isFragmentShader,i as shaderStage};
