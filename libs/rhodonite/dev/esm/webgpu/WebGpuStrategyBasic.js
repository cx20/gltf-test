import{AnimationComponent as E}from"../foundation/components/Animation/AnimationComponent.js";import{BlendShapeComponent as b}from"../foundation/components/BlendShape/BlendShapeComponent.js";import{CameraComponent as $}from"../foundation/components/Camera/CameraComponent.js";import{_getCameraControllerUpdateCount as T}from"../foundation/components/CameraController/CameraControllerUpdateCount.js";import{LightComponent as V}from"../foundation/components/Light/LightComponent.js";import{MeshComponent as W}from"../foundation/components/Mesh/MeshComponent.js";import{SceneGraphComponent as U}from"../foundation/components/SceneGraph/SceneGraphComponent.js";import{TransformComponent as D}from"../foundation/components/Transform/TransformComponent.js";import{Component as M}from"../foundation/core/Component.js";import{AlphaMode as N}from"../foundation/definitions/AlphaMode.js";import{BufferUse as C}from"../foundation/definitions/BufferUse.js";import{ComponentType as I}from"../foundation/definitions/ComponentType.js";import{CompositionType as n}from"../foundation/definitions/CompositionType.js";import{ShaderType as O}from"../foundation/definitions/ShaderType.js";import{VertexAttribute as L}from"../foundation/definitions/VertexAttribute.js";import{Primitive as B}from"../foundation/geometry/Primitive.js";import{getTextureAndSamplerNames as w}from"../foundation/helpers/ShaderHelper.js";import{Logger as G}from"../foundation/misc/Logger.js";import{CGAPIResourceRepository as d}from"../foundation/renderer/CGAPIResourceRepository.js";import{isSkipDrawing as F}from"../foundation/renderer/RenderingCommonMethods.js";import{WebGpuLightClusterBuilder as z}from"./WebGpuLightClusterBuilder.js";var k=class g{constructor(t){this.IB=d.InvalidCGAPIResourceUid;this.SB=d.InvalidCGAPIResourceUid;this.VI=!0;this.XI=-1;this.YI=-1;this.or=-1;this.ZI=-1;this.OB=-1;this.nr=-1;this.qI=-1;this.hC=-1;this.sr=-1;this.HI=-1;this.jI=-1;this.JI=-1;this.LI=-1;this.QI=-1;this.gI=-1;this.yI=-1;this._B=-1;this.HS=-1;this.i=t}static init(t){return new g(t)}static getVertexShaderMethodDefinitions_storageBuffer(t,e){let r="";return M.getMemberInfo(t).forEach((s,o)=>{s.forEach((l,p)=>{var f;if(l.shaderType!==e&&l.shaderType!==O.VertexAndPixelShader)return;let h=(f=M.getComponentCountPerBufferView(t).get(o))!=null?f:1;n.isArray(l.compositionType)?a(l,o,p,h):c(l,o,p,h)})}),r;function a(s,o,l,p){var R,A;let h="",f="";switch(s.compositionType){case n.Vec4Array:h="vec4<f32>",f="fetchVec4";break;case n.Mat4Array:h="mat4x4<f32>",f="fetchMat4";break;case n.Mat4x3Array:h="mat4x3<f32>",f="fetchMat4x3";break;default:throw new Error(`Unsupported composition type: ${s.compositionType.str}`)}let m=s.compositionType.getVec4SizeOfProperty();if(s.isVariableLength===!0){let P=M._variableLengthLocationRadix;r+=`
  fn get_${l}(instanceId: u32, idxOfArray: u32) -> ${h} {
    let location = get_${M._getVariableLengthLocationMemberName(l)}(instanceId);
    let index: u32 = u32(location.x) * ${P}u + u32(location.y) + ${m}u * idxOfArray;
    let value = ${f}(index);
    return value;
  }
  `;return}let y=M.getLocationOffsetOfMemberOfComponent(t,o,l),u=`let arrayLength: u32 = ${(A=(R=M.getArrayLengthOfMember(t).get(o))==null?void 0:R.get(l))!=null?A:0}u;`,x=`rnIndices_${l}`,_=`${x}[instanceIdOfBufferViews] + instanceIdInBufferView * ${m}u * arrayLength + ${m}u * idxOfArray;`,S="";s.convertToBool&&(S="if (value > 0.5) { return true; } else { return false; }"),r+=`
  const ${x}: array<u32, ${y.length}> = array<u32, ${y.length}>(${y.map(P=>`${P}u`).join(", ")});
  fn get_${l}(instanceId: u32, idxOfArray: u32) -> ${s.convertToBool?"bool":h} {
    let instanceIdOfBufferViews = instanceId / ${p};
    let instanceIdInBufferView = instanceId % ${p};
    ${u}
    let index: u32 = ${_};
    let value = ${f}(index);
    ${s.convertToBool?S:"return value;"}
  }
  `}function c(s,o,l,p){let h="",f="";switch(s.compositionType){case n.Mat4:h="mat4x4<f32>",f="fetchMat4";break;case n.Mat3:h="mat3x3<f32>",f="fetchMat3No16BytesAligned";break;case n.Vec4:h="vec4<f32>",f="fetchVec4";break;case n.Vec3:h="vec3<f32>",f="fetchVec3No16BytesAligned";break;case n.Scalar:h="f32",f="fetchScalarNo16BytesAligned";break;default:throw new Error(`Unsupported composition type: ${s.compositionType.str}`)}let m=M.getLocationOffsetOfMemberOfComponent(t,o,l),y=`rnIndices_${l}`,v="";switch(s.compositionType){case n.Mat4:v=`${y}[instanceIdOfBufferViews] + 4u * instanceIdInBufferView;`;break;case n.Mat3:v=`${y}[instanceIdOfBufferViews] * 4u + 9u * instanceIdInBufferView;`;break;case n.Vec4:v=`${y}[instanceIdOfBufferViews] + 1u * instanceIdInBufferView;`;break;case n.Vec3:v=`${y}[instanceIdOfBufferViews] * 4u + 3u * instanceIdInBufferView;`;break;case n.Scalar:v=`${y}[instanceIdOfBufferViews] * 4u + 1u * instanceIdInBufferView;`;break;default:throw new Error(`Unsupported composition type: ${s.compositionType.str}`)}let u="";s.convertToBool&&(u="if (value > 0.5) { return true; } else { return false; }"),r+=`
  const ${y}: array<u32, ${m.length}> = array<u32, ${m.length}>(${m.map(x=>`${x}u`).join(", ")});
  fn get_${l}(instanceId: u32) -> ${s.convertToBool?"bool":h} {
    let instanceIdOfBufferViews = instanceId / ${p};
    let instanceIdInBufferView = instanceId % ${p};
    let index: u32 = ${v};
    let value = ${f}(index);
    ${s.convertToBool?u:"return value;"}
  }
  `}}static D_(t){let e=B.getMorphUniformDataTargetNumbers(),r=`
    const rnMorphUniformDataTargetNumbers: array<u32, ${e.length}> = array<u32, ${e.length}>(${e.map(p=>`${p}u`).join(", ")});
    `,i=B.getMorphUniformDataOffsets(),a=`
    const rnMorphUniformDataOffsets: array<u32, ${i.length}> = array<u32, ${i.length}>(${i.map(p=>`${p}u`).join(", ")});
    `,c=b.getOffsetsInUniform(t),s=`
    const rnBlendShapeUniformDataOffsets: array<u32, ${c.length}> = array<u32, ${c.length}>(${c.map(p=>`${p}u`).join(", ")});
    `,o=t._isPreviousMorphWeightsEnabled?`
    fn get_previousMorphedPosition(vertexId: u32, basePosition: vec3<f32>, blendShapeComponentSID: u32) -> vec3<f32> {
      let currentPrimitiveIdx = uniformDrawParameters.currentPrimitiveIdx;
      let offsetInUniform = rnMorphUniformDataOffsets[currentPrimitiveIdx];
      let offsetInUniform2 = rnBlendShapeUniformDataOffsets[blendShapeComponentSID] + ${b._getPreviousMorphWeightsOffset(t)}u;
      var position = basePosition;
      let scalar_idx = 3u * vertexId;
      for (var i=0u; i<rnMorphUniformDataTargetNumbers[currentPrimitiveIdx]; i++) {
        let idx = offsetInUniform + i;
        let offsets = uniformMorphOffsets.data[ idx / 4u];
        let offsetPosition = offsets[idx % 4u];
        let basePosIn4bytes = offsetPosition * 4u + scalar_idx;
        let addPos = fetchVec3No16BytesAlignedFromBlendShapeBuffer(basePosIn4bytes);
        let idx2 = offsetInUniform2 + i;
        let morphWeights: vec4f = uniformMorphWeights.data[ idx2 / 4u];
        position += addPos * morphWeights[idx2 % 4u];
      }
      return position;
    }`:"";return`

    #ifdef RN_IS_VERTEX_SHADER
    #ifdef RN_IS_MORPHING
    ${r}
    ${a}
    ${s}
    fn get_position(vertexId: u32, basePosition: vec3<f32>, blendShapeComponentSID: u32) -> vec3<f32> {
      let currentPrimitiveIdx = uniformDrawParameters.currentPrimitiveIdx;
      let offsetInUniform = rnMorphUniformDataOffsets[currentPrimitiveIdx];
      let offsetInUniform2 = rnBlendShapeUniformDataOffsets[blendShapeComponentSID];
      var position = basePosition;
      let scalar_idx = 3u * vertexId;
      for (var i=0u; i<rnMorphUniformDataTargetNumbers[currentPrimitiveIdx]; i++) {
        let idx = offsetInUniform + i;
        let offsets = uniformMorphOffsets.data[ idx / 4u];
        let offsetPosition = offsets[idx % 4u];

        let basePosIn4bytes = offsetPosition * 4u + scalar_idx;
        let addPos = fetchVec3No16BytesAlignedFromBlendShapeBuffer(basePosIn4bytes);

        let idx2 = offsetInUniform2 + i;
        let morphWeights: vec4f = uniformMorphWeights.data[ idx2 / 4u];
        let morphWeight: f32 = morphWeights[idx2 % 4u];

        position += addPos * morphWeight;
      }

      return position;
    }
    ${o}
    #endif
  #endif
    `}static G_(t,e){var m,y;let r=e.compositionType.toWGSLType(e.componentType),i=e.semantic.replace(".","_");if(n.isTexture(e.compositionType)){let v="texture_2d<f32>";e.compositionType===n.TextureCube?v="texture_cube<f32>":e.compositionType===n.Texture2DArray&&(v="texture_2d_array<f32>");let{textureName:u,samplerName:x}=w(i);return`
@group(1) @binding(${e.initialValue[0]}) var ${u}: ${v};
@group(2) @binding(${e.initialValue[0]}) var ${x}: sampler;
`}let c=e.compositionType.getVec4SizeOfProperty(),s=e.compositionType.getNumberOfComponents(),o=g.getOffsetOfPropertyOfGlobalDataRepository(t,e.semantic);o===-1&&G.default.error("Could not get the location offset of the property.");let l,p=c;if(l=`  let vec4_idx: u32 = ${o}u + ${p}u * instanceId;
`,n.isArray(e.compositionType)){p=c*((m=e.arrayLength)!=null?m:1);let u=Math.ceil(s/4)*4*((y=e.arrayLength)!=null?y:1);l=`  let vec4_idx: u32 = ${o}u + ${p} * instanceId + ${c}u * idxOfArray;
`,l+=`  let scalar_idx: u32 = ${o*4} + ${u} * instanceId + ${s}u * idxOfArray;
`}let f=`${`
fn get_${i}(instanceId: u32, idxOfArray: u32) -> ${r} {
${l}
`}`;switch(e.compositionType){case n.Vec4:case n.Vec4Array:f+=`  let val = fetchElement(vec4_idx);
`;break;case n.Vec3:f+=`  let col0 = fetchElement(vec4_idx);
`,f+=`  let val = ${r}(col0.xyz);`;break;case n.Vec3Array:f+=`  let val = fetchVec3No16BytesAligned(scalar_idx);
`;break;case n.Vec2:f+=`  let col0 = fetchElement(vec4_idx);
`,f+=`  let val = ${r}(col0.xy);`;break;case n.Vec2Array:f+=`  let val = fetchVec2No16BytesAligned(scalar_idx);
`;break;case n.Scalar:f+=`  let col0 = fetchElement(vec4_idx);
`,e.componentType===I.Int?f+="  let val = i32(col0.x);":e.componentType===I.UnsignedInt?f+="  let val = u32(col0.x);":e.componentType===I.Bool?f+="  let val = col0.x >= 0.5;":f+="  let val = col0.x;";break;case n.ScalarArray:f+=`  let col0 = fetchScalarNo16BytesAligned(scalar_idx);
`,e.componentType===I.Int?f+="  let val = i32(col0);":e.componentType===I.UnsignedInt?f+="  let val = u32(col0);":e.componentType===I.Bool?f+="  let val = col0 >= 0.5;":f+="  let val = col0;";break;case n.Mat4:f+=`  let val = fetchMat4(vec4_idx);
`;break;case n.Mat4Array:f+=`  let val = fetchMat4(vec4_idx);
`;break;case n.Mat3:f+=`  let val = fetchMat3(vec4_idx);
`;break;case n.Mat3Array:f+=`  let val = fetchMat3No16BytesAligned(scalar_idx);
`;break;case n.Mat2:f+=`  let val = fetchMat2(vec4_idx);
`;break;case n.Mat2Array:f+=`  let val = fetchMat2No16BytesAligned(scalar_idx);
`;break;case n.Mat4x3Array:f+=`  let val = fetchMat4x3(vec4_idx);
`;break;default:f+=""}return f+=`
  return val;
}
`,f}static P_(t,e,r){var x,_;let i=r.compositionType.toWGSLType(r.componentType),a=r.semantic.replace(".","_");if(n.isTexture(r.compositionType)){let S="texture_2d<f32>";r.compositionType===n.TextureCube?S="texture_cube<f32>":r.compositionType===n.Texture2DArray&&(S="texture_2d_array<f32>");let{textureName:R,samplerName:A}=w(a);return`
@group(1) @binding(${r.initialValue[0]}) var ${R}: ${S};
@group(2) @binding(${r.initialValue[0]}) var ${A}: sampler;
`}let s=r.compositionType.getVec4SizeOfProperty(),o=r.compositionType.getNumberOfComponents(),l=g.getOffsetOfPropertyOfMaterial(t,r.semantic,e),p=t.materialRepository._getMaterialCountPerBufferView(e),h=`rnOffsets_${a}`,f=`const ${h}: array<u32, ${l.length}> = array<u32, ${l.length}>(${l.map(S=>`${S}u`).join(", ")});`,m,y=s;if(m=`  let vec4_idx: u32 = ${h}[instanceIdOfBufferViews] + ${y}u * instanceIdInBufferView;
`,n.isArray(r.compositionType)){y=s*((x=r.arrayLength)!=null?x:1);let R=Math.ceil(o/4)*4*((_=r.arrayLength)!=null?_:1);m=`  let vec4_idx: u32 = ${h}[instanceIdOfBufferViews] + ${y} * instanceIdInBufferView + ${s}u * idxOfArray;
`,m+=`  let scalar_idx: u32 = ${h}[instanceIdOfBufferViews] * 4 + ${R} * instanceIdInBufferView + ${o}u * idxOfArray;
`}let u=`${`
${f}
fn get_${a}(instanceId: u32, idxOfArray: u32) -> ${i} {
  let instanceIdOfBufferViews = instanceId / ${p};
  let instanceIdInBufferView = instanceId % ${p};
${m}
`}`;switch(r.compositionType){case n.Vec4:case n.Vec4Array:u+=`  let val = fetchElement(vec4_idx);
`;break;case n.Vec3:u+=`  let col0 = fetchElement(vec4_idx);
`,u+=`  let val = ${i}(col0.xyz);`;break;case n.Vec3Array:u+=`  let val = fetchVec3No16BytesAligned(scalar_idx);
`;break;case n.Vec2:u+=`  let col0 = fetchElement(vec4_idx);
`,u+=`  let val = ${i}(col0.xy);`;break;case n.Vec2Array:u+=`  let val = fetchVec2No16BytesAligned(scalar_idx);
`;break;case n.Scalar:u+=`  let col0 = fetchElement(vec4_idx);
`,r.componentType===I.Int?u+="  let val = i32(col0.x);":r.componentType===I.UnsignedInt?u+="  let val = u32(col0.x);":r.componentType===I.Bool?u+="  let val = col0.x >= 0.5;":u+="  let val = col0.x;";break;case n.ScalarArray:u+=`  let col0 = fetchScalarNo16BytesAligned(scalar_idx);
`,r.componentType===I.Int?u+="  let val = i32(col0);":r.componentType===I.UnsignedInt?u+="  let val = u32(col0);":r.componentType===I.Bool?u+="  let val = col0 >= 0.5;":u+="  let val = col0;";break;case n.Mat4:u+=`  let val = fetchMat4(vec4_idx);
`;break;case n.Mat4Array:u+=`  let val = fetchMat4(vec4_idx);
`;break;case n.Mat3:u+=`  let val = fetchMat3(vec4_idx);
`;break;case n.Mat3Array:u+=`  let val = fetchMat3No16BytesAligned(scalar_idx);
`;break;case n.Mat2:u+=`  let val = fetchMat2(vec4_idx);
`;break;case n.Mat2Array:u+=`  let val = fetchMat2No16BytesAligned(scalar_idx);
`;break;case n.Mat4x3Array:u+=`  let val = fetchMat4x3(vec4_idx);
`;break;default:u+=""}return u+=`
  return val;
}
`,u}static getOffsetOfPropertyOfMaterial(t,e,r){return t.materialRepository.getLocationOffsetOfMemberOfMaterial(t,r,e)}static getOffsetOfPropertyOfGlobalDataRepository(t,e){return t.globalDataRepository.getLocationOffsetOfProperty(e)}$load(t){let e=t.mesh;return e==null?!1:(e.isSetUpDone()||e._updateVBOAndVAO(),!0)}common_$load(){this.w_()}w_(){let t=B.getMorphUniformDataOffsets(),e=Math.max(Math.ceil(t[t.length-1]/4)*4*4,4);if(e!==this.LI){let i=this.i.webGpuResourceRepository;if(this.gI!==d.InvalidCGAPIResourceUid&&(i.flush(),i.clearCache(),i.deleteUniformBuffer(this.gI),this.gI=d.InvalidCGAPIResourceUid),this.LI=e,this.gI===d.InvalidCGAPIResourceUid){let a=new Uint32Array(e);this.wI=a,this.gI=i.createUniformMorphOffsetsBuffer(e*4),this.$B()}this.LI=e}let r=b._getMorphWeightsUniformBufferFloatCount(this.i);if(r!==this.QI){let i=this.i.webGpuResourceRepository;if(this.yI!==d.InvalidCGAPIResourceUid&&(i.flush(),i.clearCache(),i.deleteUniformBuffer(this.yI),this.yI=d.InvalidCGAPIResourceUid),this.yI===d.InvalidCGAPIResourceUid){let a=new Float32Array(r);this.II=a,this.yI=i.createUniformMorphWeightsBuffer(r*4),this.KS(!0)}this.QI=r}}NB(t){if(t.mesh==null){W.alertNoMeshSet(t);return}let e=t.mesh.getPrimitiveNumber();for(let r=0;r<e;r++){let i=t.mesh.getPrimitiveAt(r),a=i.material;this._setupShaderProgram(a,i)}}_setupShaderProgram(t,e){if(t!=null&&!t.isShaderProgramReady(e))try{this.setupShaderForMaterial(t,e,g.getVertexShaderMethodDefinitions_storageBuffer(this.i,O.VertexShader),g.getVertexShaderMethodDefinitions_storageBuffer(this.i,O.PixelShader),g.G_,g.P_,g.D_(this.i)),e._backupMaterial()}catch(r){G.default.error(r),e._restoreMaterial(),this.setupShaderForMaterial(e.material,e,g.getVertexShaderMethodDefinitions_storageBuffer(this.i,O.VertexShader),g.getVertexShaderMethodDefinitions_storageBuffer(this.i,O.PixelShader),g.G_,g.P_,g.D_(this.i))}}setupShaderForMaterial(t,e,r,i,a,c,s){t._createProgramWebGpu(this.i,e,r,i,a,c,s)}prerender(){if(E.getIsAnimating(this.i)||D.getUpdateCount(this.i)!==this.nr||U.getUpdateCount(this.i)!==this.qI||$.getCurrentCameraUpdateCount(this.i)!==this.hC||T(this.i)!==this.sr||this.i.materialRepository.stateVersion!==this.XI||this.i.lightClusterSystem.dataVersion!==this.YI||V.getUpdateCount(this.i)!==this.or||this.i._gpuInstanceDataVersion!==this.ZI){let e=this.DB();this.i.webGpuResourceRepository._markGpuCullingInputsDirty();let r=this.i.lightClusterSystem.dataVersion;(e||r!==this.OB)&&(this.kB(),this.OB=r),this.nr=D.getUpdateCount(this.i),this.qI=U.getUpdateCount(this.i),this.hC=$.getCurrentCameraUpdateCount(this.i),this.sr=T(this.i),this.XI=this.i.materialRepository.stateVersion,this.YI=this.i.lightClusterSystem.dataVersion,this.or=V.getUpdateCount(this.i),this.ZI=this.i._gpuInstanceDataVersion}let t=B.getPrimitiveCountHasMorph();t!==this.jI&&(this.EB(),this.jI=t,this.i.webGpuResourceRepository._markGpuCullingInputsDirty()),b.updateCount!==this.HI||b.getCountOfBlendShapeComponents(this.i)!==this.HS?(this.KS(),this.i.webGpuResourceRepository._markGpuCullingInputsDirty(),this.HI=b.updateCount,this.HS=b.getCountOfBlendShapeComponents(this.i),this.i.materialRepository._makeShaderInvalidateToMorphMaterials()):this.k_()}common_$render(t,e,r,i){if(e.isBufferLessRenderingMode())return this.z_(e,i),!0;let a=!1,c=e.isDepthTest&&e.depthWriteMask,s=this.WB(e);if(s)for(let o=e._lastOpaqueIndex;o>=0;o--)this.renderInner(t[o],e,!0,i,{depthOnly:!0});if(e._toRenderOpaquePrimitives)for(let o=e._lastOpaqueIndex;o>=0;o--){let l=t[o],p=this.renderInner(l,e,c,i,{allowEqualDepth:s});a||(a=p)}if(e._toRenderTranslucentPrimitives)for(let o=e._lastOpaqueIndex+1;o<=e._lastTranslucentIndex;o++){let l=t[o],p=this.renderInner(l,e,c,i);a||(a=p)}if(e._toRenderBlendWithZWritePrimitives)for(let o=e._lastTranslucentIndex+1;o<=e._lastBlendWithZWriteIndex;o++){let l=t[o],p=this.renderInner(l,e,c,i);a||(a=p)}if(e._toRenderBlendWithoutZWritePrimitives)for(let o=e._lastBlendWithZWriteIndex+1;o<=e._lastBlendWithoutZWriteIndex;o++){let l=t[o],p=this.renderInner(l,e,!1,i);a||(a=p)}return a}z_(t,e){var p;let r=t.material,i=t._dummyPrimitiveForBufferLessRendering;this._setupShaderProgram(r,i);let a=this.i.webGpuResourceRepository,c=this.i._webXRSystemIfEnabled,s=((p=c==null?void 0:c.isWebXRMode)!=null?p:!1)&&t.isVrRendering,o=this.VB(t,e,s);a.setDrawParameters(r.materialSID,o,0,0);let l=t.isDepthTest&&t.depthWriteMask;a.draw(this.i,i,r,t,o,l,e)}WB(t){let e=t.getFramebuffer();return this.i.config.isDepthPrepassEnabled&&t.material==null&&t.isDepthTest&&t.depthWriteMask&&(e==null||e.depthAttachment!=null)&&t._toRenderOpaquePrimitives&&t._lastOpaqueIndex>=0}renderInner(t,e,r,i,a={}){var f,m;if(t===-1)return!1;let c=B.getPrimitive(t);if(c==null)return!1;let s=e.getAppropriateMaterial(c);if(this._setupShaderProgram(s,c),F(s,c)||a.depthOnly&&(s.alphaMode===N.Mask||s.alphaToCoverage||s.isShaderDefine("RN_USE_WIREFRAME")))return!1;let o=this.i.webGpuResourceRepository,l=this.i._webXRSystemIfEnabled,p=this.VB(e,i,((f=l==null?void 0:l.isWebXRMode)!=null?f:!1)&&e.isVrRendering),h=(m=B.getPrimitiveIdxHasMorph(c.primitiveUid))!=null?m:0;return o.setDrawParameters(s.materialSID,p,h,c.targets.length),o.draw(this.i,c,s,e,p,r,i,a),!0}DB(){let e=this.i.memoryManager.getBuffers(C.GPUInstanceData),r=e.length,i=this.i.webGpuResourceRepository;if(r!==this.JI&&(this.JI=r,i.destroyStorageBuffer(this.IB),this.IB=d.InvalidCGAPIResourceUid),this.IB!==d.InvalidCGAPIResourceUid){let a=this.i.lightClusterSystem;i.updateStorageBuffer(this.IB,e,a._getExcludedByteRanges());let c=a._takeDirtyByteRanges();return c.length>0&&i.updateStorageBufferRanges(this.IB,e,c),!1}return this.IB=i.createStorageBuffer(e),this.i.lightClusterSystem._takeDirtyByteRanges(),!0}kB(){var a,c;let t=this.i.lightClusterSystem._getGpuBuildParams();if(t==null)return;let e=this.i.webGpuResourceRepository,r=e._getStorageBuffer();if(r==null)return;(c=this[a="MB"])!=null||(this[a]=new z(e.getWebGpuDeviceWrapper().gpuDevice));let i=this.i.gpuTimerEnabled?e._getGpuTimer():void 0;this.MB.build(r,t,i)}EB(){let e=this.i.memoryManager.getBuffers(C.GPUVertexData);if(e.length===0)return;let r=e.reduce((s,o)=>s+o.byteLength,0);r!==this._B&&(this.i.webGpuResourceRepository.deleteStorageBlendShapeBuffer(this.SB),this.SB=d.InvalidCGAPIResourceUid,this._B=r);let i=this.i.webGpuResourceRepository,a=new Float32Array(r/4),c=0;for(let s=0;s<e.length;s++){let o=e[s];a.set(new Float32Array(o.getArrayBuffer()),c),c+=o.byteLength/4}if(this.SB!==d.InvalidCGAPIResourceUid){let s=r/4;i.updateStorageBlendShapeBuffer(this.SB,a,s)}else this.SB=i.createStorageBlendShapeBuffer(a);this.$B()}$B(){let t=this.i.webGpuResourceRepository,e=B.getMorphUniformDataOffsets();for(let i=0;i<B.getPrimitiveCountHasMorph();i++){let a=B.getPrimitiveHasMorph(i);if(a!=null)for(let c=0;c<a.targets.length;c++){let o=a.targets[c].get(L.Position.XYZ),l=this.i.memoryManager.getByteOffsetOfExistingBuffers(C.GPUVertexData,o.bufferView.buffer.indexOfTheBufferUsage);this.wI[e[i]+c]=(l+o.byteOffsetInBuffer)/4/4}else break}let r=e[e.length-1];t.updateUniformMorphOffsetsBuffer(this.wI,r)}KS(t=!1){let r=this.i.memoryManager.getBuffer(C.GPUVertexData);if(r==null||r.takenSizeInByte===0)return;let i=b._writeMorphWeightsUniformArray(this.i,this.II,t);this.VI=!1,i>0&&this.JS(i)}JS(t){this.i.webGpuResourceRepository.updateUniformMorphWeightsBuffer(this.II,t)}k_(){if(this.VI||this.II==null)return;this.VI=!0;let t=b._settlePreviousMorphWeights(this.i,this.II);t>0&&this.JS(t)}VB(t,e,r){if(r){let a=this.i._webXRSystemIfEnabled,c=-1;return a!=null&&a.isWebXRMode&&(a.isMultiView()?c=a._getCameraComponentSIDAt(0):c=a._getCameraComponentSIDAt(e)),c}let i=t.cameraComponent;return i==null&&(i=this.i.componentRepository.getComponent($,$.getCurrent(this.i))),i?i.componentSID:-1}destroy(){var e;let t=this.i.webGpuResourceRepository;(e=this.MB)==null||e.destroy(),this.MB=void 0,t._destroyGpuCulling(),this.IB!==d.InvalidCGAPIResourceUid&&(t.destroyStorageBuffer(this.IB),this.IB=d.InvalidCGAPIResourceUid),this.SB!==d.InvalidCGAPIResourceUid&&(t.deleteStorageBlendShapeBuffer(this.SB),this.SB=d.InvalidCGAPIResourceUid),this.gI!==d.InvalidCGAPIResourceUid&&(t.deleteUniformBuffer(this.gI),this.gI=d.InvalidCGAPIResourceUid),this.yI!==d.InvalidCGAPIResourceUid&&(t.deleteUniformBuffer(this.yI),this.yI=d.InvalidCGAPIResourceUid)}};export{k as WebGpuStrategyBasic};
