var t=`#ifdef RN_IS_MORPHING
uniform int u_currentPrimitiveIdx; // initialValue=0, isInternalSetting=true, soloDatum=false, needUniformInDataTextureMode=true, min=0, max=1024, valueStep=1
#endif
`,i="fragment",a=!0,r={code:t,shaderStage:i,isFragmentShader:a};export{t as code,r as default,a as isFragmentShader,i as shaderStage};
