var t=`

/* shaderity: @{glslPrecision} */

/* shaderity: @{definitions} */

/* shaderity: @{prerequisites} */

/* shaderity: @{vertexIn} */

uniform sampler2D u_baseColorTexture; // initialValue=(1,white)
uniform int u_cubeMapFaceId; // initialValue=0, min=0, max=5, valueStep=1, isHiddenInEditor=true

/* shaderity: @{renderTargetBegin} */

/* shaderity: @{getters} */

vec2 dirToPanoramaUV(vec3 dir)
{
	return vec2(
		0.5f + 0.5f * atan(dir.z, dir.x) / M_PI,
		1.f - acos(dir.y) / M_PI);
}

vec3 uvToDirection(int faceId, vec2 uv)
{
	if(faceId == 0)
		return vec3(1.f, uv.y, -uv.x);
	else if(faceId == 1)
		return vec3(-1.f, uv.y, uv.x);
	else if(faceId == 2)
		return vec3(+uv.x, -1.f, +uv.y);
	else if(faceId == 3)
		return vec3(+uv.x, 1.f, -uv.y);
	else if(faceId == 4)
		return vec3(+uv.x, uv.y, 1.f);
	else
    return vec3(-uv.x, +uv.y, -1.f);
}

// learned a lot from https://github.com/KhronosGroup/glTF-Sample-Viewer
void main ()
{
/* shaderity: @{mainPrerequisites} */

	vec2 uv = v_texcoord_0 * 2.0 - 1.0;
	vec3 direction = normalize(uvToDirection(get_cubeMapFaceId(materialSID, 0u), uv));
	vec2 panoramaUv = dirToPanoramaUV(direction);
	rt0 = vec4(texture(u_baseColorTexture, panoramaUv).rgb, 1.0);


}
`,r="fragment",i=!0,a={code:t,shaderStage:r,isFragmentShader:i};export{t as code,a as default,i as isFragmentShader,r as shaderStage};
