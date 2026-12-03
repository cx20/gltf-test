var t=`/* shaderity: @{definitions} */
/* shaderity: @{vertexOutput} */
/* shaderity: @{prerequisites} */

/* shaderity: @{getters} */

@group(1) @binding(1) var baseColorTexture: texture_2d<f32>; // initialValue=white
@group(2) @binding(1) var baseColorSampler: sampler;

// #param cubeMapFaceId: i32; // initialValue=0, min=0, max=5, valueStep=1, isHiddenInEditor=true

fn dirToPanoramaUV(dir: vec3f) -> vec2f
{
	return vec2f(
		0.5f + 0.5f * atan2(dir.z, dir.x) / M_PI,
		1.f - acos(dir.y) / M_PI);
}

fn uvToDirection(faceId: i32, uv: vec2f) -> vec3f
{
	if (faceId == 0) {
		return vec3f(1.f, uv.y, -uv.x);
  } else if(faceId == 1) {
		return vec3f(-1.f, uv.y, uv.x);
  } else if(faceId == 2) {
		return vec3f(uv.x, -1.f, uv.y);
  } else if(faceId == 3) {
		return vec3f(uv.x, 1.f, -uv.y);
  } else if(faceId == 4) {
		return vec3f(uv.x, uv.y, 1.f);
  } else {
    return vec3f(-uv.x, uv.y, -1.f);
  }
}

// learned a lot from https://github.com/KhronosGroup/glTF-Sample-Viewer
@fragment
fn main (
  input: VertexOutput,
) -> @location(0) vec4<f32> {
/* shaderity: @{mainPrerequisites} */

	let uv: vec2f = input.texcoord_0 * 2.0 - 1.0;
	let direction: vec3f = normalize(uvToDirection(get_cubeMapFaceId(materialSID, 0), uv));
  let panoramaUv: vec2f = dirToPanoramaUV(direction);
	let rt0: vec4f = vec4f(textureSampleLevel(baseColorTexture, baseColorSampler, panoramaUv, 0.0).rgb, 1.0);
  return rt0;
}
`,r="fragment",a=!0,i={code:t,shaderStage:r,isFragmentShader:a};export{t as code,i as default,a as isFragmentShader,r as shaderStage};
