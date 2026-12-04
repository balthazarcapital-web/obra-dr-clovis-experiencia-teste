(()=>{var oe=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var rx=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Nt(i,e,t){return Math.max(e,Math.min(t,i))}function oh(i,e){return(i%e+e)%e}function Jx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function $x(i,e,t){return i!==e?(t-i)/(e-i):0}function ho(i,e,t){return(1-t)*i+t*e}function Qx(i,e,t,n){return ho(i,e,1-Math.exp(-t*n))}function e1(i,e=1){return e-Math.abs(oh(i,e*2)-e)}function t1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function n1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function i1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function s1(i,e){return i+Math.random()*(e-i)}function r1(i){return i*(.5-Math.random())}function o1(i){i!==void 0&&(Ff=i);let e=Ff+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function a1(i){return i*uo}function l1(i){return i*gr}function Mu(i){return(i&i-1)===0&&i!==0}function c1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ka(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function u1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function it(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function rm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function h1(){let i=_o("canvas");return i.style.display="block",i}function fo(i){i in Bf||(Bf[i]=!0,console.warn(i))}function hr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function kc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Vc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_s.fromArray(i,r);let a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),u=n.dot(_s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function Jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function A1(i,e,t,n,s,r,o,a){let l;if(e.side===ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===_n,a),l===null)return null;va.copy(a),va.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(va);return c<t.near||c>t.far?null:{distance:c,point:va.clone(),object:i}}function ya(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,er),i.getVertexPosition(l,tr),i.getVertexPosition(c,nr);let u=A1(i,e,t,n,er,tr,nr,_a);if(u){s&&(ma.fromBufferAttribute(s,a),ga.fromBufferAttribute(s,l),xa.fromBufferAttribute(s,c),u.uv=On.getInterpolation(_a,er,tr,nr,ma,ga,xa,new he)),r&&(ma.fromBufferAttribute(r,a),ga.fromBufferAttribute(r,l),xa.fromBufferAttribute(r,c),u.uv1=On.getInterpolation(_a,er,tr,nr,ma,ga,xa,new he),u.uv2=u.uv1),o&&($f.fromBufferAttribute(o,a),Qf.fromBufferAttribute(o,l),ep.fromBufferAttribute(o,c),u.normal=On.getInterpolation(_a,er,tr,nr,$f,Qf,ep,new w),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new w,materialIndex:0};On.getNormal(er,tr,nr,h.normal),u.face=h}return u}function xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function pn(i){let e={};for(let t=0;t<i.length;t++){let n=xr(i[t]);for(let s in n)e[s]=n[s]}return e}function E1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function am(i){return i.getRenderTarget()===null?i.outputColorSpace:$e.workingColorSpace}function lm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function z1(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,u){let h=c.array,d=c.usage,f=h.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,h,d),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,u,h){let d=u.array,f=u._updateRange,g=u.updateRanges;if(i.bindBuffer(h,c),f.count===-1&&g.length===0&&i.bufferSubData(h,0,d),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];t?i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}f.count!==-1&&(t?i.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u&&(i.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);if(h===void 0)n.set(c,s(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:o,remove:a,update:l}}function hy(i,e,t,n,s,r,o){let a=new ge(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(m,p){let v=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?t:e).get(_)),_===null?x(a,l):_&&_.isColor&&(x(_,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===ml)?(u===void 0&&(u=new lt(new ws(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:xr(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=$e.getTransfer(_.colorSpace)!==rt,(h!==_||d!==_.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new lt(new yo(2,2),new xt({name:"BackgroundMaterial",uniforms:xr(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=$e.getTransfer(_.colorSpace)!==rt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,p){m.getRGB(Sa,am(i)),n.buffers.color.setClear(Sa.r,Sa.g,Sa.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(a,l)},render:g}}function dy(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,u=!1;function h(P,N,H,Y,q){let W=!1;if(o){let Z=x(Y,H,N);c!==Z&&(c=Z,f(c.object)),W=p(P,Y,H,q),W&&v(P,Y,H,q)}else{let Z=N.wireframe===!0;(c.geometry!==Y.id||c.program!==H.id||c.wireframe!==Z)&&(c.geometry=Y.id,c.program=H.id,c.wireframe=Z,W=!0)}q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(W||u)&&(u=!1,I(P,N,H,Y),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(P){return n.isWebGL2?i.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?i.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function x(P,N,H){let Y=H.wireframe===!0,q=a[P.id];q===void 0&&(q={},a[P.id]=q);let W=q[N.id];W===void 0&&(W={},q[N.id]=W);let Z=W[Y];return Z===void 0&&(Z=m(d()),W[Y]=Z),Z}function m(P){let N=[],H=[],Y=[];for(let q=0;q<s;q++)N[q]=0,H[q]=0,Y[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:Y,object:P,attributes:{},index:null}}function p(P,N,H,Y){let q=c.attributes,W=N.attributes,Z=0,$=H.getAttributes();for(let re in $)if($[re].location>=0){let K=q[re],ae=W[re];if(ae===void 0&&(re==="instanceMatrix"&&P.instanceMatrix&&(ae=P.instanceMatrix),re==="instanceColor"&&P.instanceColor&&(ae=P.instanceColor)),K===void 0||K.attribute!==ae||ae&&K.data!==ae.data)return!0;Z++}return c.attributesNum!==Z||c.index!==Y}function v(P,N,H,Y){let q={},W=N.attributes,Z=0,$=H.getAttributes();for(let re in $)if($[re].location>=0){let K=W[re];K===void 0&&(re==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),re==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));let ae={};ae.attribute=K,K&&K.data&&(ae.data=K.data),q[re]=ae,Z++}c.attributes=q,c.attributesNum=Z,c.index=Y}function _(){let P=c.newAttributes;for(let N=0,H=P.length;N<H;N++)P[N]=0}function M(P){E(P,0)}function E(P,N){let H=c.newAttributes,Y=c.enabledAttributes,q=c.attributeDivisors;H[P]=1,Y[P]===0&&(i.enableVertexAttribArray(P),Y[P]=1),q[P]!==N&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,N),q[P]=N)}function T(){let P=c.newAttributes,N=c.enabledAttributes;for(let H=0,Y=N.length;H<Y;H++)N[H]!==P[H]&&(i.disableVertexAttribArray(H),N[H]=0)}function b(P,N,H,Y,q,W,Z){Z===!0?i.vertexAttribIPointer(P,N,H,q,W):i.vertexAttribPointer(P,N,H,Y,q,W)}function I(P,N,H,Y){if(n.isWebGL2===!1&&(P.isInstancedMesh||Y.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let q=Y.attributes,W=H.getAttributes(),Z=N.defaultAttributeValues;for(let $ in W){let re=W[$];if(re.location>=0){let X=q[$];if(X===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),X!==void 0){let K=X.normalized,ae=X.itemSize,ve=t.get(X);if(ve===void 0)continue;let pe=ve.buffer,Ee=ve.type,Re=ve.bytesPerElement,ye=n.isWebGL2===!0&&(Ee===i.INT||Ee===i.UNSIGNED_INT||X.gpuType===Zp);if(X.isInterleavedBufferAttribute){let Ze=X.data,F=Ze.stride,Dt=X.offset;if(Ze.isInstancedInterleavedBuffer){for(let Se=0;Se<re.locationSize;Se++)E(re.location+Se,Ze.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Ze.meshPerAttribute*Ze.count)}else for(let Se=0;Se<re.locationSize;Se++)M(re.location+Se);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let Se=0;Se<re.locationSize;Se++)b(re.location+Se,ae/re.locationSize,Ee,K,F*Re,(Dt+ae/re.locationSize*Se)*Re,ye)}else{if(X.isInstancedBufferAttribute){for(let Ze=0;Ze<re.locationSize;Ze++)E(re.location+Ze,X.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Ze=0;Ze<re.locationSize;Ze++)M(re.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let Ze=0;Ze<re.locationSize;Ze++)b(re.location+Ze,ae/re.locationSize,Ee,K,ae*Re,ae/re.locationSize*Ze*Re,ye)}}else if(Z!==void 0){let K=Z[$];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(re.location,K);break;case 3:i.vertexAttrib3fv(re.location,K);break;case 4:i.vertexAttrib4fv(re.location,K);break;default:i.vertexAttrib1fv(re.location,K)}}}}T()}function y(){D();for(let P in a){let N=a[P];for(let H in N){let Y=N[H];for(let q in Y)g(Y[q].object),delete Y[q];delete N[H]}delete a[P]}}function S(P){if(a[P.id]===void 0)return;let N=a[P.id];for(let H in N){let Y=N[H];for(let q in Y)g(Y[q].object),delete Y[q];delete N[H]}delete a[P.id]}function z(P){for(let N in a){let H=a[N];if(H[P.id]===void 0)continue;let Y=H[P.id];for(let q in Y)g(Y[q].object),delete Y[q];delete H[P.id]}}function D(){O(),u=!0,c!==l&&(c=l,f(c.object))}function O(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:D,resetDefaultState:O,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfProgram:z,initAttributes:_,enableAttribute:M,disableUnusedAttributes:T}}function fy(i,e,t,n){let s=n.isWebGL2,r;function o(u){r=u}function a(u,h){i.drawArrays(r,u,h),t.update(h,r,1)}function l(u,h,d){if(d===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,u,h,d),t.update(h,r,d)}function c(u,h,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(u[g],h[g]);else{f.multiDrawArraysWEBGL(r,u,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function py(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,M=o||e.has("OES_texture_float"),E=_&&M,T=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:M,floatVertexTextures:E,maxSamples:T}}function my(i){let e=this,t=null,n=0,s=!1,r=!1,o=new gn,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,_=v*4,M=p.clippingState||null;l.value=M,M=u(g,d,_,f);for(let E=0;E!==_;++E)M[E]=t[E];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,M=f;_!==x;++_,M+=4)o.copy(h[_]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function gy(i){let e=new WeakMap;function t(o,a){return a===mo?o.mapping=fr:a===_u&&(o.mapping=pr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===mo||a===_u)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Au(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function xy(i){let e=[],t=[],n=[],s=i,r=i-lr+1+tp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-lr?l=tp[o-i+lr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),_=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let T=0;T<f;T++){let b=T%3*2/3-1,I=T>2?0:-1,y=[b,I,0,b+2/3,I,0,b+2/3,I+1,0,b,I,0,b+2/3,I+1,0,b,I+1,0];v.set(y,x*g*T),_.set(d,m*g*T);let S=[T,T,T,T,T,T];M.set(S,p*g*T)}let E=new Xt;E.setAttribute("position",new mt(v,x)),E.setAttribute("uv",new mt(_,m)),E.setAttribute("faceIndex",new mt(M,p)),e.push(E),s>lr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function sp(i,e,t){let n=new Wt(i,e,t);return n.texture.mapping=ml,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ba(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function _y(i,e,t){let n=new Float32Array(bs),s=new w(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function rp(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function op(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function ah(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function vy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===mo||l===_u,u=l===fr||l===pr;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new vr(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{let h=a.image;if(c&&h&&h.height>0||u&&h&&s(h)){t===null&&(t=new vr(i));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function yy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function My(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,M=v.length;_<M;_+=3){let E=v[_+0],T=v[_+1],b=v[_+2];d.push(E,T,T,b,b,E)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,M=v.length/3-1;_<M;_+=3){let E=_+0,T=_+1,b=_+2;d.push(E,T,T,b,b,E)}}else return;let m=new(rm(d)?qa:Xa)(d,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Sy(i,e,t,n){let s=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function u(f,g){i.drawElements(r,g,a,f*l),t.update(g,r,1)}function h(f,g,x){if(x===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*l,x),t.update(g,r,x)}function d(f,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,x);let p=0;for(let v=0;v<x;v++)p+=g[v];t.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function by(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ty(i,e){return i[0]-e[0]}function Ay(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Ey(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new at,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=f!==void 0?f.length:0,x=r.get(u);if(x===void 0||x.count!==g){let P=function(){D.dispose(),r.delete(u),u.removeEventListener("dispose",P)};x!==void 0&&x.texture.dispose();let v=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,M=u.morphAttributes.color!==void 0,E=u.morphAttributes.position||[],T=u.morphAttributes.normal||[],b=u.morphAttributes.color||[],I=0;v===!0&&(I=1),_===!0&&(I=2),M===!0&&(I=3);let y=u.attributes.position.count*I,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let z=new Float32Array(y*S*4*g),D=new Ga(z,y,S,g);D.type=ui,D.needsUpdate=!0;let O=I*4;for(let N=0;N<g;N++){let H=E[N],Y=T[N],q=b[N],W=y*S*4*N;for(let Z=0;Z<H.count;Z++){let $=Z*O;v===!0&&(o.fromBufferAttribute(H,Z),z[W+$+0]=o.x,z[W+$+1]=o.y,z[W+$+2]=o.z,z[W+$+3]=0),_===!0&&(o.fromBufferAttribute(Y,Z),z[W+$+4]=o.x,z[W+$+5]=o.y,z[W+$+6]=o.z,z[W+$+7]=0),M===!0&&(o.fromBufferAttribute(q,Z),z[W+$+8]=o.x,z[W+$+9]=o.y,z[W+$+10]=o.z,z[W+$+11]=q.itemSize===4?o.w:1)}}x={count:g,texture:D,size:new he(y,S)},r.set(u,x),u.addEventListener("dispose",P)}let m=0;for(let v=0;v<d.length;v++)m+=d[v];let p=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",d),h.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let f=d===void 0?0:d.length,g=n[u.id];if(g===void 0||g.length!==f){g=[];for(let _=0;_<f;_++)g[_]=[_,0];n[u.id]=g}for(let _=0;_<f;_++){let M=g[_];M[0]=_,M[1]=d[_]}g.sort(Ay);for(let _=0;_<8;_++)_<f&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Ty);let x=u.morphAttributes.position,m=u.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let M=a[_],E=M[0],T=M[1];E!==Number.MAX_SAFE_INTEGER&&T?(x&&u.getAttribute("morphTarget"+_)!==x[E]&&u.setAttribute("morphTarget"+_,x[E]),m&&u.getAttribute("morphNormal"+_)!==m[E]&&u.setAttribute("morphNormal"+_,m[E]),s[_]=T,p+=T):(x&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),m&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),s[_]=0)}let v=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",v),h.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function wy(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ap[s];if(r===void 0&&(r=new Float32Array(s),ap[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _l(i,e){let t=lp[e];t===void 0&&(t=new Int32Array(e),lp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ry(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;hp.set(n),i.uniformMatrix2fv(this.addr,!1,hp),Bt(t,n)}}function Ly(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;up.set(n),i.uniformMatrix3fv(this.addr,!1,up),Bt(t,n)}}function Dy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;cp.set(n),i.uniformMatrix4fv(this.addr,!1,cp),Bt(t,n)}}function Ny(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function By(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function Vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?um:cm;t.setTexture2D(e||r,s)}function Wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dm,s)}function Xy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||fm,s)}function qy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hm,s)}function Yy(i){switch(i){case 5126:return Ry;case 35664:return Cy;case 35665:return Py;case 35666:return zy;case 35674:return Iy;case 35675:return Ly;case 35676:return Dy;case 5124:case 35670:return Ny;case 35667:case 35671:return Uy;case 35668:case 35672:return Oy;case 35669:case 35673:return Fy;case 5125:return By;case 36294:return ky;case 36295:return Hy;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return qy}}function Zy(i,e){i.uniform1fv(this.addr,e)}function Ky(i,e){let t=wr(e,this.size,2);i.uniform2fv(this.addr,t)}function jy(i,e){let t=wr(e,this.size,3);i.uniform3fv(this.addr,t)}function Jy(i,e){let t=wr(e,this.size,4);i.uniform4fv(this.addr,t)}function $y(i,e){let t=wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qy(i,e){let t=wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function e2(i,e){let t=wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function t2(i,e){i.uniform1iv(this.addr,e)}function n2(i,e){i.uniform2iv(this.addr,e)}function i2(i,e){i.uniform3iv(this.addr,e)}function s2(i,e){i.uniform4iv(this.addr,e)}function r2(i,e){i.uniform1uiv(this.addr,e)}function o2(i,e){i.uniform2uiv(this.addr,e)}function a2(i,e){i.uniform3uiv(this.addr,e)}function l2(i,e){i.uniform4uiv(this.addr,e)}function c2(i,e,t){let n=this.cache,s=e.length,r=_l(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||cm,r[o])}function u2(i,e,t){let n=this.cache,s=e.length,r=_l(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||dm,r[o])}function h2(i,e,t){let n=this.cache,s=e.length,r=_l(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||fm,r[o])}function d2(i,e,t){let n=this.cache,s=e.length,r=_l(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hm,r[o])}function f2(i){switch(i){case 5126:return Zy;case 35664:return Ky;case 35665:return jy;case 35666:return Jy;case 35674:return $y;case 35675:return Qy;case 35676:return e2;case 5124:case 35670:return t2;case 35667:case 35671:return n2;case 35668:case 35672:return i2;case 35669:case 35673:return s2;case 5125:return r2;case 36294:return o2;case 36295:return a2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return h2;case 36289:case 36303:case 36311:case 36292:return d2}}function dp(i,e){i.seq.push(e),i.map[e.id]=e}function p2(i,e,t){let n=i.name,s=n.length;for(ru.lastIndex=0;;){let r=ru.exec(n),o=ru.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){dp(t,c===void 0?new Eu(a,i,e):new wu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Ru(a),dp(t,h)),t=h}}}function fp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function x2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function _2(i){let e=$e.getPrimaries($e.workingColorSpace),t=$e.getPrimaries(i),n;switch(e===t?n="":e===Ba&&t===Fa?n="LinearDisplayP3ToLinearSRGB":e===Fa&&t===Ba&&(n="LinearSRGBToLinearDisplayP3"),i){case wt:case xl:return[n,"LinearTransferOETF"];case ot:case rh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function pp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+x2(i.getShaderSource(e),o)}else return s}function v2(i,e){let t=_2(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function y2(i,e){let t;switch(e){case $u:t="Linear";break;case Qu:t="Reinhard";break;case eh:t="OptimizedCineon";break;case zo:t="ACESFilmic";break;case th:t="AgX";break;case Px:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function M2(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(cr).join(`
`)}function S2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(cr).join(`
`)}function b2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function cr(i){return i!==""}function mp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Cu(i){return i.replace(A2,w2)}function w2(i,e){let t=Ve[e];if(t===void 0){let n=E2.get(e);if(n!==void 0)t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cu(t)}function xp(i){return i.replace(R2,C2)}function C2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _p(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function P2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===lx?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function z2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fr:case pr:e="ENVMAP_TYPE_CUBE";break;case ml:e="ENVMAP_TYPE_CUBE_UV";break}return e}function I2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===pr&&(e="ENVMAP_MODE_REFRACTION"),e}function L2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qp:e="ENVMAP_BLENDING_MULTIPLY";break;case Rx:e="ENVMAP_BLENDING_MIX";break;case Cx:e="ENVMAP_BLENDING_ADD";break}return e}function D2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function N2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=P2(t),c=z2(t),u=I2(t),h=L2(t),d=D2(t),f=t.isWebGL2?"":M2(t),g=S2(t),x=b2(r),m=s.createProgram(),p,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(cr).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(cr).join(`
`),v.length>0&&(v+=`
`)):(p=[_p(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),v=[f,_p(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Xi?y2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,v2("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cr).join(`
`)),o=Cu(o),o=mp(o,t),o=gp(o,t),a=Cu(a),a=mp(a,t),a=gp(a,t),o=xp(o),a=xp(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Of?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=_+p+o,E=_+v+a,T=fp(s,s.VERTEX_SHADER,M),b=fp(s,s.FRAGMENT_SHADER,E);s.attachShader(m,T),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function I(D){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(m).trim(),P=s.getShaderInfoLog(T).trim(),N=s.getShaderInfoLog(b).trim(),H=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,T,b);else{let q=pp(s,T,"vertex"),W=pp(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+O+`
`+q+`
`+W)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(P===""||N==="")&&(Y=!1);Y&&(D.diagnostics={runnable:H,programLog:O,vertexShader:{log:P,prefix:p},fragmentShader:{log:N,prefix:v}})}s.deleteShader(T),s.deleteShader(b),y=new dr(s,m),S=T2(s,m)}let y;this.getUniforms=function(){return y===void 0&&I(this),y};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(m,m2)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=b,this}function O2(i,e,t,n,s,r,o){let a=new vo,l=new Pu,c=[],u=s.isWebGL2,h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return y===0?"uv":`uv${y}`}function m(y,S,z,D,O){let P=D.fog,N=O.geometry,H=y.isMeshStandardMaterial?D.environment:null,Y=(y.isMeshStandardMaterial?t:e).get(y.envMap||H),q=Y&&Y.mapping===ml?Y.image.height:null,W=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,$=Z!==void 0?Z.length:0,re=0;N.morphAttributes.position!==void 0&&(re=1),N.morphAttributes.normal!==void 0&&(re=2),N.morphAttributes.color!==void 0&&(re=3);let X,K,ae,ve;if(W){let hn=li[W];X=hn.vertexShader,K=hn.fragmentShader}else X=y.vertexShader,K=y.fragmentShader,l.update(y),ae=l.getVertexShaderID(y),ve=l.getFragmentShaderID(y);let pe=i.getRenderTarget(),Ee=O.isInstancedMesh===!0,Re=O.isBatchedMesh===!0,ye=!!y.map,Ze=!!y.matcap,F=!!Y,Dt=!!y.aoMap,Se=!!y.lightMap,ze=!!y.bumpMap,xe=!!y.normalMap,st=!!y.displacementMap,Fe=!!y.emissiveMap,C=!!y.metalnessMap,A=!!y.roughnessMap,B=y.anisotropy>0,Q=y.clearcoat>0,J=y.iridescence>0,ee=y.sheen>0,_e=y.transmission>0,se=B&&!!y.anisotropyMap,de=Q&&!!y.clearcoatMap,be=Q&&!!y.clearcoatNormalMap,De=Q&&!!y.clearcoatRoughnessMap,j=J&&!!y.iridescenceMap,Je=J&&!!y.iridescenceThicknessMap,Ge=ee&&!!y.sheenColorMap,Ne=ee&&!!y.sheenRoughnessMap,Te=!!y.specularMap,me=!!y.specularColorMap,Be=!!y.specularIntensityMap,je=_e&&!!y.transmissionMap,nt=_e&&!!y.thicknessMap,Oe=!!y.gradientMap,ne=!!y.alphaMap,L=y.alphaTest>0,le=!!y.alphaHash,ce=!!y.extensions,Ie=!!N.attributes.uv1,Ce=!!N.attributes.uv2,ht=!!N.attributes.uv3,dt=Xi;return y.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(dt=i.toneMapping),{isWebGL2:u,shaderID:W,shaderType:y.type,shaderName:y.name,vertexShader:X,fragmentShader:K,defines:y.defines,customVertexShaderID:ae,customFragmentShaderID:ve,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Re,instancing:Ee,instancingColor:Ee&&O.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:wt,map:ye,matcap:Ze,envMap:F,envMapMode:F&&Y.mapping,envMapCubeUVHeight:q,aoMap:Dt,lightMap:Se,bumpMap:ze,normalMap:xe,displacementMap:d&&st,emissiveMap:Fe,normalMapObjectSpace:xe&&y.normalMapType===Gx,normalMapTangentSpace:xe&&y.normalMapType===sh,metalnessMap:C,roughnessMap:A,anisotropy:B,anisotropyMap:se,clearcoat:Q,clearcoatMap:de,clearcoatNormalMap:be,clearcoatRoughnessMap:De,iridescence:J,iridescenceMap:j,iridescenceThicknessMap:Je,sheen:ee,sheenColorMap:Ge,sheenRoughnessMap:Ne,specularMap:Te,specularColorMap:me,specularIntensityMap:Be,transmission:_e,transmissionMap:je,thicknessMap:nt,gradientMap:Oe,opaque:y.transparent===!1&&y.blending===ur,alphaMap:ne,alphaTest:L,alphaHash:le,combine:y.combine,mapUv:ye&&x(y.map.channel),aoMapUv:Dt&&x(y.aoMap.channel),lightMapUv:Se&&x(y.lightMap.channel),bumpMapUv:ze&&x(y.bumpMap.channel),normalMapUv:xe&&x(y.normalMap.channel),displacementMapUv:st&&x(y.displacementMap.channel),emissiveMapUv:Fe&&x(y.emissiveMap.channel),metalnessMapUv:C&&x(y.metalnessMap.channel),roughnessMapUv:A&&x(y.roughnessMap.channel),anisotropyMapUv:se&&x(y.anisotropyMap.channel),clearcoatMapUv:de&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:be&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&x(y.sheenRoughnessMap.channel),specularMapUv:Te&&x(y.specularMap.channel),specularColorMapUv:me&&x(y.specularColorMap.channel),specularIntensityMapUv:Be&&x(y.specularIntensityMap.channel),transmissionMapUv:je&&x(y.transmissionMap.channel),thicknessMapUv:nt&&x(y.thicknessMap.channel),alphaMapUv:ne&&x(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(xe||B),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:Ie,vertexUv2s:Ce,vertexUv3s:ht,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(ye||ne),fog:!!P,useFog:y.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:O.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:re,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:ye&&y.map.isVideoTexture===!0&&$e.getTransfer(y.map.colorSpace)===rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Nn,flipSided:y.side===ln,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:ce&&y.extensions.derivatives===!0,extensionFragDepth:ce&&y.extensions.fragDepth===!0,extensionDrawBuffers:ce&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:ce&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ce&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function p(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)S.push(z),S.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(v(S,y),_(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function v(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function _(y,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),y.push(a.mask)}function M(y){let S=g[y.type],z;if(S){let D=li[S];z=Rn.clone(D.uniforms)}else z=y.uniforms;return z}function E(y,S){let z;for(let D=0,O=c.length;D<O;D++){let P=c[D];if(P.cacheKey===S){z=P,++z.usedTimes;break}}return z===void 0&&(z=new N2(i,S,y,r),c.push(z)),z}function T(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),y.destroy()}}function b(y){l.remove(y)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:E,releaseProgram:T,releaseShaderCache:b,programs:c,dispose:I}}function F2(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function B2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||B2),n.length>1&&n.sort(d||vp),s.length>1&&s.sort(d||vp)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function k2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new yp,i.set(n,[o])):s>=r.length?(o=new yp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function H2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new ge};break;case"SpotLight":t={position:new w,direction:new w,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new w,halfWidth:new w,halfHeight:new w};break}return i[e.id]=t,t}}}function V2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function W2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function X2(i,e){let t=new H2,n=V2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new w);let r=new w,o=new fe,a=new fe;function l(u,h){let d=0,f=0,g=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let x=0,m=0,p=0,v=0,_=0,M=0,E=0,T=0,b=0,I=0,y=0;u.sort(W2);let S=h===!0?Math.PI:1;for(let D=0,O=u.length;D<O;D++){let P=u[D],N=P.color,H=P.intensity,Y=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=N.r*H*S,f+=N.g*H*S,g+=N.b*H*S;else if(P.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(P.sh.coefficients[W],H);y++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity*S),P.castShadow){let Z=P.shadow,$=n.get(P);$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,s.directionalShadow[x]=$,s.directionalShadowMap[x]=q,s.directionalShadowMatrix[x]=P.shadow.matrix,M++}s.directional[x]=W,x++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(N).multiplyScalar(H*S),W.distance=Y,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,s.spot[p]=W;let Z=P.shadow;if(P.map&&(s.spotLightMap[b]=P.map,b++,Z.updateMatrices(P),P.castShadow&&I++),s.spotLightMatrix[p]=Z.matrix,P.castShadow){let $=n.get(P);$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,s.spotShadow[p]=$,s.spotShadowMap[p]=q,T++}p++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(N).multiplyScalar(H),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),s.rectArea[v]=W,v++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity*S),W.distance=P.distance,W.decay=P.decay,P.castShadow){let Z=P.shadow,$=n.get(P);$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,$.shadowCameraNear=Z.camera.near,$.shadowCameraFar=Z.camera.far,s.pointShadow[m]=$,s.pointShadowMap[m]=q,s.pointShadowMatrix[m]=P.shadow.matrix,E++}s.point[m]=W,m++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(H*S),W.groundColor.copy(P.groundColor).multiplyScalar(H*S),s.hemi[_]=W,_++}}v>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ie.LTC_FLOAT_1,s.rectAreaLTC2=ie.LTC_FLOAT_2):(s.rectAreaLTC1=ie.LTC_HALF_1,s.rectAreaLTC2=ie.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ie.LTC_FLOAT_1,s.rectAreaLTC2=ie.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ie.LTC_HALF_1,s.rectAreaLTC2=ie.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let z=s.hash;(z.directionalLength!==x||z.pointLength!==m||z.spotLength!==p||z.rectAreaLength!==v||z.hemiLength!==_||z.numDirectionalShadows!==M||z.numPointShadows!==E||z.numSpotShadows!==T||z.numSpotMaps!==b||z.numLightProbes!==y)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=v,s.point.length=m,s.hemi.length=_,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=T+b-I,s.spotLightMap.length=b,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=y,z.directionalLength=x,z.pointLength=m,z.spotLength=p,z.rectAreaLength=v,z.hemiLength=_,z.numDirectionalShadows=M,z.numPointShadows=E,z.numSpotShadows=T,z.numSpotMaps=b,z.numLightProbes=y,s.version=G2++)}function c(u,h){let d=0,f=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let v=0,_=u.length;v<_;v++){let M=u[v];if(M.isDirectionalLight){let E=s.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(M.isSpotLight){let E=s.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let E=s.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),a.identity(),o.copy(M.matrixWorld),o.premultiply(p),a.extractRotation(o),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let E=s.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let E=s.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function Mp(i,e){let t=new X2(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(h){n.push(h)}function a(h){s.push(h)}function l(h){t.setup(n,h)}function c(h){t.setupView(n,h)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function q2(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Mp(i,e),t.set(r,[l])):o>=a.length?(l=new Mp(i,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:n,dispose:s}}function K2(i,e,t){let n=new _r,s=new he,r=new he,o=new at,a=new Iu({depthPacking:Vx}),l=new Lu,c={},u=t.maxTextureSize,h={[_n]:ln,[ln]:_n,[Nn]:Nn},d=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Y2,fragmentShader:Z2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Xt;g.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dl;let p=this.type;this.render=function(T,b,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let y=i.getRenderTarget(),S=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ot),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=p!==Ti&&this.type===Ti,P=p===Ti&&this.type!==Ti;for(let N=0,H=T.length;N<H;N++){let Y=T[N],q=Y.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let W=q.getFrameExtents();if(s.multiply(W),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,q.mapSize.y=r.y)),q.map===null||O===!0||P===!0){let $=this.type!==Ti?{minFilter:bt,magFilter:bt}:{};q.map!==null&&q.map.dispose(),q.map=new Wt(s.x,s.y,$),q.map.texture.name=Y.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let Z=q.getViewportCount();for(let $=0;$<Z;$++){let re=q.getViewport($);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),D.viewport(o),q.updateMatrices(Y,$),n=q.getFrustum(),M(b,I,q.camera,Y,this.type)}q.isPointLightShadow!==!0&&this.type===Ti&&v(q,I),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,S,z)};function v(T,b){let I=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Wt(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,I,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,I,f,x,null)}function _(T,b,I,y){let S=null,z=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(z!==void 0)S=z;else if(S=I.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let D=S.uuid,O=b.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let N=P[O];N===void 0&&(N=S.clone(),P[O]=N,b.addEventListener("dispose",E)),S=N}if(S.visible=b.visible,S.wireframe=b.wireframe,y===Ti?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:h[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=i.properties.get(S);D.light=I}return S}function M(T,b,I,y,S){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Ti)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let O=e.update(T),P=T.material;if(Array.isArray(P)){let N=O.groups;for(let H=0,Y=N.length;H<Y;H++){let q=N[H],W=P[q.materialIndex];if(W&&W.visible){let Z=_(T,W,y,S);T.onBeforeShadow(i,T,b,I,O,Z,q),i.renderBufferDirect(I,null,O,Z,T,q),T.onAfterShadow(i,T,b,I,O,Z,q)}}}else if(P.visible){let N=_(T,P,y,S);T.onBeforeShadow(i,T,b,I,O,N,null),i.renderBufferDirect(I,null,O,N,T,null),T.onAfterShadow(i,T,b,I,O,N,null)}}let D=T.children;for(let O=0,P=D.length;O<P;O++)M(D[O],b,I,y,S)}function E(T){T.target.removeEventListener("dispose",E);for(let I in c){let y=c[I],S=T.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}function j2(i,e,t){let n=t.isWebGL2;function s(){let L=!1,le=new at,ce=null,Ie=new at(0,0,0,0);return{setMask:function(Ce){ce!==Ce&&!L&&(i.colorMask(Ce,Ce,Ce,Ce),ce=Ce)},setLocked:function(Ce){L=Ce},setClear:function(Ce,ht,dt,kt,hn){hn===!0&&(Ce*=kt,ht*=kt,dt*=kt),le.set(Ce,ht,dt,kt),Ie.equals(le)===!1&&(i.clearColor(Ce,ht,dt,kt),Ie.copy(le))},reset:function(){L=!1,ce=null,Ie.set(-1,0,0,0)}}}function r(){let L=!1,le=null,ce=null,Ie=null;return{setTest:function(Ce){Ce?Re(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(Ce){le!==Ce&&!L&&(i.depthMask(Ce),le=Ce)},setFunc:function(Ce){if(ce!==Ce){switch(Ce){case Mx:i.depthFunc(i.NEVER);break;case Sx:i.depthFunc(i.ALWAYS);break;case bx:i.depthFunc(i.LESS);break;case Na:i.depthFunc(i.LEQUAL);break;case Tx:i.depthFunc(i.EQUAL);break;case Ax:i.depthFunc(i.GEQUAL);break;case Ex:i.depthFunc(i.GREATER);break;case wx:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=Ce}},setLocked:function(Ce){L=Ce},setClear:function(Ce){Ie!==Ce&&(i.clearDepth(Ce),Ie=Ce)},reset:function(){L=!1,le=null,ce=null,Ie=null}}}function o(){let L=!1,le=null,ce=null,Ie=null,Ce=null,ht=null,dt=null,kt=null,hn=null;return{setTest:function(ft){L||(ft?Re(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(ft){le!==ft&&!L&&(i.stencilMask(ft),le=ft)},setFunc:function(ft,dn,ai){(ce!==ft||Ie!==dn||Ce!==ai)&&(i.stencilFunc(ft,dn,ai),ce=ft,Ie=dn,Ce=ai)},setOp:function(ft,dn,ai){(ht!==ft||dt!==dn||kt!==ai)&&(i.stencilOp(ft,dn,ai),ht=ft,dt=dn,kt=ai)},setLocked:function(ft){L=ft},setClear:function(ft){hn!==ft&&(i.clearStencil(ft),hn=ft)},reset:function(){L=!1,le=null,ce=null,Ie=null,Ce=null,ht=null,dt=null,kt=null,hn=null}}}let a=new s,l=new r,c=new o,u=new WeakMap,h=new WeakMap,d={},f={},g=new WeakMap,x=[],m=null,p=!1,v=null,_=null,M=null,E=null,T=null,b=null,I=null,y=new ge(0,0,0),S=0,z=!1,D=null,O=null,P=null,N=null,H=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,W=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=W>=1):Z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=W>=2);let $=null,re={},X=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),ae=new at().fromArray(X),ve=new at().fromArray(K);function pe(L,le,ce,Ie){let Ce=new Uint8Array(4),ht=i.createTexture();i.bindTexture(L,ht),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<ce;dt++)n&&(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)?i.texImage3D(le,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(le+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return ht}let Ee={};Ee[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ee[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Re(i.DEPTH_TEST),l.setFunc(Na),Fe(!1),C(tf),Re(i.CULL_FACE),xe(Ot);function Re(L){d[L]!==!0&&(i.enable(L),d[L]=!0)}function ye(L){d[L]!==!1&&(i.disable(L),d[L]=!1)}function Ze(L,le){return f[L]!==le?(i.bindFramebuffer(L,le),f[L]=le,n&&(L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=le),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=le)),!0):!1}function F(L,le){let ce=x,Ie=!1;if(L)if(ce=g.get(le),ce===void 0&&(ce=[],g.set(le,ce)),L.isWebGLMultipleRenderTargets){let Ce=L.texture;if(ce.length!==Ce.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,dt=Ce.length;ht<dt;ht++)ce[ht]=i.COLOR_ATTACHMENT0+ht;ce.length=Ce.length,Ie=!0}}else ce[0]!==i.COLOR_ATTACHMENT0&&(ce[0]=i.COLOR_ATTACHMENT0,Ie=!0);else ce[0]!==i.BACK&&(ce[0]=i.BACK,Ie=!0);Ie&&(t.isWebGL2?i.drawBuffers(ce):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ce))}function Dt(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let Se={[Vn]:i.FUNC_ADD,[cx]:i.FUNC_SUBTRACT,[ux]:i.FUNC_REVERSE_SUBTRACT};if(n)Se[rf]=i.MIN,Se[of]=i.MAX;else{let L=e.get("EXT_blend_minmax");L!==null&&(Se[rf]=L.MIN_EXT,Se[of]=L.MAX_EXT)}let ze={[Er]:i.ZERO,[hx]:i.ONE,[dx]:i.SRC_COLOR,[gu]:i.SRC_ALPHA,[gx]:i.SRC_ALPHA_SATURATE,[pl]:i.DST_COLOR,[fl]:i.DST_ALPHA,[fx]:i.ONE_MINUS_SRC_COLOR,[xu]:i.ONE_MINUS_SRC_ALPHA,[mx]:i.ONE_MINUS_DST_COLOR,[px]:i.ONE_MINUS_DST_ALPHA,[xx]:i.CONSTANT_COLOR,[_x]:i.ONE_MINUS_CONSTANT_COLOR,[vx]:i.CONSTANT_ALPHA,[yx]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(L,le,ce,Ie,Ce,ht,dt,kt,hn,ft){if(L===Ot){p===!0&&(ye(i.BLEND),p=!1);return}if(p===!1&&(Re(i.BLEND),p=!0),L!==Ju){if(L!==v||ft!==z){if((_!==Vn||T!==Vn)&&(i.blendEquation(i.FUNC_ADD),_=Vn,T=Vn),ft)switch(L){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Da:i.blendFunc(i.ONE,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Da:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,E=null,b=null,I=null,y.set(0,0,0),S=0,v=L,z=ft}return}Ce=Ce||le,ht=ht||ce,dt=dt||Ie,(le!==_||Ce!==T)&&(i.blendEquationSeparate(Se[le],Se[Ce]),_=le,T=Ce),(ce!==M||Ie!==E||ht!==b||dt!==I)&&(i.blendFuncSeparate(ze[ce],ze[Ie],ze[ht],ze[dt]),M=ce,E=Ie,b=ht,I=dt),(kt.equals(y)===!1||hn!==S)&&(i.blendColor(kt.r,kt.g,kt.b,hn),y.copy(kt),S=hn),v=L,z=!1}function st(L,le){L.side===Nn?ye(i.CULL_FACE):Re(i.CULL_FACE);let ce=L.side===ln;le&&(ce=!ce),Fe(ce),L.blending===ur&&L.transparent===!1?xe(Ot):xe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),l.setFunc(L.depthFunc),l.setTest(L.depthTest),l.setMask(L.depthWrite),a.setMask(L.colorWrite);let Ie=L.stencilWrite;c.setTest(Ie),Ie&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),B(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function C(L){L!==ox?(Re(i.CULL_FACE),L!==O&&(L===tf?i.cullFace(i.BACK):L===ax?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),O=L}function A(L){L!==P&&(q&&i.lineWidth(L),P=L)}function B(L,le,ce){L?(Re(i.POLYGON_OFFSET_FILL),(N!==le||H!==ce)&&(i.polygonOffset(le,ce),N=le,H=ce)):ye(i.POLYGON_OFFSET_FILL)}function Q(L){L?Re(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function J(L){L===void 0&&(L=i.TEXTURE0+Y-1),$!==L&&(i.activeTexture(L),$=L)}function ee(L,le,ce){ce===void 0&&($===null?ce=i.TEXTURE0+Y-1:ce=$);let Ie=re[ce];Ie===void 0&&(Ie={type:void 0,texture:void 0},re[ce]=Ie),(Ie.type!==L||Ie.texture!==le)&&($!==ce&&(i.activeTexture(ce),$=ce),i.bindTexture(L,le||Ee[L]),Ie.type=L,Ie.texture=le)}function _e(){let L=re[$];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function se(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function de(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function De(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Je(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ge(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ne(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Be(L){ae.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ae.copy(L))}function je(L){ve.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ve.copy(L))}function nt(L,le){let ce=h.get(le);ce===void 0&&(ce=new WeakMap,h.set(le,ce));let Ie=ce.get(L);Ie===void 0&&(Ie=i.getUniformBlockIndex(le,L.name),ce.set(L,Ie))}function Oe(L,le){let Ie=h.get(le).get(L);u.get(le)!==Ie&&(i.uniformBlockBinding(le,Ie,L.__bindingPointIndex),u.set(le,Ie))}function ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},$=null,re={},f={},g=new WeakMap,x=[],m=null,p=!1,v=null,_=null,M=null,E=null,T=null,b=null,I=null,y=new ge(0,0,0),S=0,z=!1,D=null,O=null,P=null,N=null,H=null,ae.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Re,disable:ye,bindFramebuffer:Ze,drawBuffers:F,useProgram:Dt,setBlending:xe,setMaterial:st,setFlipSided:Fe,setCullFace:C,setLineWidth:A,setPolygonOffset:B,setScissorTest:Q,activeTexture:J,bindTexture:ee,unbindTexture:_e,compressedTexImage2D:se,compressedTexImage3D:de,texImage2D:Te,texImage3D:me,updateUBOMapping:nt,uniformBlockBinding:Oe,texStorage2D:Ge,texStorage3D:Ne,texSubImage2D:be,texSubImage3D:De,compressedTexSubImage2D:j,compressedTexSubImage3D:Je,scissor:Be,viewport:je,reset:ne}}function J2(i,e,t,n,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function g(C,A){return f?new OffscreenCanvas(C,A):_o("canvas")}function x(C,A,B,Q){let J=1;if((C.width>Q||C.height>Q)&&(J=Q/Math.max(C.width,C.height)),J<1||A===!0)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap){let ee=A?ka:Math.floor,_e=ee(J*C.width),se=ee(J*C.height);h===void 0&&(h=g(_e,se));let de=B?g(_e,se):h;return de.width=_e,de.height=se,de.getContext("2d").drawImage(C,0,0,_e,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+_e+"x"+se+")."),de}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function m(C){return Mu(C.width)&&Mu(C.height)}function p(C){return a?!1:C.wrapS!==Un||C.wrapT!==Un||C.minFilter!==bt&&C.minFilter!==mn}function v(C,A){return C.generateMipmaps&&A&&C.minFilter!==bt&&C.minFilter!==mn}function _(C){i.generateMipmap(C)}function M(C,A,B,Q,J=!1){if(a===!1)return A;if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee=A;if(A===i.RED&&(B===i.FLOAT&&(ee=i.R32F),B===i.HALF_FLOAT&&(ee=i.R16F),B===i.UNSIGNED_BYTE&&(ee=i.R8)),A===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(ee=i.R8UI),B===i.UNSIGNED_SHORT&&(ee=i.R16UI),B===i.UNSIGNED_INT&&(ee=i.R32UI),B===i.BYTE&&(ee=i.R8I),B===i.SHORT&&(ee=i.R16I),B===i.INT&&(ee=i.R32I)),A===i.RG&&(B===i.FLOAT&&(ee=i.RG32F),B===i.HALF_FLOAT&&(ee=i.RG16F),B===i.UNSIGNED_BYTE&&(ee=i.RG8)),A===i.RGBA){let _e=J?Oa:$e.getTransfer(Q);B===i.FLOAT&&(ee=i.RGBA32F),B===i.HALF_FLOAT&&(ee=i.RGBA16F),B===i.UNSIGNED_BYTE&&(ee=_e===rt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function E(C,A,B){return v(C,B)===!0||C.isFramebufferTexture&&C.minFilter!==bt&&C.minFilter!==mn?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function T(C){return C===bt||C===Ua||C===co?i.NEAREST:i.LINEAR}function b(C){let A=C.target;A.removeEventListener("dispose",b),y(A),A.isVideoTexture&&u.delete(A)}function I(C){let A=C.target;A.removeEventListener("dispose",I),z(A)}function y(C){let A=n.get(C);if(A.__webglInit===void 0)return;let B=C.source,Q=d.get(B);if(Q){let J=Q[A.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(C),Object.keys(Q).length===0&&d.delete(B)}n.remove(C)}function S(C){let A=n.get(C);i.deleteTexture(A.__webglTexture);let B=C.source,Q=d.get(B);delete Q[A.__cacheKey],o.memory.textures--}function z(C){let A=C.texture,B=n.get(C),Q=n.get(A);if(Q.__webglTexture!==void 0&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(B.__webglFramebuffer[J]))for(let ee=0;ee<B.__webglFramebuffer[J].length;ee++)i.deleteFramebuffer(B.__webglFramebuffer[J][ee]);else i.deleteFramebuffer(B.__webglFramebuffer[J]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[J])}else{if(Array.isArray(B.__webglFramebuffer))for(let J=0;J<B.__webglFramebuffer.length;J++)i.deleteFramebuffer(B.__webglFramebuffer[J]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let J=0;J<B.__webglColorRenderbuffer.length;J++)B.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[J]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let J=0,ee=A.length;J<ee;J++){let _e=n.get(A[J]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(A[J])}n.remove(A),n.remove(C)}let D=0;function O(){D=0}function P(){let C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function N(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function H(C,A){let B=n.get(C);if(C.isVideoTexture&&st(C),C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){let Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(B,C,A);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+A)}function Y(C,A){let B=n.get(C);if(C.version>0&&B.__version!==C.version){ae(B,C,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+A)}function q(C,A){let B=n.get(C);if(C.version>0&&B.__version!==C.version){ae(B,C,A);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+A)}function W(C,A){let B=n.get(C);if(C.version>0&&B.__version!==C.version){ve(B,C,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+A)}let Z={[vn]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[go]:i.MIRRORED_REPEAT},$={[bt]:i.NEAREST,[Ua]:i.NEAREST_MIPMAP_NEAREST,[co]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[nh]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},re={[Wx]:i.NEVER,[jx]:i.ALWAYS,[Xx]:i.LESS,[im]:i.LEQUAL,[qx]:i.EQUAL,[Kx]:i.GEQUAL,[Yx]:i.GREATER,[Zx]:i.NOTEQUAL};function X(C,A,B){if(B?(i.texParameteri(C,i.TEXTURE_WRAP_S,Z[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Z[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Z[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,$[A.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,$[A.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(A.wrapS!==Un||A.wrapT!==Un)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(C,i.TEXTURE_MAG_FILTER,T(A.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,T(A.minFilter)),A.minFilter!==bt&&A.minFilter!==mn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,re[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===bt||A.minFilter!==co&&A.minFilter!==qi||A.type===ui&&e.has("OES_texture_float_linear")===!1||a===!1&&A.type===Tn&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(i.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function K(C,A){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",b));let Q=A.source,J=d.get(Q);J===void 0&&(J={},d.set(Q,J));let ee=N(A);if(ee!==C.__cacheKey){J[ee]===void 0&&(J[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),J[ee].usedTimes++;let _e=J[C.__cacheKey];_e!==void 0&&(J[C.__cacheKey].usedTimes--,_e.usedTimes===0&&S(A)),C.__cacheKey=ee,C.__webglTexture=J[ee].texture}return B}function ae(C,A,B){let Q=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Q=i.TEXTURE_3D);let J=K(C,A),ee=A.source;t.bindTexture(Q,C.__webglTexture,i.TEXTURE0+B);let _e=n.get(ee);if(ee.version!==_e.__version||J===!0){t.activeTexture(i.TEXTURE0+B);let se=$e.getPrimaries($e.workingColorSpace),de=A.colorSpace===Gn?null:$e.getPrimaries(A.colorSpace),be=A.colorSpace===Gn||se===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let De=p(A)&&m(A.image)===!1,j=x(A.image,De,!1,s.maxTextureSize);j=Fe(A,j);let Je=m(j)||a,Ge=r.convert(A.format,A.colorSpace),Ne=r.convert(A.type),Te=M(A.internalFormat,Ge,Ne,A.colorSpace,A.isVideoTexture);X(Q,A,Je);let me,Be=A.mipmaps,je=a&&A.isVideoTexture!==!0&&Te!==em,nt=_e.__version===void 0||J===!0,Oe=E(A,j,Je);if(A.isDepthTexture)Te=i.DEPTH_COMPONENT,a?A.type===ui?Te=i.DEPTH_COMPONENT32F:A.type===Gi?Te=i.DEPTH_COMPONENT24:A.type===Ai?Te=i.DEPTH24_STENCIL8:Te=i.DEPTH_COMPONENT16:A.type===ui&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Ts&&Te===i.DEPTH_COMPONENT&&A.type!==ih&&A.type!==Gi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=Gi,Ne=r.convert(A.type)),A.format===Yi&&Te===i.DEPTH_COMPONENT&&(Te=i.DEPTH_STENCIL,A.type!==Ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Ai,Ne=r.convert(A.type))),nt&&(je?t.texStorage2D(i.TEXTURE_2D,1,Te,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,Te,j.width,j.height,0,Ge,Ne,null));else if(A.isDataTexture)if(Be.length>0&&Je){je&&nt&&t.texStorage2D(i.TEXTURE_2D,Oe,Te,Be[0].width,Be[0].height);for(let ne=0,L=Be.length;ne<L;ne++)me=Be[ne],je?t.texSubImage2D(i.TEXTURE_2D,ne,0,0,me.width,me.height,Ge,Ne,me.data):t.texImage2D(i.TEXTURE_2D,ne,Te,me.width,me.height,0,Ge,Ne,me.data);A.generateMipmaps=!1}else je?(nt&&t.texStorage2D(i.TEXTURE_2D,Oe,Te,j.width,j.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,j.width,j.height,Ge,Ne,j.data)):t.texImage2D(i.TEXTURE_2D,0,Te,j.width,j.height,0,Ge,Ne,j.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){je&&nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,Te,Be[0].width,Be[0].height,j.depth);for(let ne=0,L=Be.length;ne<L;ne++)me=Be[ne],A.format!==xn?Ge!==null?je?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,me.width,me.height,j.depth,Ge,me.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Te,me.width,me.height,j.depth,0,me.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,me.width,me.height,j.depth,Ge,Ne,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Te,me.width,me.height,j.depth,0,Ge,Ne,me.data)}else{je&&nt&&t.texStorage2D(i.TEXTURE_2D,Oe,Te,Be[0].width,Be[0].height);for(let ne=0,L=Be.length;ne<L;ne++)me=Be[ne],A.format!==xn?Ge!==null?je?t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,me.width,me.height,Ge,me.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Te,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?t.texSubImage2D(i.TEXTURE_2D,ne,0,0,me.width,me.height,Ge,Ne,me.data):t.texImage2D(i.TEXTURE_2D,ne,Te,me.width,me.height,0,Ge,Ne,me.data)}else if(A.isDataArrayTexture)je?(nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,Te,j.width,j.height,j.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,Ge,Ne,j.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,j.width,j.height,j.depth,0,Ge,Ne,j.data);else if(A.isData3DTexture)je?(nt&&t.texStorage3D(i.TEXTURE_3D,Oe,Te,j.width,j.height,j.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,Ge,Ne,j.data)):t.texImage3D(i.TEXTURE_3D,0,Te,j.width,j.height,j.depth,0,Ge,Ne,j.data);else if(A.isFramebufferTexture){if(nt)if(je)t.texStorage2D(i.TEXTURE_2D,Oe,Te,j.width,j.height);else{let ne=j.width,L=j.height;for(let le=0;le<Oe;le++)t.texImage2D(i.TEXTURE_2D,le,Te,ne,L,0,Ge,Ne,null),ne>>=1,L>>=1}}else if(Be.length>0&&Je){je&&nt&&t.texStorage2D(i.TEXTURE_2D,Oe,Te,Be[0].width,Be[0].height);for(let ne=0,L=Be.length;ne<L;ne++)me=Be[ne],je?t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ge,Ne,me):t.texImage2D(i.TEXTURE_2D,ne,Te,Ge,Ne,me);A.generateMipmaps=!1}else je?(nt&&t.texStorage2D(i.TEXTURE_2D,Oe,Te,j.width,j.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ge,Ne,j)):t.texImage2D(i.TEXTURE_2D,0,Te,Ge,Ne,j);v(A,Je)&&_(Q),_e.__version=ee.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function ve(C,A,B){if(A.image.length!==6)return;let Q=K(C,A),J=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);let ee=n.get(J);if(J.version!==ee.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);let _e=$e.getPrimaries($e.workingColorSpace),se=A.colorSpace===Gn?null:$e.getPrimaries(A.colorSpace),de=A.colorSpace===Gn||_e===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let be=A.isCompressedTexture||A.image[0].isCompressedTexture,De=A.image[0]&&A.image[0].isDataTexture,j=[];for(let ne=0;ne<6;ne++)!be&&!De?j[ne]=x(A.image[ne],!1,!0,s.maxCubemapSize):j[ne]=De?A.image[ne].image:A.image[ne],j[ne]=Fe(A,j[ne]);let Je=j[0],Ge=m(Je)||a,Ne=r.convert(A.format,A.colorSpace),Te=r.convert(A.type),me=M(A.internalFormat,Ne,Te,A.colorSpace),Be=a&&A.isVideoTexture!==!0,je=ee.__version===void 0||Q===!0,nt=E(A,Je,Ge);X(i.TEXTURE_CUBE_MAP,A,Ge);let Oe;if(be){Be&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,me,Je.width,Je.height);for(let ne=0;ne<6;ne++){Oe=j[ne].mipmaps;for(let L=0;L<Oe.length;L++){let le=Oe[L];A.format!==xn?Ne!==null?Be?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,L,0,0,le.width,le.height,Ne,le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,L,me,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,L,0,0,le.width,le.height,Ne,Te,le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,L,me,le.width,le.height,0,Ne,Te,le.data)}}}else{Oe=A.mipmaps,Be&&je&&(Oe.length>0&&nt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,me,j[0].width,j[0].height));for(let ne=0;ne<6;ne++)if(De){Be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,j[ne].width,j[ne].height,Ne,Te,j[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,me,j[ne].width,j[ne].height,0,Ne,Te,j[ne].data);for(let L=0;L<Oe.length;L++){let ce=Oe[L].image[ne].image;Be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,L+1,0,0,ce.width,ce.height,Ne,Te,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,L+1,me,ce.width,ce.height,0,Ne,Te,ce.data)}}else{Be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ne,Te,j[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,me,Ne,Te,j[ne]);for(let L=0;L<Oe.length;L++){let le=Oe[L];Be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,L+1,0,0,Ne,Te,le.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,L+1,me,Ne,Te,le.image[ne])}}}v(A,Ge)&&_(i.TEXTURE_CUBE_MAP),ee.__version=J.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function pe(C,A,B,Q,J,ee){let _e=r.convert(B.format,B.colorSpace),se=r.convert(B.type),de=M(B.internalFormat,_e,se,B.colorSpace);if(!n.get(A).__hasExternalTextures){let De=Math.max(1,A.width>>ee),j=Math.max(1,A.height>>ee);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,ee,de,De,j,A.depth,0,_e,se,null):t.texImage2D(J,ee,de,De,j,0,_e,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),xe(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,J,n.get(B).__webglTexture,0,ze(A)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,J,n.get(B).__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(C,A,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer&&!A.stencilBuffer){let Q=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(B||xe(A)){let J=A.depthTexture;J&&J.isDepthTexture&&(J.type===ui?Q=i.DEPTH_COMPONENT32F:J.type===Gi&&(Q=i.DEPTH_COMPONENT24));let ee=ze(A);xe(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,Q,A.width,A.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Q,A.width,A.height)}else i.renderbufferStorage(i.RENDERBUFFER,Q,A.width,A.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(A.depthBuffer&&A.stencilBuffer){let Q=ze(A);B&&xe(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,i.DEPTH24_STENCIL8,A.width,A.height):xe(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,i.DEPTH24_STENCIL8,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{let Q=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let J=0;J<Q.length;J++){let ee=Q[J],_e=r.convert(ee.format,ee.colorSpace),se=r.convert(ee.type),de=M(ee.internalFormat,_e,se,ee.colorSpace),be=ze(A);B&&xe(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,de,A.width,A.height):xe(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,de,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,de,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(C,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);let Q=n.get(A.depthTexture).__webglTexture,J=ze(A);if(A.depthTexture.format===Ts)xe(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(A.depthTexture.format===Yi)xe(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function ye(C){let A=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Re(A.__webglFramebuffer,C)}else if(B){A.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Q]),A.__webglDepthbuffer[Q]=i.createRenderbuffer(),Ee(A.__webglDepthbuffer[Q],C,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=i.createRenderbuffer(),Ee(A.__webglDepthbuffer,C,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(C,A,B){let Q=n.get(C);A!==void 0&&pe(Q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ye(C)}function F(C){let A=C.texture,B=n.get(C),Q=n.get(A);C.addEventListener("dispose",I),C.isWebGLMultipleRenderTargets!==!0&&(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=A.version,o.memory.textures++);let J=C.isWebGLCubeRenderTarget===!0,ee=C.isWebGLMultipleRenderTargets===!0,_e=m(C)||a;if(J){B.__webglFramebuffer=[];for(let se=0;se<6;se++)if(a&&A.mipmaps&&A.mipmaps.length>0){B.__webglFramebuffer[se]=[];for(let de=0;de<A.mipmaps.length;de++)B.__webglFramebuffer[se][de]=i.createFramebuffer()}else B.__webglFramebuffer[se]=i.createFramebuffer()}else{if(a&&A.mipmaps&&A.mipmaps.length>0){B.__webglFramebuffer=[];for(let se=0;se<A.mipmaps.length;se++)B.__webglFramebuffer[se]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ee)if(s.drawBuffers){let se=C.texture;for(let de=0,be=se.length;de<be;de++){let De=n.get(se[de]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&xe(C)===!1){let se=ee?A:[A];B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let de=0;de<se.length;de++){let be=se[de];B.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[de]);let De=r.convert(be.format,be.colorSpace),j=r.convert(be.type),Je=M(be.internalFormat,De,j,be.colorSpace,C.isXRRenderTarget===!0),Ge=ze(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,Je,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,B.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),X(i.TEXTURE_CUBE_MAP,A,_e);for(let se=0;se<6;se++)if(a&&A.mipmaps&&A.mipmaps.length>0)for(let de=0;de<A.mipmaps.length;de++)pe(B.__webglFramebuffer[se][de],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,de);else pe(B.__webglFramebuffer[se],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);v(A,_e)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ee){let se=C.texture;for(let de=0,be=se.length;de<be;de++){let De=se[de],j=n.get(De);t.bindTexture(i.TEXTURE_2D,j.__webglTexture),X(i.TEXTURE_2D,De,_e),pe(B.__webglFramebuffer,C,De,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),v(De,_e)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(se,Q.__webglTexture),X(se,A,_e),a&&A.mipmaps&&A.mipmaps.length>0)for(let de=0;de<A.mipmaps.length;de++)pe(B.__webglFramebuffer[de],C,A,i.COLOR_ATTACHMENT0,se,de);else pe(B.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,se,0);v(A,_e)&&_(se),t.unbindTexture()}C.depthBuffer&&ye(C)}function Dt(C){let A=m(C)||a,B=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let Q=0,J=B.length;Q<J;Q++){let ee=B[Q];if(v(ee,A)){let _e=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,se=n.get(ee).__webglTexture;t.bindTexture(_e,se),_(_e),t.unbindTexture()}}}function Se(C){if(a&&C.samples>0&&xe(C)===!1){let A=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],B=C.width,Q=C.height,J=i.COLOR_BUFFER_BIT,ee=[],_e=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=n.get(C),de=C.isWebGLMultipleRenderTargets===!0;if(de)for(let be=0;be<A.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let be=0;be<A.length;be++){ee.push(i.COLOR_ATTACHMENT0+be),C.depthBuffer&&ee.push(_e);let De=se.__ignoreDepthValues!==void 0?se.__ignoreDepthValues:!1;if(De===!1&&(C.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),de&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,se.__webglColorRenderbuffer[be]),De===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[_e]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_e])),de){let j=n.get(A[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,j,0)}i.blitFramebuffer(0,0,B,Q,0,0,B,Q,J,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let be=0;be<A.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,se.__webglColorRenderbuffer[be]);let De=n.get(A[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,De,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}}function ze(C){return Math.min(s.maxSamples,C.samples)}function xe(C){let A=n.get(C);return a&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function st(C){let A=o.render.frame;u.get(C)!==A&&(u.set(C,A),C.update())}function Fe(C,A){let B=C.colorSpace,Q=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===yu||B!==wt&&B!==Gn&&($e.getTransfer(B)===rt?a===!1?e.has("EXT_sRGB")===!0&&Q===xn?(C.format=yu,C.minFilter=mn,C.generateMipmaps=!1):A=Ha.sRGBToLinear(A):(Q!==xn||J!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),A}this.allocateTextureUnit=P,this.resetTextureUnits=O,this.setTexture2D=H,this.setTexture2DArray=Y,this.setTexture3D=q,this.setTextureCube=W,this.rebindTextures=Ze,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=xe}function $2(i,e,t){let n=t.isWebGL2;function s(r,o=Gn){let a,l=$e.getTransfer(o);if(r===di)return i.UNSIGNED_BYTE;if(r===Kp)return i.UNSIGNED_SHORT_4_4_4_4;if(r===jp)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Ix)return i.BYTE;if(r===Lx)return i.SHORT;if(r===ih)return i.UNSIGNED_SHORT;if(r===Zp)return i.INT;if(r===Gi)return i.UNSIGNED_INT;if(r===ui)return i.FLOAT;if(r===Tn)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Dx)return i.ALPHA;if(r===xn)return i.RGBA;if(r===Nx)return i.LUMINANCE;if(r===Ux)return i.LUMINANCE_ALPHA;if(r===Ts)return i.DEPTH_COMPONENT;if(r===Yi)return i.DEPTH_STENCIL;if(r===yu)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Ox)return i.RED;if(r===Jp)return i.RED_INTEGER;if(r===Fx)return i.RG;if(r===$p)return i.RG_INTEGER;if(r===Qp)return i.RGBA_INTEGER;if(r===Ic||r===Lc||r===Dc||r===Nc)if(l===rt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ic)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Lc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Dc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Nc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ic)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Lc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Dc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Nc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===lf||r===cf||r===uf||r===hf)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===lf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===cf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===uf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===hf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===em)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===df||r===ff)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===df)return l===rt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===ff)return l===rt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===pf||r===mf||r===gf||r===xf||r===_f||r===vf||r===yf||r===Mf||r===Sf||r===bf||r===Tf||r===Af||r===Ef||r===wf)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===pf)return l===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===mf)return l===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===gf)return l===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===xf)return l===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===_f)return l===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===vf)return l===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===yf)return l===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Mf)return l===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Sf)return l===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===bf)return l===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Tf)return l===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Af)return l===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ef)return l===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===wf)return l===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Uc||r===Rf||r===Cf)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Uc)return l===rt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Rf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Cf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Bx||r===Pf||r===zf||r===If)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Uc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Pf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===zf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===If)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ai?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}function eM(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,am(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*_,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tM(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,_){let M=_.program;n.uniformBlockBinding(v,M)}function c(v,_){let M=s[v.id];M===void 0&&(g(v),M=u(v),s[v.id]=M,v.addEventListener("dispose",m));let E=_.program;n.updateUBOMapping(v,E);let T=e.render.frame;r[v.id]!==T&&(d(v),r[v.id]=T)}function u(v){let _=h();v.__bindingPointIndex=_;let M=i.createBuffer(),E=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,M),M}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,b=M.length;T<b;T++){let I=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,S=I.length;y<S;y++){let z=I[y];if(f(z,T,y,E)===!0){let D=z.__offset,O=Array.isArray(z.value)?z.value:[z.value],P=0;for(let N=0;N<O.length;N++){let H=O[N],Y=x(H);typeof H=="number"||typeof H=="boolean"?(z.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,D+P,z.__data)):H.isMatrix3?(z.__data[0]=H.elements[0],z.__data[1]=H.elements[1],z.__data[2]=H.elements[2],z.__data[3]=0,z.__data[4]=H.elements[3],z.__data[5]=H.elements[4],z.__data[6]=H.elements[5],z.__data[7]=0,z.__data[8]=H.elements[6],z.__data[9]=H.elements[7],z.__data[10]=H.elements[8],z.__data[11]=0):(H.toArray(z.__data,P),P+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,_,M,E){let T=v.value,b=_+"_"+M;if(E[b]===void 0)return typeof T=="number"||typeof T=="boolean"?E[b]=T:E[b]=T.clone(),!0;{let I=E[b];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return E[b]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(v){let _=v.uniforms,M=0,E=16;for(let b=0,I=_.length;b<I;b++){let y=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,z=y.length;S<z;S++){let D=y[S],O=Array.isArray(D.value)?D.value:[D.value];for(let P=0,N=O.length;P<N;P++){let H=O[P],Y=x(H),q=M%E;q!==0&&E-q<Y.boundary&&(M+=E-q),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=Y.storage}}}let T=M%E;return T>0&&(M+=E-T),v.__size=M,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}function rM(i,e){return i.z-e.z}function oM(i,e){return e.z-i.z}function lM(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,i.getComponent(r,o))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function Fp(i,e,t,n,s,r,o){let a=Fu.distanceSqToPoint(i);if(a<t){let l=new w;Fu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}function lh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function Ia(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function cM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function uM(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Bp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function pm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function hM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return Ci;case"color":return al;case"quaternion":return fi;case"bool":case"boolean":return $i;case"string":return Qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function dM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=hM(i.type);if(i.times===void 0){let t=[],n=[];pm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function Gp(){return(typeof performance=="undefined"?Date:performance).now()}function Wp(i,e){return i.distance-e.distance}function ju(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)ju(s[r],e,t,!0)}}var ox,tf,ax,dl,lx,Ti,_n,ln,Nn,Ot,ur,Da,nf,sf,Ju,Vn,cx,ux,rf,of,Er,hx,dx,fx,gu,xu,fl,px,pl,mx,gx,xx,_x,vx,yx,Mx,Sx,bx,Na,Tx,Ax,Ex,wx,qp,Rx,Cx,Xi,$u,Qu,eh,zo,Px,th,af,zx,Yp,fr,pr,mo,_u,ml,vn,Un,go,bt,Ua,co,mn,nh,qi,di,Ix,Lx,ih,Zp,Gi,ui,Tn,Kp,jp,Ai,Dx,xn,Nx,Ux,Ts,Yi,Ox,Jp,Fx,$p,Qp,Ic,Lc,Dc,Nc,lf,cf,uf,hf,em,df,ff,pf,mf,gf,xf,_f,vf,yf,Mf,Sf,bf,Tf,Af,Ef,wf,Uc,Rf,Cf,Bx,Pf,zf,If,mr,Es,Oc,Lf,Df,Nf,kx,tm,gl,Io,nm,As,Hx,Vx,sh,Gx,Gn,ot,wt,rh,xl,Oa,rt,Fa,Ba,Ws,Uf,Wx,Xx,qx,im,Yx,Zx,Kx,jx,vu,Of,yu,hi,xo,Zi,rn,Ff,uo,gr,sm,he,qe,Fc,Bf,kf,Hf,na,d1,$e,Xs,Ha,f1,Va,p1,jt,at,Su,Wt,Ga,bu,ti,w,Hc,Vf,et,_i,Jn,ia,qs,Ys,Zs,Oi,Fi,xs,to,sa,ra,_s,m1,no,Gc,Et,vi,Wc,oa,Bi,Xc,aa,qc,Ei,fe,Ks,$n,g1,x1,ki,la,Ln,Gf,Wf,Wa,vo,_1,Xf,js,yi,ca,io,v1,y1,qf,Yf,Zf,M1,S1,vt,Qn,Mi,Yc,Si,Js,$s,Kf,Zc,Kc,jc,ua,On,om,Hi,ha,ge,on,b1,An,En,zt,da,mt,Xa,qa,Gt,T1,Hn,$c,Qs,Dn,so,Vt,Xt,jf,vs,fa,Jf,er,tr,nr,Qc,pa,ma,ga,xa,$f,Qf,ep,_a,va,lt,ws,Rn,w1,R1,xt,Ya,Ut,ir,sr,Tu,Za,Au,eu,C1,P1,gn,ys,Ma,_r,yo,I1,L1,D1,N1,U1,O1,F1,B1,k1,H1,V1,G1,W1,X1,q1,Y1,Z1,K1,j1,J1,$1,Q1,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,u_,h_,d_,f_,p_,m_,g_,x_,__,v_,y_,M_,S_,b_,T_,A_,E_,w_,R_,C_,P_,z_,I_,L_,D_,N_,U_,O_,F_,B_,k_,H_,V_,G_,W_,X_,q_,Y_,Z_,K_,j_,J_,$_,Q_,ev,tv,nv,iv,sv,rv,ov,av,lv,cv,uv,hv,dv,fv,pv,mv,gv,xv,_v,vv,yv,Mv,Sv,bv,Tv,Av,Ev,wv,Rv,Cv,Pv,zv,Iv,Lv,Dv,Nv,Uv,Ov,Fv,Bv,kv,Hv,Vv,Gv,Wv,Xv,qv,Yv,Zv,Kv,jv,Jv,$v,Qv,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,uy,Ve,ie,li,Sa,Ki,lr,tp,bs,tu,np,nu,iu,su,Ss,rr,ip,vr,yr,cm,um,hm,dm,fm,ap,lp,cp,up,hp,Eu,wu,Ru,ru,dr,m2,g2,A2,E2,R2,U2,Pu,zu,G2,Iu,Lu,Y2,Z2,Du,bn,Q2,po,Nu,Mo,Uu,Ka,So,fn,bo,Sp,bp,Tp,nM,Ap,Ta,ou,Ep,au,ja,To,ji,wp,iM,Ja,Rs,or,Rp,Aa,Cp,sM,ro,oo,$a,Ou,ar,Vi,Pp,aM,zp,lu,Ea,Ms,ao,cu,an,wa,Qa,Ao,Ip,Lp,Dp,uu,Ra,Mr,Np,Up,el,tl,Eo,Op,Fu,Ca,Pa,nl,il,Bu,za,hu,du,fu,Cs,sl,rl,wi,Wn,ol,Ji,ku,Hu,Vu,Xn,$i,al,Ri,Gu,fi,Qi,Ci,ll,Wi,wo,fM,Pi,bi,Wu,Ro,Xu,Sr,br,cl,pu,kp,Hp,Co,qu,Tr,Vp,lo,mu,Yu,Ps,Zu,Ar,es,ul,hl,ch,pM,uh,mM,gM,xM,_M,vM,yM,MM,Ku,pt,sb,Po,Xp,La,wn,tt=oe(()=>{ox=0,tf=1,ax=2,dl=1,lx=2,Ti=3,_n=0,ln=1,Nn=2,Ot=0,ur=1,Da=2,nf=3,sf=4,Ju=5,Vn=100,cx=101,ux=102,rf=103,of=104,Er=200,hx=201,dx=202,fx=203,gu=204,xu=205,fl=206,px=207,pl=208,mx=209,gx=210,xx=211,_x=212,vx=213,yx=214,Mx=0,Sx=1,bx=2,Na=3,Tx=4,Ax=5,Ex=6,wx=7,qp=0,Rx=1,Cx=2,Xi=0,$u=1,Qu=2,eh=3,zo=4,Px=5,th=6,af="attached",zx="detached",Yp=300,fr=301,pr=302,mo=303,_u=304,ml=306,vn=1e3,Un=1001,go=1002,bt=1003,Ua=1004,co=1005,mn=1006,nh=1007,qi=1008,di=1009,Ix=1010,Lx=1011,ih=1012,Zp=1013,Gi=1014,ui=1015,Tn=1016,Kp=1017,jp=1018,Ai=1020,Dx=1021,xn=1023,Nx=1024,Ux=1025,Ts=1026,Yi=1027,Ox=1028,Jp=1029,Fx=1030,$p=1031,Qp=1033,Ic=33776,Lc=33777,Dc=33778,Nc=33779,lf=35840,cf=35841,uf=35842,hf=35843,em=36196,df=37492,ff=37496,pf=37808,mf=37809,gf=37810,xf=37811,_f=37812,vf=37813,yf=37814,Mf=37815,Sf=37816,bf=37817,Tf=37818,Af=37819,Ef=37820,wf=37821,Uc=36492,Rf=36494,Cf=36495,Bx=36283,Pf=36284,zf=36285,If=36286,mr=2300,Es=2301,Oc=2302,Lf=2400,Df=2401,Nf=2402,kx=2500,tm=0,gl=1,Io=2,nm=3e3,As=3001,Hx=3200,Vx=3201,sh=0,Gx=1,Gn="",ot="srgb",wt="srgb-linear",rh="display-p3",xl="display-p3-linear",Oa="linear",rt="srgb",Fa="rec709",Ba="p3",Ws=7680,Uf=519,Wx=512,Xx=513,qx=514,im=515,Yx=516,Zx=517,Kx=518,jx=519,vu=35044,Of="300 es",yu=1035,hi=2e3,xo=2001,Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ff=1234567,uo=Math.PI/180,gr=180/Math.PI;sm={DEG2RAD:uo,RAD2DEG:gr,generateUUID:ei,clamp:Nt,euclideanModulo:oh,mapLinear:Jx,inverseLerp:$x,lerp:ho,damp:Qx,pingpong:e1,smoothstep:t1,smootherstep:n1,randInt:i1,randFloat:s1,randFloatSpread:r1,seededRandom:o1,degToRad:a1,radToDeg:l1,isPowerOfTwo:Mu,ceilPowerOfTwo:c1,floorPowerOfTwo:ka,setQuaternionFromProperEuler:u1,normalize:it,denormalize:ci},he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],_=s[4],M=s[7],E=s[2],T=s[5],b=s[8];return r[0]=o*x+a*v+l*E,r[3]=o*m+a*_+l*T,r[6]=o*p+a*M+l*b,r[1]=c*x+u*v+h*E,r[4]=c*m+u*_+h*T,r[7]=c*p+u*M+h*b,r[2]=d*x+f*v+g*E,r[5]=d*m+f*_+g*T,r[8]=d*p+f*M+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Fc.makeScale(e,t)),this}rotate(e){return this.premultiply(Fc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fc=new qe;Bf={};kf=new qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Hf=new qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),na={[wt]:{transfer:Oa,primaries:Fa,toReference:i=>i,fromReference:i=>i},[ot]:{transfer:rt,primaries:Fa,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[xl]:{transfer:Oa,primaries:Ba,toReference:i=>i.applyMatrix3(Hf),fromReference:i=>i.applyMatrix3(kf)},[rh]:{transfer:rt,primaries:Ba,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Hf),fromReference:i=>i.applyMatrix3(kf).convertLinearToSRGB()}},d1=new Set([wt,xl]),$e={enabled:!0,_workingColorSpace:wt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!d1.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=na[e].toReference,s=na[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return na[i].primaries},getTransfer:function(i){return i===Gn?Oa:na[i].transfer}};Ha=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xs===void 0&&(Xs=_o("canvas")),Xs.width=e.width,Xs.height=e.height;let n=Xs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Xs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=_o("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hr(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hr(t[n]/255)*255):t[n]=hr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},f1=0,Va=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=ei(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kc(s[o].image)):r.push(kc(s[o]))}else r=kc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};p1=0,jt=class i extends Zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,s=Un,r=mn,o=qi,a=xn,l=di,c=i.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=ei(),this.name="",this.source=new Va(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(fo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===As?ot:Gn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vn:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vn:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return fo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ot?As:nm}set encoding(e){fo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===As?ot:Gn}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Yp;jt.DEFAULT_ANISOTROPY=1;at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,M=(f+1)/2,E=(p+1)/2,T=(u+d)/4,b=(h+x)/4,I=(g+m)/4;return _>M&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=b/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=I/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=b/r,s=I/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Su=class extends Zi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(fo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===As?ot:Gn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new jt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Va(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wt=class extends Su{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ga=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bu=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ti=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let m=1-a,p=l*d+c*f+u*g+h*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let E=Math.sqrt(_),T=Math.atan2(E,p*v);m=Math.sin(m*T)/E,a=Math.sin(a*T)/E}let M=a*v;if(l=l*m+d*M,c=c*m+f*M,u=u*m+g*M,h=h*m+x*M,m===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hc.copy(this).projectOnVector(e),this.sub(Hc)}reflect(e){return this.sub(Hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new w,Vf=new ti,et=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),sa.subVectors(this.max,to),qs.subVectors(e.a,to),Ys.subVectors(e.b,to),Zs.subVectors(e.c,to),Oi.subVectors(Ys,qs),Fi.subVectors(Zs,Ys),xs.subVectors(qs,Zs);let t=[0,-Oi.z,Oi.y,0,-Fi.z,Fi.y,0,-xs.z,xs.y,Oi.z,0,-Oi.x,Fi.z,0,-Fi.x,xs.z,0,-xs.x,-Oi.y,Oi.x,0,-Fi.y,Fi.x,0,-xs.y,xs.x,0];return!Vc(t,qs,Ys,Zs,sa)||(t=[1,0,0,0,1,0,0,0,1],!Vc(t,qs,Ys,Zs,sa))?!1:(ra.crossVectors(Oi,Fi),t=[ra.x,ra.y,ra.z],Vc(t,qs,Ys,Zs,sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_i=[new w,new w,new w,new w,new w,new w,new w,new w],Jn=new w,ia=new et,qs=new w,Ys=new w,Zs=new w,Oi=new w,Fi=new w,xs=new w,to=new w,sa=new w,ra=new w,_s=new w;m1=new et,no=new w,Gc=new w,Et=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):m1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(no,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(Gc)),this.expandByPoint(no.copy(e.center).sub(Gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new w,Wc=new w,oa=new w,Bi=new w,Xc=new w,aa=new w,qc=new w,Ei=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wc.copy(e).add(t).multiplyScalar(.5),oa.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(Wc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(oa),a=Bi.dot(this.direction),l=-Bi.dot(oa),c=Bi.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Wc).addScaledVector(oa,d),f}intersectSphere(e,t){vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,s,r){Xc.subVectors(t,e),aa.subVectors(n,e),qc.crossVectors(Xc,aa);let o=this.direction.dot(qc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,e);let l=a*this.direction.dot(aa.crossVectors(Bi,aa));if(l<0)return null;let c=a*this.direction.dot(Xc.cross(Bi));if(c<0||l+c>o)return null;let u=-a*Bi.dot(qc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g1,e,x1)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),ki.crossVectors(n,Ln),ki.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),ki.crossVectors(n,Ln)),ki.normalize(),la.crossVectors(Ln,ki),s[0]=ki.x,s[4]=la.x,s[8]=Ln.x,s[1]=ki.y,s[5]=la.y,s[9]=Ln.y,s[2]=ki.z,s[6]=la.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],_=n[7],M=n[11],E=n[15],T=s[0],b=s[4],I=s[8],y=s[12],S=s[1],z=s[5],D=s[9],O=s[13],P=s[2],N=s[6],H=s[10],Y=s[14],q=s[3],W=s[7],Z=s[11],$=s[15];return r[0]=o*T+a*S+l*P+c*q,r[4]=o*b+a*z+l*N+c*W,r[8]=o*I+a*D+l*H+c*Z,r[12]=o*y+a*O+l*Y+c*$,r[1]=u*T+h*S+d*P+f*q,r[5]=u*b+h*z+d*N+f*W,r[9]=u*I+h*D+d*H+f*Z,r[13]=u*y+h*O+d*Y+f*$,r[2]=g*T+x*S+m*P+p*q,r[6]=g*b+x*z+m*N+p*W,r[10]=g*I+x*D+m*H+p*Z,r[14]=g*y+x*O+m*Y+p*$,r[3]=v*T+_*S+M*P+E*q,r[7]=v*b+_*z+M*N+E*W,r[11]=v*I+_*D+M*H+E*Z,r[15]=v*y+_*O+M*Y+E*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+m*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=h*m*c-x*d*c+x*l*f-a*m*f-h*l*p+a*d*p,_=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,M=u*x*c-g*h*c+g*a*f-o*x*f-u*a*p+o*h*p,E=g*h*l-u*x*l-g*a*d+o*x*d+u*a*m-o*h*m,T=t*v+n*_+s*M+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/T;return e[0]=v*b,e[1]=(x*d*r-h*m*r-x*s*f+n*m*f+h*s*p-n*d*p)*b,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*b,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*b,e[4]=_*b,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*b,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*b,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*b,e[8]=M*b,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*p-t*h*p)*b,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*b,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*b,e[12]=E*b,e[13]=(u*x*s-g*h*s+g*n*d-t*x*d-u*n*m+t*h*m)*b,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*b,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*b,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,x=o*u,m=o*h,p=a*h,v=l*c,_=l*u,M=l*h,E=n.x,T=n.y,b=n.z;return s[0]=(1-(x+p))*E,s[1]=(f+M)*E,s[2]=(g-_)*E,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(d+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+_)*b,s[9]=(m-v)*b,s[10]=(1-(d+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],$n.copy(this);let c=1/r,u=1/o,h=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,t.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=hi){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),f,g;if(a===hi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===xo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=hi){let l=this.elements,c=1/(t-e),u=1/(n-s),h=1/(o-r),d=(t+e)*c,f=(n+s)*u,g,x;if(a===hi)g=(o+r)*h,x=-2*h;else if(a===xo)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ks=new w,$n=new fe,g1=new w(0,0,0),x1=new w(1,1,1),ki=new w,la=new w,Ln=new w,Gf=new fe,Wf=new ti,Wa=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wa.DEFAULT_ORDER="XYZ";vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_1=0,Xf=new w,js=new ti,yi=new fe,ca=new w,io=new w,v1=new w,y1=new ti,qf=new w(1,0,0),Yf=new w(0,1,0),Zf=new w(0,0,1),M1={type:"added"},S1={type:"removed"},vt=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new Wa,n=new ti,s=new w(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new qe}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(qf,e)}rotateY(e){return this.rotateOnAxis(Yf,e)}rotateZ(e){return this.rotateOnAxis(Zf,e)}translateOnAxis(e,t){return Xf.copy(e).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qf,e)}translateY(e){return this.translateOnAxis(Yf,e)}translateZ(e){return this.translateOnAxis(Zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(io,ca,this.up):yi.lookAt(ca,io,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(yi),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(M1)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S1)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,v1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,y1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};vt.DEFAULT_UP=new w(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Qn=new w,Mi=new w,Yc=new w,Si=new w,Js=new w,$s=new w,Kf=new w,Zc=new w,Kc=new w,jc=new w,ua=!1,On=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),Mi.subVectors(n,t),Yc.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(Mi),l=Qn.dot(Yc),c=Mi.dot(Mi),u=Mi.dot(Yc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getUV(e,t,n,s,r,o,a,l){return ua===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ua=!0),this.getInterpolation(e,t,n,s,r,o,a,l)}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),Mi.subVectors(e,t),Qn.cross(Mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Qn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return ua===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ua=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,n),$s.subVectors(r,n),Zc.subVectors(e,n);let l=Js.dot(Zc),c=$s.dot(Zc);if(l<=0&&c<=0)return t.copy(n);Kc.subVectors(e,s);let u=Js.dot(Kc),h=$s.dot(Kc);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Js,o);jc.subVectors(e,r);let f=Js.dot(jc),g=$s.dot(jc);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector($s,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Kf.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Kf,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Js,o).addScaledVector($s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},ha={h:0,s:0,l:0};ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=$e.workingColorSpace){if(e=oh(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Jc(o,r,e+1/3),this.g=Jc(o,r,e),this.b=Jc(o,r,e-1/3)}return $e.toWorkingColorSpace(this,s),this}setStyle(e,t=ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ot){let n=om[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=Bc(e.r),this.g=Bc(e.g),this.b=Bc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ot){return $e.fromWorkingColorSpace(on.copy(this),e),Math.round(Nt(on.r*255,0,255))*65536+Math.round(Nt(on.g*255,0,255))*256+Math.round(Nt(on.b*255,0,255))}getHexString(e=ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=ot){$e.fromWorkingColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(ha);let n=ho(Hi.h,ha.h,t),s=ho(Hi.s,ha.s,t),r=ho(Hi.l,ha.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new ge;ge.NAMES=om;b1=0,An=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=ur,this.side=_n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gu,this.blendDst=xu,this.blendEquation=Vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(n.blending=this.blending),this.side!==_n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gu&&(n.blendSrc=this.blendSrc),this.blendDst!==xu&&(n.blendDst=this.blendDst),this.blendEquation!==Vn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Na&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},En=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=qp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zt=new w,da=new he,mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vu&&(e.usage=this.usage),e}},Xa=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},qa=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Gt=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},T1=0,Hn=new fe,$c=new vt,Qs=new w,Dn=new et,so=new et,Vt=new w,Xt=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rm(e)?qa:Xa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return $c.lookAt(e),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Gt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new et);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Et);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new w,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];so.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(Dn.min,so.min),Dn.expandByPoint(Vt),Vt.addVectors(Dn.max,so.max),Dn.expandByPoint(Vt)):(Dn.expandByPoint(so.min),Dn.expandByPoint(so.max))}Dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Vt.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(e,c),Vt.add(Qs)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let S=0;S<a;S++)c[S]=new w,u[S]=new w;let h=new w,d=new w,f=new w,g=new he,x=new he,m=new he,p=new w,v=new w;function _(S,z,D){h.fromArray(s,S*3),d.fromArray(s,z*3),f.fromArray(s,D*3),g.fromArray(o,S*2),x.fromArray(o,z*2),m.fromArray(o,D*2),d.sub(h),f.sub(h),x.sub(g),m.sub(g);let O=1/(x.x*m.y-m.x*x.y);isFinite(O)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-x.y).multiplyScalar(O),v.copy(f).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar(O),c[S].add(p),c[z].add(p),c[D].add(p),u[S].add(v),u[z].add(v),u[D].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let S=0,z=M.length;S<z;++S){let D=M[S],O=D.start,P=D.count;for(let N=O,H=O+P;N<H;N+=3)_(n[N+0],n[N+1],n[N+2])}let E=new w,T=new w,b=new w,I=new w;function y(S){b.fromArray(r,S*3),I.copy(b);let z=c[S];E.copy(z),E.sub(b.multiplyScalar(b.dot(z))).normalize(),T.crossVectors(I,z);let O=T.dot(u[S])<0?-1:1;l[S*4]=E.x,l[S*4+1]=E.y,l[S*4+2]=E.z,l[S*4+3]=O}for(let S=0,z=M.length;S<z;++S){let D=M[S],O=D.start,P=D.count;for(let N=O,H=O+P;N<H;N+=3)y(n[N+0]),y(n[N+1]),y(n[N+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new w,r=new w,o=new w,a=new w,l=new w,c=new w,u=new w,h=new w;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new mt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jf=new fe,vs=new Ei,fa=new Et,Jf=new w,er=new w,tr=new w,nr=new w,Qc=new w,pa=new w,ma=new he,ga=new he,xa=new he,$f=new w,Qf=new w,ep=new w,_a=new w,va=new w,lt=class extends vt{constructor(e=new Xt,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Qc.fromBufferAttribute(h,e),o?pa.addScaledVector(Qc,u):pa.addScaledVector(Qc.sub(t),u))}t.add(pa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(fa.containsPoint(vs.origin)===!1&&(vs.intersectSphere(fa,Jf)===null||vs.origin.distanceToSquared(Jf)>(e.far-e.near)**2))&&(jf.copy(r).invert(),vs.copy(e.ray).applyMatrix4(jf),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=_;M<E;M+=3){let T=a.getX(M),b=a.getX(M+1),I=a.getX(M+2);s=ya(this,p,e,n,c,u,h,T,b,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),M=a.getX(m+2);s=ya(this,o,e,n,c,u,h,v,_,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=_;M<E;M+=3){let T=M,b=M+1,I=M+2;s=ya(this,p,e,n,c,u,h,T,b,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,M=m+2;s=ya(this,o,e,n,c,u,h,v,_,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};ws=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(h,2));function g(x,m,p,v,_,M,E,T,b,I,y){let S=M/b,z=E/I,D=M/2,O=E/2,P=T/2,N=b+1,H=I+1,Y=0,q=0,W=new w;for(let Z=0;Z<H;Z++){let $=Z*z-O;for(let re=0;re<N;re++){let X=re*S-D;W[x]=X*v,W[m]=$*_,W[p]=P,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[p]=T>0?1:-1,u.push(W.x,W.y,W.z),h.push(re/b),h.push(1-Z/I),Y+=1}}for(let Z=0;Z<I;Z++)for(let $=0;$<b;$++){let re=d+$+N*Z,X=d+$+N*(Z+1),K=d+($+1)+N*(Z+1),ae=d+($+1)+N*Z;l.push(re,X,ae),l.push(X,K,ae),q+=6}a.addGroup(f,q,y),f+=q,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Rn={clone:xr,merge:pn},w1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w1,this.fragmentShader=R1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=E1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ya=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ut=class extends Ya{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ir=-90,sr=1,Tu=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new Ut(ir,sr,e,t);r.layers=this.layers,this.add(r);let o=new Ut(ir,sr,e,t);o.layers=this.layers,this.add(o);let a=new Ut(ir,sr,e,t);a.layers=this.layers,this.add(a);let l=new Ut(ir,sr,e,t);l.layers=this.layers,this.add(l);let c=new Ut(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Za=class extends jt{constructor(e,t,n,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:fr,super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Au=class extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(fo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===As?ot:Gn),this.texture=new Za(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ws(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Ot});r.uniforms.tEquirect.value=t;let o=new lt(s,r),a=t.minFilter;return t.minFilter===qi&&(t.minFilter=mn),new Tu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},eu=new w,C1=new w,P1=new qe,gn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=eu.subVectors(n,t).cross(C1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(eu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||P1.getNormalMatrix(e),s=this.coplanarPoint(eu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new Et,Ma=new w,_r=class{constructor(e=new gn,t=new gn,n=new gn,s=new gn,r=new gn,o=new gn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],_=s[14],M=s[15];if(n[0].setComponents(l-r,d-c,m-f,M-p).normalize(),n[1].setComponents(l+r,d+c,m+f,M+p).normalize(),n[2].setComponents(l+o,d+u,m+g,M+v).normalize(),n[3].setComponents(l-o,d-u,m-g,M-v).normalize(),n[4].setComponents(l-a,d-h,m-x,M-_).normalize(),t===hi)n[5].setComponents(l+a,d+h,m+x,M+_).normalize();else if(t===xo)n[5].setComponents(a,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};yo=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*d-o;for(let _=0;_<c;_++){let M=_*h-r;g.push(M,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let _=v+c*p,M=v+c*(p+1),E=v+1+c*(p+1),T=v+1+c*p;f.push(_,M,T),f.push(M,E,T)}this.setIndex(f),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},I1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,D1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U1=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,O1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,B1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k1=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,H1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,V1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,X1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,q1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,e_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,t_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,n_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,i_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,s_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l_="gl_FragColor = linearToOutputTexel( gl_FragColor );",c_=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,u_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,h_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,d_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,f_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,m_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,__=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,y_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,M_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,A_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,E_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,z_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,I_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,L_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,D_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,F_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,B_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,V_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Y_=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Z_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,K_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,j_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,J_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ev=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ov=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,pv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_v=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Mv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Av=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ev=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Fv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Bv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,kv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,qv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$v=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Qv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ey=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ty=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ny=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ry=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,oy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ay=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ly=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,cy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,uy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ve={alphahash_fragment:I1,alphahash_pars_fragment:L1,alphamap_fragment:D1,alphamap_pars_fragment:N1,alphatest_fragment:U1,alphatest_pars_fragment:O1,aomap_fragment:F1,aomap_pars_fragment:B1,batching_pars_vertex:k1,batching_vertex:H1,begin_vertex:V1,beginnormal_vertex:G1,bsdfs:W1,iridescence_fragment:X1,bumpmap_pars_fragment:q1,clipping_planes_fragment:Y1,clipping_planes_pars_fragment:Z1,clipping_planes_pars_vertex:K1,clipping_planes_vertex:j1,color_fragment:J1,color_pars_fragment:$1,color_pars_vertex:Q1,color_vertex:e_,common:t_,cube_uv_reflection_fragment:n_,defaultnormal_vertex:i_,displacementmap_pars_vertex:s_,displacementmap_vertex:r_,emissivemap_fragment:o_,emissivemap_pars_fragment:a_,colorspace_fragment:l_,colorspace_pars_fragment:c_,envmap_fragment:u_,envmap_common_pars_fragment:h_,envmap_pars_fragment:d_,envmap_pars_vertex:f_,envmap_physical_pars_fragment:A_,envmap_vertex:p_,fog_vertex:m_,fog_pars_vertex:g_,fog_fragment:x_,fog_pars_fragment:__,gradientmap_pars_fragment:v_,lightmap_fragment:y_,lightmap_pars_fragment:M_,lights_lambert_fragment:S_,lights_lambert_pars_fragment:b_,lights_pars_begin:T_,lights_toon_fragment:E_,lights_toon_pars_fragment:w_,lights_phong_fragment:R_,lights_phong_pars_fragment:C_,lights_physical_fragment:P_,lights_physical_pars_fragment:z_,lights_fragment_begin:I_,lights_fragment_maps:L_,lights_fragment_end:D_,logdepthbuf_fragment:N_,logdepthbuf_pars_fragment:U_,logdepthbuf_pars_vertex:O_,logdepthbuf_vertex:F_,map_fragment:B_,map_pars_fragment:k_,map_particle_fragment:H_,map_particle_pars_fragment:V_,metalnessmap_fragment:G_,metalnessmap_pars_fragment:W_,morphcolor_vertex:X_,morphnormal_vertex:q_,morphtarget_pars_vertex:Y_,morphtarget_vertex:Z_,normal_fragment_begin:K_,normal_fragment_maps:j_,normal_pars_fragment:J_,normal_pars_vertex:$_,normal_vertex:Q_,normalmap_pars_fragment:ev,clearcoat_normal_fragment_begin:tv,clearcoat_normal_fragment_maps:nv,clearcoat_pars_fragment:iv,iridescence_pars_fragment:sv,opaque_fragment:rv,packing:ov,premultiplied_alpha_fragment:av,project_vertex:lv,dithering_fragment:cv,dithering_pars_fragment:uv,roughnessmap_fragment:hv,roughnessmap_pars_fragment:dv,shadowmap_pars_fragment:fv,shadowmap_pars_vertex:pv,shadowmap_vertex:mv,shadowmask_pars_fragment:gv,skinbase_vertex:xv,skinning_pars_vertex:_v,skinning_vertex:vv,skinnormal_vertex:yv,specularmap_fragment:Mv,specularmap_pars_fragment:Sv,tonemapping_fragment:bv,tonemapping_pars_fragment:Tv,transmission_fragment:Av,transmission_pars_fragment:Ev,uv_pars_fragment:wv,uv_pars_vertex:Rv,uv_vertex:Cv,worldpos_vertex:Pv,background_vert:zv,background_frag:Iv,backgroundCube_vert:Lv,backgroundCube_frag:Dv,cube_vert:Nv,cube_frag:Uv,depth_vert:Ov,depth_frag:Fv,distanceRGBA_vert:Bv,distanceRGBA_frag:kv,equirect_vert:Hv,equirect_frag:Vv,linedashed_vert:Gv,linedashed_frag:Wv,meshbasic_vert:Xv,meshbasic_frag:qv,meshlambert_vert:Yv,meshlambert_frag:Zv,meshmatcap_vert:Kv,meshmatcap_frag:jv,meshnormal_vert:Jv,meshnormal_frag:$v,meshphong_vert:Qv,meshphong_frag:ey,meshphysical_vert:ty,meshphysical_frag:ny,meshtoon_vert:iy,meshtoon_frag:sy,points_vert:ry,points_frag:oy,shadow_vert:ay,shadow_frag:ly,sprite_vert:cy,sprite_frag:uy},ie={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},li={basic:{uniforms:pn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:pn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ge(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:pn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:pn([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:pn([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new ge(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:pn([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:pn([ie.points,ie.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:pn([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:pn([ie.common,ie.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:pn([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:pn([ie.sprite,ie.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:pn([ie.common,ie.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:pn([ie.lights,ie.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};li.physical={uniforms:pn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};Sa={r:0,b:0,g:0};Ki=class extends Ya{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lr=4,tp=[.125,.215,.35,.446,.526,.582],bs=20,tu=new Ki,np=new ge,nu=null,iu=0,su=0,Ss=(1+Math.sqrt(5))/2,rr=1/Ss,ip=[new w(1,1,1),new w(-1,1,1),new w(1,1,-1),new w(-1,1,-1),new w(0,Ss,rr),new w(0,Ss,-rr),new w(rr,0,Ss),new w(-rr,0,Ss),new w(Ss,rr,0),new w(-Ss,rr,0)],vr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nu,iu,su),e.scissorTest=!1,ba(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fr||e.mapping===pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Tn,format:xn,colorSpace:wt,depthBuffer:!1},s=sp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xy(r)),this._blurMaterial=_y(r,e,t)}return s}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,tu)}_sceneToCubeUV(e,t,n,s){let a=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(np),u.toneMapping=Xi,u.autoClear=!1;let f=new En({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new lt(new ws,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(np),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;ba(s,v*_,p>2?_:0,_,_),u.setRenderTarget(s),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===fr||e.mapping===pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=op()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ba(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,tu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ip[(s-1)%ip.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new lt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bs-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):bs;m>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);let p=[],v=0;for(let b=0;b<bs;++b){let I=b/x,y=Math.exp(-I*I/2);p.push(y),b===0?v+=y:b<m&&(v+=2*y)}for(let b=0;b<p.length;b++)p[b]=p[b]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let M=this._sizeLods[s],E=3*M*(s>_-lr?s-_+lr:0),T=4*(this._cubeSize-M);ba(t,E,T,3*M,2*M),l.setRenderTarget(t),l.render(h,tu)}};yr=class extends jt{constructor(e,t,n,s,r,o,a,l,c,u){if(u=u!==void 0?u:Ts,u!==Ts&&u!==Yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ts&&(n=Gi),n===void 0&&u===Yi&&(n=Ai),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:bt,this.minFilter=l!==void 0?l:bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cm=new jt,um=new yr(1,1);um.compareFunction=im;hm=new Ga,dm=new bu,fm=new Za,ap=[],lp=[],cp=new Float32Array(16),up=new Float32Array(9),hp=new Float32Array(4);Eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yy(t.type)}},wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f2(t.type)}},Ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ru=/(\w+)(\])?(\[|\.)?/g;dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);p2(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};m2=37297,g2=0;A2=/^[ \t]*#include +<([\w\d./]+)>/gm;E2=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);R2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;U2=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zu(e),t.set(e,n)),n}},zu=class{constructor(e){this.id=U2++,this.code=e,this.usedTimes=0}};G2=0;Iu=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lu=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Y2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;Du=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},bn=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q2={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nu=class extends Zi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=t.getContextAttributes(),m=null,p=null,v=[],_=[],M=new he,E=null,T=new Ut;T.layers.enable(1),T.viewport=new at;let b=new Ut;b.layers.enable(2),b.viewport=new at;let I=[T,b],y=new Du;y.layers.enable(1),y.layers.enable(2);let S=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let K=v[X];return K===void 0&&(K=new po,v[X]=K),K.getTargetRaySpace()},this.getControllerGrip=function(X){let K=v[X];return K===void 0&&(K=new po,v[X]=K),K.getGripSpace()},this.getHand=function(X){let K=v[X];return K===void 0&&(K=new po,v[X]=K),K.getHandSpace()};function D(X){let K=_.indexOf(X.inputSource);if(K===-1)return;let ae=v[K];ae!==void 0&&(ae.update(X.inputSource,X.frame,c||o),ae.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",P);for(let X=0;X<v.length;X++){let K=_[X];K!==null&&(_[X]=null,v[X].disconnect(K))}S=null,z=null,e.setRenderTarget(m),f=null,d=null,h=null,s=null,p=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",O),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(M),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Wt(f.framebufferWidth,f.framebufferHeight,{format:xn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let K=null,ae=null,ve=null;x.depth&&(ve=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=x.stencil?Yi:Ts,ae=x.stencil?Ai:Gi);let pe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(pe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new Wt(d.textureWidth,d.textureHeight,{format:xn,type:di,depthTexture:new yr(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ee=e.properties.get(p);Ee.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(X){for(let K=0;K<X.removed.length;K++){let ae=X.removed[K],ve=_.indexOf(ae);ve>=0&&(_[ve]=null,v[ve].disconnect(ae))}for(let K=0;K<X.added.length;K++){let ae=X.added[K],ve=_.indexOf(ae);if(ve===-1){for(let Ee=0;Ee<v.length;Ee++)if(Ee>=_.length){_.push(ae),ve=Ee;break}else if(_[Ee]===null){_[Ee]=ae,ve=Ee;break}if(ve===-1)break}let pe=v[ve];pe&&pe.connect(ae)}}let N=new w,H=new w;function Y(X,K,ae){N.setFromMatrixPosition(K.matrixWorld),H.setFromMatrixPosition(ae.matrixWorld);let ve=N.distanceTo(H),pe=K.projectionMatrix.elements,Ee=ae.projectionMatrix.elements,Re=pe[14]/(pe[10]-1),ye=pe[14]/(pe[10]+1),Ze=(pe[9]+1)/pe[5],F=(pe[9]-1)/pe[5],Dt=(pe[8]-1)/pe[0],Se=(Ee[8]+1)/Ee[0],ze=Re*Dt,xe=Re*Se,st=ve/(-Dt+Se),Fe=st*-Dt;K.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Fe),X.translateZ(st),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let C=Re+st,A=ye+st,B=ze-Fe,Q=xe+(ve-Fe),J=Ze*ye/A*C,ee=F*ye/A*C;X.projectionMatrix.makePerspective(B,Q,J,ee,C,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function q(X,K){K===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(K.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;y.near=b.near=T.near=X.near,y.far=b.far=T.far=X.far,(S!==y.near||z!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,z=y.far);let K=X.parent,ae=y.cameras;q(y,K);for(let ve=0;ve<ae.length;ve++)q(ae[ve],K);ae.length===2?Y(y,T,b):y.projectionMatrix.copy(T.projectionMatrix),W(X,y,K)};function W(X,K,ae){ae===null?X.matrix.copy(K.matrixWorld):(X.matrix.copy(ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(K.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=gr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)};let Z=null;function $(X,K){if(u=K.getViewerPose(c||o),g=K,u!==null){let ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let ve=!1;ae.length!==y.cameras.length&&(y.cameras.length=0,ve=!0);for(let pe=0;pe<ae.length;pe++){let Ee=ae[pe],Re=null;if(f!==null)Re=f.getViewport(Ee);else{let Ze=h.getViewSubImage(d,Ee);Re=Ze.viewport,pe===0&&(e.setRenderTargetTextures(p,Ze.colorTexture,d.ignoreDepthValues?void 0:Ze.depthStencilTexture),e.setRenderTarget(p))}let ye=I[pe];ye===void 0&&(ye=new Ut,ye.layers.enable(pe),ye.viewport=new at,I[pe]=ye),ye.matrix.fromArray(Ee.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Ee.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Re.x,Re.y,Re.width,Re.height),pe===0&&(y.matrix.copy(ye.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ve===!0&&y.cameras.push(ye)}}for(let ae=0;ae<v.length;ae++){let ve=_[ae],pe=v[ae];ve!==null&&pe!==void 0&&pe.update(ve,K,c||o)}Z&&Z(X,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let re=new lm;re.setAnimationLoop($),this.setAnimationLoop=function(X){Z=X},this.dispose=function(){}}};Mo=class{constructor(e={}){let{canvas:t=h1(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ot,this._useLegacyLights=!1,this.toneMapping=Xi,this.toneMappingExposure=1;let _=this,M=!1,E=0,T=0,b=null,I=-1,y=null,S=new at,z=new at,D=null,O=new ge(0),P=0,N=t.width,H=t.height,Y=1,q=null,W=null,Z=new at(0,0,N,H),$=new at(0,0,N,H),re=!1,X=new _r,K=!1,ae=!1,ve=null,pe=new fe,Ee=new he,Re=new w,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ze(){return b===null?Y:1}let F=n;function Dt(R,U){for(let V=0;V<R.length;V++){let G=R[V],k=t.getContext(G,U);if(k!==null)return k}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",le,!1),F===null){let U=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&U.shift(),F=Dt(U,R),F===null)throw Dt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&F instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Se,ze,xe,st,Fe,C,A,B,Q,J,ee,_e,se,de,be,De,j,Je,Ge,Ne,Te,me,Be,je;function nt(){Se=new yy(F),ze=new py(F,Se,e),Se.init(ze),me=new $2(F,Se,ze),xe=new j2(F,Se,ze),st=new by(F),Fe=new F2,C=new J2(F,Se,xe,Fe,ze,me,st),A=new gy(_),B=new vy(_),Q=new z1(F,ze),Be=new dy(F,Se,Q,ze),J=new My(F,Q,st,Be),ee=new wy(F,J,Q,st),Ge=new Ey(F,ze,C),De=new my(Fe),_e=new O2(_,A,B,Se,ze,Be,De),se=new eM(_,Fe),de=new k2,be=new q2(Se,ze),Je=new hy(_,A,B,xe,ee,d,l),j=new K2(_,ee,ze),je=new tM(F,st,ze,xe),Ne=new fy(F,Se,st,ze),Te=new Sy(F,Se,st,ze),st.programs=_e.programs,_.capabilities=ze,_.extensions=Se,_.properties=Fe,_.renderLists=de,_.shadowMap=j,_.state=xe,_.info=st}nt();let Oe=new Nu(_,F);this.xr=Oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let R=Se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(N,H,!1))},this.getSize=function(R){return R.set(N,H)},this.setSize=function(R,U,V=!0){if(Oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,H=U,t.width=Math.floor(R*Y),t.height=Math.floor(U*Y),V===!0&&(t.style.width=R+"px",t.style.height=U+"px"),this.setViewport(0,0,R,U)},this.getDrawingBufferSize=function(R){return R.set(N*Y,H*Y).floor()},this.setDrawingBufferSize=function(R,U,V){N=R,H=U,Y=V,t.width=Math.floor(R*V),t.height=Math.floor(U*V),this.setViewport(0,0,R,U)},this.getCurrentViewport=function(R){return R.copy(S)},this.getViewport=function(R){return R.copy(Z)},this.setViewport=function(R,U,V,G){R.isVector4?Z.set(R.x,R.y,R.z,R.w):Z.set(R,U,V,G),xe.viewport(S.copy(Z).multiplyScalar(Y).floor())},this.getScissor=function(R){return R.copy($)},this.setScissor=function(R,U,V,G){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,U,V,G),xe.scissor(z.copy($).multiplyScalar(Y).floor())},this.getScissorTest=function(){return re},this.setScissorTest=function(R){xe.setScissorTest(re=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){W=R},this.getClearColor=function(R){return R.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(R=!0,U=!0,V=!0){let G=0;if(R){let k=!1;if(b!==null){let ue=b.texture.format;k=ue===Qp||ue===$p||ue===Jp}if(k){let ue=b.texture.type,Me=ue===di||ue===Gi||ue===ih||ue===Ai||ue===Kp||ue===jp,Pe=Je.getClearColor(),Ue=Je.getClearAlpha(),We=Pe.r,ke=Pe.g,He=Pe.b;Me?(f[0]=We,f[1]=ke,f[2]=He,f[3]=Ue,F.clearBufferuiv(F.COLOR,0,f)):(g[0]=We,g[1]=ke,g[2]=He,g[3]=Ue,F.clearBufferiv(F.COLOR,0,g))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT),V&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",le,!1),de.dispose(),be.dispose(),Fe.dispose(),A.dispose(),B.dispose(),ee.dispose(),Be.dispose(),je.dispose(),_e.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",hn),Oe.removeEventListener("sessionend",ft),ve&&(ve.dispose(),ve=null),dn.stop()};function ne(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=st.autoReset,U=j.enabled,V=j.autoUpdate,G=j.needsUpdate,k=j.type;nt(),st.autoReset=R,j.enabled=U,j.autoUpdate=V,j.needsUpdate=G,j.type=k}function le(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ce(R){let U=R.target;U.removeEventListener("dispose",ce),Ie(U)}function Ie(R){Ce(R),Fe.remove(R)}function Ce(R){let U=Fe.get(R).programs;U!==void 0&&(U.forEach(function(V){_e.releaseProgram(V)}),R.isShaderMaterial&&_e.releaseShaderCache(R))}this.renderBufferDirect=function(R,U,V,G,k,ue){U===null&&(U=ye);let Me=k.isMesh&&k.matrixWorld.determinant()<0,Pe=tx(R,U,V,G,k);xe.setMaterial(G,Me);let Ue=V.index,We=1;if(G.wireframe===!0){if(Ue=J.getWireframeAttribute(V),Ue===void 0)return;We=2}let ke=V.drawRange,He=V.attributes.position,At=ke.start*We,In=(ke.start+ke.count)*We;ue!==null&&(At=Math.max(At,ue.start*We),In=Math.min(In,(ue.start+ue.count)*We)),Ue!==null?(At=Math.max(At,0),In=Math.min(In,Ue.count)):He!=null&&(At=Math.max(At,0),In=Math.min(In,He.count));let Ht=In-At;if(Ht<0||Ht===1/0)return;Be.setup(k,G,Pe,V,Ue);let xi,_t=Ne;if(Ue!==null&&(xi=Q.get(Ue),_t=Te,_t.setIndex(xi)),k.isMesh)G.wireframe===!0?(xe.setLineWidth(G.wireframeLinewidth*Ze()),_t.setMode(F.LINES)):_t.setMode(F.TRIANGLES);else if(k.isLine){let Xe=G.linewidth;Xe===void 0&&(Xe=1),xe.setLineWidth(Xe*Ze()),k.isLineSegments?_t.setMode(F.LINES):k.isLineLoop?_t.setMode(F.LINE_LOOP):_t.setMode(F.LINE_STRIP)}else k.isPoints?_t.setMode(F.POINTS):k.isSprite&&_t.setMode(F.TRIANGLES);if(k.isBatchedMesh)_t.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)_t.renderInstances(At,Ht,k.count);else if(V.isInstancedBufferGeometry){let Xe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Rc=Math.min(V.instanceCount,Xe);_t.renderInstances(At,Ht,Rc)}else _t.render(At,Ht)};function ht(R,U,V){R.transparent===!0&&R.side===Nn&&R.forceSinglePass===!1?(R.side=ln,R.needsUpdate=!0,ta(R,U,V),R.side=_n,R.needsUpdate=!0,ta(R,U,V),R.side=Nn):ta(R,U,V)}this.compile=function(R,U,V=null){V===null&&(V=R),m=be.get(V),m.init(),v.push(m),V.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),R!==V&&R.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights(_._useLegacyLights);let G=new Set;return R.traverse(function(k){let ue=k.material;if(ue)if(Array.isArray(ue))for(let Me=0;Me<ue.length;Me++){let Pe=ue[Me];ht(Pe,V,k),G.add(Pe)}else ht(ue,V,k),G.add(ue)}),v.pop(),m=null,G},this.compileAsync=function(R,U,V=null){let G=this.compile(R,U,V);return new Promise(k=>{function ue(){if(G.forEach(function(Me){Fe.get(Me).currentProgram.isReady()&&G.delete(Me)}),G.size===0){k(R);return}setTimeout(ue,10)}Se.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let dt=null;function kt(R){dt&&dt(R)}function hn(){dn.stop()}function ft(){dn.start()}let dn=new lm;dn.setAnimationLoop(kt),typeof self!="undefined"&&dn.setContext(self),this.setAnimationLoop=function(R){dt=R,Oe.setAnimationLoop(R),R===null?dn.stop():dn.start()},Oe.addEventListener("sessionstart",hn),Oe.addEventListener("sessionend",ft),this.render=function(R,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(U),U=Oe.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,U,b),m=be.get(R,v.length),m.init(),v.push(m),pe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),X.setFromProjectionMatrix(pe),ae=this.localClippingEnabled,K=De.init(this.clippingPlanes,ae),x=de.get(R,p.length),x.init(),p.push(x),ai(R,U,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(q,W),this.info.render.frame++,K===!0&&De.beginShadows();let V=m.state.shadowsArray;if(j.render(V,R,U),K===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset(),Je.render(x,R),m.setupLights(_._useLegacyLights),U.isArrayCamera){let G=U.cameras;for(let k=0,ue=G.length;k<ue;k++){let Me=G[k];Kd(x,R,Me,Me.viewport)}}else Kd(x,R,U);b!==null&&(C.updateMultisampleRenderTarget(b),C.updateRenderTargetMipmap(b)),R.isScene===!0&&R.onAfterRender(_,R,U),Be.resetDefaultState(),I=-1,y=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function ai(R,U,V,G){if(R.visible===!1)return;if(R.layers.test(U.layers)){if(R.isGroup)V=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(U);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||X.intersectsSprite(R)){G&&Re.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pe);let Me=ee.update(R),Pe=R.material;Pe.visible&&x.push(R,Me,Pe,V,Re.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||X.intersectsObject(R))){let Me=ee.update(R),Pe=R.material;if(G&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Re.copy(R.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Re.copy(Me.boundingSphere.center)),Re.applyMatrix4(R.matrixWorld).applyMatrix4(pe)),Array.isArray(Pe)){let Ue=Me.groups;for(let We=0,ke=Ue.length;We<ke;We++){let He=Ue[We],At=Pe[He.materialIndex];At&&At.visible&&x.push(R,Me,At,V,Re.z,He)}}else Pe.visible&&x.push(R,Me,Pe,V,Re.z,null)}}let ue=R.children;for(let Me=0,Pe=ue.length;Me<Pe;Me++)ai(ue[Me],U,V,G)}function Kd(R,U,V,G){let k=R.opaque,ue=R.transmissive,Me=R.transparent;m.setupLightsView(V),K===!0&&De.setGlobalState(_.clippingPlanes,V),ue.length>0&&ex(k,ue,U,V),G&&xe.viewport(S.copy(G)),k.length>0&&ea(k,U,V),ue.length>0&&ea(ue,U,V),Me.length>0&&ea(Me,U,V),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function ex(R,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let ue=ze.isWebGL2;ve===null&&(ve=new Wt(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")?Tn:di,minFilter:qi,samples:ue?4:0})),_.getDrawingBufferSize(Ee),ue?ve.setSize(Ee.x,Ee.y):ve.setSize(ka(Ee.x),ka(Ee.y));let Me=_.getRenderTarget();_.setRenderTarget(ve),_.getClearColor(O),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear();let Pe=_.toneMapping;_.toneMapping=Xi,ea(R,V,G),C.updateMultisampleRenderTarget(ve),C.updateRenderTargetMipmap(ve);let Ue=!1;for(let We=0,ke=U.length;We<ke;We++){let He=U[We],At=He.object,In=He.geometry,Ht=He.material,xi=He.group;if(Ht.side===Nn&&At.layers.test(G.layers)){let _t=Ht.side;Ht.side=ln,Ht.needsUpdate=!0,jd(At,V,G,In,Ht,xi),Ht.side=_t,Ht.needsUpdate=!0,Ue=!0}}Ue===!0&&(C.updateMultisampleRenderTarget(ve),C.updateRenderTargetMipmap(ve)),_.setRenderTarget(Me),_.setClearColor(O,P),_.toneMapping=Pe}function ea(R,U,V){let G=U.isScene===!0?U.overrideMaterial:null;for(let k=0,ue=R.length;k<ue;k++){let Me=R[k],Pe=Me.object,Ue=Me.geometry,We=G===null?Me.material:G,ke=Me.group;Pe.layers.test(V.layers)&&jd(Pe,U,V,Ue,We,ke)}}function jd(R,U,V,G,k,ue){R.onBeforeRender(_,U,V,G,k,ue),R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),k.onBeforeRender(_,U,V,G,R,ue),k.transparent===!0&&k.side===Nn&&k.forceSinglePass===!1?(k.side=ln,k.needsUpdate=!0,_.renderBufferDirect(V,U,G,k,R,ue),k.side=_n,k.needsUpdate=!0,_.renderBufferDirect(V,U,G,k,R,ue),k.side=Nn):_.renderBufferDirect(V,U,G,k,R,ue),R.onAfterRender(_,U,V,G,k,ue)}function ta(R,U,V){U.isScene!==!0&&(U=ye);let G=Fe.get(R),k=m.state.lights,ue=m.state.shadowsArray,Me=k.state.version,Pe=_e.getParameters(R,k.state,ue,U,V),Ue=_e.getProgramCacheKey(Pe),We=G.programs;G.environment=R.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(R.isMeshStandardMaterial?B:A).get(R.envMap||G.environment),We===void 0&&(R.addEventListener("dispose",ce),We=new Map,G.programs=We);let ke=We.get(Ue);if(ke!==void 0){if(G.currentProgram===ke&&G.lightsStateVersion===Me)return $d(R,Pe),ke}else Pe.uniforms=_e.getUniforms(R),R.onBuild(V,Pe,_),R.onBeforeCompile(Pe,_),ke=_e.acquireProgram(Pe,Ue),We.set(Ue,ke),G.uniforms=Pe.uniforms;let He=G.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(He.clippingPlanes=De.uniform),$d(R,Pe),G.needsLights=ix(R),G.lightsStateVersion=Me,G.needsLights&&(He.ambientLightColor.value=k.state.ambient,He.lightProbe.value=k.state.probe,He.directionalLights.value=k.state.directional,He.directionalLightShadows.value=k.state.directionalShadow,He.spotLights.value=k.state.spot,He.spotLightShadows.value=k.state.spotShadow,He.rectAreaLights.value=k.state.rectArea,He.ltc_1.value=k.state.rectAreaLTC1,He.ltc_2.value=k.state.rectAreaLTC2,He.pointLights.value=k.state.point,He.pointLightShadows.value=k.state.pointShadow,He.hemisphereLights.value=k.state.hemi,He.directionalShadowMap.value=k.state.directionalShadowMap,He.directionalShadowMatrix.value=k.state.directionalShadowMatrix,He.spotShadowMap.value=k.state.spotShadowMap,He.spotLightMatrix.value=k.state.spotLightMatrix,He.spotLightMap.value=k.state.spotLightMap,He.pointShadowMap.value=k.state.pointShadowMap,He.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=ke,G.uniformsList=null,ke}function Jd(R){if(R.uniformsList===null){let U=R.currentProgram.getUniforms();R.uniformsList=dr.seqWithValue(U.seq,R.uniforms)}return R.uniformsList}function $d(R,U){let V=Fe.get(R);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function tx(R,U,V,G,k){U.isScene!==!0&&(U=ye),C.resetTextureUnits();let ue=U.fog,Me=G.isMeshStandardMaterial?U.environment:null,Pe=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:wt,Ue=(G.isMeshStandardMaterial?B:A).get(G.envMap||Me),We=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ke=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),He=!!V.morphAttributes.position,At=!!V.morphAttributes.normal,In=!!V.morphAttributes.color,Ht=Xi;G.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Ht=_.toneMapping);let xi=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_t=xi!==void 0?xi.length:0,Xe=Fe.get(G),Rc=m.state.lights;if(K===!0&&(ae===!0||R!==y)){let kn=R===y&&G.id===I;De.setState(G,R,kn)}let St=!1;G.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Rc.state.version||Xe.outputColorSpace!==Pe||k.isBatchedMesh&&Xe.batching===!1||!k.isBatchedMesh&&Xe.batching===!0||k.isInstancedMesh&&Xe.instancing===!1||!k.isInstancedMesh&&Xe.instancing===!0||k.isSkinnedMesh&&Xe.skinning===!1||!k.isSkinnedMesh&&Xe.skinning===!0||k.isInstancedMesh&&Xe.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Xe.instancingColor===!1&&k.instanceColor!==null||Xe.envMap!==Ue||G.fog===!0&&Xe.fog!==ue||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==De.numPlanes||Xe.numIntersection!==De.numIntersection)||Xe.vertexAlphas!==We||Xe.vertexTangents!==ke||Xe.morphTargets!==He||Xe.morphNormals!==At||Xe.morphColors!==In||Xe.toneMapping!==Ht||ze.isWebGL2===!0&&Xe.morphTargetsCount!==_t)&&(St=!0):(St=!0,Xe.__version=G.version);let ms=Xe.currentProgram;St===!0&&(ms=ta(G,U,k));let Qd=!1,eo=!1,Cc=!1,sn=ms.getUniforms(),gs=Xe.uniforms;if(xe.useProgram(ms.program)&&(Qd=!0,eo=!0,Cc=!0),G.id!==I&&(I=G.id,eo=!0),Qd||y!==R){sn.setValue(F,"projectionMatrix",R.projectionMatrix),sn.setValue(F,"viewMatrix",R.matrixWorldInverse);let kn=sn.map.cameraPosition;kn!==void 0&&kn.setValue(F,Re.setFromMatrixPosition(R.matrixWorld)),ze.logarithmicDepthBuffer&&sn.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&sn.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,eo=!0,Cc=!0)}if(k.isSkinnedMesh){sn.setOptional(F,k,"bindMatrix"),sn.setOptional(F,k,"bindMatrixInverse");let kn=k.skeleton;kn&&(ze.floatVertexTextures?(kn.boneTexture===null&&kn.computeBoneTexture(),sn.setValue(F,"boneTexture",kn.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&(sn.setOptional(F,k,"batchingTexture"),sn.setValue(F,"batchingTexture",k._matricesTexture,C));let Pc=V.morphAttributes;if((Pc.position!==void 0||Pc.normal!==void 0||Pc.color!==void 0&&ze.isWebGL2===!0)&&Ge.update(k,V,ms),(eo||Xe.receiveShadow!==k.receiveShadow)&&(Xe.receiveShadow=k.receiveShadow,sn.setValue(F,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(gs.envMap.value=Ue,gs.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),eo&&(sn.setValue(F,"toneMappingExposure",_.toneMappingExposure),Xe.needsLights&&nx(gs,Cc),ue&&G.fog===!0&&se.refreshFogUniforms(gs,ue),se.refreshMaterialUniforms(gs,G,Y,H,ve),dr.upload(F,Jd(Xe),gs,C)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(dr.upload(F,Jd(Xe),gs,C),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&sn.setValue(F,"center",k.center),sn.setValue(F,"modelViewMatrix",k.modelViewMatrix),sn.setValue(F,"normalMatrix",k.normalMatrix),sn.setValue(F,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let kn=G.uniformsGroups;for(let zc=0,sx=kn.length;zc<sx;zc++)if(ze.isWebGL2){let ef=kn[zc];je.update(ef,ms),je.bind(ef,ms)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ms}function nx(R,U){R.ambientLightColor.needsUpdate=U,R.lightProbe.needsUpdate=U,R.directionalLights.needsUpdate=U,R.directionalLightShadows.needsUpdate=U,R.pointLights.needsUpdate=U,R.pointLightShadows.needsUpdate=U,R.spotLights.needsUpdate=U,R.spotLightShadows.needsUpdate=U,R.rectAreaLights.needsUpdate=U,R.hemisphereLights.needsUpdate=U}function ix(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(R,U,V){Fe.get(R.texture).__webglTexture=U,Fe.get(R.depthTexture).__webglTexture=V;let G=Fe.get(R);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,U){let V=Fe.get(R);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(R,U=0,V=0){b=R,E=U,T=V;let G=!0,k=null,ue=!1,Me=!1;if(R){let Ue=Fe.get(R);Ue.__useDefaultFramebuffer!==void 0?(xe.bindFramebuffer(F.FRAMEBUFFER,null),G=!1):Ue.__webglFramebuffer===void 0?C.setupRenderTarget(R):Ue.__hasExternalTextures&&C.rebindTextures(R,Fe.get(R.texture).__webglTexture,Fe.get(R.depthTexture).__webglTexture);let We=R.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Me=!0);let ke=Fe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ke[U])?k=ke[U][V]:k=ke[U],ue=!0):ze.isWebGL2&&R.samples>0&&C.useMultisampledRTT(R)===!1?k=Fe.get(R).__webglMultisampledFramebuffer:Array.isArray(ke)?k=ke[V]:k=ke,S.copy(R.viewport),z.copy(R.scissor),D=R.scissorTest}else S.copy(Z).multiplyScalar(Y).floor(),z.copy($).multiplyScalar(Y).floor(),D=re;if(xe.bindFramebuffer(F.FRAMEBUFFER,k)&&ze.drawBuffers&&G&&xe.drawBuffers(R,k),xe.viewport(S),xe.scissor(z),xe.setScissorTest(D),ue){let Ue=Fe.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ue.__webglTexture,V)}else if(Me){let Ue=Fe.get(R.texture),We=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.__webglTexture,V||0,We)}I=-1},this.readRenderTargetPixels=function(R,U,V,G,k,ue,Me){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Me!==void 0&&(Pe=Pe[Me]),Pe){xe.bindFramebuffer(F.FRAMEBUFFER,Pe);try{let Ue=R.texture,We=Ue.format,ke=Ue.type;if(We!==xn&&me.convert(We)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let He=ke===Tn&&(Se.has("EXT_color_buffer_half_float")||ze.isWebGL2&&Se.has("EXT_color_buffer_float"));if(ke!==di&&me.convert(ke)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ke===ui&&(ze.isWebGL2||Se.has("OES_texture_float")||Se.has("WEBGL_color_buffer_float")))&&!He){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=R.width-G&&V>=0&&V<=R.height-k&&F.readPixels(U,V,G,k,me.convert(We),me.convert(ke),ue)}finally{let Ue=b!==null?Fe.get(b).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,Ue)}}},this.copyFramebufferToTexture=function(R,U,V=0){let G=Math.pow(2,-V),k=Math.floor(U.image.width*G),ue=Math.floor(U.image.height*G);C.setTexture2D(U,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,R.x,R.y,k,ue),xe.unbindTexture()},this.copyTextureToTexture=function(R,U,V,G=0){let k=U.image.width,ue=U.image.height,Me=me.convert(V.format),Pe=me.convert(V.type);C.setTexture2D(V,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment),U.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,G,R.x,R.y,k,ue,Me,Pe,U.image.data):U.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,G,R.x,R.y,U.mipmaps[0].width,U.mipmaps[0].height,Me,U.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,G,R.x,R.y,Me,Pe,U.image),G===0&&V.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),xe.unbindTexture()},this.copyTextureToTexture3D=function(R,U,V,G,k=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ue=R.max.x-R.min.x+1,Me=R.max.y-R.min.y+1,Pe=R.max.z-R.min.z+1,Ue=me.convert(G.format),We=me.convert(G.type),ke;if(G.isData3DTexture)C.setTexture3D(G,0),ke=F.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)C.setTexture2DArray(G,0),ke=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let He=F.getParameter(F.UNPACK_ROW_LENGTH),At=F.getParameter(F.UNPACK_IMAGE_HEIGHT),In=F.getParameter(F.UNPACK_SKIP_PIXELS),Ht=F.getParameter(F.UNPACK_SKIP_ROWS),xi=F.getParameter(F.UNPACK_SKIP_IMAGES),_t=V.isCompressedTexture?V.mipmaps[k]:V.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,_t.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_t.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,R.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,R.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,R.min.z),V.isDataTexture||V.isData3DTexture?F.texSubImage3D(ke,k,U.x,U.y,U.z,ue,Me,Pe,Ue,We,_t.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),F.compressedTexSubImage3D(ke,k,U.x,U.y,U.z,ue,Me,Pe,Ue,_t.data)):F.texSubImage3D(ke,k,U.x,U.y,U.z,ue,Me,Pe,Ue,We,_t),F.pixelStorei(F.UNPACK_ROW_LENGTH,He),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At),F.pixelStorei(F.UNPACK_SKIP_PIXELS,In),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ht),F.pixelStorei(F.UNPACK_SKIP_IMAGES,xi),k===0&&G.generateMipmaps&&F.generateMipmap(ke),xe.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),xe.unbindTexture()},this.resetState=function(){E=0,T=0,b=null,xe.reset(),Be.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===rh?"display-p3":"srgb",t.unpackColorSpace=$e.workingColorSpace===xl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ot?As:nm}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===As?ot:wt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Uu=class extends Mo{};Uu.prototype.isWebGL1Renderer=!0;Ka=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},So=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new w,bo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Sp=new w,bp=new at,Tp=new at,nM=new w,Ap=new fe,Ta=new w,ou=new Et,Ep=new fe,au=new Ei,ja=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=af,this.bindMatrix=new fe,this.bindMatrixInverse=new fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new et),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingBox.expandByPoint(Ta)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Et),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingSphere.expandByPoint(Ta)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ou.copy(this.boundingSphere),ou.applyMatrix4(s),e.ray.intersectsSphere(ou)!==!1&&(Ep.copy(s).invert(),au.copy(e.ray).applyMatrix4(Ep),!(this.boundingBox!==null&&au.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,au)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===af?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zx?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;bp.fromBufferAttribute(s.attributes.skinIndex,e),Tp.fromBufferAttribute(s.attributes.skinWeight,e),Sp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Tp.getComponent(r);if(o!==0){let a=bp.getComponent(r);Ap.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(nM.copy(Sp).applyMatrix4(Ap),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},To=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ji=class extends jt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=bt,u=bt,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wp=new fe,iM=new fe,Ja=class i{constructor(e=[],t=[]){this.uuid=ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:iM;wp.multiplyMatrices(a,t[r]),wp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ji(t,e,e,xn,ui);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new To),this.bones.push(o),this.boneInverses.push(new fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Rs=class extends mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},or=new fe,Rp=new fe,Aa=[],Cp=new et,sM=new fe,ro=new lt,oo=new Et,$a=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new et),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),Cp.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(Cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Et),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),oo.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),e.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),Rp.multiplyMatrices(n,or),ro.matrixWorld=Rp,ro.raycast(e,Aa);for(let o=0,a=Aa.length;o<a;o++){let l=Aa[o];l.instanceId=r,l.object=this,t.push(l)}Aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};Ou=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,s=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let r=n[this.index];s.push(r),this.index++,r.start=e.start,r.count=e.count,r.z=t}reset(){this.list.length=0,this.index=0}},ar="batchId",Vi=new fe,Pp=new fe,aM=new fe,zp=new fe,lu=new _r,Ea=new et,Ms=new Et,ao=new w,cu=new Ou,an=new lt,wa=[];Qa=class extends lt{get maxGeometryCount(){return this._maxGeometryCount}constructor(e,t,n=t*2,s){super(new Xt,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawRanges=[],this._reservedRanges=[],this._visibility=[],this._active=[],this._bounds=[],this._maxGeometryCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._visibilityChanged=!0,this._matricesTexture=null,this._initMatricesTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxGeometryCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new ji(t,e,e,xn,ui);this._matricesTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,s=this._maxGeometryCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let a in e.attributes){let l=e.getAttribute(a),{array:c,itemSize:u,normalized:h}=l,d=new c.constructor(n*u),f=new l.constructor(d,u,h);f.setUsage(l.usage),t.setAttribute(a,f)}if(e.getIndex()!==null){let a=n>65536?new Uint32Array(r):new Uint16Array(r);t.setIndex(new mt(a,1))}let o=s>65536?new Uint32Array(n):new Uint16Array(n);t.setAttribute(ar,new mt(o,1)),this._geometryInitialized=!0}}_validateGeometry(e){if(e.getAttribute(ar))throw new Error(`BatchedMesh: Geometry cannot use attribute "${ar}"`);let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(n===ar)continue;if(!e.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=e.getAttribute(n),r=t.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new et);let e=this._geometryCount,t=this.boundingBox,n=this._active;t.makeEmpty();for(let s=0;s<e;s++)n[s]!==!1&&(this.getMatrixAt(s,Vi),this.getBoundingBoxAt(s,Ea).applyMatrix4(Vi),t.union(Ea))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Et);let e=this._geometryCount,t=this.boundingSphere,n=this._active;t.makeEmpty();for(let s=0;s<e;s++)n[s]!==!1&&(this.getMatrixAt(s,Vi),this.getBoundingSphereAt(s,Ms).applyMatrix4(Vi),t.union(Ms))}addGeometry(e,t=-1,n=-1){if(this._initializeGeometry(e),this._validateGeometry(e),this._geometryCount>=this._maxGeometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");let s={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1},r=null,o=this._reservedRanges,a=this._drawRanges,l=this._bounds;this._geometryCount!==0&&(r=o[o.length-1]),t===-1?s.vertexCount=e.getAttribute("position").count:s.vertexCount=t,r===null?s.vertexStart=0:s.vertexStart=r.vertexStart+r.vertexCount;let c=e.getIndex(),u=c!==null;if(u&&(n===-1?s.indexCount=c.count:s.indexCount=n,r===null?s.indexStart=0:s.indexStart=r.indexStart+r.indexCount),s.indexStart!==-1&&s.indexStart+s.indexCount>this._maxIndexCount||s.vertexStart+s.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let h=this._visibility,d=this._active,f=this._matricesTexture,g=this._matricesTexture.image.data;h.push(!0),d.push(!0);let x=this._geometryCount;this._geometryCount++,aM.toArray(g,x*16),f.needsUpdate=!0,o.push(s),a.push({start:u?s.indexStart:s.vertexStart,count:-1}),l.push({boxInitialized:!1,box:new et,sphereInitialized:!1,sphere:new Et});let m=this.geometry.getAttribute(ar);for(let p=0;p<s.vertexCount;p++)m.setX(s.vertexStart+p,x);return m.needsUpdate=!0,this.setGeometryAt(x,e),x}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._reservedRanges[e];if(s&&o.count>a.indexCount||t.attributes.position.count>a.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.vertexCount;for(let f in n.attributes){if(f===ar)continue;let g=t.getAttribute(f),x=n.getAttribute(f);lM(g,x,l);let m=g.itemSize;for(let p=g.count,v=c;p<v;p++){let _=l+p;for(let M=0;M<m;M++)x.setComponent(_,M,0)}x.needsUpdate=!0}if(s){let f=a.indexStart;for(let g=0;g<o.count;g++)r.setX(f+g,l+o.getX(g));for(let g=o.count,x=a.indexCount;g<x;g++)r.setX(f+g,l);r.needsUpdate=!0}let u=this._bounds[e];t.boundingBox!==null?(u.box.copy(t.boundingBox),u.boxInitialized=!0):u.boxInitialized=!1,t.boundingSphere!==null?(u.sphere.copy(t.boundingSphere),u.sphereInitialized=!0):u.sphereInitialized=!1;let h=this._drawRanges[e],d=t.getAttribute("position");return h.count=s?o.count:d.count,this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._active;return e>=t.length||t[e]===!1?this:(t[e]=!1,this._visibilityChanged=!0,this)}getBoundingBoxAt(e,t){if(this._active[e]===!1)return this;let s=this._bounds[e],r=s.box,o=this.geometry;if(s.boxInitialized===!1){r.makeEmpty();let a=o.index,l=o.attributes.position,c=this._drawRanges[e];for(let u=c.start,h=c.start+c.count;u<h;u++){let d=u;a&&(d=a.getX(d)),r.expandByPoint(ao.fromBufferAttribute(l,d))}s.boxInitialized=!0}return t.copy(r),t}getBoundingSphereAt(e,t){if(this._active[e]===!1)return this;let s=this._bounds[e],r=s.sphere,o=this.geometry;if(s.sphereInitialized===!1){r.makeEmpty(),this.getBoundingBoxAt(e,Ea),Ea.getCenter(r.center);let a=o.index,l=o.attributes.position,c=this._drawRanges[e],u=0;for(let h=c.start,d=c.start+c.count;h<d;h++){let f=h;a&&(f=a.getX(f)),ao.fromBufferAttribute(l,f),u=Math.max(u,r.center.distanceToSquared(ao))}r.radius=Math.sqrt(u),s.sphereInitialized=!0}return t.copy(r),t}setMatrixAt(e,t){let n=this._active,s=this._matricesTexture,r=this._matricesTexture.image.data,o=this._geometryCount;return e>=o||n[e]===!1?this:(t.toArray(r,e*16),s.needsUpdate=!0,this)}getMatrixAt(e,t){let n=this._active,s=this._matricesTexture.image.data,r=this._geometryCount;return e>=r||n[e]===!1?null:t.fromArray(s,e*16)}setVisibleAt(e,t){let n=this._visibility,s=this._active,r=this._geometryCount;return e>=r||s[e]===!1||n[e]===t?this:(n[e]=t,this._visibilityChanged=!0,this)}getVisibleAt(e){let t=this._visibility,n=this._active,s=this._geometryCount;return e>=s||n[e]===!1?!1:t[e]}raycast(e,t){let n=this._visibility,s=this._active,r=this._drawRanges,o=this._geometryCount,a=this.matrixWorld,l=this.geometry;an.material=this.material,an.geometry.index=l.index,an.geometry.attributes=l.attributes,an.geometry.boundingBox===null&&(an.geometry.boundingBox=new et),an.geometry.boundingSphere===null&&(an.geometry.boundingSphere=new Et);for(let c=0;c<o;c++){if(!n[c]||!s[c])continue;let u=r[c];an.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(c,an.matrixWorld).premultiply(a),this.getBoundingBoxAt(c,an.geometry.boundingBox),this.getBoundingSphereAt(c,an.geometry.boundingSphere),an.raycast(e,wa);for(let h=0,d=wa.length;h<d;h++){let f=wa[h];f.object=this,f.batchId=c,t.push(f)}wa.length=0}an.material=null,an.geometry.index=null,an.geometry.attributes={},an.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._drawRanges=e._drawRanges.map(t=>({...t})),this._reservedRanges=e._reservedRanges.map(t=>({...t})),this._visibility=e._visibility.slice(),this._active=e._active.slice(),this._bounds=e._bounds.map(t=>({boxInitialized:t.boxInitialized,box:t.box.clone(),sphereInitialized:t.sphereInitialized,sphere:t.sphere.clone()})),this._maxGeometryCount=e._maxGeometryCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.slice(),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this}onBeforeRender(e,t,n,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=s.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._visibility,c=this._multiDrawStarts,u=this._multiDrawCounts,h=this._drawRanges,d=this.perObjectFrustumCulled;d&&(zp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),lu.setFromProjectionMatrix(zp,e.isWebGPURenderer?xo:hi));let f=0;if(this.sortObjects){Pp.copy(this.matrixWorld).invert(),ao.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Pp);for(let m=0,p=l.length;m<p;m++)if(l[m]){this.getMatrixAt(m,Vi),this.getBoundingSphereAt(m,Ms).applyMatrix4(Vi);let v=!1;if(d&&(v=!lu.intersectsSphere(Ms)),!v){let _=ao.distanceTo(Ms.center);cu.push(h[m],_)}}let g=cu.list,x=this.customSort;x===null?g.sort(r.transparent?oM:rM):x.call(this,g,n);for(let m=0,p=g.length;m<p;m++){let v=g[m];c[f]=v.start*a,u[f]=v.count,f++}cu.reset()}else for(let g=0,x=l.length;g<x;g++)if(l[g]){let m=!1;if(d&&(this.getMatrixAt(g,Vi),this.getBoundingSphereAt(g,Ms).applyMatrix4(Vi),m=!lu.intersectsSphere(Ms)),!m){let p=h[g];c[f]=p.start*a,u[f]=p.count,f++}}this._multiDrawCount=f,this._visibilityChanged=!1}onBeforeShadow(e,t,n,s,r,o){this.onBeforeRender(e,null,s,r,o)}},Ao=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ip=new w,Lp=new w,Dp=new fe,uu=new Ei,Ra=new Et,Mr=class extends vt{constructor(e=new Xt,t=new Ao){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ip.fromBufferAttribute(t,s-1),Lp.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ip.distanceTo(Lp);e.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;Dp.copy(s).invert(),uu.copy(e.ray).applyMatrix4(Dp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new w,u=new w,h=new w,d=new w,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let _=p,M=v-1;_<M;_+=f){let E=g.getX(_),T=g.getX(_+1);if(c.fromBufferAttribute(m,E),u.fromBufferAttribute(m,T),uu.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let I=e.ray.origin.distanceTo(d);I<e.near||I>e.far||t.push({distance:I,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let _=p,M=v-1;_<M;_+=f){if(c.fromBufferAttribute(m,_),u.fromBufferAttribute(m,_+1),uu.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let T=e.ray.origin.distanceTo(d);T<e.near||T>e.far||t.push({distance:T,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Np=new w,Up=new w,el=class extends Mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Np.fromBufferAttribute(t,s),Up.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Np.distanceTo(Up);e.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},tl=class extends Mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Eo=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Op=new fe,Fu=new Ei,Ca=new Et,Pa=new w,nl=class extends vt{constructor(e=new Xt,t=new Eo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;Op.copy(s).invert(),Fu.copy(e.ray).applyMatrix4(Op);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Pa.fromBufferAttribute(h,m),Fp(Pa,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Pa.fromBufferAttribute(h,g),Fp(Pa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};il=class extends jt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bu=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new he:new w);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new w,s=[],r=[],o=[],a=new w,l=new fe;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new w)}r[0]=new w,o[0]=new w;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Nt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Nt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};za=new w,hu=new lh,du=new lh,fu=new lh,Cs=class extends Bu{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new w){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(za.subVectors(s[0],s[1]).add(s[0]),c=za);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(za.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=za),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),hu.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,x,m),du.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,x,m),fu.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(hu.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),du.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),fu.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(hu.calc(l),du.calc(l),fu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new w().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},sl=class i extends Xt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new w,g=new he;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,_=v,M=v+n+1,E=v+n+2,T=v+1;a.push(_,M,T),a.push(M,E,T)}}this.setIndex(a),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},rl=class extends xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wi=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wn=class extends wi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ol=class extends An{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};Ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ku=class extends Ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lf,endingEnd:Lf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Df:r=e,a=2*t-n;break;case Nf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Df:o=e,l=2*n-t;break;case Nf:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let E=0;E!==a;++E)r[E]=p*o[u+E]+v*o[c+E]+_*o[l+E]+M*o[h+E];return r}},Hu=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Vu=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ia(t,this.TimeBufferType),this.values=Ia(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ia(e.times,Array),values:Ia(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ku(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case Es:t=this.InterpolantFactoryMethodLinear;break;case Oc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Es;case this.InterpolantFactoryMethodSmooth:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&cM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Es;$i=class extends Xn{};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=mr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;al=class extends Xn{};al.prototype.ValueTypeName="color";Ri=class extends Xn{};Ri.prototype.ValueTypeName="number";Gu=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)ti.slerpFlat(r,0,o,c-a,o,c,l);return r}},fi=class extends Xn{InterpolantFactoryMethodLinear(e){return new Gu(this.times,this.values,this.getValueSize(),e)}};fi.prototype.ValueTypeName="quaternion";fi.prototype.DefaultInterpolation=Es;fi.prototype.InterpolantFactoryMethodSmooth=void 0;Qi=class extends Xn{};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=mr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;Ci=class extends Xn{};Ci.prototype.ValueTypeName="vector";ll=class{constructor(e,t=-1,n,s=kx){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ei(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(dM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=uM(l);l=Bp(l,1,u),c=Bp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ri(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,x){if(f.length!==0){let m=[],p=[];pm(f,m,p,g),m.length!==0&&x.push(new h(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){let _=d[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}s.push(new Ri(".morphTargetInfluence["+x+"]",m,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(Ci,f+".position",d,"pos",s),n(fi,f+".quaternion",d,"rot",s),n(Ci,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};Wi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},wo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},fM=new wo,Pi=class{constructor(e){this.manager=e!==void 0?e:fM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";bi={},Wu=class extends Error{constructor(e,t){super(e),this.response=t}},Ro=class extends Pi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Wi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(bi[e]!==void 0){bi[e].push({onLoad:t,onProgress:n,onError:s});return}bi[e]=[],bi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let u=bi[e],h=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){v();function v(){h.read().then(({done:_,value:M})=>{if(_)p.close();else{x+=M.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let T=0,b=u.length;T<b;T++){let I=u[T];I.onProgress&&I.onProgress(E)}p.enqueue(M),v()}})}}});return new Response(m)}else throw new Wu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Wi.add(e,c);let u=bi[e];delete bi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=bi[e];if(u===void 0)throw this.manager.itemError(e),c;delete bi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Xu=class extends Pi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Wi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=_o("img");function l(){u(),Wi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},Sr=class extends Pi{constructor(e){super(e)}load(e,t,n,s){let r=new jt,o=new Xu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},br=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},cl=class extends br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pu=new fe,kp=new w,Hp=new w,Co=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kp.setFromMatrixPosition(e.matrixWorld),t.position.copy(kp),Hp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hp),t.updateMatrixWorld(),pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qu=class extends Co{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Tr=class extends br{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new qu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vp=new fe,lo=new w,mu=new w,Yu=class extends Co{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lo.setFromMatrixPosition(e.matrixWorld),n.position.copy(lo),mu.copy(n.position),mu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(mu),n.updateMatrixWorld(),s.makeTranslation(-lo.x,-lo.y,-lo.z),Vp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vp)}},Ps=class extends br{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Zu=class extends Co{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ar=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Zu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},es=class{static decodeText(e){if(typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch(n){return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ul=class extends Pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Wi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Wi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Wi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Wi.add(e,l),r.manager.itemStart(e)}},hl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Gp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Gp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};ch="\\[\\]\\.:\\/",pM=new RegExp("["+ch+"]","g"),uh="[^"+ch+"]",mM="[^"+ch.replace("\\.","")+"]",gM=/((?:WC+[\/:])*)/.source.replace("WC",uh),xM=/(WCOD+)?/.source.replace("WCOD",mM),_M=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),vM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),yM=new RegExp("^"+gM+xM+_M+vM+"$"),MM=["material","materials","bones","map"],Ku=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pM,"")}static parseTrackName(e){let t=yM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);MM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Ku;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];sb=new Float32Array(1),Po=class{constructor(e,t,n=0,s=1/0){this.ray=new Ei(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return ju(e,this,n,t),n.sort(Wp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ju(e[s],this,n,t);return n.sort(Wp),n}};Xp=new w,La=new w,wn=class{constructor(e=new w,t=new w){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Xp.subVectors(e,this.start),La.subVectors(this.end,this.start);let n=La.dot(La),r=La.dot(Xp)/n;return t&&(r=Nt(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160")});function hh(i,e){if(e===tm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Io||e===gl){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Io)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var gm=oe(()=>{tt()});function SM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function AM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new wi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:_n})),i.DefaultMaterial}function zs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ns(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function EM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function wM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function RM(i){let e,t=i.extensions&&i.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ph(t.attributes):e=i.indices+":"+ph(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ph(i.targets[n]);return e}function ph(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Fh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function CM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}function zM(i,e,t){let n=e.attributes,s=new et;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new w(l[0],l[1],l[2]),new w(c[0],c[1],c[2])),a.normalized){let u=Fh(Rr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new w,l=new w;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Fh(Rr[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Et;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function ym(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Oh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return $e.workingColorSpace!==wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),ns(i,e),zM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?EM(i,e.targets,t):i})}var Do,Ke,mh,gh,xh,_h,vh,yh,Mh,Sh,bh,Th,Ah,Eh,wh,Rh,Ch,Ph,zh,Mm,Lo,xm,Ih,Lh,Dh,Nh,vl,bM,Uh,qn,Rr,_m,vm,dh,Oh,ts,TM,fh,PM,Bh,Sm=oe(()=>{tt();gm();Do=class extends Pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _h(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new zh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=es.extractUrlBase(e);o=es.resolveURL(c,this.path)}else o=es.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ro(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Mm){try{o[Ke.KHR_BINARY_GLTF]=new Ih(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Bh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Ke.KHR_MATERIALS_UNLIT:o[h]=new gh;break;case Ke.KHR_DRACO_MESH_COMPRESSION:o[h]=new Lh(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:o[h]=new Dh;break;case Ke.KHR_MESH_QUANTIZATION:o[h]=new Nh;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mh=class{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ge(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],wt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ar(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ps(u),c.distance=h;break;case"spot":c=new Tr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ns(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},gh=class{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return En}extendParams(e,t,n){let s=[];e.color=new ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],wt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ot))}return Promise.all(s)}},xh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},_h=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(a,a)}return Promise.all(r)}},vh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},yh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],wt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ot)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(a[0],a[1],a[2],wt),Promise.all(r)}},bh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Th=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(a[0],a[1],a[2],wt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ot)),Promise.all(r)}},Ah=class{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Eh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},wh=class{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Rh=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ch=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ph=class{constructor(e){this.name=Ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},zh=class{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==qn.TRIANGLES&&c.mode!==qn.TRIANGLE_STRIP&&c.mode!==qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let x=new fe,m=new w,p=new ti,v=new w(1,1,1),_=new $a(g.geometry,g.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&v.fromBufferAttribute(l.SCALE,M),_.setMatrixAt(M,x.compose(m,p,v));for(let M in l)if(M==="_COLOR_0"){let E=l[M];_.instanceColor=new Rs(E.array,E.itemSize,E.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,l[M]);vt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Mm="glTF",Lo=12,xm={JSON:1313821514,BIN:5130562},Ih=class{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Lo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Mm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Lo,r=new DataView(e,Lo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===xm.JSON){let c=new Uint8Array(e,Lo+o,a);this.content=n.decode(c)}else if(l===xm.BIN){let c=Lo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Lh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Oh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Oh[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Rr[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(f)},a,c,wt,d)})})}},Dh=class{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Nh=class{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}},vl=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,v=1-m,_=p-d+h;for(let M=0;M!==a;M++){let E=o[x+M+a],T=o[x+M+l]*u,b=o[g+M+a],I=o[g+M]*u;r[M]=v*E+_*T+m*b+p*I}return r}},bM=new ti,Uh=class extends vl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return bM.fromArray(r).normalize().toArray(r),r}},qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Rr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_m={9728:bt,9729:mn,9984:Ua,9985:nh,9986:co,9987:qi},vm={33071:Un,33648:go,10497:vn},dh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Oh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ts={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},TM={CUBICSPLINE:void 0,LINEAR:Es,STEP:mr},fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};PM=new fe,Bh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new SM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator!="undefined"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap=="undefined"||n||s&&r<98?this.textureLoader=new Sr(this.options.manager):this.textureLoader=new ul(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ro(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return zs(r,a,s),ns(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(es.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=dh[s.type],a=Rr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new mt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=dh[s.type],c=Rr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(f&&f!==h){let p=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(v);_||(x=new c(a,p*f,s.count*f/u),_=new So(x,f/u),t.cache.add(v,_)),m=new bo(_,l,d%f/u,g)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),m=new mt(x,l,g);if(s.sparse!==void 0){let p=dh.SCALAR,v=Rr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,E=new v(o[1],_,s.sparse.count*p),T=new c(o[2],M,s.sparse.count*l);a!==null&&(m=new mt(m.array.slice(),m.itemSize,m.normalized));for(let b=0,I=E.length;b<I;b++){let y=E[b];if(m.setX(y,T[b*l]),l>=2&&m.setY(y,T[b*l+1]),l>=3&&m.setZ(y,T[b*l+2]),l>=4&&m.setW(y,T[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=_m[d.magFilter]||mn,u.minFilter=_m[d.minFilter]||qi,u.wrapS=vm[d.wrapS]||vn,u.wrapT=vm[d.wrapT]||vn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new jt(x);m.needsUpdate=!0,d(m)}),t.load(es.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),h.userData.mimeType=o.mimeType||CM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Eo,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ao,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return wi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Ke.KHR_MATERIALS_UNLIT]){let h=s[Ke.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new ge(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],wt),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,ot)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Nn);let u=r.alphaMode||fh.OPAQUE;if(u===fh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===fh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==En&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==En&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==En){let h=r.emissiveFactor;a.emissive=new ge().setRGB(h[0],h[1],h[2],wt)}return r.emissiveTexture!==void 0&&o!==En&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ot)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ns(h,r),t.associations.set(h,{materials:e}),r.extensions&&zs(s,h,r),h})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ym(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=RM(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=ym(new Xt,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?AM(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=o[f],p,v=c[f];if(m.mode===qn.TRIANGLES||m.mode===qn.TRIANGLE_STRIP||m.mode===qn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ja(x,v):new lt(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===qn.TRIANGLE_STRIP?p.geometry=hh(p.geometry,gl):m.mode===qn.TRIANGLE_FAN&&(p.geometry=hh(p.geometry,Io));else if(m.mode===qn.LINES)p=new el(x,v);else if(m.mode===qn.LINE_STRIP)p=new Mr(x,v);else if(m.mode===qn.LINE_LOOP)p=new tl(x,v);else if(m.mode===qn.POINTS)p=new nl(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&wM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ns(p,r),m.extensions&&zs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&zs(s,h[0],r),h[0];let d=new bn;r.extensions&&zs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ut(sm.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ki(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ns(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new fe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ja(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let v=0,_=d.length;v<_;v++){let M=d[v],E=f[v],T=g[v],b=x[v],I=m[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let y=n._createAnimationTracks(M,E,T,b,I);if(y)for(let S=0;S<y.length;S++)p.push(y[S])}return new ll(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,PM)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new To:c.length>1?u=new bn:c.length===1?u=c[0]:u=new vt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ns(u,r),r.extensions&&zs(n,u,r),r.matrix!==void 0){let h=new fe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new bn;n.name&&(r.name=s.createUniqueName(n.name)),ns(r,n),n.extensions&&zs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof An||d instanceof jt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ts[r.path]===ts.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ts[r.path]){case ts.weights:c=Ri;break;case ts.rotation:c=fi;break;case ts.position:case ts.scale:c=Ci;break;default:n.itemSize===1?c=Ri:c=Ci;break}let u=s.interpolation!==void 0?TM[s.interpolation]:Es,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+ts[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Fh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof fi?Uh:vl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var is,yl=oe(()=>{is={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`}});var yn,IM,kh,LM,pi,Is=oe(()=>{tt();yn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},IM=new Ki(-1,1,1,-1,0,1),kh=class extends Xt{constructor(){super(),this.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gt([0,2,0,0,2,0],2))}},LM=new kh,pi=class{constructor(e){this._mesh=new lt(LM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,IM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Ml,bm=oe(()=>{tt();Is();Ml=class extends yn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Rn.clone(e.uniforms),this.material=new xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new pi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var No,Sl,Hh=oe(()=>{Is();No=class extends yn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Sl=class extends yn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var bl,Tm=oe(()=>{tt();yl();bm();Hh();Hh();bl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new he);this._width=n.width,this._height=n.height,t=new Wt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ml(is),this.copyPass.material.blending=Ot,this.clock=new hl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}No!==void 0&&(o instanceof No?n=!0:o instanceof Sl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Tl,Am=oe(()=>{tt();Is();Tl=class extends yn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ge}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}});function Em(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=DM(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],l=2*Math.PI*a/n,c=new w(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new ji(s,e,e);return r.wrapS=vn,r.wrapT=vn,r.needsUpdate=!0,r}function DM(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var Uo,Oo,Al,wm=oe(()=>{tt();Uo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new he},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new fe},cameraProjectionMatrixInverse:{value:new fe},cameraWorldMatrix:{value:new fe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new w(-1,-1,-1)},sceneBoxMax:{value:new w(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0, totalWeight = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Oo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Al={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`}});function Vh(i,e,t){let n=NM(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function NM(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new w(Math.cos(r),Math.sin(r),o))}return n}var Fo,Rm=oe(()=>{tt();Fo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Vh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new he},cameraProjectionMatrixInverse:{value:new fe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`}});var El,Cm=oe(()=>{El=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),u=(3-Math.sqrt(3))/6,h=(l+c)*u,d=l-h,f=c-h,g=e-d,x=t-f,m,p;g>x?(m=1,p=0):(m=0,p=1);let v=g-m+u,_=x-p+u,M=g-1+2*u,E=x-1+2*u,T=l&255,b=c&255,I=this.perm[T+this.perm[b]]%12,y=this.perm[T+m+this.perm[b+p]]%12,S=this.perm[T+1+this.perm[b+1]]%12,z=.5-g*g-x*x;z<0?n=0:(z*=z,n=z*z*this.dot(this.grad3[I],g,x));let D=.5-v*v-_*_;D<0?s=0:(D*=D,s=D*D*this.dot(this.grad3[y],v,_));let O=.5-M*M-E*E;return O<0?r=0:(O*=O,r=O*O*this.dot(this.grad3[S],M,E)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,c=(e+t+n)*.3333333333333333,u=Math.floor(e+c),h=Math.floor(t+c),d=Math.floor(n+c),f=1/6,g=(u+h+d)*f,x=u-g,m=h-g,p=d-g,v=e-x,_=t-m,M=n-p,E,T,b,I,y,S;v>=_?_>=M?(E=1,T=0,b=0,I=1,y=1,S=0):v>=M?(E=1,T=0,b=0,I=1,y=0,S=1):(E=0,T=0,b=1,I=1,y=0,S=1):_<M?(E=0,T=0,b=1,I=0,y=1,S=1):v<M?(E=0,T=1,b=0,I=0,y=1,S=1):(E=0,T=1,b=0,I=1,y=1,S=0);let z=v-E+f,D=_-T+f,O=M-b+f,P=v-I+2*f,N=_-y+2*f,H=M-S+2*f,Y=v-1+3*f,q=_-1+3*f,W=M-1+3*f,Z=u&255,$=h&255,re=d&255,X=this.perm[Z+this.perm[$+this.perm[re]]]%12,K=this.perm[Z+E+this.perm[$+T+this.perm[re+b]]]%12,ae=this.perm[Z+I+this.perm[$+y+this.perm[re+S]]]%12,ve=this.perm[Z+1+this.perm[$+1+this.perm[re+1]]]%12,pe=.6-v*v-_*_-M*M;pe<0?s=0:(pe*=pe,s=pe*pe*this.dot3(this.grad3[X],v,_,M));let Ee=.6-z*z-D*D-O*O;Ee<0?r=0:(Ee*=Ee,r=Ee*Ee*this.dot3(this.grad3[K],z,D,O));let Re=.6-P*P-N*N-H*H;Re<0?o=0:(Re*=Re,o=Re*Re*this.dot3(this.grad3[ae],P,N,H));let ye=.6-Y*Y-q*q-W*W;return ye<0?a=0:(ye*=ye,a=ye*ye*this.dot3(this.grad3[ve],Y,q,W)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,h,d,f,g,x=(e+t+n+s)*l,m=Math.floor(e+x),p=Math.floor(t+x),v=Math.floor(n+x),_=Math.floor(s+x),M=(m+p+v+_)*c,E=m-M,T=p-M,b=v-M,I=_-M,y=e-E,S=t-T,z=n-b,D=s-I,O=y>S?32:0,P=y>z?16:0,N=S>z?8:0,H=y>D?4:0,Y=S>D?2:0,q=z>D?1:0,W=O+P+N+H+Y+q,Z=o[W][0]>=3?1:0,$=o[W][1]>=3?1:0,re=o[W][2]>=3?1:0,X=o[W][3]>=3?1:0,K=o[W][0]>=2?1:0,ae=o[W][1]>=2?1:0,ve=o[W][2]>=2?1:0,pe=o[W][3]>=2?1:0,Ee=o[W][0]>=1?1:0,Re=o[W][1]>=1?1:0,ye=o[W][2]>=1?1:0,Ze=o[W][3]>=1?1:0,F=y-Z+c,Dt=S-$+c,Se=z-re+c,ze=D-X+c,xe=y-K+2*c,st=S-ae+2*c,Fe=z-ve+2*c,C=D-pe+2*c,A=y-Ee+3*c,B=S-Re+3*c,Q=z-ye+3*c,J=D-Ze+3*c,ee=y-1+4*c,_e=S-1+4*c,se=z-1+4*c,de=D-1+4*c,be=m&255,De=p&255,j=v&255,Je=_&255,Ge=a[be+a[De+a[j+a[Je]]]]%32,Ne=a[be+Z+a[De+$+a[j+re+a[Je+X]]]]%32,Te=a[be+K+a[De+ae+a[j+ve+a[Je+pe]]]]%32,me=a[be+Ee+a[De+Re+a[j+ye+a[Je+Ze]]]]%32,Be=a[be+1+a[De+1+a[j+1+a[Je+1]]]]%32,je=.6-y*y-S*S-z*z-D*D;je<0?u=0:(je*=je,u=je*je*this.dot4(r[Ge],y,S,z,D));let nt=.6-F*F-Dt*Dt-Se*Se-ze*ze;nt<0?h=0:(nt*=nt,h=nt*nt*this.dot4(r[Ne],F,Dt,Se,ze));let Oe=.6-xe*xe-st*st-Fe*Fe-C*C;Oe<0?d=0:(Oe*=Oe,d=Oe*Oe*this.dot4(r[Te],xe,st,Fe,C));let ne=.6-A*A-B*B-Q*Q-J*J;ne<0?f=0:(ne*=ne,f=ne*ne*this.dot4(r[me],A,B,Q,J));let L=.6-ee*ee-_e*_e-se*se-de*de;return L<0?g=0:(L*=L,g=L*L*this.dot4(r[Be],ee,_e,se,de)),27*(u+h+d+f+g)}}});var Cr,Pm=oe(()=>{tt();Is();wm();Rm();yl();Cm();Cr=class i extends yn{constructor(e,t,n,s,r,o,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Em(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Wt(this.width,this.height,{type:Tn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new xt({defines:Object.assign({},Uo.defines),uniforms:Rn.clone(Uo.uniforms),vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader,blending:Ot,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.definesPERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ol,this.normalMaterial.blending=Ot,this.pdMaterial=new xt({defines:Object.assign({},Fo.defines),uniforms:Rn.clone(Fo.uniforms),vertexShader:Fo.vertexShader,fragmentShader:Fo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new xt({defines:Object.assign({},Oo.defines),uniforms:Rn.clone(Oo.uniforms),vertexShader:Oo.vertexShader,fragmentShader:Oo.fragmentShader,blending:Ot}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new xt({uniforms:Rn.clone(is.uniforms),vertexShader:is.vertexShader,fragmentShader:is.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:pl,blendDst:Er,blendEquation:Vn,blendSrcAlpha:fl,blendDstAlpha:Er,blendEquationAlpha:Vn}),this.blendMaterial=new xt({uniforms:Rn.clone(Al.uniforms),vertexShader:Al.vertexShader,fragmentShader:Al.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ju,blendSrc:pl,blendDst:Er,blendEquation:Vn,blendSrcAlpha:fl,blendDstAlpha:Er,blendEquationAlpha:Vn}),this.fsQuad=new pi(null),this.originalClearColor=new ge,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new yr,this.depthTexture.format=Yi,this.depthTexture.type=Ai,this.normalRenderTarget=new Wt(this.width,this.height,{minFilter:bt,magFilter:bt,type:Tn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Vh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ot,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ot,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ot,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ot,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ot,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,s,r){e.getClearColor(this.originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}renderOverride(e,t,n,s,r){e.getClearColor(this.originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){let s=t.get(n);n.visible=s}),t.clear()}generateNoise(e=64){let t=new El,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new ji(s,e,e,xn,di);return r.wrapS=vn,r.wrapT=vn,r.needsUpdate=!0,r}};Cr.OUTPUT={Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5}});var zm,Im=oe(()=>{zm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var wl,Lm=oe(()=>{tt();Is();Im();wl=class extends yn{constructor(){super();let e=zm;this.uniforms=Rn.clone(e.uniforms),this.material=new rl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new pi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$u?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Qu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===eh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===th&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Dm,Nm=oe(()=>{tt();Dm={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ge(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var Pr,Um=oe(()=>{tt();Is();yl();Nm();Pr=class i extends yn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new ge(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Wt(r,o,{type:Tn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Wt(r,o,{type:Tn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Wt(r,o,{type:Tn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Dm;this.highPassUniforms=Rn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new he(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=is;this.copyUniforms=Rn.clone(u.uniforms),this.blendMaterial=new xt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Da,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ge,this.oldClearAlpha=1,this.basic=new En,this.fsQuad=new pi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new he(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new xt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Pr.BlurDirectionX=new he(1,0);Pr.BlurDirectionY=new he(0,1)});var Gh,Om=oe(()=>{Gh={floors:[{name:"CONSULT. INDIF. 01",floor:"terreo",kind:"consultorio",x0:17.95,x1:21.35,z0:13.86,z1:17.08,mat:"porcelain"},{name:"CONSULT. INDIF. 02",floor:"terreo",kind:"consultorio",x0:21.46,x1:24.85,z0:13.86,z1:17.08,mat:"porcelain"},{name:"CONSULT. INDIF. 03",floor:"terreo",kind:"consultorio",x0:24.96,x1:28.35,z0:13.86,z1:17.08,mat:"porcelain"},{name:"CONSULT. UROLOGIA / GINECOLOGIA",floor:"terreo",kind:"consultorio",x0:28.47,x1:32.55,z0:13.87,z1:17.08,mat:"porcelain"},{name:"TESTE ERGOM\xC9TRICO",floor:"terreo",kind:"exame",x0:17.96,x1:20.94,z0:8.11,z1:12.16,mat:"porcelain"},{name:"VESTI\xC1RIO",floor:"terreo",kind:"vestiario",x0:21.05,x1:22.55,z0:8.11,z1:9.98,mat:"vinyl"},{name:"ULTRASSONOGRAFIA",floor:"terreo",kind:"exame",x0:22.65,x1:25.04,z0:8.11,z1:12.1,mat:"porcelain"},{name:"SALA DE PROCEDIMENTOS",floor:"terreo",kind:"exame",x0:25.17,x1:28.05,z0:8.11,z1:12.1,mat:"porcelain"},{name:"CONSULT. INDIF. 04",floor:"terreo",kind:"consultorio",x0:29.75,x1:32.55,z0:7.94,z1:12.1,mat:"porcelain"},{name:"SALA DE UTILIDADES",floor:"terreo",kind:"utilidades",x0:29.73,x1:32.55,z0:5.76,z1:7.82,mat:"porcelain"},{name:"CONSULT. INDIF. 05",floor:"terreo",kind:"consultorio",x0:29.75,x1:32.55,z0:3.45,z1:5.62,mat:"porcelain"},{name:"T.I.",floor:"terreo",kind:"ti",x0:23.45,x1:24.45,z0:5.98,z1:8,mat:"porcelain"},{name:"I.S. NORTE",floor:"terreo",kind:"wc",x0:30.96,x1:32.55,z0:12.21,z1:13.7,mat:"ceramic"},{name:"I.S. CENTRO",floor:"terreo",kind:"wc",x0:21.05,x1:22.54,z0:11.19,z1:12.11,mat:"ceramic"},{name:"I.S.M. FUNC.",floor:"terreo",kind:"wc",x0:25.76,x1:26.85,z0:6.01,z1:8,mat:"ceramic"},{name:"I.S.F. FUNC.",floor:"terreo",kind:"wc",x0:26.95,x1:28.05,z0:5.99,z1:8,mat:"ceramic"},{name:"I.S. P.C.D. PAC.",floor:"terreo",kind:"wc",x0:22.88,x1:24.45,z0:1.95,z1:5.9,mat:"ceramic"},{name:"I.S.F. PAC.",floor:"terreo",kind:"wc",x0:25.47,x1:26.34,z0:.82,z1:4.44,mat:"ceramic"},{name:"I.S.M. PAC.",floor:"terreo",kind:"wc",x0:27.38,x1:28.35,z0:2.04,z1:4.36,mat:"ceramic"},{name:"INFUS\xC3O",floor:"terreo",kind:"infusao",x0:28.46,x1:30.7,z0:.61,z1:3.28,mat:"vinyl"},{name:"RECEP\xC7\xC3O / ESPERA",floor:"terreo",kind:"recepcao",x0:14.75,x1:17.4,z0:5.35,z1:7.4,mat:"porcelain"},{name:"ESPERA SUL",floor:"terreo",kind:"espera",x0:14.75,x1:17.4,z0:.45,z1:3.8,mat:"vinyl"},{name:"ESPERA NORTE",floor:"terreo",kind:"espera_faixa",x0:17.9,x1:21.2,z0:6.9,z1:7.95,mat:"vinyl"},{name:"CONSULT. PEDIATRIA 01",floor:"pav2",kind:"consultorio",x0:14.55,x1:18.2,z0:6.06,z1:9.8,mat:"porcelain"},{name:"CONSULT. PEDIATRIA 02",floor:"pav2",kind:"consultorio",x0:18.31,x1:21.7,z0:6.06,z1:9.8,mat:"porcelain"},{name:"CONSULT. INDIF. 06",floor:"pav2",kind:"consultorio",x0:21.8,x1:25.21,z0:6.1,z1:9.8,mat:"porcelain"},{name:"CONSULT. PEDIATRIA 03",floor:"pav2",kind:"consultorio",x0:14.55,x1:17.8,z0:.2,z1:4.04,mat:"porcelain"},{name:"I.S. FEM / FRALD\xC1RIO",floor:"pav2",kind:"wc_fraldario",x0:14.55,x1:16.55,z0:4.16,z1:5.95,mat:"ceramic"},{name:"I.S. MASC.",floor:"pav2",kind:"wc",x0:16.55,x1:17.86,z0:4.16,z1:5.95,mat:"ceramic"},{name:"ESPERA",floor:"pav2",kind:"espera",x0:21.1,x1:24.7,z0:3.25,z1:5.6,mat:"vinyl"},{name:"ESPA\xC7O KIDS",floor:"pav2",kind:"kids",x0:22.75,x1:24.75,z0:.75,z1:2.45,mat:"vinyl"}],walls:[{room:"CONSULT. INDIF. 01",floor:"terreo",side:"s",feature:!1,x:19.043,z:13.865,sx:2.178,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. INDIF. 01",floor:"terreo",side:"s",feature:!1,x:21.28,z:13.865,sx:.132,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. INDIF. 01",floor:"terreo",side:"s",feature:!1,x:19.65,z:13.865,sx:3.392,sz:.002,y0:2.1,sy:1.21,color:"#d5ebe6"},{room:"CONSULT. INDIF. 01",floor:"terreo",side:"n",feature:!1,x:19.65,z:17.075,sx:3.392,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. INDIF. 01",floor:"terreo",side:"n",feature:!1,x:19.65,z:17.075,sx:3.392,sz:.002,y0:2.1,sy:1.21,color:"#d5ebe6"},{room:"CONSULT. INDIF. 02",floor:"terreo",side:"s",feature:!1,x:22.549,z:13.865,sx:2.17,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 02",floor:"terreo",side:"s",feature:!1,x:24.7805,z:13.865,sx:.131,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 02",floor:"terreo",side:"s",feature:!1,x:23.155,z:13.865,sx:3.382,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"CONSULT. INDIF. 02",floor:"terreo",side:"n",feature:!1,x:23.155,z:17.075,sx:3.382,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 02",floor:"terreo",side:"n",feature:!1,x:23.155,z:17.075,sx:3.382,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"CONSULT. INDIF. 03",floor:"terreo",side:"s",feature:!1,x:26.0495,z:13.865,sx:2.171,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 03",floor:"terreo",side:"s",feature:!1,x:28.281,z:13.865,sx:.13,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 03",floor:"terreo",side:"s",feature:!1,x:26.655,z:13.865,sx:3.382,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"CONSULT. INDIF. 03",floor:"terreo",side:"n",feature:!1,x:26.655,z:17.075,sx:3.382,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 03",floor:"terreo",side:"n",feature:!1,x:26.655,z:17.075,sx:3.382,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"CONSULT. UROLOGIA / GINECOLOGIA",floor:"terreo",side:"s",feature:!1,x:30.51,z:13.875,sx:4.072,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. UROLOGIA / GINECOLOGIA",floor:"terreo",side:"s",feature:!1,x:30.51,z:13.875,sx:4.072,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"CONSULT. UROLOGIA / GINECOLOGIA",floor:"terreo",side:"n",feature:!1,x:30.51,z:17.075,sx:4.072,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. UROLOGIA / GINECOLOGIA",floor:"terreo",side:"n",feature:!1,x:30.51,z:17.075,sx:4.072,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"TESTE ERGOM\xC9TRICO",floor:"terreo",side:"s",feature:!1,x:19.45,z:8.115,sx:2.972,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"TESTE ERGOM\xC9TRICO",floor:"terreo",side:"s",feature:!1,x:19.45,z:8.115,sx:2.972,sz:.002,y0:2.1,sy:1.21,color:"#d6e5f0"},{room:"TESTE ERGOM\xC9TRICO",floor:"terreo",side:"n",feature:!1,x:18.7605,z:12.155,sx:1.593,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"TESTE ERGOM\xC9TRICO",floor:"terreo",side:"n",feature:!1,x:20.886,z:12.155,sx:.1,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"TESTE ERGOM\xC9TRICO",floor:"terreo",side:"n",feature:!1,x:19.45,z:12.155,sx:2.972,sz:.002,y0:2.1,sy:1.21,color:"#d6e5f0"},{room:"VESTI\xC1RIO",floor:"terreo",side:"s",feature:!1,x:21.8,z:8.115,sx:1.492,sz:.002,y0:0,sy:2.1,color:"#e6dfd2"},{room:"VESTI\xC1RIO",floor:"terreo",side:"s",feature:!1,x:21.8,z:8.115,sx:1.492,sz:.002,y0:2.1,sy:1.21,color:"#e6dfd2"},{room:"VESTI\xC1RIO",floor:"terreo",side:"n",feature:!1,x:21.8,z:9.975,sx:1.492,sz:.002,y0:0,sy:2.1,color:"#e6dfd2"},{room:"VESTI\xC1RIO",floor:"terreo",side:"n",feature:!1,x:21.8,z:9.975,sx:1.492,sz:.002,y0:2.1,sy:1.21,color:"#e6dfd2"},{room:"ULTRASSONOGRAFIA",floor:"terreo",side:"s",feature:!1,x:23.845,z:8.115,sx:2.382,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"ULTRASSONOGRAFIA",floor:"terreo",side:"s",feature:!1,x:23.845,z:8.115,sx:2.382,sz:.002,y0:2.1,sy:1.21,color:"#d6e5f0"},{room:"ULTRASSONOGRAFIA",floor:"terreo",side:"n",feature:!1,x:23.141,z:12.095,sx:.974,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"ULTRASSONOGRAFIA",floor:"terreo",side:"n",feature:!1,x:24.9715,z:12.095,sx:.129,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"ULTRASSONOGRAFIA",floor:"terreo",side:"n",feature:!1,x:23.845,z:12.095,sx:2.382,sz:.002,y0:2.1,sy:1.21,color:"#d6e5f0"},{room:"SALA DE PROCEDIMENTOS",floor:"terreo",side:"s",feature:!1,x:26.61,z:8.115,sx:2.872,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"SALA DE PROCEDIMENTOS",floor:"terreo",side:"s",feature:!1,x:26.61,z:8.115,sx:2.872,sz:.002,y0:2.1,sy:1.21,color:"#d6e5f0"},{room:"SALA DE PROCEDIMENTOS",floor:"terreo",side:"n",feature:!1,x:25.9025,z:12.095,sx:1.457,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"SALA DE PROCEDIMENTOS",floor:"terreo",side:"n",feature:!1,x:27.978,z:12.095,sx:.136,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"SALA DE PROCEDIMENTOS",floor:"terreo",side:"n",feature:!1,x:26.61,z:12.095,sx:2.872,sz:.002,y0:2.1,sy:1.21,color:"#d6e5f0"},{room:"CONSULT. INDIF. 04",floor:"terreo",side:"s",feature:!1,x:31.15,z:7.945,sx:2.792,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 04",floor:"terreo",side:"s",feature:!1,x:31.15,z:7.945,sx:2.792,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"CONSULT. INDIF. 04",floor:"terreo",side:"n",feature:!1,x:31.15,z:12.095,sx:2.792,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 04",floor:"terreo",side:"n",feature:!1,x:31.15,z:12.095,sx:2.792,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"SALA DE UTILIDADES",floor:"terreo",side:"s",feature:!1,x:31.67,z:5.765,sx:1.752,sz:.002,y0:0,sy:2.1,color:"#e6e0d4"},{room:"SALA DE UTILIDADES",floor:"terreo",side:"s",feature:!1,x:31.14,z:5.765,sx:2.812,sz:.002,y0:2.1,sy:1.21,color:"#e6e0d4"},{room:"SALA DE UTILIDADES",floor:"terreo",side:"n",feature:!1,x:31.14,z:7.815,sx:2.812,sz:.002,y0:0,sy:2.1,color:"#e6e0d4"},{room:"SALA DE UTILIDADES",floor:"terreo",side:"n",feature:!1,x:31.14,z:7.815,sx:2.812,sz:.002,y0:2.1,sy:1.21,color:"#e6e0d4"},{room:"CONSULT. INDIF. 05",floor:"terreo",side:"s",feature:!1,x:31.15,z:3.455,sx:2.792,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 05",floor:"terreo",side:"s",feature:!1,x:31.15,z:3.455,sx:2.792,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"CONSULT. INDIF. 05",floor:"terreo",side:"n",feature:!1,x:31.15,z:5.615,sx:2.792,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 05",floor:"terreo",side:"n",feature:!1,x:31.15,z:5.615,sx:2.792,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"T.I.",floor:"terreo",side:"s",feature:!1,x:23.95,z:5.985,sx:.992,sz:.002,y0:0,sy:2.1,color:"#e4e8e6"},{room:"T.I.",floor:"terreo",side:"s",feature:!1,x:23.95,z:5.985,sx:.992,sz:.002,y0:2.1,sy:1.21,color:"#e4e8e6"},{room:"T.I.",floor:"terreo",side:"n",feature:!1,x:23.95,z:7.995,sx:.992,sz:.002,y0:0,sy:2.1,color:"#e4e8e6"},{room:"T.I.",floor:"terreo",side:"n",feature:!1,x:23.95,z:7.995,sx:.992,sz:.002,y0:2.1,sy:1.21,color:"#e4e8e6"},{room:"I.S. NORTE",floor:"terreo",side:"s",feature:!1,x:31.755,z:12.215,sx:1.582,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. NORTE",floor:"terreo",side:"s",feature:!1,x:31.755,z:12.215,sx:1.582,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S. NORTE",floor:"terreo",side:"n",feature:!1,x:31.755,z:13.695,sx:1.582,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. NORTE",floor:"terreo",side:"n",feature:!1,x:31.755,z:13.695,sx:1.582,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S. CENTRO",floor:"terreo",side:"s",feature:!1,x:21.795,z:11.195,sx:1.482,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. CENTRO",floor:"terreo",side:"s",feature:!1,x:21.795,z:11.195,sx:1.482,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S. CENTRO",floor:"terreo",side:"n",feature:!1,x:21.795,z:12.105,sx:1.482,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. CENTRO",floor:"terreo",side:"n",feature:!1,x:21.795,z:12.105,sx:1.482,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S.M. FUNC.",floor:"terreo",side:"s",feature:!1,x:26.305,z:6.015,sx:1.082,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S.M. FUNC.",floor:"terreo",side:"s",feature:!1,x:26.305,z:6.015,sx:1.082,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S.M. FUNC.",floor:"terreo",side:"n",feature:!1,x:26.305,z:7.995,sx:1.082,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S.M. FUNC.",floor:"terreo",side:"n",feature:!1,x:26.305,z:7.995,sx:1.082,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S.F. FUNC.",floor:"terreo",side:"s",feature:!1,x:27.0445,z:5.995,sx:.181,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S.F. FUNC.",floor:"terreo",side:"s",feature:!1,x:27.5,z:5.995,sx:1.092,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S.F. FUNC.",floor:"terreo",side:"n",feature:!1,x:27.5,z:7.995,sx:1.092,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S.F. FUNC.",floor:"terreo",side:"n",feature:!1,x:27.5,z:7.995,sx:1.092,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S. P.C.D. PAC.",floor:"terreo",side:"s",feature:!1,x:24.143,z:1.955,sx:.606,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. P.C.D. PAC.",floor:"terreo",side:"s",feature:!1,x:23.665,z:1.955,sx:1.562,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S. P.C.D. PAC.",floor:"terreo",side:"n",feature:!1,x:23.665,z:5.895,sx:1.562,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. P.C.D. PAC.",floor:"terreo",side:"n",feature:!1,x:23.665,z:5.895,sx:1.562,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S.F. PAC.",floor:"terreo",side:"s",feature:!1,x:25.905,z:.825,sx:.862,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S.F. PAC.",floor:"terreo",side:"s",feature:!1,x:25.905,z:.825,sx:.862,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S.F. PAC.",floor:"terreo",side:"n",feature:!1,x:25.978,z:4.435,sx:.716,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S.F. PAC.",floor:"terreo",side:"n",feature:!1,x:25.905,z:4.435,sx:.862,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S.M. PAC.",floor:"terreo",side:"s",feature:!1,x:27.865,z:2.045,sx:.962,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S.M. PAC.",floor:"terreo",side:"n",feature:!1,x:27.9095,z:4.355,sx:.873,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S.M. PAC.",floor:"terreo",side:"n",feature:!1,x:27.865,z:4.355,sx:.962,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"INFUS\xC3O",floor:"terreo",side:"s",feature:!1,x:29.58,z:.615,sx:2.232,sz:.002,y0:0,sy:2.1,color:"#d9ebe4"},{room:"INFUS\xC3O",floor:"terreo",side:"s",feature:!1,x:29.58,z:.615,sx:2.232,sz:.002,y0:2.1,sy:1.21,color:"#d9ebe4"},{room:"INFUS\xC3O",floor:"terreo",side:"n",feature:!1,x:29.58,z:3.275,sx:2.232,sz:.002,y0:0,sy:2.1,color:"#d9ebe4"},{room:"INFUS\xC3O",floor:"terreo",side:"n",feature:!1,x:29.58,z:3.275,sx:2.232,sz:.002,y0:2.1,sy:1.21,color:"#d9ebe4"},{room:"RECEP\xC7\xC3O / ESPERA",floor:"terreo",side:"s",feature:!1,x:16.075,z:5.355,sx:2.642,sz:.002,y0:0,sy:2.1,color:"#e7efe9"},{room:"RECEP\xC7\xC3O / ESPERA",floor:"terreo",side:"s",feature:!1,x:16.075,z:5.355,sx:2.642,sz:.002,y0:2.1,sy:1.21,color:"#e7efe9"},{room:"RECEP\xC7\xC3O / ESPERA",floor:"terreo",side:"n",feature:!0,x:16.075,z:7.395,sx:2.642,sz:.002,y0:0,sy:2.1,color:"#4e8a86"},{room:"RECEP\xC7\xC3O / ESPERA",floor:"terreo",side:"n",feature:!0,x:16.075,z:7.395,sx:2.642,sz:.002,y0:2.1,sy:1.21,color:"#4e8a86"},{room:"ESPERA SUL",floor:"terreo",side:"s",feature:!1,x:16.075,z:.455,sx:2.642,sz:.002,y0:0,sy:2.1,color:"#eadfce"},{room:"ESPERA SUL",floor:"terreo",side:"s",feature:!1,x:16.075,z:.455,sx:2.642,sz:.002,y0:2.1,sy:1.21,color:"#eadfce"},{room:"ESPERA SUL",floor:"terreo",side:"n",feature:!1,x:16.075,z:3.795,sx:2.642,sz:.002,y0:0,sy:2.1,color:"#eadfce"},{room:"ESPERA SUL",floor:"terreo",side:"n",feature:!1,x:16.075,z:3.795,sx:2.642,sz:.002,y0:2.1,sy:1.21,color:"#eadfce"},{room:"ESPERA NORTE",floor:"terreo",side:"s",feature:!1,x:19.55,z:6.905,sx:3.292,sz:.002,y0:0,sy:2.1,color:"#eadfce"},{room:"ESPERA NORTE",floor:"terreo",side:"s",feature:!1,x:19.55,z:6.905,sx:3.292,sz:.002,y0:2.1,sy:1.21,color:"#eadfce"},{room:"ESPERA NORTE",floor:"terreo",side:"n",feature:!1,x:19.55,z:7.945,sx:3.292,sz:.002,y0:0,sy:2.1,color:"#eadfce"},{room:"ESPERA NORTE",floor:"terreo",side:"n",feature:!1,x:19.55,z:7.945,sx:3.292,sz:.002,y0:2.1,sy:1.21,color:"#eadfce"},{room:"CONSULT. PEDIATRIA 01",floor:"pav2",side:"s",feature:!1,x:15.7665,z:6.065,sx:2.425,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 01",floor:"pav2",side:"s",feature:!1,x:18.128,z:6.065,sx:.136,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 01",floor:"pav2",side:"s",feature:!1,x:16.375,z:6.065,sx:3.642,sz:.002,y0:2.1,sy:.7,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 01",floor:"pav2",side:"n",feature:!1,x:16.375,z:9.795,sx:3.642,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 01",floor:"pav2",side:"n",feature:!1,x:16.375,z:9.795,sx:3.642,sz:.002,y0:2.1,sy:.7,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 02",floor:"pav2",side:"s",feature:!1,x:20.005,z:6.065,sx:3.382,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. PEDIATRIA 02",floor:"pav2",side:"s",feature:!1,x:20.005,z:6.065,sx:3.382,sz:.002,y0:2.1,sy:.7,color:"#d4e4ef"},{room:"CONSULT. PEDIATRIA 02",floor:"pav2",side:"n",feature:!1,x:20.005,z:9.795,sx:3.382,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. PEDIATRIA 02",floor:"pav2",side:"n",feature:!1,x:20.005,z:9.795,sx:3.382,sz:.002,y0:2.1,sy:.7,color:"#d4e4ef"},{room:"CONSULT. INDIF. 06",floor:"pav2",side:"s",feature:!1,x:22.919,z:6.105,sx:2.23,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 06",floor:"pav2",side:"s",feature:!1,x:23.505,z:6.105,sx:3.402,sz:.002,y0:2.1,sy:.7,color:"#d4e4ef"},{room:"CONSULT. INDIF. 06",floor:"pav2",side:"n",feature:!1,x:23.505,z:9.795,sx:3.402,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 06",floor:"pav2",side:"n",feature:!1,x:23.505,z:9.795,sx:3.402,sz:.002,y0:2.1,sy:.7,color:"#d4e4ef"},{room:"CONSULT. PEDIATRIA 03",floor:"pav2",side:"s",feature:!1,x:16.175,z:.205,sx:3.242,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 03",floor:"pav2",side:"s",feature:!1,x:16.175,z:.205,sx:3.242,sz:.002,y0:2.1,sy:.7,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 03",floor:"pav2",side:"n",feature:!1,x:15.572,z:4.035,sx:2.036,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 03",floor:"pav2",side:"n",feature:!1,x:17.732,z:4.035,sx:.128,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 03",floor:"pav2",side:"n",feature:!1,x:16.175,z:4.035,sx:3.242,sz:.002,y0:2.1,sy:.7,color:"#d5ebe6"},{room:"I.S. FEM / FRALD\xC1RIO",floor:"pav2",side:"s",feature:!1,x:15.55,z:4.165,sx:1.992,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. FEM / FRALD\xC1RIO",floor:"pav2",side:"s",feature:!1,x:15.55,z:4.165,sx:1.992,sz:.002,y0:2.1,sy:.7,color:"#d7e6f2"},{room:"I.S. FEM / FRALD\xC1RIO",floor:"pav2",side:"n",feature:!1,x:15.55,z:5.945,sx:1.992,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. FEM / FRALD\xC1RIO",floor:"pav2",side:"n",feature:!1,x:15.55,z:5.945,sx:1.992,sz:.002,y0:2.1,sy:.7,color:"#d7e6f2"},{room:"I.S. MASC.",floor:"pav2",side:"s",feature:!1,x:17.762,z:4.165,sx:.188,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. MASC.",floor:"pav2",side:"s",feature:!1,x:17.205,z:4.165,sx:1.302,sz:.002,y0:2.1,sy:.7,color:"#d7e6f2"},{room:"I.S. MASC.",floor:"pav2",side:"n",feature:!1,x:16.7665,z:5.945,sx:.425,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. MASC.",floor:"pav2",side:"n",feature:!1,x:17.205,z:5.945,sx:1.302,sz:.002,y0:2.1,sy:.7,color:"#d7e6f2"},{room:"ESPERA",floor:"pav2",side:"s",feature:!1,x:22.9,z:3.255,sx:3.592,sz:.002,y0:0,sy:2.1,color:"#eadfce"},{room:"ESPERA",floor:"pav2",side:"s",feature:!1,x:22.9,z:3.255,sx:3.592,sz:.002,y0:2.1,sy:.7,color:"#eadfce"},{room:"ESPERA",floor:"pav2",side:"n",feature:!1,x:22.9,z:5.595,sx:3.592,sz:.002,y0:0,sy:2.1,color:"#eadfce"},{room:"ESPERA",floor:"pav2",side:"n",feature:!1,x:22.9,z:5.595,sx:3.592,sz:.002,y0:2.1,sy:.7,color:"#eadfce"},{room:"ESPA\xC7O KIDS",floor:"pav2",side:"s",feature:!1,x:23.75,z:.755,sx:1.992,sz:.002,y0:0,sy:2.1,color:"#e8dcc8"},{room:"ESPA\xC7O KIDS",floor:"pav2",side:"s",feature:!1,x:23.75,z:.755,sx:1.992,sz:.002,y0:2.1,sy:.7,color:"#e8dcc8"},{room:"ESPA\xC7O KIDS",floor:"pav2",side:"n",feature:!1,x:23.75,z:2.445,sx:1.992,sz:.002,y0:0,sy:2.1,color:"#e8dcc8"},{room:"ESPA\xC7O KIDS",floor:"pav2",side:"n",feature:!1,x:23.75,z:2.445,sx:1.992,sz:.002,y0:2.1,sy:.7,color:"#e8dcc8"}],notes:{gap:.004,thick:.002,door_h:2.1,feature:"RECEP\xC7\xC3O / ESPERA, parede norte (de frente para quem entra pela porta oeste)"},credits:[{item:"C\xE9u HDR",license:"CC0",source:"Poly Haven"},{item:"WoodFloor051, Tiles107 (pisos)",license:"CC0 1.0",source:"https://ambientcg.com",author:"ambientCG"}]}});var Wh,Fm=oe(()=>{Wh={rooms:{recepcao:{nome:"Recep\xE7\xE3o",x0:14.55,x1:23.35,z0:4.16,z1:8},espera_sul:{nome:"Espera (sul)",x0:14.55,x1:17.74,z0:.21,z1:4.16},consultorio:{nome:"Consult\xF3rio Indif. 01",x0:17.95,x1:21.35,z0:13.88,z1:17.08},c02:{nome:"c02"},c03:{nome:"c03"},urologia:{nome:"urologia"},ergometrico:{nome:"ergometrico"},ultrassom:{nome:"ultrassom"},procedimentos:{nome:"procedimentos"},c04:{nome:"c04"},c05:{nome:"c05"},infusao:{nome:"infusao"},utilidades:{nome:"utilidades"},ti:{nome:"ti"},dml:{nome:"dml"},vestiario:{nome:"vestiario"},is_norte:{nome:"is_norte"},is_centro:{nome:"is_centro"},ism_func:{nome:"ism_func"},isf_func:{nome:"isf_func"},is_pcd:{nome:"is_pcd"},isf_pac:{nome:"isf_pac"},ism_pac:{nome:"ism_pac"},gr_ae:{nome:"gr_ae"},gr_b:{nome:"gr_b"},escada:{nome:"escada"},elevador:{nome:"elevador"}},doors:[{nome:"porta de entrada (fachada oeste)",x0:14.55,x1:15.8,z0:3.7,z1:5.5},{nome:"porta T.I. (parede x=23,35)",x0:22.35,x1:23.35,z0:5.9,z1:6.9},{nome:"porta consult\xF3rio 01",x0:20.1,x1:21.35,z0:13.88,z1:14.95}],pieces:[{name:"balcao_recepcao",room:"recepcao",kind:"balcao",x:17.45,z:6.72,rot:0,x0:16.25,x1:18.65,z0:6.345,z1:7.095,collide:!0},{name:"cadeira_recepcionista",room:"recepcao",kind:"cadeira_escritorio",x:17,z:7.52,rot:0,x0:16.69,x1:17.31,z0:7.21,z1:7.83,collide:!0},{name:"painel_ripado_letreiro",room:"recepcao",kind:"painel_ripado",x:17.45,z:7.995,rot:0,x0:15.85,x1:19.05,z0:7.98,z1:8.01,collide:!1},{name:"planta_rec_1",room:"recepcao",kind:"potted_plant_01",x:15.25,z:7.55,rot:0,x0:14.956,x1:15.544,z0:7.233,z1:7.867,collide:!0},{name:"planta_rec_2",room:"recepcao",kind:"potted_plant_02",x:19.32,z:7.55,rot:0,x0:18.987,x1:19.653,z0:7.238,z1:7.862,collide:!0},{name:"poltrona_norte_0",room:"recepcao",kind:"poltrona",x:20.1,z:7.5,rot:0,x0:19.739,x1:20.461,z0:7.066,z1:7.934,collide:!0},{name:"poltrona_norte_1",room:"recepcao",kind:"poltrona",x:21.4,z:7.5,rot:0,x0:21.039,x1:21.761,z0:7.066,z1:7.934,collide:!0},{name:"poltrona_norte_2",room:"recepcao",kind:"poltrona",x:22.7,z:7.5,rot:0,x0:22.339,x1:23.061,z0:7.066,z1:7.934,collide:!0},{name:"mesa_lateral_norte_0",room:"recepcao",kind:"mesa_lateral",x:20.75,z:7.7,rot:90,x0:20.525,x1:20.975,z0:7.425,z1:7.975,collide:!0},{name:"mesa_lateral_norte_1",room:"recepcao",kind:"mesa_lateral",x:22.05,z:7.7,rot:90,x0:21.825,x1:22.275,z0:7.425,z1:7.975,collide:!0},{name:"quadro_espera_norte",room:"recepcao",kind:"quadro",x:21.4,z:7.995,rot:0,x0:20.7,x1:22.1,z0:7.975,z1:8.015,collide:!1},{name:"tapete_espera",room:"espera_sul",kind:"tapete",x:16.05,z:2.05,rot:0,x0:15.05,x1:17.05,z0:.75,z1:3.35,collide:!1},{name:"sofa_espera",room:"espera_sul",kind:"sofa",x:17.28,z:2,rot:-90,x0:16.83,x1:17.73,z0:.9,z1:3.1,collide:!0},{name:"poltrona_sul_0",room:"espera_sul",kind:"poltrona",x:15.04,z:1.45,rot:90,x0:14.606,x1:15.474,z0:1.089,z1:1.811,collide:!0},{name:"poltrona_sul_1",room:"espera_sul",kind:"poltrona",x:15.04,z:2.65,rot:90,x0:14.606,x1:15.474,z0:2.289,z1:3.011,collide:!0},{name:"mesa_centro",room:"espera_sul",kind:"mesa_centro",x:16.15,z:2.05,rot:0,x0:15.874,x1:16.426,z0:1.497,z1:2.603,collide:!0},{name:"mesa_lateral_sul",room:"espera_sul",kind:"mesa_lateral",x:17.25,z:.6,rot:90,x0:17.025,x1:17.475,z0:.325,z1:.875,collide:!0},{name:"planta_mesa_lateral",room:"espera_sul",kind:"planta_pequena",x:17.25,z:.6,rot:0,x0:17.166,x1:17.334,z0:.508,z1:.692,collide:!1},{name:"planta_mesa_centro",room:"espera_sul",kind:"planta_pequena",x:16.15,z:2.4,rot:0,x0:16.074,x1:16.226,z0:2.317,z1:2.483,collide:!1},{name:"planta_sul_alta",room:"espera_sul",kind:"potted_plant_01",x:14.95,z:.6,rot:0,x0:14.656,x1:15.244,z0:.283,z1:.917,collide:!0},{name:"planta_sul_2",room:"espera_sul",kind:"potted_plant_02",x:17.35,z:3.52,rot:0,x0:17.027,x1:17.673,z0:3.218,z1:3.822,collide:!0},{name:"quadro_sofa",room:"espera_sul",kind:"quadro",x:17.74,z:2,rot:-90,x0:17.72,x1:17.76,z0:1.2,z1:2.8,collide:!1},{name:"quadro_parede_sul",room:"espera_sul",kind:"quadro",x:16.1,z:.21,rot:180,x0:15.8,x1:16.4,z0:.19,z1:.23,collide:!1},{name:"mesa_medico",room:"consultorio",kind:"mesa",x:18.85,z:15.93,rot:0,x0:18.15,x1:19.55,z0:15.58,z1:16.28,collide:!0},{name:"cadeira_medico",room:"consultorio",kind:"cadeira_escritorio",x:18.85,z:16.7,rot:0,x0:18.54,x1:19.16,z0:16.39,z1:17.01,collide:!0},{name:"cadeira_paciente_0",room:"consultorio",kind:"cadeira_paciente",x:18.5,z:15.2,rot:180,x0:18.26,x1:18.74,z0:14.94,z1:15.46,collide:!0},{name:"cadeira_paciente_1",room:"consultorio",kind:"cadeira_paciente",x:19.2,z:15.2,rot:180,x0:18.96,x1:19.44,z0:14.94,z1:15.46,collide:!0},{name:"maca",room:"consultorio",kind:"maca",x:20.98,z:16.04,rot:0,x0:20.655,x1:21.305,z0:15.115,z1:16.965,collide:!0},{name:"armario",room:"consultorio",kind:"armario",x:18.45,z:14.13,rot:180,x0:18.05,x1:18.85,z0:13.92,z1:14.34,collide:!0},{name:"planta_consultorio",room:"consultorio",kind:"potted_plant_01",x:18.18,z:16.82,rot:0,x0:17.969,x1:18.391,z0:16.592,z1:17.048,collide:!0},{name:"planta_mesa_medico",room:"consultorio",kind:"planta_pequena",x:19.4,z:15.8,rot:0,x0:19.333,x1:19.467,z0:15.726,z1:15.874,collide:!1},{name:"painel_ripado_consultorio",room:"consultorio",kind:"painel_ripado",x:18.85,z:17.08,rot:0,x0:17.95,x1:19.75,z0:17.065,z1:17.095,collide:!1},{name:"quadro_consultorio",room:"consultorio",kind:"quadro",x:21.35,z:16.05,rot:-90,x0:21.33,x1:21.37,z0:15.45,z1:16.65,collide:!1},{name:"mesa_c02",room:"c02",kind:"mesa",x:22.363,z:15.93,rot:0,x0:21.663,x1:23.063,z0:15.58,z1:16.28,collide:!0},{name:"cadeira_medico_c02",room:"c02",kind:"cadeira_escritorio",x:22.363,z:16.7,rot:0,x0:22.053,x1:22.673,z0:16.39,z1:17.01,collide:!0},{name:"cadeira_paciente_c02_0",room:"c02",kind:"cadeira_paciente",x:22.012999999999998,z:15.2,rot:180,x0:21.773,x1:22.253,z0:14.94,z1:15.46,collide:!0},{name:"cadeira_paciente_c02_1",room:"c02",kind:"cadeira_paciente",x:22.713,z:15.2,rot:180,x0:22.473,x1:22.953,z0:14.94,z1:15.46,collide:!0},{name:"maca_c02",room:"c02",kind:"maca",x:24.493000000000002,z:16.04,rot:0,x0:24.168,x1:24.818,z0:15.115,z1:16.965,collide:!0},{name:"armario_c02",room:"c02",kind:"armario",x:21.963,z:14.13,rot:180,x0:21.563,x1:22.363,z0:13.92,z1:14.34,collide:!0},{name:"planta_c02",room:"c02",kind:"potted_plant_01",x:21.692999999999998,z:16.82,rot:0,x0:21.482,x1:21.904,z0:16.592,z1:17.048,collide:!0},{name:"painel_ripado_c02",room:"c02",kind:"painel_ripado",x:22.363,z:17.08,rot:0,x0:21.463,x1:23.263,z0:17.065,z1:17.095,collide:!1},{name:"quadro_c02",room:"c02",kind:"quadro",x:24.863,z:16.05,rot:-90,x0:24.843,x1:24.883,z0:15.45,z1:16.65,collide:!1},{name:"mesa_c03",room:"c03",kind:"mesa",x:25.864,z:15.93,rot:0,x0:25.164,x1:26.564,z0:15.58,z1:16.28,collide:!0},{name:"cadeira_medico_c03",room:"c03",kind:"cadeira_escritorio",x:25.864,z:16.7,rot:0,x0:25.554,x1:26.174,z0:16.39,z1:17.01,collide:!0},{name:"cadeira_paciente_c03_0",room:"c03",kind:"cadeira_paciente",x:25.514,z:15.2,rot:180,x0:25.274,x1:25.754,z0:14.94,z1:15.46,collide:!0},{name:"cadeira_paciente_c03_1",room:"c03",kind:"cadeira_paciente",x:26.214,z:15.2,rot:180,x0:25.974,x1:26.454,z0:14.94,z1:15.46,collide:!0},{name:"maca_c03",room:"c03",kind:"maca",x:27.994,z:16.04,rot:0,x0:27.669,x1:28.319,z0:15.115,z1:16.965,collide:!0},{name:"armario_c03",room:"c03",kind:"armario",x:25.464,z:14.13,rot:180,x0:25.064,x1:25.864,z0:13.92,z1:14.34,collide:!0},{name:"planta_c03",room:"c03",kind:"potted_plant_01",x:25.194,z:16.82,rot:0,x0:24.983,x1:25.405,z0:16.592,z1:17.048,collide:!0},{name:"painel_ripado_c03",room:"c03",kind:"painel_ripado",x:25.864,z:17.08,rot:0,x0:24.964,x1:26.764,z0:17.065,z1:17.095,collide:!1},{name:"quadro_c03",room:"c03",kind:"quadro",x:28.364,z:16.05,rot:-90,x0:28.344,x1:28.384,z0:15.45,z1:16.65,collide:!1},{name:"mesa_ug",room:"urologia",kind:"mesa",x:31.3,z:15.93,rot:0,x0:30.6,x1:32,z0:15.58,z1:16.28,collide:!0},{name:"cadeira_medico_ug",room:"urologia",kind:"cadeira_escritorio",x:31.3,z:16.7,rot:0,x0:30.99,x1:31.61,z0:16.39,z1:17.01,collide:!0},{name:"cadeira_paciente_ug_0",room:"urologia",kind:"cadeira_paciente",x:30.95,z:15.2,rot:180,x0:30.71,x1:31.19,z0:14.94,z1:15.46,collide:!0},{name:"cadeira_paciente_ug_1",room:"urologia",kind:"cadeira_paciente",x:31.65,z:15.2,rot:180,x0:31.41,x1:31.89,z0:14.94,z1:15.46,collide:!0},{name:"maca_ug",room:"urologia",kind:"maca_ginecologica",x:29.42,z:16.62,rot:90,x0:28.495,x1:30.345,z0:16.295,z1:16.945,collide:!0},{name:"biombo_ug",room:"urologia",kind:"biombo",x:29.42,z:15.62,rot:0,x0:28.65,x1:30.19,z0:15.595,z1:15.645,collide:!0},{name:"armario_ug",room:"urologia",kind:"armario",x:32.33,z:14.55,rot:-90,x0:32.12,x1:32.54,z0:14.15,z1:14.95,collide:!0},{name:"carrinho_ug",room:"urologia",kind:"carrinho",x:28.85,z:15.2,rot:90,x0:28.625,x1:29.075,z0:14.925,z1:15.475,collide:!0},{name:"quadro_ug",room:"urologia",kind:"quadro",x:32.55,z:16.2,rot:-90,x0:32.53,x1:32.57,z0:15.7,z1:16.7,collide:!1},{name:"esteira_te",room:"ergometrico",kind:"esteira",x:18.55,z:9.45,rot:180,x0:18.15,x1:18.95,z0:8.5,z1:10.4,collide:!0},{name:"maca_te",room:"ergometrico",kind:"maca",x:19.95,z:8.52,rot:90,x0:19.025,x1:20.875,z0:8.195,z1:8.845,collide:!0},{name:"mesa_te",room:"ergometrico",kind:"mesa_ecg",x:18.25,z:11.05,rot:90,x0:17.975,x1:18.525,z0:10.55,z1:11.55,collide:!0},{name:"cadeira_te",room:"ergometrico",kind:"cadeira_escritorio",x:18.95,z:11.05,rot:-90,x0:18.64,x1:19.26,z0:10.74,z1:11.36,collide:!0},{name:"carrinho_ecg_te",room:"ergometrico",kind:"carrinho_ecg",x:19.65,z:10.05,rot:-90,x0:19.425,x1:19.875,z0:9.775,z1:10.325,collide:!0},{name:"maca_us",room:"ultrassom",kind:"maca",x:24.66,z:9.45,rot:0,x0:24.335,x1:24.985,z0:8.525,z1:10.375,collide:!0},{name:"aparelho_us",room:"ultrassom",kind:"ultrassom",x:23.85,z:8.95,rot:-90,x0:23.55,x1:24.15,z0:8.675,z1:9.225,collide:!0},{name:"mocho_us",room:"ultrassom",kind:"mocho",x:23.95,z:9.85,rot:0,x0:23.71,x1:24.19,z0:9.61,z1:10.09,collide:!0},{name:"cadeira_acomp_us",room:"ultrassom",kind:"cadeira_paciente",x:22.95,z:9.75,rot:90,x0:22.69,x1:23.21,z0:9.51,z1:9.99,collide:!0},{name:"armario_us",room:"ultrassom",kind:"armario",x:23.4,z:8.33,rot:180,x0:23,x1:23.8,z0:8.12,z1:8.54,collide:!0},{name:"maca_pr",room:"procedimentos",kind:"maca",x:26.2,z:9.9,rot:0,x0:25.875,x1:26.525,z0:8.975,z1:10.825,collide:!0},{name:"foco_pr",room:"procedimentos",kind:"foco",x:26.2,z:9.9,rot:0,x0:25.9,x1:26.5,z0:9.6,z1:10.2,collide:!1},{name:"bancada_pr",room:"procedimentos",kind:"bancada_pia",x:27.74,z:9.2,rot:-90,x0:27.44,x1:28.04,z0:8.4,z1:10,collide:!0},{name:"carrinho_pr",room:"procedimentos",kind:"carrinho",x:27,z:8.55,rot:0,x0:26.725,x1:27.275,z0:8.325,z1:8.775,collide:!0},{name:"mocho_pr",room:"procedimentos",kind:"mocho",x:26.95,z:10.45,rot:0,x0:26.71,x1:27.19,z0:10.21,z1:10.69,collide:!0},{name:"armario_pr",room:"procedimentos",kind:"armario",x:25.7,z:8.33,rot:180,x0:25.3,x1:26.1,z0:8.12,z1:8.54,collide:!0},{name:"mesa_c04",room:"c04",kind:"mesa",x:31.65,z:11,rot:180,x0:31.15,x1:32.15,z0:10.725,z1:11.275,collide:!0},{name:"cadeira_medico_c04",room:"c04",kind:"cadeira_escritorio",x:31.65,z:11.72,rot:0,x0:31.34,x1:31.96,z0:11.41,z1:12.03,collide:!0},{name:"cadeira_paciente_c04",room:"c04",kind:"cadeira_paciente",x:31.65,z:10.33,rot:180,x0:31.41,x1:31.89,z0:10.07,z1:10.59,collide:!0},{name:"mesa_c05",room:"c05",kind:"mesa",x:31.68,z:4.5,rot:0,x0:31.18,x1:32.18,z0:4.225,z1:4.775,collide:!0},{name:"cadeira_medico_c05",room:"c05",kind:"cadeira_escritorio",x:31.68,z:3.86,rot:180,x0:31.37,x1:31.99,z0:3.55,z1:4.17,collide:!0},{name:"cadeira_paciente_c05",room:"c05",kind:"cadeira_paciente",x:31.68,z:5.18,rot:0,x0:31.44,x1:31.92,z0:4.92,z1:5.44,collide:!0},{name:"poltrona_infusao_0",room:"infusao",kind:"poltrona_infusao",x:30.12,z:1.32,rot:-90,x0:29.69,x1:30.55,z0:.97,z1:1.67,collide:!0},{name:"suporte_soro_0",room:"infusao",kind:"suporte_soro",x:29.55,z:.9000000000000001,rot:0,x0:29.4,x1:29.7,z0:.75,z1:1.05,collide:!1},{name:"poltrona_infusao_1",room:"infusao",kind:"poltrona_infusao",x:30.12,z:2.45,rot:-90,x0:29.69,x1:30.55,z0:2.1,z1:2.8,collide:!0},{name:"suporte_soro_1",room:"infusao",kind:"suporte_soro",x:29.55,z:2.0300000000000002,rot:0,x0:29.4,x1:29.7,z0:1.88,z1:2.18,collide:!1},{name:"mesa_lateral_infusao",room:"infusao",kind:"mesa_lateral",x:30.3,z:1.88,rot:90,x0:30.12,x1:30.48,z0:1.66,z1:2.1,collide:!0},{name:"bancada_ut",room:"utilidades",kind:"bancada_expurgo",x:32.25,z:6.8,rot:-90,x0:31.95,x1:32.55,z0:6,z1:7.6,collide:!0},{name:"armario_ut",room:"utilidades",kind:"armario",x:30.9,z:7.61,rot:0,x0:30.5,x1:31.3,z0:7.4,z1:7.82,collide:!0},{name:"rack_ti",room:"ti",kind:"rack",x:23.95,z:7.58,rot:0,x0:23.65,x1:24.25,z0:7.18,z1:7.98,collide:!0},{name:"prateleira_dml",room:"dml",kind:"prateleira",x:25.4,z:7.83,rot:0,x0:25.175,x1:25.625,z0:7.68,z1:7.98,collide:!0},{name:"tanque_dml",room:"dml",kind:"tanque",x:25.4,z:7.25,rot:0,x0:25.175,x1:25.625,z0:7.05,z1:7.45,collide:!0},{name:"lockers_ve",room:"vestiario",kind:"armario_vestiario",x:22.33,z:9,rot:-90,x0:22.105,x1:22.555,z0:8.4,z1:9.6,collide:!0},{name:"banco_ve",room:"vestiario",kind:"banco",x:21.48,z:9,rot:90,x0:21.305,x1:21.655,z0:8.5,z1:9.5,collide:!0},{name:"vaso_is_norte",room:"is_norte",kind:"vaso",x:32.22,z:13.2,rot:-90,x0:31.89,x1:32.55,z0:13,z1:13.4,collide:!0},{name:"lavatorio_is_norte",room:"is_norte",kind:"lavatorio",x:32.32,z:12.55,rot:-90,x0:32.095,x1:32.545,z0:12.3,z1:12.8,collide:!0},{name:"vaso_is_centro",room:"is_centro",kind:"vaso",x:21.4,z:11.78,rot:0,x0:21.2,x1:21.6,z0:11.45,z1:12.11,collide:!0},{name:"lavatorio_is_centro",room:"is_centro",kind:"lavatorio",x:22.15,z:11.88,rot:0,x0:21.9,x1:22.4,z0:11.655,z1:12.105,collide:!0},{name:"vaso_ism_func",room:"ism_func",kind:"vaso",x:26,z:7.67,rot:0,x0:25.8,x1:26.2,z0:7.34,z1:8,collide:!0},{name:"lavatorio_ism_func",room:"ism_func",kind:"lavatorio",x:26.55,z:7.77,rot:0,x0:26.3,x1:26.8,z0:7.545,z1:7.995,collide:!0},{name:"vaso_isf_func",room:"isf_func",kind:"vaso",x:27.2,z:7.67,rot:0,x0:27,x1:27.4,z0:7.34,z1:8,collide:!0},{name:"lavatorio_isf_func",room:"isf_func",kind:"lavatorio",x:27.75,z:7.77,rot:0,x0:27.5,x1:28,z0:7.545,z1:7.995,collide:!0},{name:"vaso_is_pcd",room:"is_pcd",kind:"vaso",x:24.1,z:.55,rot:180,x0:23.9,x1:24.3,z0:.22,z1:.88,collide:!0},{name:"lavatorio_is_pcd",room:"is_pcd",kind:"lavatorio",x:23.4,z:.45,rot:180,x0:23.15,x1:23.65,z0:.225,z1:.675,collide:!0},{name:"barra_is_pcd_0",room:"is_pcd",kind:"barra_apoio",x:24.4,z:.8,rot:-90,x0:24.365,x1:24.435,z0:.4,z1:1.2,collide:!1},{name:"vaso_isf_pac",room:"isf_pac",kind:"vaso",x:25.9,z:1.15,rot:180,x0:25.7,x1:26.1,z0:.82,z1:1.48,collide:!0},{name:"lavatorio_isf_pac",room:"isf_pac",kind:"lavatorio",x:24.8,z:3.2,rot:90,x0:24.575,x1:25.025,z0:2.95,z1:3.45,collide:!0},{name:"vaso_ism_pac",room:"ism_pac",kind:"vaso",x:27.65,z:3.93,rot:0,x0:27.45,x1:27.85,z0:3.6,z1:4.26,collide:!0},{name:"lavatorio_ism_pac",room:"ism_pac",kind:"lavatorio",x:28.1,z:4.03,rot:0,x0:27.85,x1:28.35,z0:3.805,z1:4.255,collide:!0},{name:"conteiner_gra_0",room:"gr_ae",kind:"conteiner",x:17.4,z:8.55,rot:-90,x0:17.11,x1:17.69,z0:8.31,z1:8.79,collide:!0},{name:"conteiner_gra_1",room:"gr_ae",kind:"conteiner",x:17.4,z:9.08,rot:-90,x0:17.11,x1:17.69,z0:8.84,z1:9.32,collide:!0},{name:"conteiner_grb_0",room:"gr_b",kind:"conteiner",x:17.4,z:10.2,rot:-90,x0:17.11,x1:17.69,z0:9.96,z1:10.44,collide:!0},{name:"escada_acabamento",room:"escada",kind:"escada",x:0,z:0,rot:0,x0:-.005,x1:.005,z0:-.005,z1:.005,collide:!0},{name:"elevador_portal",room:"elevador",kind:"elevador",x:0,z:0,rot:0,x0:-.005,x1:.005,z0:-.005,z1:.005,collide:!0}],lights:[{type:"spot",name:"spot_letreiro",room:"recepcao",x:17.45,z:7.35,y:4.73,tx:17.45,tz:7.98,ty:3.58,color:"#ffd2a1",intensity:6,distance:5,angle:.55,penumbra:.8,k:"destaque"},{type:"point",name:"pendente_balcao_0",room:"recepcao",x:16.75,z:6.72,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"point",name:"pendente_balcao_1",room:"recepcao",x:17.45,z:6.72,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"point",name:"pendente_balcao_2",room:"recepcao",x:18.15,z:6.72,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_rec_0",room:"recepcao",x:15.6,z:5.1,y:4.76,tx:15.6,tz:5.101,ty:1.48,color:"#ffd9ad",intensity:7,distance:5.5,angle:.85,penumbra:.9,k:"embutido"},{type:"spot",name:"spot_rec_1",room:"recepcao",x:19.3,z:5.1,y:4.76,tx:19.3,tz:5.101,ty:1.48,color:"#ffd9ad",intensity:7,distance:5.5,angle:.85,penumbra:.9,k:"embutido"},{type:"spot",name:"spot_rec_2",room:"recepcao",x:21.4,z:7,y:4.76,tx:21.4,tz:7.001,ty:1.48,color:"#ffd9ad",intensity:7,distance:5.5,angle:.85,penumbra:.9,k:"embutido"},{type:"point",name:"pendente_espera_0",room:"espera_sul",x:16.15,z:1.6,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"point",name:"pendente_espera_1",room:"espera_sul",x:16.15,z:2.5,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_quadro_sofa",room:"espera_sul",x:17,z:2,y:4.76,tx:17.74,tz:2,ty:3.08,color:"#ffd9ad",intensity:5,distance:4,angle:.5,penumbra:.85,k:"destaque"},{type:"point",name:"pendente_mesa",room:"consultorio",x:18.85,z:15.93,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_maca",room:"consultorio",x:20.5,z:16,y:4.76,tx:20.98,tz:16,ty:2.1799999999999997,color:"#fff1de",intensity:7,distance:4.5,angle:.7,penumbra:.85,k:"embutido 4000K"},{type:"spot",name:"spot_c01_porta",room:"consultorio",x:19.6,z:14.6,y:4.76,tx:19.6,tz:14.601,ty:1.48,color:"#ffe2c0",intensity:5,distance:4.5,angle:.9,penumbra:.9,k:"embutido"},{type:"point",name:"pendente_c02",room:"c02",x:22.363,z:15.93,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_maca_c02",room:"c02",x:24.012999999999998,z:16,y:4.76,tx:24.493000000000002,tz:16,ty:2.1799999999999997,color:"#fff1de",intensity:6,distance:4.5,angle:.7,penumbra:.85,k:"embutido 4000K"},{type:"point",name:"pendente_c03",room:"c03",x:25.864,z:15.93,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_maca_c03",room:"c03",x:27.514,z:16,y:4.76,tx:27.994,tz:16,ty:2.1799999999999997,color:"#fff1de",intensity:6,distance:4.5,angle:.7,penumbra:.85,k:"embutido 4000K"},{type:"point",name:"pendente_ug",room:"urologia",x:31.3,z:15.93,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"point",name:"luz_urologia_18",room:"urologia",x:29.6,z:15.6,y:4.43,color:"#ffe6c8",intensity:2,distance:4.5,k:"embutido"},{type:"point",name:"luz_ergometrico_19",room:"ergometrico",x:19.4,z:10,y:4.43,color:"#fff1de",intensity:2,distance:4.5,k:"embutido"},{type:"point",name:"luz_ultrassom_20",room:"ultrassom",x:23.9,z:10.2,y:4.43,color:"#ffe6c8",intensity:1.4,distance:4.5,k:"embutido"},{type:"point",name:"luz_procedimentos_21",room:"procedimentos",x:26.6,z:10,y:4.43,color:"#fff4e6",intensity:2.4,distance:4.5,k:"embutido"},{type:"point",name:"luz_c04_22",room:"c04",x:31.65,z:11,y:4.43,color:"#ffe6c8",intensity:1.4,distance:4.5,k:"embutido"},{type:"point",name:"luz_c05_23",room:"c05",x:31.68,z:4.5,y:4.43,color:"#ffe6c8",intensity:1.4,distance:4.5,k:"embutido"},{type:"point",name:"luz_infusao_24",room:"infusao",x:29.6,z:2,y:4.43,color:"#ffe6c8",intensity:2,distance:4.5,k:"embutido"},{type:"point",name:"luz_utilidades_25",room:"utilidades",x:31.2,z:6.8,y:4.43,color:"#ffe6c8",intensity:1.4,distance:4.5,k:"embutido"},{type:"spot",name:"spot_escada",room:"escada",x:19.2,z:4,y:4.76,tx:19.2,tz:3,ty:3.23,color:"#ffe6c8",intensity:5,distance:6,angle:.7,penumbra:.9,k:"destaque"},{type:"spot",name:"spot_elevador",room:"elevador",x:21.45,z:2.7,y:4.76,tx:21.45,tz:1.9,ty:2.6799999999999997,color:"#fff0dc",intensity:7,distance:5,angle:.6,penumbra:.85,k:"destaque"}],floor_y:1.48,ceil_y:4.779999999999999,credits:[{item:"Poltronas (modern_arm_chair_01, couro recolorido), mesa de centro (modern_coffee_table_01), mesas laterais (side_table_01), plantas (potted_plant_01/02/04), pendentes (modern_ceiling_lamp_01)",license:"CC0",source:"https://polyhaven.com"},{item:"Texturas oak_veneer_01, natural_walnut_veneer, rough_linen, velour_velvet, poly_wool_herringbone",license:"CC0",source:"https://polyhaven.com"},{item:"Balc\xE3o, sof\xE1, mesa, cadeiras, maca, arm\xE1rio, pain\xE9is ripados, quadros, tapete, pisos",license:"modelados para esta proposta",source:"Blender 4.2"}]}});var Xh,Bm=oe(()=>{Xh={rooms:{ped01:{nome:"Consult. Pediatria 01",x0:14.6,x1:18.1,z0:6.1,z1:9.75},ped02:{nome:"Consult. Pediatria 02",x0:18.45,x1:22,z0:6.1,z1:9.75},ci06:{nome:"Consult. Indif. 06",x0:22.3,x1:25.1,z0:6.2,z1:9.75},ped03:{nome:"Consult. Pediatria 03",x0:14.6,x1:17.75,z0:.3,z1:4},espera_pav2:{nome:"Espera",x0:20.2,x1:24,z0:4.2,z1:5.9},kids:{nome:"Espa\xE7o Kids",x0:22.9,x1:25.1,z0:.3,z1:4.2}},doors:[],pieces:[{name:"mesa_ped01",room:"ped01",kind:"mesa",x:15.95,z:8.65,rot:0,x0:15.25,x1:16.65,z0:8.3,z1:9,collide:!0},{name:"cadeira_medico_ped01",room:"ped01",kind:"cadeira_escritorio",x:15.95,z:9.35,rot:0,x0:15.64,x1:16.26,z0:9.04,z1:9.66,collide:!0},{name:"cadeira_paciente_ped01_0",room:"ped01",kind:"cadeira_paciente",x:15.6,z:7.9,rot:180,x0:15.36,x1:15.84,z0:7.64,z1:8.16,collide:!0},{name:"cadeira_paciente_ped01_1",room:"ped01",kind:"cadeira_paciente",x:16.3,z:7.9,rot:180,x0:16.06,x1:16.54,z0:7.64,z1:8.16,collide:!0},{name:"maca_ped01",room:"ped01",kind:"maca",x:17.7,z:8.45,rot:0,x0:17.375,x1:18.025,z0:7.525,z1:9.375,collide:!0},{name:"armario_ped01",room:"ped01",kind:"armario",x:15.2,z:6.33,rot:180,x0:14.8,x1:15.6,z0:6.12,z1:6.54,collide:!0},{name:"planta_ped01",room:"ped01",kind:"potted_plant_01",x:14.9,z:9.45,rot:0,x0:14.689,x1:15.111,z0:9.222,z1:9.678,collide:!0},{name:"quadro_ped01",room:"ped01",kind:"quadro",x:15.95,z:9.75,rot:0,x0:15.45,x1:16.45,z0:9.73,z1:9.77,collide:!1},{name:"mesa_ped02",room:"ped02",kind:"mesa",x:20.6,z:8.65,rot:0,x0:19.9,x1:21.3,z0:8.3,z1:9,collide:!0},{name:"cadeira_medico_ped02",room:"ped02",kind:"cadeira_escritorio",x:20.6,z:9.35,rot:0,x0:20.29,x1:20.91,z0:9.04,z1:9.66,collide:!0},{name:"cadeira_paciente_ped02_0",room:"ped02",kind:"cadeira_paciente",x:20.25,z:7.9,rot:180,x0:20.01,x1:20.49,z0:7.64,z1:8.16,collide:!0},{name:"cadeira_paciente_ped02_1",room:"ped02",kind:"cadeira_paciente",x:20.950000000000003,z:7.9,rot:180,x0:20.71,x1:21.19,z0:7.64,z1:8.16,collide:!0},{name:"maca_ped02",room:"ped02",kind:"maca",x:18.85,z:8.5,rot:0,x0:18.525,x1:19.175,z0:7.575,z1:9.425,collide:!0},{name:"armario_ped02",room:"ped02",kind:"armario",x:21.5,z:6.33,rot:180,x0:21.1,x1:21.9,z0:6.12,z1:6.54,collide:!0},{name:"planta_ped02",room:"ped02",kind:"potted_plant_01",x:21.75,z:9.45,rot:0,x0:21.539,x1:21.961,z0:9.222,z1:9.678,collide:!0},{name:"quadro_ped02",room:"ped02",kind:"quadro",x:20.6,z:9.75,rot:0,x0:20.1,x1:21.1,z0:9.73,z1:9.77,collide:!1},{name:"mesa_ci06",room:"ci06",kind:"mesa",x:23.4,z:8.65,rot:0,x0:22.7,x1:24.1,z0:8.3,z1:9,collide:!0},{name:"cadeira_medico_ci06",room:"ci06",kind:"cadeira_escritorio",x:23.4,z:9.35,rot:0,x0:23.09,x1:23.71,z0:9.04,z1:9.66,collide:!0},{name:"cadeira_paciente_ci06_0",room:"ci06",kind:"cadeira_paciente",x:23.049999999999997,z:7.9,rot:180,x0:22.81,x1:23.29,z0:7.64,z1:8.16,collide:!0},{name:"cadeira_paciente_ci06_1",room:"ci06",kind:"cadeira_paciente",x:23.75,z:7.9,rot:180,x0:23.51,x1:23.99,z0:7.64,z1:8.16,collide:!0},{name:"maca_ci06",room:"ci06",kind:"maca",x:24.75,z:8.5,rot:0,x0:24.425,x1:25.075,z0:7.575,z1:9.425,collide:!0},{name:"armario_ci06",room:"ci06",kind:"armario",x:22.55,z:6.9,rot:90,x0:22.34,x1:22.76,z0:6.5,z1:7.3,collide:!0},{name:"planta_ci06",room:"ci06",kind:"potted_plant_01",x:22.6,z:9.45,rot:0,x0:22.389,x1:22.811,z0:9.222,z1:9.678,collide:!0},{name:"quadro_ci06",room:"ci06",kind:"quadro",x:23.4,z:9.75,rot:0,x0:22.9,x1:23.9,z0:9.73,z1:9.77,collide:!1},{name:"mesa_ped03",room:"ped03",kind:"mesa",x:16,z:1.35,rot:180,x0:15.3,x1:16.7,z0:1,z1:1.7,collide:!0},{name:"cadeira_medico_ped03",room:"ped03",kind:"cadeira_escritorio",x:16,z:.6500000000000001,rot:180,x0:15.69,x1:16.31,z0:.34,z1:.96,collide:!0},{name:"cadeira_paciente_ped03_0",room:"ped03",kind:"cadeira_paciente",x:15.65,z:2.1,rot:0,x0:15.41,x1:15.89,z0:1.84,z1:2.36,collide:!0},{name:"cadeira_paciente_ped03_1",room:"ped03",kind:"cadeira_paciente",x:16.35,z:2.1,rot:0,x0:16.11,x1:16.59,z0:1.84,z1:2.36,collide:!0},{name:"maca_ped03",room:"ped03",kind:"maca",x:17.35,z:2.3,rot:0,x0:17.025,x1:17.675,z0:1.375,z1:3.225,collide:!0},{name:"armario_ped03",room:"ped03",kind:"armario",x:14.82,z:3.3,rot:90,x0:14.61,x1:15.03,z0:2.9,z1:3.7,collide:!0},{name:"planta_ped03",room:"ped03",kind:"potted_plant_01",x:14.9,z:.6,rot:0,x0:14.689,x1:15.111,z0:.372,z1:.828,collide:!0},{name:"quadro_ped03",room:"ped03",kind:"quadro",x:16,z:.3,rot:180,x0:15.5,x1:16.5,z0:.28,z1:.32,collide:!1},{name:"poltrona_p2_0",room:"espera_pav2",kind:"poltrona",x:21.05,z:5.42,rot:0,x0:20.705,x1:21.395,z0:5.006,z1:5.834,collide:!0},{name:"poltrona_p2_1",room:"espera_pav2",kind:"poltrona",x:22.05,z:5.42,rot:0,x0:21.705,x1:22.395,z0:5.006,z1:5.834,collide:!0},{name:"poltrona_p2_2",room:"espera_pav2",kind:"poltrona",x:23.05,z:5.42,rot:0,x0:22.705,x1:23.395,z0:5.006,z1:5.834,collide:!0},{name:"mesa_lateral_p2_0",room:"espera_pav2",kind:"mesa_lateral",x:21.55,z:5.62,rot:90,x0:21.347,x1:21.753,z0:5.372,z1:5.868,collide:!0},{name:"mesa_lateral_p2_1",room:"espera_pav2",kind:"mesa_lateral",x:22.55,z:5.62,rot:90,x0:22.347,x1:22.753,z0:5.372,z1:5.868,collide:!0},{name:"planta_espera_p2",room:"espera_pav2",kind:"potted_plant_02",x:23.7,z:5.55,rot:0,x0:23.384,x1:24.016,z0:5.254,z1:5.846,collide:!0},{name:"quadro_espera_p2",room:"espera_pav2",kind:"quadro",x:22.05,z:5.9,rot:0,x0:21.4,x1:22.7,z0:5.88,z1:5.92,collide:!1},{name:"tapete_kids",room:"kids",kind:"tapete",x:24,z:1.45,rot:0,x0:23,x1:25,z0:.55,z1:2.35,collide:!1},{name:"mesinha_kids",room:"kids",kind:"mesa_infantil",x:24,z:1.45,rot:0,x0:23.6,x1:24.4,z0:1.15,z1:1.75,collide:!0},{name:"banquinho_kids_0",room:"kids",kind:"banquinho",x:23.42,z:1.45,rot:0,x0:23.28,x1:23.56,z0:1.31,z1:1.59,collide:!0},{name:"banquinho_kids_1",room:"kids",kind:"banquinho",x:24.58,z:1.45,rot:0,x0:24.44,x1:24.72,z0:1.31,z1:1.59,collide:!0},{name:"banquinho_kids_2",room:"kids",kind:"banquinho",x:24,z:.95,rot:0,x0:23.86,x1:24.14,z0:.81,z1:1.09,collide:!0},{name:"banquinho_kids_3",room:"kids",kind:"banquinho",x:24,z:1.95,rot:0,x0:23.86,x1:24.14,z0:1.81,z1:2.09,collide:!0},{name:"estante_kids",room:"kids",kind:"estante",x:24.9,z:2.7,rot:-90,x0:24.73,x1:25.07,z0:2.1,z1:3.3,collide:!0},{name:"pufe_kids_0",room:"kids",kind:"pufe",x:23.3,z:3.1,rot:0,x0:23.05,x1:23.55,z0:2.85,z1:3.35,collide:!0},{name:"pufe_kids_1",room:"kids",kind:"pufe",x:23.8,z:3.4,rot:0,x0:23.55,x1:24.05,z0:3.15,z1:3.65,collide:!0}],lights:[{type:"point",name:"pendente_ped01",room:"ped01",x:15.95,z:8.65,y:6.928448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_maca_ped01",room:"ped01",x:17.4,z:8.45,y:7.840000000000001,tx:17.7,tz:8.45,ty:5.86,color:"#fff1de",intensity:6,distance:4,angle:.7,penumbra:.85,k:"embutido 4000K"},{type:"point",name:"pendente_ped02",room:"ped02",x:20.6,z:8.65,y:6.928448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_maca_ped02",room:"ped02",x:18.55,z:8.5,y:7.840000000000001,tx:18.85,tz:8.5,ty:5.86,color:"#fff1de",intensity:6,distance:4,angle:.7,penumbra:.85,k:"embutido 4000K"},{type:"point",name:"pendente_ci06",room:"ci06",x:23.4,z:8.65,y:6.928448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_maca_ci06",room:"ci06",x:24.45,z:8.5,y:7.840000000000001,tx:24.75,tz:8.5,ty:5.86,color:"#fff1de",intensity:6,distance:4,angle:.7,penumbra:.85,k:"embutido 4000K"},{type:"point",name:"pendente_ped03",room:"ped03",x:16,z:1.35,y:6.928448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_maca_ped03",room:"ped03",x:17.05,z:2.3,y:7.840000000000001,tx:17.35,tz:2.3,ty:5.86,color:"#fff1de",intensity:6,distance:4,angle:.7,penumbra:.85,k:"embutido 4000K"},{type:"spot",name:"spot_quadro_p2",room:"espera_pav2",x:22.05,z:5.2,y:7.840000000000001,tx:22.05,tz:5.9,ty:6.76,color:"#ffe0b8",intensity:5,distance:4,angle:.5,penumbra:.85,k:"destaque"},{type:"point",name:"luz_espera_p2",room:"espera_pav2",x:22.5,z:4.9,y:7.5600000000000005,color:"#ffe6c8",intensity:2,distance:5,k:"embutido"},{type:"point",name:"luz_kids",room:"kids",x:24,z:1.8,y:7.5600000000000005,color:"#ffe9cf",intensity:2.4,distance:5,k:"destaque"}],floor_y:5.16,ceil_y:7.86,credits:[{item:"Poltronas (modern_arm_chair_01, couro recolorido), mesa de centro (modern_coffee_table_01), mesas laterais (side_table_01), plantas (potted_plant_01/02/04), pendentes (modern_ceiling_lamp_01)",license:"CC0",source:"https://polyhaven.com"},{item:"Texturas oak_veneer_01, natural_walnut_veneer, rough_linen, velour_velvet, poly_wool_herringbone",license:"CC0",source:"https://polyhaven.com"},{item:"Balc\xE3o, sof\xE1, mesa, cadeiras, maca, arm\xE1rio, pain\xE9is ripados, quadros, tapete, pisos",license:"modelados para esta proposta",source:"Blender 4.2"}]}});var qh,km=oe(()=>{qh={rooms:{garagem:{nome:"Estacionamento coberto"},elevador:{nome:"Elevador"},escada:{nome:"Escada"},gerador:{nome:"Gerador"}},doors:[],pieces:[{name:"vaga_num_17",room:"garagem",kind:"vaga_numero",x:8.045,z:13.25,rot:0,x0:7.745,x1:8.345,z0:13,z1:13.5,collide:!1},{name:"batente_17",room:"garagem",kind:"batente",x:8.045,z:16.45,rot:0,x0:7.345,x1:8.745,z0:16.375,z1:16.525,collide:!1},{name:"placa_vaga_17",room:"garagem",kind:"placa_vaga",x:8.045,z:17.258,rot:0,x0:7.835,x1:8.255,z0:17.248,z1:17.268,collide:!1},{name:"vaga_num_18",room:"garagem",kind:"vaga_numero",x:10.465,z:13.25,rot:0,x0:10.165,x1:10.765,z0:13,z1:13.5,collide:!1},{name:"batente_18",room:"garagem",kind:"batente",x:10.465,z:16.45,rot:0,x0:9.765,x1:11.165,z0:16.375,z1:16.525,collide:!1},{name:"placa_vaga_18",room:"garagem",kind:"placa_vaga",x:10.465,z:17.258,rot:0,x0:10.255,x1:10.675,z0:17.248,z1:17.268,collide:!1},{name:"vaga_num_19",room:"garagem",kind:"vaga_numero",x:12.91,z:13.25,rot:0,x0:12.61,x1:13.21,z0:13,z1:13.5,collide:!1},{name:"batente_19",room:"garagem",kind:"batente",x:12.91,z:16.45,rot:0,x0:12.21,x1:13.61,z0:16.375,z1:16.525,collide:!1},{name:"placa_vaga_19",room:"garagem",kind:"placa_vaga",x:12.91,z:17.258,rot:0,x0:12.7,x1:13.12,z0:17.248,z1:17.268,collide:!1},{name:"vaga_num_20",room:"garagem",kind:"vaga_numero",x:8.24,z:4.05,rot:180,x0:7.94,x1:8.54,z0:3.8,z1:4.3,collide:!1},{name:"placa_vaga_20",room:"garagem",kind:"placa_vaga",x:8.24,z:.012,rot:180,x0:8.03,x1:8.45,z0:.002,z1:.022,collide:!1},{name:"vaga_num_21",room:"garagem",kind:"vaga_numero",x:13.02,z:4.05,rot:180,x0:12.72,x1:13.32,z0:3.8,z1:4.3,collide:!1},{name:"batente_21",room:"garagem",kind:"batente",x:13.02,z:.85,rot:0,x0:12.32,x1:13.72,z0:.775,z1:.925,collide:!1},{name:"placa_vaga_21",room:"garagem",kind:"placa_vaga",x:13.02,z:.012,rot:180,x0:12.81,x1:13.23,z0:.002,z1:.022,collide:!1},{name:"vaga_num_22",room:"garagem",kind:"vaga_numero",x:16.005000000000003,z:4.05,rot:180,x0:15.705,x1:16.305,z0:3.8,z1:4.3,collide:!1},{name:"batente_22",room:"garagem",kind:"batente",x:16.005000000000003,z:.85,rot:0,x0:15.305,x1:16.705,z0:.775,z1:.925,collide:!1},{name:"placa_vaga_22",room:"garagem",kind:"placa_vaga",x:16.005000000000003,z:.012,rot:180,x0:15.795,x1:16.215,z0:.002,z1:.022,collide:!1},{name:"vaga_num_23",room:"garagem",kind:"vaga_numero",x:23.66,z:4.05,rot:180,x0:23.36,x1:23.96,z0:3.8,z1:4.3,collide:!1},{name:"batente_23",room:"garagem",kind:"batente",x:23.66,z:.85,rot:0,x0:22.96,x1:24.36,z0:.775,z1:.925,collide:!1},{name:"placa_vaga_23",room:"garagem",kind:"placa_vaga",x:23.66,z:.012,rot:180,x0:23.45,x1:23.87,z0:.002,z1:.022,collide:!1},{name:"vaga_num_24",room:"garagem",kind:"vaga_numero",x:26.415,z:4.05,rot:180,x0:26.115,x1:26.715,z0:3.8,z1:4.3,collide:!1},{name:"batente_24",room:"garagem",kind:"batente",x:26.415,z:.85,rot:0,x0:25.715,x1:27.115,z0:.775,z1:.925,collide:!1},{name:"placa_vaga_24",room:"garagem",kind:"placa_vaga",x:26.415,z:.012,rot:180,x0:26.205,x1:26.625,z0:.002,z1:.022,collide:!1},{name:"vaga_num_25",room:"garagem",kind:"vaga_numero",x:30.185,z:4.05,rot:180,x0:29.885,x1:30.485,z0:3.8,z1:4.3,collide:!1},{name:"batente_25",room:"garagem",kind:"batente",x:30.185,z:.85,rot:0,x0:29.485,x1:30.885,z0:.775,z1:.925,collide:!1},{name:"placa_vaga_25",room:"garagem",kind:"placa_vaga",x:30.185,z:.012,rot:180,x0:29.975,x1:30.395,z0:.002,z1:.022,collide:!1},{name:"pilar_faixa_0",room:"garagem",kind:"protecao_pilar",x:5.335,z:4.25,rot:0,x0:5.2,x1:5.47,z0:3.99,z1:4.51,collide:!1},{name:"pilar_faixa_2",room:"garagem",kind:"protecao_pilar",x:27.745,z:4.4,rot:0,x0:27.61,x1:27.88,z0:4.09,z1:4.71,collide:!1},{name:"pilar_faixa_3",room:"garagem",kind:"protecao_pilar",x:17.455,z:11.094999999999999,rot:0,x0:17.32,x1:17.59,z0:10.78,z1:11.41,collide:!1},{name:"pilar_faixa_4",room:"garagem",kind:"protecao_pilar",x:25.095,z:11.175,rot:0,x0:24.96,x1:25.23,z0:10.86,z1:11.49,collide:!1},{name:"seta_0",room:"garagem",kind:"seta_piso",x:13,z:7,rot:0,x0:12.45,x1:13.55,z0:6.7,z1:7.3,collide:!1},{name:"seta_1",room:"garagem",kind:"seta_piso",x:22,z:8.6,rot:0,x0:21.45,x1:22.55,z0:8.3,z1:8.9,collide:!1},{name:"seta_2",room:"garagem",kind:"seta_piso",x:29.8,z:10.2,rot:0,x0:29.25,x1:30.35,z0:9.9,z1:10.5,collide:!1},{name:"placa_desce",room:"garagem",kind:"placa_suspensa",x:26.2,z:8.6,rot:-90,x0:26.18,x1:26.22,z0:7.3,z1:9.9,collide:!1},{name:"placa_entrada",room:"garagem",kind:"placa_suspensa",x:9.2,z:7.3,rot:90,x0:9.18,x1:9.22,z0:6,z1:8.6,collide:!1},{name:"placa_elevador",room:"garagem",kind:"placa_suspensa",x:20.2,z:5,rot:180,x0:19.2,x1:21.2,z0:4.98,z1:5.02,collide:!1},{name:"nome_pavimento",room:"garagem",kind:"letreiro_pavimento",x:17.69,z:2.4,rot:-90,x0:17.68,x1:17.7,z0:1.2,z1:3.6,collide:!1},{name:"faixa_nucleo",room:"garagem",kind:"faixa",x:17.695,z:2.3,rot:0,x0:17.69,x1:17.7,z0:.5,z1:4.1,collide:!1},{name:"extintor_nucleo",room:"garagem",kind:"extintor",x:17.6,z:.9,rot:-90,x0:17.5,x1:17.7,z0:.8,z1:1,collide:!1},{name:"extintor_pilar",room:"garagem",kind:"extintor",x:17.455,z:11.5,rot:180,x0:17.355,x1:17.555,z0:11.4,z1:11.6,collide:!1},{name:"elevador_portal",room:"elevador",kind:"elevador",x:0,z:0,rot:0,x0:-.005,x1:.005,z0:-.005,z1:.005,collide:!0},{name:"placa_escada",room:"escada",kind:"placa",x:19.22,z:4.17,rot:180,x0:18.97,x1:19.47,z0:4.16,z1:4.18,collide:!1},{name:"placa_gerador",room:"gerador",kind:"placa",x:11.14,z:4.665,rot:180,x0:10.84,x1:11.44,z0:4.655,z1:4.675,collide:!1},{name:"faixa_gerador",room:"gerador",kind:"faixa_piso",x:9.93,z:4.95,rot:0,x0:9.53,x1:10.33,z0:4.6,z1:5.3,collide:!1},{name:"extintor_gerador",room:"gerador",kind:"extintor",x:11.3,z:4.68,rot:180,x0:11.2,x1:11.4,z0:4.58,z1:4.78,collide:!1}],lights:[{type:"spot",name:"spot_elevador",room:"elevador",x:21.45,z:3,y:1.0999999999999999,tx:21.45,tz:1.95,ty:-.020000000000000018,color:"#fff0dc",intensity:6,distance:4.5,angle:.7,penumbra:.85,k:"destaque"},{type:"point",name:"luz_hall",room:"elevador",x:21.4,z:3.4,y:.9999999999999999,color:"#fff4e6",intensity:1.8,distance:5,k:"embutido"},{type:"point",name:"luz_escada",room:"escada",x:19.2,z:3.6,y:.8999999999999999,color:"#fff4e6",intensity:1.6,distance:4.5,k:"embutido"},{type:"point",name:"luz_garagem_0",room:"garagem",x:9,z:7.6,y:.95,color:"#f6f1e8",intensity:1.6,distance:7,k:"embutido"},{type:"point",name:"luz_garagem_1",room:"garagem",x:14.5,z:7.6,y:.95,color:"#f6f1e8",intensity:1.6,distance:7,k:"embutido"},{type:"point",name:"luz_garagem_2",room:"garagem",x:20,z:7.6,y:.95,color:"#f6f1e8",intensity:1.6,distance:7,k:"embutido"},{type:"point",name:"luz_garagem_3",room:"garagem",x:25.5,z:7.6,y:.95,color:"#f6f1e8",intensity:1.6,distance:7,k:"embutido"},{type:"point",name:"luz_garagem_4",room:"garagem",x:30.5,z:8.6,y:.95,color:"#f6f1e8",intensity:1.6,distance:7,k:"embutido"}],floor_y:-1.12,ceil_y:1.15,credits:[{item:"Poltronas (modern_arm_chair_01, couro recolorido), mesa de centro (modern_coffee_table_01), mesas laterais (side_table_01), plantas (potted_plant_01/02/04), pendentes (modern_ceiling_lamp_01)",license:"CC0",source:"https://polyhaven.com"},{item:"Texturas oak_veneer_01, natural_walnut_veneer, rough_linen, velour_velvet, poly_wool_herringbone",license:"CC0",source:"https://polyhaven.com"},{item:"Balc\xE3o, sof\xE1, mesa, cadeiras, maca, arm\xE1rio, pain\xE9is ripados, quadros, tapete, pisos",license:"modelados para esta proposta",source:"Blender 4.2"}]}});var Yh,Hm=oe(()=>{Yh={rooms:{garagem:{nome:"Estacionamento coberto"},elevador:{nome:"Elevador"},escada:{nome:"Escada"}},doors:[],pieces:[{name:"vaga_num_11",room:"garagem",kind:"vaga_numero",x:1.28,z:4.05,rot:180,x0:.98,x1:1.58,z0:3.8,z1:4.3,collide:!1},{name:"batente_11",room:"garagem",kind:"batente",x:1.28,z:.85,rot:0,x0:.58,x1:1.98,z0:.775,z1:.925,collide:!1},{name:"placa_vaga_11",room:"garagem",kind:"placa_vaga",x:1.28,z:.012,rot:180,x0:1.07,x1:1.49,z0:.002,z1:.022,collide:!1},{name:"vaga_num_10",room:"garagem",kind:"vaga_numero",x:3.94,z:4.05,rot:180,x0:3.64,x1:4.24,z0:3.8,z1:4.3,collide:!1},{name:"batente_10",room:"garagem",kind:"batente",x:3.94,z:.85,rot:0,x0:3.24,x1:4.64,z0:.775,z1:.925,collide:!1},{name:"placa_vaga_10",room:"garagem",kind:"placa_vaga",x:3.94,z:.012,rot:180,x0:3.73,x1:4.15,z0:.002,z1:.022,collide:!1},{name:"vaga_num_9",room:"garagem",kind:"vaga_numero",x:6.57,z:4.05,rot:180,x0:6.27,x1:6.87,z0:3.8,z1:4.3,collide:!1},{name:"batente_9",room:"garagem",kind:"batente",x:6.57,z:.85,rot:0,x0:5.87,x1:7.27,z0:.775,z1:.925,collide:!1},{name:"placa_vaga_9",room:"garagem",kind:"placa_vaga",x:6.57,z:.012,rot:180,x0:6.36,x1:6.78,z0:.002,z1:.022,collide:!1},{name:"vaga_num_8",room:"garagem",kind:"vaga_numero",x:9.09,z:4.05,rot:180,x0:8.79,x1:9.39,z0:3.8,z1:4.3,collide:!1},{name:"batente_8",room:"garagem",kind:"batente",x:9.09,z:.85,rot:0,x0:8.39,x1:9.79,z0:.775,z1:.925,collide:!1},{name:"placa_vaga_8",room:"garagem",kind:"placa_vaga",x:9.09,z:.012,rot:180,x0:8.88,x1:9.3,z0:.002,z1:.022,collide:!1},{name:"vaga_num_7",room:"garagem",kind:"vaga_numero",x:11.620000000000001,z:4.05,rot:180,x0:11.32,x1:11.92,z0:3.8,z1:4.3,collide:!1},{name:"batente_7",room:"garagem",kind:"batente",x:11.620000000000001,z:.85,rot:0,x0:10.92,x1:12.32,z0:.775,z1:.925,collide:!1},{name:"placa_vaga_7",room:"garagem",kind:"placa_vaga",x:11.620000000000001,z:.012,rot:180,x0:11.41,x1:11.83,z0:.002,z1:.022,collide:!1},{name:"vaga_num_6",room:"garagem",kind:"vaga_numero",x:14.135,z:4.05,rot:180,x0:13.835,x1:14.435,z0:3.8,z1:4.3,collide:!1},{name:"batente_6",room:"garagem",kind:"batente",x:14.135,z:.85,rot:0,x0:13.435,x1:14.835,z0:.775,z1:.925,collide:!1},{name:"placa_vaga_6",room:"garagem",kind:"placa_vaga",x:14.135,z:.012,rot:180,x0:13.925,x1:14.345,z0:.002,z1:.022,collide:!1},{name:"vaga_num_5",room:"garagem",kind:"vaga_numero",x:16.555,z:4.05,rot:180,x0:16.255,x1:16.855,z0:3.8,z1:4.3,collide:!1},{name:"batente_5",room:"garagem",kind:"batente",x:16.555,z:.85,rot:0,x0:15.855,x1:17.255,z0:.775,z1:.925,collide:!1},{name:"placa_vaga_5",room:"garagem",kind:"placa_vaga",x:16.555,z:.012,rot:180,x0:16.345,x1:16.765,z0:.002,z1:.022,collide:!1},{name:"vaga_num_4",room:"garagem",kind:"vaga_numero",x:23.67,z:4.05,rot:180,x0:23.37,x1:23.97,z0:3.8,z1:4.3,collide:!1},{name:"batente_4",room:"garagem",kind:"batente",x:23.67,z:.85,rot:0,x0:22.97,x1:24.37,z0:.775,z1:.925,collide:!1},{name:"placa_vaga_4",room:"garagem",kind:"placa_vaga",x:23.67,z:.012,rot:180,x0:23.46,x1:23.88,z0:.002,z1:.022,collide:!1},{name:"vaga_num_3",room:"garagem",kind:"vaga_numero",x:26.369999999999997,z:4.05,rot:180,x0:26.07,x1:26.67,z0:3.8,z1:4.3,collide:!1},{name:"batente_3",room:"garagem",kind:"batente",x:26.369999999999997,z:.85,rot:0,x0:25.67,x1:27.07,z0:.775,z1:.925,collide:!1},{name:"placa_vaga_3",room:"garagem",kind:"placa_vaga",x:26.369999999999997,z:.012,rot:180,x0:26.16,x1:26.58,z0:.002,z1:.022,collide:!1},{name:"vaga_num_2",room:"garagem",kind:"vaga_numero",x:28.96,z:4.05,rot:180,x0:28.66,x1:29.26,z0:3.8,z1:4.3,collide:!1},{name:"batente_2",room:"garagem",kind:"batente",x:28.96,z:.85,rot:0,x0:28.26,x1:29.66,z0:.775,z1:.925,collide:!1},{name:"placa_vaga_2",room:"garagem",kind:"placa_vaga",x:28.96,z:.012,rot:180,x0:28.75,x1:29.17,z0:.002,z1:.022,collide:!1},{name:"vaga_num_1",room:"garagem",kind:"vaga_numero",x:31.509999999999998,z:4.05,rot:180,x0:31.21,x1:31.81,z0:3.8,z1:4.3,collide:!1},{name:"batente_1",room:"garagem",kind:"batente",x:31.509999999999998,z:.85,rot:0,x0:30.81,x1:32.21,z0:.775,z1:.925,collide:!1},{name:"placa_vaga_1",room:"garagem",kind:"placa_vaga",x:31.509999999999998,z:.012,rot:180,x0:31.3,x1:31.72,z0:.002,z1:.022,collide:!1},{name:"vaga_num_12",room:"garagem",kind:"vaga_numero",x:1.755,z:13.25,rot:0,x0:1.455,x1:2.055,z0:13,z1:13.5,collide:!1},{name:"batente_12",room:"garagem",kind:"batente",x:1.755,z:16.45,rot:0,x0:1.055,x1:2.455,z0:16.375,z1:16.525,collide:!1},{name:"placa_vaga_12",room:"garagem",kind:"placa_vaga",x:1.755,z:17.258,rot:0,x0:1.545,x1:1.965,z0:17.248,z1:17.268,collide:!1},{name:"vaga_num_13",room:"garagem",kind:"vaga_numero",x:4.75,z:13.25,rot:0,x0:4.45,x1:5.05,z0:13,z1:13.5,collide:!1},{name:"batente_13",room:"garagem",kind:"batente",x:4.75,z:16.45,rot:0,x0:4.05,x1:5.45,z0:16.375,z1:16.525,collide:!1},{name:"placa_vaga_13",room:"garagem",kind:"placa_vaga",x:4.75,z:17.258,rot:0,x0:4.54,x1:4.96,z0:17.248,z1:17.268,collide:!1},{name:"vaga_num_14",room:"garagem",kind:"vaga_numero",x:7.300000000000001,z:13.25,rot:0,x0:7,x1:7.6,z0:13,z1:13.5,collide:!1},{name:"batente_14",room:"garagem",kind:"batente",x:7.300000000000001,z:16.45,rot:0,x0:6.6,x1:8,z0:16.375,z1:16.525,collide:!1},{name:"placa_vaga_14",room:"garagem",kind:"placa_vaga",x:7.300000000000001,z:17.258,rot:0,x0:7.09,x1:7.51,z0:17.248,z1:17.268,collide:!1},{name:"vaga_num_15",room:"garagem",kind:"vaga_numero",x:29.005,z:13.25,rot:0,x0:28.705,x1:29.305,z0:13,z1:13.5,collide:!1},{name:"batente_15",room:"garagem",kind:"batente",x:29.005,z:16.45,rot:0,x0:28.305,x1:29.705,z0:16.375,z1:16.525,collide:!1},{name:"placa_vaga_15",room:"garagem",kind:"placa_vaga",x:29.005,z:17.258,rot:0,x0:28.795,x1:29.215,z0:17.248,z1:17.268,collide:!1},{name:"vaga_num_16",room:"garagem",kind:"vaga_numero",x:31.53,z:13.25,rot:0,x0:31.23,x1:31.83,z0:13,z1:13.5,collide:!1},{name:"batente_16",room:"garagem",kind:"batente",x:31.53,z:16.45,rot:0,x0:30.83,x1:32.23,z0:16.375,z1:16.525,collide:!1},{name:"placa_vaga_16",room:"garagem",kind:"placa_vaga",x:31.53,z:17.258,rot:0,x0:31.32,x1:31.74,z0:17.248,z1:17.268,collide:!1},{name:"pilar_faixa_0",room:"garagem",kind:"protecao_pilar",x:5.335,z:4.25,rot:0,x0:5.2,x1:5.47,z0:3.99,z1:4.51,collide:!1},{name:"pilar_faixa_1",room:"garagem",kind:"protecao_pilar",x:10.385,z:4.25,rot:0,x0:10.25,x1:10.52,z0:3.99,z1:4.51,collide:!1},{name:"pilar_faixa_2",room:"garagem",kind:"protecao_pilar",x:27.745,z:4.4,rot:0,x0:27.61,x1:27.88,z0:4.09,z1:4.71,collide:!1},{name:"pilar_faixa_3",room:"garagem",kind:"protecao_pilar",x:17.455,z:11.094999999999999,rot:0,x0:17.32,x1:17.59,z0:10.78,z1:11.41,collide:!1},{name:"pilar_faixa_4",room:"garagem",kind:"protecao_pilar",x:25.095,z:11.175,rot:0,x0:24.96,x1:25.23,z0:10.86,z1:11.49,collide:!1},{name:"seta_0",room:"garagem",kind:"seta_piso",x:24,z:8.6,rot:0,x0:23.45,x1:24.55,z0:8.3,z1:8.9,collide:!1},{name:"seta_1",room:"garagem",kind:"seta_piso",x:13,z:8.6,rot:0,x0:12.45,x1:13.55,z0:8.3,z1:8.9,collide:!1},{name:"seta_2",room:"garagem",kind:"seta_piso",x:10.2,z:10.6,rot:0,x0:9.65,x1:10.75,z0:10.3,z1:10.9,collide:!1},{name:"placa_sobe",room:"garagem",kind:"placa_suspensa",x:13,z:10.4,rot:90,x0:12.98,x1:13.02,z0:9.2,z1:11.6,collide:!1},{name:"placa_elevador",room:"garagem",kind:"placa_suspensa",x:20.2,z:5,rot:180,x0:19.2,x1:21.2,z0:4.98,z1:5.02,collide:!1},{name:"nome_pavimento",room:"garagem",kind:"letreiro_pavimento",x:17.69,z:2.4,rot:-90,x0:17.68,x1:17.7,z0:1.2,z1:3.6,collide:!1},{name:"faixa_nucleo",room:"garagem",kind:"faixa",x:17.695,z:2.3,rot:0,x0:17.69,x1:17.7,z0:.5,z1:4.1,collide:!1},{name:"extintor_nucleo",room:"garagem",kind:"extintor",x:17.6,z:.9,rot:-90,x0:17.5,x1:17.7,z0:.8,z1:1,collide:!1},{name:"extintor_pilar",room:"garagem",kind:"extintor",x:17.455,z:11.5,rot:180,x0:17.355,x1:17.555,z0:11.4,z1:11.6,collide:!1},{name:"elevador_portal",room:"elevador",kind:"elevador",x:0,z:0,rot:0,x0:-.005,x1:.005,z0:-.005,z1:.005,collide:!0},{name:"placa_escada",room:"escada",kind:"placa",x:19.22,z:4.17,rot:180,x0:18.97,x1:19.47,z0:4.16,z1:4.18,collide:!1}],lights:[{type:"spot",name:"spot_elevador",room:"elevador",x:21.45,z:3,y:-1.4700000000000004,tx:21.45,tz:1.95,ty:-2.62,color:"#fff0dc",intensity:6,distance:4.5,angle:.7,penumbra:.85,k:"destaque"},{type:"point",name:"luz_hall",room:"elevador",x:21.4,z:3.4,y:-1.5700000000000003,color:"#fff4e6",intensity:1.8,distance:5,k:"embutido"},{type:"point",name:"luz_escada",room:"escada",x:19.2,z:3.6,y:-1.6700000000000004,color:"#fff4e6",intensity:1.6,distance:4.5,k:"embutido"},{type:"point",name:"luz_garagem_0",room:"garagem",x:4,z:7.6,y:-1.6200000000000003,color:"#f6f1e8",intensity:1.6,distance:7,k:"embutido"},{type:"point",name:"luz_garagem_1",room:"garagem",x:9.5,z:7.6,y:-1.6200000000000003,color:"#f6f1e8",intensity:1.6,distance:7,k:"embutido"},{type:"point",name:"luz_garagem_2",room:"garagem",x:15,z:7.6,y:-1.6200000000000003,color:"#f6f1e8",intensity:1.6,distance:7,k:"embutido"},{type:"point",name:"luz_garagem_3",room:"garagem",x:20.5,z:7.6,y:-1.6200000000000003,color:"#f6f1e8",intensity:1.6,distance:7,k:"embutido"},{type:"point",name:"luz_garagem_4",room:"garagem",x:26,z:7.6,y:-1.6200000000000003,color:"#f6f1e8",intensity:1.6,distance:7,k:"embutido"},{type:"point",name:"luz_garagem_5",room:"garagem",x:30.5,z:8.6,y:-1.6200000000000003,color:"#f6f1e8",intensity:1.6,distance:7,k:"embutido"}],floor_y:-3.72,ceil_y:-1.4200000000000004,credits:[{item:"Poltronas (modern_arm_chair_01, couro recolorido), mesa de centro (modern_coffee_table_01), mesas laterais (side_table_01), plantas (potted_plant_01/02/04), pendentes (modern_ceiling_lamp_01)",license:"CC0",source:"https://polyhaven.com"},{item:"Texturas oak_veneer_01, natural_walnut_veneer, rough_linen, velour_velvet, poly_wool_herringbone",license:"CC0",source:"https://polyhaven.com"},{item:"Balc\xE3o, sof\xE1, mesa, cadeiras, maca, arm\xE1rio, pain\xE9is ripados, quadros, tapete, pisos",license:"modelados para esta proposta",source:"Blender 4.2"}]}});var Gm,Vm=oe(()=>{Gm={origem:"a4-flutuantes.mjs: pain\xE9is da a4 que n\xE3o encostam em parede real do GLB (<=25% dos pontos a 8 cm)",indices:[1,6,11,22,31,36,50,51,56,57,58,59,62,63,70,71,72,73,74,75,76,77,81,82,85,86,87,88,89,90,91,92,93,94,98,113,123,124,125,126,127,128,129,130]}});var zr,Wm=oe(()=>{zr={rooms:{terreo:[{name:"CONSULT. INDIF. 01",ok:!0,label:[19.67,16.2],floor:"terreo",x0:17.95,x1:21.351,z0:13.863,z1:17.08,w:3.401,d:3.217,area:10.94,contains:[]},{name:"CONSULT. INDIF. 02",ok:!0,label:[23.3,16.2],floor:"terreo",x0:21.463,x1:24.853,z0:13.857,z1:17.08,w:3.39,d:3.223,area:10.92,contains:[]},{name:"CONSULT. INDIF. 03",ok:!0,label:[26.8,16.2],floor:"terreo",x0:24.964,x1:28.354,z0:13.857,z1:17.08,w:3.39,d:3.223,area:10.92,contains:[]},{name:"CONSULT. UROLOGIA / GINECOLOGIA",ok:!0,label:[30.4,15.6],floor:"terreo",x0:28.466,x1:32.55,z0:13.872,z1:17.08,w:4.084,d:3.208,area:13.1,contains:[]},{name:"CIRCULA\xC7\xC3O",ok:!0,label:[27.2,12.9],floor:"terreo",x0:27.153,x1:28.048,z0:12.141,z1:13.748,w:.895,d:1.607,area:1.44,contains:[]},{name:"I.S. NORTE",ok:!0,label:[31.4,13.3],floor:"terreo",x0:30.96,x1:32.55,z0:12.21,z1:13.699,w:1.59,d:1.489,area:2.37,contains:[]},{name:"TESTE ERGOM\xC9TRICO",ok:!0,label:[19.7,10.3],floor:"terreo",x0:17.956,x1:20.938,z0:8.11,z1:12.157,w:2.982,d:4.047,area:12.07,contains:[]},{name:"GR.B. RES\xCDD.",ok:!0,label:[16.6,10.5],floor:"terreo",x0:16.353,x1:17.743,z0:9.722,z1:10.666,w:1.39,d:.944,area:1.31,contains:[]},{name:"GR.A/E RES\xCDD.",ok:!0,label:[16.6,9.3],floor:"terreo",x0:16.35,x1:17.742,z0:8.214,z1:9.411,w:1.392,d:1.197,area:1.67,contains:[]},{name:"I.S. CENTRO",ok:!0,label:[21.7,11.3],floor:"terreo",x0:21.05,x1:22.538,z0:11.193,z1:12.105,w:1.488,d:.912,area:1.36,contains:[]},{name:"VESTI\xC1RIO",ok:!0,label:[21.7,9.4],floor:"terreo",x0:21.05,x1:22.545,z0:8.11,z1:9.981,w:1.495,d:1.871,area:2.8,contains:[]},{name:"ULTRASSONOGRAFIA",ok:!0,label:[23.9,9.6],floor:"terreo",x0:22.65,x1:25.044,z0:8.11,z1:12.103,w:2.394,d:3.993,area:9.56,contains:[]},{name:"SALA DE PROCEDIMENTOS",ok:!0,label:[26.8,10.7],floor:"terreo",x0:25.172,x1:28.048,z0:8.11,z1:12.102,w:2.876,d:3.992,area:11.48,contains:[]},{name:"CONSULT. INDIF. 04",ok:!0,label:[31.1,10.3],floor:"terreo",x0:30.756,x1:32.55,z0:9.98,z1:12.098,w:1.794,d:2.118,area:3.8,contains:[]},{name:"SALA DE UTILIDADES",ok:!0,label:[31.2,7],floor:"terreo",x0:29.726,x1:32.55,z0:5.758,z1:7.824,w:2.824,d:2.066,area:5.83,contains:[]},{name:"CONSULT. INDIF. 05",ok:!0,label:[31.1,4.2],floor:"terreo",x0:30.807,x1:32.55,z0:3.451,z1:5.624,w:1.743,d:2.173,area:3.79,contains:[]},{name:"T.I.",ok:!0,label:[24,7],floor:"terreo",x0:23.454,x1:24.445,z0:5.979,z1:7.998,w:.991,d:2.019,area:2,contains:[]},{name:"DML",ok:!0,label:[25.2,7.6],floor:"terreo",x0:25.15,x1:25.643,z0:5.995,z1:7.998,w:.493,d:2.003,area:.99,contains:[]},{name:"I.S.M. FUNC.",ok:!0,label:[26.3,7.7],floor:"terreo",x0:25.756,x1:26.849,z0:6.008,z1:7.998,w:1.093,d:1.99,area:2.17,contains:[]},{name:"I.S.F. FUNC.",ok:!0,label:[27.4,7.7],floor:"terreo",x0:26.955,x1:28.048,z0:5.993,z1:7.998,w:1.093,d:2.005,area:2.19,contains:[]},{name:"ESPERA NORTE",ok:!0,label:[19.9,6.6],floor:"terreo",x0:14.55,x1:23.348,z0:4.321,z1:7.998,w:8.798,d:3.677,area:32.35,contains:["RECEP\xC7\xC3O / ESPERA"]},{name:"RECEP\xC7\xC3O / ESPERA",ok:!0,label:[16,5.6],floor:"terreo",x0:14.55,x1:23.348,z0:.208,z1:7.998,w:8.798,d:7.79,area:68.54,contains:["ESPERA NORTE","ESPERA SUL"]},{name:"ESPERA SUL",ok:!0,label:[16,2.6],floor:"terreo",x0:14.55,x1:17.742,z0:.208,z1:7.998,w:3.192,d:7.79,area:24.87,contains:["RECEP\xC7\xC3O / ESPERA"]},{name:"I.S. P.C.D. PAC.",ok:!0,label:[23.3,2.3],floor:"terreo",x0:22.878,x1:24.445,z0:1.953,z1:5.899,w:1.567,d:3.946,area:6.18,contains:[]},{name:"I.S.F. PAC.",ok:!0,label:[25.5,2.3],floor:"terreo",x0:25.468,x1:26.345,z0:.824,z1:4.438,w:.877,d:3.614,area:3.17,contains:[]},{name:"I.S.M. PAC.",ok:!0,label:[27.4,2.3],floor:"terreo",x0:27.377,x1:28.348,z0:2.042,z1:4.36,w:.971,d:2.318,area:2.25,contains:[]},{name:"INFUS\xC3O",ok:!0,label:[29.4,2.2],floor:"terreo",x0:28.46,x1:30.698,z0:.612,z1:3.279,w:2.238,d:2.667,area:5.97,contains:[]}],pav2:[{name:"CONSULT. PEDIATRIA 01",ok:!0,label:[16.3,7.9],floor:"pav2",x0:14.553,x1:18.198,z0:6.056,z1:9.798,w:3.645,d:3.742,area:13.64,contains:[]},{name:"CONSULT. PEDIATRIA 02",ok:!0,label:[20,7.9],floor:"pav2",x0:18.305,x1:21.699,z0:6.056,z1:9.795,w:3.394,d:3.739,area:12.69,contains:[]},{name:"CONSULT. INDIF. 06",ok:!0,label:[23.5,7.9],floor:"pav2",x0:21.805,x1:25.21,z0:6.104,z1:9.8,w:3.405,d:3.696,area:12.58,contains:[]},{name:"CONSULT. PEDIATRIA 03",ok:!0,label:[16.2,2.1],floor:"pav2",x0:14.55,x1:17.797,z0:.2,z1:4.045,w:3.247,d:3.845,area:12.48,contains:[]},{name:"I.S. FEM / FRALD\xC1RIO",ok:!0,label:[15.6,5.05],floor:"pav2",x0:15.345,x1:16.503,z0:4.899,z1:5.95,w:1.158,d:1.051,area:1.22,contains:[]},{name:"I.S. MASC.",ok:!0,label:[17,5.05],floor:"pav2",x0:16.557,x1:17.842,z0:4.899,z1:5.992,w:1.285,d:1.093,area:1.4,contains:[]},{name:"ESPERA",ok:!0,label:[22.8,5],floor:"pav2",x0:20.744,x1:24.046,z0:2.903,z1:5.95,w:3.302,d:3.047,area:10.06,contains:[]},{name:"ESPA\xC7O KIDS",ok:!0,label:[23.6,1.6],floor:"pav2",x0:22.385,x1:25.21,z0:.2,z1:5.971,w:2.825,d:5.771,area:16.3,contains:["ESPERA"]}]},doors:{terreo:[{x0:29.633,x1:29.733,z0:6.201,z1:7.1},{x0:16.35,x1:17.151,z0:9.313,z1:9.466},{x0:16.278,x1:16.428,z0:9.84,z1:10.638},{x0:24.433,x1:24.593,z0:6.004,z1:6.807},{x0:27.175,x1:27.976,z0:5.928,z1:6.081},{x0:25.469,x1:25.812,z0:6.007,z1:6.809},{x0:26.671,x1:27.87,z0:12.031,z1:12.181},{x0:20.172,x1:21.174,z0:13.728,z1:13.878},{x0:26.533,x1:27.433,z0:4.328,z1:4.478},{x0:23.333,x1:23.496,z0:6.007,z1:6.808},{x0:26.339,x1:26.442,z0:2.044,z1:2.845},{x0:24.44,x1:24.543,z0:2.044,z1:2.845},{x0:27.504,x1:28.305,z0:1.965,z1:2.118},{x0:26.34,x1:26.443,z0:2.043,z1:2.845},{x0:29.635,x1:29.735,z0:3.401,z1:4.402},{x0:29.678,x1:29.831,z0:8.111,z1:9.109},{x0:19.597,x1:20.796,z0:12.133,z1:12.283},{x0:29.752,x1:30.754,z0:5.623,z1:5.984},{x0:28.34,x1:28.52,z0:13.803,z1:14.804},{x0:27.175,x1:28.176,z0:13.728,z1:13.878},{x0:23.674,x1:24.675,z0:13.728,z1:13.878},{x0:23.668,x1:24.867,z0:12.031,z1:12.181},{x0:17.948,x1:19.147,z0:13.595,z1:13.695},{x0:14.35,x1:14.549999999999999,z0:3.96,z1:5.21},{x0:17.75,x1:17.95,z0:12.33,z1:13.59},{x0:24.68,x1:25.58,z0:4.402,z1:4.503},{x0:22.9,x1:23.8,z0:1.875,z1:2.025}],pav2:[{x0:16.477,x1:16.627,z0:4.921,z1:5.82},{x0:16.63,x1:17.628,z0:3.971,z1:4.124},{x0:17.019,x1:18.02,z0:5.979,z1:6.129},{x0:25.182,x1:25.405,z0:4.8,z1:5.799},{x0:24.074,x1:25.072,z0:5.979,z1:6.132},{x0:25.21,x1:25.41,z0:4.74,z1:5.8},{x0:17.71,x1:18.012,z0:4.151,z1:4.952},{x0:18.182,x1:18.442,z0:6.054,z1:7.055}]}}});var Ir,Xm=oe(()=>{Ir={groups:["\xC1rea externa","T\xE9rreo","Segundo pavimento","Garagem \xB7 Subsolo 1","Garagem \xB7 Subsolo 2"],places:[{id:"fachada-rua",name:"Cal\xE7ada e fachada",group:0,floor:"terreo",x:-20.5,z:-2.5,y:.25,look:[15,-5.1],mode:"outside"},{id:"acesso-pedestres",name:"Acesso de pedestres",group:0,floor:"terreo",x:11.25,z:-4.585,y:1.48,look:[14.45,-4.585],mode:"outside"},{id:"patio",name:"P\xE1tio externo",group:0,floor:"terreo",x:10.35,z:-3.55,y:1.48,look:[14.45,-4.59],mode:"outside"},{id:"estacionamento",name:"Estacionamento descoberto",group:0,floor:"terreo",x:12.4,z:-12.4,y:1.48,look:[7.1,-14],mode:"outside"},{id:"rampa-externa",name:"Rampa de acesso de ve\xEDculos",group:0,floor:"ss1",x:-8,z:-7.3,y:.25,look:[3,-7.3],mode:"garage"},{id:"recepcao",name:"Recep\xE7\xE3o",group:1,floor:"terreo",x:15.72,z:-4.61,y:1.48,look:[16.3,-7.15],mode:"indoor",pitch:-.12},{id:"sala-de-espera",name:"Sala de espera",group:1,floor:"terreo",x:19.3,z:-5.72,y:1.48,look:[19.58,-7.53],mode:"indoor",pitch:-.3},{id:"hall-vertical",name:"Hall da escada e do elevador",group:1,floor:"terreo",x:21.2,z:-4.66,y:1.48,look:[20.55,-2.25],mode:"indoor"},{id:"dml-porta",name:"DML \xB7 vista da porta",group:1,floor:"terreo",x:25.52,z:-5.38,y:1.48,look:[25.45,-6.45],mode:"indoor"},{id:"terreo-consult-indif-01",name:"Consult\xF3rio 01",group:1,floor:"terreo",x:18.57,z:-16.146,y:1.48,look:[19.6505,-15.471499999999999],mode:"indoor"},{id:"terreo-consult-indif-02",name:"Consult\xF3rio 02",group:1,floor:"terreo",x:22.082,z:-16.144,y:1.48,look:[23.158,-15.468499999999999],mode:"indoor"},{id:"terreo-consult-indif-03",name:"Consult\xF3rio 03",group:1,floor:"terreo",x:27.018,z:-15.131,y:1.48,look:[26.659,-15.468499999999999],mode:"indoor"},{id:"terreo-consult-urologia-ginecologia",name:"Consult\xF3rio de urologia e ginecologia",group:1,floor:"terreo",x:29.617,z:-15.476,y:1.48,look:[30.508,-15.475999999999999],mode:"indoor"},{id:"terreo-circulacao",name:"Circula\xE7\xE3o",group:1,floor:"terreo",x:27.413,z:-12.944,y:1.48,look:[27.828,-12.9445],mode:"indoor"},{id:"terreo-i-s-norte",name:"I.s. norte",group:1,floor:"terreo",x:31.22,z:-13.318,y:1.48,look:[31.755,-12.9545],mode:"indoor"},{id:"terreo-teste-ergometrico",name:"Teste ergom\xE9trico",group:1,floor:"terreo",x:19.755,z:-10.133,y:1.48,look:[18.176,-10.1335],mode:"indoor"},{id:"terreo-gr-b-resid",name:"Gr.b. res\xEDd.",group:1,floor:"terreo",x:16.613,z:-10.406,y:1.48,look:[17.048000000000002,-10.193999999999999],mode:"indoor"},{id:"terreo-gr-a-e-resid",name:"Gr.a/e res\xEDd.",group:1,floor:"terreo",x:16.61,z:-9.151,y:1.48,look:[17.046,-8.8125],mode:"indoor"},{id:"terreo-i-s-centro",name:"I.s. centro",group:1,floor:"terreo",x:21.31,z:-11.453,y:1.48,look:[21.794,-11.649000000000001],mode:"indoor"},{id:"terreo-vestiario",name:"Vesti\xE1rio",group:1,floor:"terreo",x:21.676,z:-9.045,y:1.48,look:[22.325000000000003,-9.0455],mode:"indoor"},{id:"terreo-ultrassonografia",name:"Ultrassonografia",group:1,floor:"terreo",x:23.847,z:-9.672,y:1.48,look:[22.869999999999997,-10.1065],mode:"indoor"},{id:"terreo-sala-de-procedimentos",name:"Sala de procedimentos",group:1,floor:"terreo",x:26.905,z:-10.54,y:1.48,look:[26.61,-10.106],mode:"indoor"},{id:"terreo-consult-indif-04",name:"Consult\xF3rio 04",group:1,floor:"terreo",x:32.131,z:-10.639,y:1.48,look:[31.653,-11.039000000000001],mode:"indoor"},{id:"terreo-sala-de-utilidades",name:"Sala de utilidades",group:1,floor:"terreo",x:31.138,z:-6.984,y:1.48,look:[32.33,-6.791],mode:"indoor"},{id:"terreo-consult-indif-05",name:"Consult\xF3rio 05",group:1,floor:"terreo",x:32.137,z:-3.918,y:1.48,look:[31.6785,-4.5375],mode:"indoor"},{id:"terreo-t-i",name:"T.i.",group:1,floor:"terreo",x:24.008,z:-6.614,y:1.48,look:[23.674,-6.9885],mode:"indoor"},{id:"terreo-i-s-m-func",name:"I.s.m. func.",group:1,floor:"terreo",x:26.303,z:-6.819,y:1.48,look:[25.976,-7.003],mode:"indoor"},{id:"terreo-i-s-f-func",name:"I.s.f. func.",group:1,floor:"terreo",x:27.43,z:-6.81,y:1.48,look:[27.828,-6.9955],mode:"indoor"},{id:"terreo-espera-sul",name:"Sala de espera sul",group:1,floor:"terreo",x:16.146,z:-1.377,y:1.48,look:[16.146,-4.103],mode:"indoor"},{id:"terreo-i-s-p-c-d-pac",name:"I.s. p.c.d. pac.",group:1,floor:"terreo",x:23.269,z:-2.213,y:1.48,look:[23.6615,-3.926],mode:"indoor"},{id:"terreo-i-s-f-pac",name:"I.s.f. pac.",group:1,floor:"terreo",x:25.728,z:-2.244,y:1.48,look:[26.125,-2.631],mode:"indoor"},{id:"terreo-i-s-m-pac",name:"I.s.m. pac.",group:1,floor:"terreo",x:27.637,z:-2.302,y:1.48,look:[27.862499999999997,-3.201],mode:"indoor"},{id:"terreo-infusao",name:"Infus\xE3o",group:1,floor:"terreo",x:30.223,z:-2.214,y:1.48,look:[29.579,-1.9455],mode:"indoor"},{id:"pav2-espera",name:"Sala de espera",group:2,floor:"pav2",x:23.438,z:-4.427,y:5.16,look:[22.395,-4.4265],mode:"indoor",pitch:-.23},{id:"terraco",name:"Terra\xE7o descoberto",group:2,floor:"pav2",x:27,z:-9.5,y:5.16,look:[31,-9.65],mode:"indoor"},{id:"hall-pav2",name:"Hall da escada e do elevador",group:2,floor:"pav2",x:21.15,z:-4.32,y:5.16,look:[20.8,-2.05],mode:"indoor"},{id:"pav2-consult-pediatria-01",name:"Consult\xF3rio de pediatria 01",group:2,floor:"pav2",x:15.594,z:-7.927,y:5.16,look:[16.375500000000002,-7.927],mode:"indoor"},{id:"pav2-consult-pediatria-02",name:"Consult\xF3rio de pediatria 02",group:2,floor:"pav2",x:19.643,z:-7.121,y:5.16,look:[20.002000000000002,-7.9254999999999995],mode:"indoor"},{id:"pav2-consult-indif-06",name:"Consult\xF3rio 06",group:2,floor:"pav2",x:22.786,z:-7.952,y:5.16,look:[23.5075,-7.952],mode:"indoor"},{id:"pav2-consult-pediatria-03",name:"Consult\xF3rio de pediatria 03",group:2,floor:"pav2",x:15.492,z:-2.123,y:5.16,look:[16.1735,-2.1225],mode:"indoor"},{id:"pav2-i-s-fem-fraldario",name:"I.s. fem / frald\xE1rio",group:2,floor:"pav2",x:15.605,z:-5.159,y:5.16,look:[16.283,-5.4245],mode:"indoor"},{id:"pav2-i-s-masc",name:"I.s. masc.",group:2,floor:"pav2",x:17.008,z:-5.159,y:5.16,look:[17.622,-5.4455],mode:"indoor"},{id:"pav2-espaco-kids",name:"Espa\xE7o infantil",group:2,floor:"pav2",x:22.933,z:-1.773,y:5.16,look:[23.7975,-3.0855],mode:"indoor"},{id:"garagem-ss1",name:"Estacionamento coberto",group:3,floor:"ss1",x:16,z:-8.6,y:-1.12,look:[21.3,-8.6],mode:"garage"},{id:"portao-ss1",name:"Port\xE3o da garagem",group:3,floor:"ss1",x:7.6,z:-7.3,y:-1.12,look:[1.5,-7.3],mode:"garage"},{id:"rampa-ss1",name:"Rampa interna \xB7 descida",group:3,floor:"ss1",x:27.9,z:-14.75,y:-1.12,look:[20,-14.75],mode:"garage"},{id:"garagem-ss2",name:"Estacionamento coberto",group:4,floor:"ss2",x:16,z:-8.6,y:-3.72,look:[20.8,-8.6],mode:"garage"},{id:"rampa-ss2",name:"Rampa interna \xB7 subida",group:4,floor:"ss2",x:8.6,z:-10.55,y:-3.72,look:[15,-14.75],mode:"garage"}]}});var qm,Rl,Zh=oe(()=>{qm=Math.pow(2,-24),Rl=Symbol("SKIP_GENERATION")});function WM(i){return i.index?i.index.count:i.attributes.position.count}function mi(i){return WM(i)/3}function XM(i,e=ArrayBuffer){return i>65535?new Uint32Array(new e(4*i)):new Uint16Array(new e(2*i))}function Ym(i,e){if(!i.index){let t=i.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=XM(t,n);i.setIndex(new mt(s,1));for(let r=0;r<t;r++)s[r]=r}}function Kh(i,e){let t=mi(i),n=e||i.drawRange,s=n.start/3,r=(n.start+n.count)/3,o=Math.max(0,s),a=Math.min(t,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function jh(i,e){if(!i.groups||!i.groups.length)return Kh(i,e);let t=[],n=new Set,s=e||i.drawRange,r=s.start/3,o=(s.start+s.count)/3;for(let l of i.groups){let c=l.start/3,u=(l.start+l.count)/3;n.add(Math.max(r,c)),n.add(Math.min(o,u))}let a=Array.from(n.values()).sort((l,c)=>l-c);for(let l=0;l<a.length-1;l++){let c=a[l],u=a[l+1];t.push({offset:Math.floor(c),count:Math.floor(u-c)})}return t}function Zm(i,e){let t=mi(i),n=jh(i,e).sort((o,a)=>o.offset-a.offset),s=n[n.length-1];s.count=Math.min(t-s.offset,s.count);let r=0;return n.forEach(({count:o})=>r+=o),t!==r}var Bo=oe(()=>{tt()});function Cl(i,e,t,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,h=1/0,d=1/0,f=1/0,g=-1/0,x=-1/0,m=-1/0;for(let p=e*6,v=(e+t)*6;p<v;p+=6){let _=i[p+0],M=i[p+1],E=_-M,T=_+M;E<r&&(r=E),T>l&&(l=T),_<h&&(h=_),_>g&&(g=_);let b=i[p+2],I=i[p+3],y=b-I,S=b+I;y<o&&(o=y),S>c&&(c=S),b<d&&(d=b),b>x&&(x=b);let z=i[p+4],D=i[p+5],O=z-D,P=z+D;O<a&&(a=O),P>u&&(u=P),z<f&&(f=z),z>m&&(m=z)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=u,s[0]=h,s[1]=d,s[2]=f,s[3]=g,s[4]=x,s[5]=m}function Km(i,e=null,t=null,n=null){let s=i.attributes.position,r=i.index?i.index.array:null,o=mi(i),a=s.normalized,l;e===null?(l=new Float32Array(o*6*4),t=0,n=o):(l=e,t=t||0,n=n||o);let c=s.array,u=s.offset||0,h=3;s.isInterleavedBufferAttribute&&(h=s.data.stride);let d=["getX","getY","getZ"];for(let f=t;f<t+n;f++){let g=f*3,x=f*6,m=g+0,p=g+1,v=g+2;r&&(m=r[m],p=r[p],v=r[v]),a||(m=m*h+u,p=p*h+u,v=v*h+u);for(let _=0;_<3;_++){let M,E,T;a?(M=s[d[_]](m),E=s[d[_]](p),T=s[d[_]](v)):(M=c[m+_],E=c[p+_],T=c[v+_]);let b=M;E<b&&(b=E),T<b&&(b=T);let I=M;E>I&&(I=E),T>I&&(I=T);let y=(I-b)/2,S=_*2;l[x+S+0]=b+y,l[x+S+1]=y+(Math.abs(b)+y)*qm}}return l}var jm=oe(()=>{Zh();Bo()});function ct(i,e,t){return t.min.x=e[i],t.min.y=e[i+1],t.min.z=e[i+2],t.max.x=e[i+3],t.max.y=e[i+4],t.max.z=e[i+5],t}function Jh(i){let e=-1,t=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>t&&(t=s,e=n)}return e}function $h(i,e){e.set(i)}function Qh(i,e,t){let n,s;for(let r=0;r<3;r++){let o=r+3;n=i[r],s=e[r],t[r]=n<s?n:s,n=i[o],s=e[o],t[o]=n>s?n:s}}function ko(i,e,t){for(let n=0;n<3;n++){let s=e[i+2*n],r=e[i+2*n+1],o=s-r,a=s+r;o<t[n]&&(t[n]=o),a>t[n+3]&&(t[n+3]=a)}}function Lr(i){let e=i[3]-i[0],t=i[4]-i[1],n=i[5]-i[2];return 2*(e*t+t*n+n*e)}var Ls=oe(()=>{});function Qm(i,e,t,n,s,r){let o=-1,a=0;if(r===0)o=Jh(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=Jh(i),o!==-1&&(a=ZM(t,n,s,o));else if(r===2){let l=Lr(i),c=1.25*s,u=n*6,h=(n+s)*6;for(let d=0;d<3;d++){let f=e[d],m=(e[d+3]-f)/zi;if(s<zi/4){let p=[...ss];p.length=s;let v=0;for(let M=u;M<h;M+=6,v++){let E=p[v];E.candidate=t[M+2*d],E.count=0;let{bounds:T,leftCacheBounds:b,rightCacheBounds:I}=E;for(let y=0;y<3;y++)I[y]=1/0,I[y+3]=-1/0,b[y]=1/0,b[y+3]=-1/0,T[y]=1/0,T[y+3]=-1/0;ko(M,t,T)}p.sort(YM);let _=s;for(let M=0;M<_;M++){let E=p[M];for(;M+1<_&&p[M+1].candidate===E.candidate;)p.splice(M+1,1),_--}for(let M=u;M<h;M+=6){let E=t[M+2*d];for(let T=0;T<_;T++){let b=p[T];E>=b.candidate?ko(M,t,b.rightCacheBounds):(ko(M,t,b.leftCacheBounds),b.count++)}}for(let M=0;M<_;M++){let E=p[M],T=E.count,b=s-E.count,I=E.leftCacheBounds,y=E.rightCacheBounds,S=0;T!==0&&(S=Lr(I)/l);let z=0;b!==0&&(z=Lr(y)/l);let D=1+1.25*(S*T+z*b);D<c&&(o=d,c=D,a=E.candidate)}}else{for(let _=0;_<zi;_++){let M=ss[_];M.count=0,M.candidate=f+m+_*m;let E=M.bounds;for(let T=0;T<3;T++)E[T]=1/0,E[T+3]=-1/0}for(let _=u;_<h;_+=6){let T=~~((t[_+2*d]-f)/m);T>=zi&&(T=zi-1);let b=ss[T];b.count++,ko(_,t,b.bounds)}let p=ss[zi-1];$h(p.bounds,p.rightCacheBounds);for(let _=zi-2;_>=0;_--){let M=ss[_],E=ss[_+1];Qh(M.bounds,E.rightCacheBounds,M.rightCacheBounds)}let v=0;for(let _=0;_<zi-1;_++){let M=ss[_],E=M.count,T=M.bounds,I=ss[_+1].rightCacheBounds;E!==0&&(v===0?$h(T,Pl):Qh(T,Pl,Pl)),v+=E;let y=0,S=0;v!==0&&(y=Lr(Pl)/l);let z=s-v;z!==0&&(S=Lr(I)/l);let D=1+1.25*(y*v+S*z);D<c&&(o=d,c=D,a=M.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function ZM(i,e,t,n){let s=0;for(let r=e,o=e+t;r<o;r++)s+=i[r*6+n*2];return s/t}var zi,YM,ss,Pl,e0=oe(()=>{Ls();zi=32,YM=(i,e)=>i.candidate-e.candidate,ss=new Array(zi).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),Pl=new Float32Array(6)});var Dr,t0=oe(()=>{Dr=class{constructor(){this.boundingData=new Float32Array(6)}}});function n0(i,e,t,n,s,r){let o=n,a=n+s-1,l=r.pos,c=r.axis*2;for(;;){for(;o<=a&&t[o*6+c]<l;)o++;for(;o<=a&&t[a*6+c]>=l;)a--;if(o<a){for(let u=0;u<3;u++){let h=e[o*3+u];e[o*3+u]=e[a*3+u],e[a*3+u]=h}for(let u=0;u<6;u++){let h=t[o*6+u];t[o*6+u]=t[a*6+u],t[a*6+u]=h}o++,a--}else return o}}var i0=oe(()=>{});function s0(i,e,t,n,s,r){let o=n,a=n+s-1,l=r.pos,c=r.axis*2;for(;;){for(;o<=a&&t[o*6+c]<l;)o++;for(;o<=a&&t[a*6+c]>=l;)a--;if(o<a){let u=i[o];i[o]=i[a],i[a]=u;for(let h=0;h<6;h++){let d=t[o*6+h];t[o*6+h]=t[a*6+h],t[a*6+h]=d}o++,a--}else return o}}var r0=oe(()=>{});function yt(i,e){return e[i+15]===65535}function Rt(i,e){return e[i+6]}function It(i,e){return e[i+14]}function qt(i){return i+8}function Yt(i,e){return e[i+6]}function zl(i,e){return e[i+7]}var gi=oe(()=>{});function Ll(i){return"count"in i?1:1+Ll(i.left)+Ll(i.right)}function l0(i,e,t){return o0=new Float32Array(t),Ho=new Uint32Array(t),Il=new Uint16Array(t),a0=new Uint8Array(t),ed(i,e)}function ed(i,e){let t=i/4,n=i/2,s="count"in e,r=e.boundingData;for(let o=0;o<6;o++)o0[t+o]=r[o];if(s)if(e.buffer){let o=e.buffer;a0.set(new Uint8Array(o),i);for(let a=i,l=i+o.byteLength;a<l;a+=32){let c=a/2;yt(c,Il)||(Ho[a/4+6]+=t)}return i+o.byteLength}else{let o=e.offset,a=e.count;return Ho[t+6]=o,Il[n+14]=a,Il[n+15]=65535,i+32}else{let o=e.left,a=e.right,l=e.splitAxis,c;if(c=ed(i+32,o),c/4>KM)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Ho[t+6]=c/4,c=ed(c,a),Ho[t+7]=l,c}}var o0,Ho,Il,a0,KM,c0=oe(()=>{gi();KM=Math.pow(2,32)});function jM(i,e){let t=(i.index?i.index.count:i.attributes.position.count)/3,n=t>2**16,s=n?4:2,r=e?new SharedArrayBuffer(t*s):new ArrayBuffer(t*s),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,l=o.length;a<l;a++)o[a]=a;return o}function JM(i,e,t,n,s){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:l,onProgress:c,indirect:u}=s,h=i._indirectBuffer,d=i.geometry,f=d.index?d.index.array:null,g=u?s0:n0,x=mi(d),m=new Float32Array(6),p=!1,v=new Dr;return Cl(e,t,n,v.boundingData,m),M(v,t,n,m),v;function _(E){c&&c(E/x)}function M(E,T,b,I=null,y=0){if(!p&&y>=r&&(p=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(d))),b<=a||y>=r)return _(T+b),E.offset=T,E.count=b,E;let S=Qm(E.boundingData,I,e,T,b,l);if(S.axis===-1)return _(T+b),E.offset=T,E.count=b,E;let z=g(h,f,e,T,b,S);if(z===T||z===T+b)_(T+b),E.offset=T,E.count=b;else{E.splitAxis=S.axis;let D=new Dr,O=T,P=z-T;E.left=D,Cl(e,O,P,D.boundingData,m),M(D,O,P,m,y+1);let N=new Dr,H=z,Y=b-P;E.right=N,Cl(e,H,Y,N.boundingData,m),M(N,H,Y,m,y+1)}return E}}function u0(i,e){let t=i.geometry;e.indirect&&(i._indirectBuffer=jM(t,e.useSharedArrayBuffer),Zm(t,e.range)&&!e.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||Ym(t,e);let n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Km(t),r=e.indirect?Kh(t,e.range):jh(t,e.range);i._roots=r.map(o=>{let a=JM(i,s,o.offset,o.count,e),l=Ll(a),c=new n(32*l);return l0(0,a,c),c})}var h0=oe(()=>{Bo();jm();e0();t0();i0();r0();c0()});var Cn,zT,td=oe(()=>{tt();Cn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let l=e[r][t];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(e,t){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],l=e.dot(a);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(e){return this.min>e.max||e.min>this.max}};Cn.prototype.setFromBox=(function(){let i=new w;return function(t,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*u+r.z*(1-u);let h=t.dot(i);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();zT=(function(){let i=new Cn;return function(t,n){let s=t.points,r=t.satAxes,o=t.satBounds,a=n.points,l=n.satAxes,c=n.satBounds;for(let u=0;u<3;u++){let h=o[u],d=r[u];if(i.setFromPoints(d,a),h.isSeparated(i))return!1}for(let u=0;u<3;u++){let h=c[u],d=l[u];if(i.setFromPoints(d,s),h.isSeparated(i))return!1}}})()});var $M,Go,d0,nd=oe(()=>{tt();$M=(function(){let i=new w,e=new w,t=new w;return function(s,r,o){let a=s.start,l=i,c=r.start,u=e;t.subVectors(a,c),i.subVectors(s.end,s.start),e.subVectors(r.end,r.start);let h=t.dot(u),d=u.dot(l),f=u.dot(u),g=t.dot(l),m=l.dot(l)*f-d*d,p,v;m!==0?p=(h*d-g*f)/m:p=0,v=(h+p*d)/f,o.x=p,o.y=v}})(),Go=(function(){let i=new he,e=new w,t=new w;return function(s,r,o,a){$M(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;l<0?u=s.start:u=s.end;let h;c<0?h=r.start:h=r.end;let d=e,f=t;if(s.closestPointToPoint(h,!0,e),r.closestPointToPoint(u,!0,t),d.distanceToSquared(h)<=f.distanceToSquared(u)){o.copy(d),a.copy(h);return}else{o.copy(u),a.copy(f);return}}}})(),d0=(function(){let i=new w,e=new w,t=new gn,n=new wn;return function(r,o){let{radius:a,center:l}=r,{a:c,b:u,c:h}=o;if(n.start=c,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a||(n.start=c,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a))return!0;let x=o.getPlane(t);if(Math.abs(x.distanceToPoint(l))<=a){let p=x.projectPoint(l,e);if(o.containsPoint(p))return!0}return!1}})()});function id(i){return Math.abs(i)<QM}var QM,Jt,Nr=oe(()=>{tt();td();nd();QM=1e-15;Jt=class extends On{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new w),this.satBounds=new Array(4).fill().map(()=>new Cn),this.points=[this.a,this.b,this.c],this.sphere=new Et,this.plane=new gn,this.needsUpdate=!0}intersectsSphere(e){return d0(e,this)}update(){let e=this.a,t=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);let c=r[1],u=o[1];c.subVectors(e,t),u.setFromPoints(c,s);let h=r[2],d=o[2];h.subVectors(t,n),d.setFromPoints(h,s);let f=r[3],g=o[3];f.subVectors(n,e),g.setFromPoints(f,s),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};Jt.prototype.closestPointToSegment=(function(){let i=new w,e=new w,t=new wn;return function(s,r=null,o=null){let{start:a,end:l}=s,c=this.points,u,h=1/0;for(let d=0;d<3;d++){let f=(d+1)%3;t.start.copy(c[d]),t.end.copy(c[f]),Go(t,s,i,e),u=i.distanceToSquared(e),u<h&&(h=u,r&&r.copy(i),o&&o.copy(e))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(l,i),u=l.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(l)),Math.sqrt(h)}})();Jt.prototype.intersectsTriangle=(function(){let i=new Jt,e=new Array(3),t=new Array(3),n=new Cn,s=new Cn,r=new w,o=new w,a=new w,l=new w,c=new w,u=new wn,h=new wn,d=new wn,f=new w;function g(x,m,p){let v=x.points,_=0,M=-1;for(let E=0;E<3;E++){let{start:T,end:b}=u;T.copy(v[E]),b.copy(v[(E+1)%3]),u.delta(o);let I=id(m.distanceToPoint(T));if(id(m.normal.dot(o))&&I){p.copy(u),_=2;break}let y=m.intersectLine(u,f);if(!y&&I&&f.copy(T),(y||I)&&!id(f.distanceTo(b))){if(_<=1)(_===1?p.start:p.end).copy(f),I&&(M=_);else if(_>=2){(M===1?p.start:p.end).copy(f),_=2;break}if(_++,_===2&&M===-1)break}}return _}return function(m,p=null,v=!1){this.needsUpdate&&this.update(),m.isExtendedTriangle?m.needsUpdate&&m.update():(i.copy(m),i.update(),m=i);let _=this.plane,M=m.plane;if(Math.abs(_.normal.dot(M.normal))>1-1e-10){let E=this.satBounds,T=this.satAxes;t[0]=m.a,t[1]=m.b,t[2]=m.c;for(let y=0;y<4;y++){let S=E[y],z=T[y];if(n.setFromPoints(z,t),S.isSeparated(n))return!1}let b=m.satBounds,I=m.satAxes;e[0]=this.a,e[1]=this.b,e[2]=this.c;for(let y=0;y<4;y++){let S=b[y],z=I[y];if(n.setFromPoints(z,e),S.isSeparated(n))return!1}for(let y=0;y<4;y++){let S=T[y];for(let z=0;z<4;z++){let D=I[z];if(r.crossVectors(S,D),n.setFromPoints(r,e),s.setFromPoints(r,t),n.isSeparated(s))return!1}}return p&&(v||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),p.start.set(0,0,0),p.end.set(0,0,0)),!0}else{let E=g(this,M,h);if(E===1&&m.containsPoint(h.end))return p&&(p.start.copy(h.end),p.end.copy(h.end)),!0;if(E!==2)return!1;let T=g(m,_,d);if(T===1&&this.containsPoint(d.end))return p&&(p.start.copy(d.end),p.end.copy(d.end)),!0;if(T!==2)return!1;if(h.delta(a),d.delta(l),a.dot(l)<0){let O=d.start;d.start=d.end,d.end=O}let b=h.start.dot(a),I=h.end.dot(a),y=d.start.dot(a),S=d.end.dot(a),z=I<y,D=b<S;return b!==S&&y!==I&&z===D?!1:(p&&(c.subVectors(h.start,d.start),c.dot(a)>0?p.start.copy(h.start):p.start.copy(d.start),c.subVectors(h.end,d.end),c.dot(a)<0?p.end.copy(h.end):p.end.copy(d.end)),!0)}}})();Jt.prototype.distanceToPoint=(function(){let i=new w;return function(t){return this.closestPointToPoint(t,i),t.distanceTo(i)}})();Jt.prototype.distanceToTriangle=(function(){let i=new w,e=new w,t=["a","b","c"],n=new wn,s=new wn;return function(o,a=null,l=null){let c=a||l?n:null;if(this.intersectsTriangle(o,c))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let h=0;h<3;h++){let d,f=t[h],g=o[f];this.closestPointToPoint(g,i),d=g.distanceToSquared(i),d<u&&(u=d,a&&a.copy(i),l&&l.copy(g));let x=this[f];o.closestPointToPoint(x,i),d=x.distanceToSquared(i),d<u&&(u=d,a&&a.copy(x),l&&l.copy(i))}for(let h=0;h<3;h++){let d=t[h],f=t[(h+1)%3];n.set(this[d],this[f]);for(let g=0;g<3;g++){let x=t[g],m=t[(g+1)%3];s.set(o[x],o[m]),Go(n,s,i,e);let p=i.distanceToSquared(e);p<u&&(u=p,a&&a.copy(i),l&&l.copy(e))}}return Math.sqrt(u)}})()});var Tt,Ds=oe(()=>{tt();td();Nr();nd();Tt=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new w,this.max=new w,this.matrix=new fe,this.invMatrix=new fe,this.points=new Array(8).fill().map(()=>new w),this.satAxes=new Array(3).fill().map(()=>new w),this.satBounds=new Array(3).fill().map(()=>new Cn),this.alignedSatBounds=new Array(3).fill().map(()=>new Cn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Tt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let d=1*c|2*u|4*h,f=s[d];f.x=c?n.x:t.x,f.y=u?n.y:t.y,f.z=h?n.z:t.z,f.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){let u=o[c],h=r[c],d=1<<c,f=s[d];u.subVectors(a,f),h.setFromPoints(u,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Tt.prototype.intersectsBox=(function(){let i=new Cn;return function(t){this.needsUpdate&&this.update();let n=t.min,s=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){let c=o[l],u=r[l];if(i.setFromBox(c,t),u.isSeparated(i))return!1}return!0}})();Tt.prototype.intersectsTriangle=(function(){let i=new Jt,e=new Array(3),t=new Cn,n=new Cn,s=new w;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let d=0;d<3;d++){let f=a[d],g=l[d];if(t.setFromPoints(g,e),f.isSeparated(t))return!1}let c=o.satBounds,u=o.satAxes,h=this.points;for(let d=0;d<3;d++){let f=c[d],g=u[d];if(t.setFromPoints(g,h),f.isSeparated(t))return!1}for(let d=0;d<3;d++){let f=l[d];for(let g=0;g<4;g++){let x=u[g];if(s.crossVectors(f,x),t.setFromPoints(s,e),n.setFromPoints(s,h),t.isSeparated(n))return!1}}return!0}})();Tt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Tt.prototype.distanceToPoint=(function(){let i=new w;return function(t){return this.closestPointToPoint(t,i),t.distanceTo(i)}})();Tt.prototype.distanceToBox=(function(){let i=["x","y","z"],e=new Array(12).fill().map(()=>new wn),t=new Array(12).fill().map(()=>new wn),n=new w,s=new w;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.closestPointToPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;let u=a*a,h=o.min,d=o.max,f=this.points,g=1/0;for(let m=0;m<8;m++){let p=f[m];s.copy(p).clamp(h,d);let v=p.distanceToSquared(s);if(v<g&&(g=v,l&&l.copy(p),c&&c.copy(s),v<u))return Math.sqrt(v)}let x=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){let _=(m+1)%3,M=(m+2)%3,E=p<<_|v<<M,T=1<<m|p<<_|v<<M,b=f[E],I=f[T];e[x].set(b,I);let S=i[m],z=i[_],D=i[M],O=t[x],P=O.start,N=O.end;P[S]=h[S],P[z]=p?h[z]:d[z],P[D]=v?h[D]:d[z],N[S]=d[S],N[z]=p?h[z]:d[z],N[D]=v?h[D]:d[z],x++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){s.x=m?d.x:h.x,s.y=p?d.y:h.y,s.z=v?d.z:h.z,this.closestPointToPoint(s,n);let _=s.distanceToSquared(n);if(_<g&&(g=_,l&&l.copy(n),c&&c.copy(s),_<u))return Math.sqrt(_)}for(let m=0;m<12;m++){let p=e[m];for(let v=0;v<12;v++){let _=t[v];Go(p,_,n,s);let M=n.distanceToSquared(s);if(M<g&&(g=M,l&&l.copy(n),c&&c.copy(s),M<u))return Math.sqrt(M)}}return Math.sqrt(g)}})()});var rs,Nl=oe(()=>{rs=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}}});var sd,Mn,Ul=oe(()=>{Nr();Nl();sd=class extends rs{constructor(){super(()=>new Jt)}},Mn=new sd});var rd,Qe,Ii=oe(()=>{rd=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Qe=new rd});function f0(i,e,t,n,s,r){os=Ol.getPrimitive(),Or=Ol.getPrimitive(),Ur.push(os,Or),Qe.setBuffer(i._roots[e]);let o=od(0,i.geometry,t,n,s,r);Qe.clearBuffer(),Ol.releasePrimitive(os),Ol.releasePrimitive(Or),Ur.pop(),Ur.pop();let a=Ur.length;return a>0&&(Or=Ur[a-1],os=Ur[a-2]),o}function od(i,e,t,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=Qe,u=i*2;if(yt(u,l)){let d=Rt(i,c),f=It(u,l);return ct(i,a,os),n(d,f,!1,o,r+i,os)}else{let S=function(D){let{uint16Array:O,uint32Array:P}=Qe,N=D*2;for(;!yt(N,O);)D=qt(D),N=D*2;return Rt(D,P)},z=function(D){let{uint16Array:O,uint32Array:P}=Qe,N=D*2;for(;!yt(N,O);)D=Yt(D,P),N=D*2;return Rt(D,P)+It(N,O)},d=qt(i),f=Yt(i,c),g=d,x=f,m,p,v,_;if(s&&(v=os,_=Or,ct(g,a,v),ct(x,a,_),m=s(v),p=s(_),p<m)){g=f,x=d;let D=m;m=p,p=D,v=_}v||(v=os,ct(g,a,v));let M=yt(g*2,l),E=t(v,M,m,o+1,r+g),T;if(E===2){let D=S(g),P=z(g)-D;T=n(D,P,!0,o+1,r+g,v)}else T=E&&od(g,e,t,n,s,r,o+1);if(T)return!0;_=Or,ct(x,a,_);let b=yt(x*2,l),I=t(_,b,p,o+1,r+x),y;if(I===2){let D=S(x),P=z(x)-D;y=n(D,P,!0,o+1,r+x,_)}else y=I&&od(x,e,t,n,s,r,o+1);return!!y}}var os,Or,Ur,Ol,p0=oe(()=>{tt();Ls();Nl();gi();Ii();Ur=[],Ol=new rs(()=>new et)});function m0(i,e,t={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,l=null;if(i.shapecast({boundsTraverseOrder:u=>(Wo.copy(e).clamp(u.min,u.max),Wo.distanceToSquared(e)),intersectsBounds:(u,h,d)=>d<a&&d<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(e,Wo);let d=e.distanceToSquared(Wo);return d<a&&(ld.copy(Wo),a=d,l=h),d<r}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy(ld):t.point=ld.clone(),t.distance=c,t.faceIndex=l,t}var Wo,ld,g0=oe(()=>{tt();Wo=new w,ld=new w});function tS(i,e,t,n,s,r,o,a){let l;if(r===ln?l=i.intersectTriangle(n,t,e,!0,s):l=i.intersectTriangle(e,t,n,r!==Nn,s),l===null)return null;let c=i.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function nS(i,e,t,n,s,r,o,a,l,c,u){Fr.fromBufferAttribute(e,r),Br.fromBufferAttribute(e,o),kr.fromBufferAttribute(e,a);let h=tS(i,Fr,Br,kr,Hl,l,c,u);if(h){n&&(Fl.fromBufferAttribute(n,r),Bl.fromBufferAttribute(n,o),kl.fromBufferAttribute(n,a),h.uv=On.getInterpolation(Hl,Fr,Br,kr,Fl,Bl,kl,new he)),s&&(Fl.fromBufferAttribute(s,r),Bl.fromBufferAttribute(s,o),kl.fromBufferAttribute(s,a),h.uv1=On.getInterpolation(Hl,Fr,Br,kr,Fl,Bl,kl,new he)),t&&(x0.fromBufferAttribute(t,r),_0.fromBufferAttribute(t,o),v0.fromBufferAttribute(t,a),h.normal=On.getInterpolation(Hl,Fr,Br,kr,x0,_0,v0,new w),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:r,b:o,c:a,normal:new w,materialIndex:0};On.getNormal(Fr,Br,kr,d.normal),h.face=d,h.faceIndex=r}return h}function Hr(i,e,t,n,s,r,o){let a=n*3,l=a+0,c=a+1,u=a+2,h=i.index;i.index&&(l=h.getX(l),c=h.getX(c),u=h.getX(u));let{position:d,normal:f,uv:g,uv1:x}=i.attributes,m=nS(t,d,f,g,x,l,c,u,e,r,o);return m?(m.faceIndex=n,s&&s.push(m),m):null}var Fr,Br,kr,Fl,Bl,kl,x0,_0,v0,Hl,cd=oe(()=>{tt();Fr=new w,Br=new w,kr=new w,Fl=new he,Bl=new he,kl=new he,x0=new w,_0=new w,v0=new w,Hl=new w});function ut(i,e,t,n){let s=i.a,r=i.b,o=i.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}var as=oe(()=>{});function y0(i,e,t,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let u=n,h=n+s;u<h;u++)Hr(l,e,t,u,r,o,a)}function M0(i,e,t,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,u=null;for(let h=n,d=n+s;h<d;h++){let f;f=Hr(a,e,t,h,null,r,o),f&&f.distance<c&&(u=f,c=f.distance)}return u}function S0(i,e,t,n,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=i,h=e+i;u<h;u++){let d;if(d=u,ut(o,d*3,l,c),o.needsUpdate=!0,n(o,d,s,r))return!0}return!1}var Vl=oe(()=>{cd();as()});function b0(i,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=i.geometry,n=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,u=i._roots;for(let d=0,f=u.length;d<f;d++)r=u[d],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),h(0,c),c+=r.byteLength;function h(d,f,g=!1){let x=d*2;if(a[x+15]===65535){let p=o[d+6],v=a[x+14],_=1/0,M=1/0,E=1/0,T=-1/0,b=-1/0,I=-1/0;for(let y=3*p,S=3*(p+v);y<S;y++){let z=n[y],D=s.getX(z),O=s.getY(z),P=s.getZ(z);D<_&&(_=D),D>T&&(T=D),O<M&&(M=O),O>b&&(b=O),P<E&&(E=P),P>I&&(I=P)}return l[d+0]!==_||l[d+1]!==M||l[d+2]!==E||l[d+3]!==T||l[d+4]!==b||l[d+5]!==I?(l[d+0]=_,l[d+1]=M,l[d+2]=E,l[d+3]=T,l[d+4]=b,l[d+5]=I,!0):!1}else{let p=d+8,v=o[d+6],_=p+f,M=v+f,E=g,T=!1,b=!1;e?E||(T=e.has(_),b=e.has(M),E=!T&&!b):(T=!0,b=!0);let I=E||T,y=E||b,S=!1;I&&(S=h(p,f,E));let z=!1;y&&(z=h(v,f,E));let D=S||z;if(D)for(let O=0;O<3;O++){let P=p+O,N=v+O,H=l[P],Y=l[P+3],q=l[N],W=l[N+3];l[d+O]=H<q?H:q,l[d+O+3]=Y>W?Y:W}return D}}}var T0=oe(()=>{});function Yn(i,e,t,n,s){let r,o,a,l,c,u,h=1/t.direction.x,d=1/t.direction.y,f=1/t.direction.z,g=t.origin.x,x=t.origin.y,m=t.origin.z,p=e[i],v=e[i+3],_=e[i+1],M=e[i+3+1],E=e[i+2],T=e[i+3+2];return h>=0?(r=(p-g)*h,o=(v-g)*h):(r=(v-g)*h,o=(p-g)*h),d>=0?(a=(_-x)*d,l=(M-x)*d):(a=(M-x)*d,l=(_-x)*d),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),f>=0?(c=(E-m)*f,u=(T-m)*f):(c=(T-m)*f,u=(E-m)*f),r>u||c>o)?!1:((c>r||r!==r)&&(r=c),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}var Xo=oe(()=>{});function A0(i,e,t,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let u=n,h=n+s;u<h;u++){let d=c?c[u]:u;Hr(l,e,t,d,r,o,a)}}function E0(i,e,t,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,u=null;for(let h=n,d=n+s;h<d;h++){let f;f=Hr(a,e,t,l?l[h]:h,null,r,o),f&&f.distance<c&&(u=f,c=f.distance)}return u}function w0(i,e,t,n,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=i,h=e+i;u<h;u++){let d;if(d=t.resolveTriangleIndex(u),ut(o,d*3,l,c),o.needsUpdate=!0,n(o,d,s,r))return!0}return!1}var Gl=oe(()=>{cd();as()});function R0(i,e,t,n,s,r,o){Qe.setBuffer(i._roots[e]),ud(0,i,t,n,s,r,o),Qe.clearBuffer()}function ud(i,e,t,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Qe,u=i*2;if(yt(u,l)){let d=Rt(i,c),f=It(u,l);y0(e,t,n,d,f,s,r,o)}else{let d=qt(i);Yn(d,a,n,r,o)&&ud(d,e,t,n,s,r,o);let f=Yt(i,c);Yn(f,a,n,r,o)&&ud(f,e,t,n,s,r,o)}}var C0=oe(()=>{Xo();gi();Ii();Vl()});function P0(i,e,t,n,s,r){Qe.setBuffer(i._roots[e]);let o=hd(0,i,t,n,s,r);return Qe.clearBuffer(),o}function hd(i,e,t,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Qe,c=i*2;if(yt(c,a)){let h=Rt(i,l),d=It(c,a);return M0(e,t,n,h,d,s,r)}else{let h=zl(i,l),d=iS[h],g=n.direction[d]>=0,x,m;g?(x=qt(i),m=Yt(i,l)):(x=Yt(i,l),m=qt(i));let v=Yn(x,o,n,s,r)?hd(x,e,t,n,s,r):null;if(v){let E=v.point[d];if(g?E<=o[m+h]:E>=o[m+h+3])return v}let M=Yn(m,o,n,s,r)?hd(m,e,t,n,s,r):null;return v&&M?v.distance<=M.distance?v:M:v||M||null}}var iS,z0=oe(()=>{gi();Ii();Xo();Vl();iS=["x","y","z"]});function L0(i,e,t,n){Qe.setBuffer(i._roots[e]);let s=dd(0,i,t,n);return Qe.clearBuffer(),s}function dd(i,e,t,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Qe,l=i*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),I0.set(t.boundingBox.min,t.boundingBox.max,n),s=I0),yt(l,o)){let u=e.geometry,h=u.index,d=u.attributes.position,f=t.index,g=t.attributes.position,x=Rt(i,a),m=It(l,o);if(qo.copy(n).invert(),t.boundsTree)return ct(i,r,Xl),Xl.matrix.copy(qo),Xl.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Xl.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let _=x*3,M=(m+x)*3;_<M;_+=3)if(ut(Gr,_,h,d),Gr.needsUpdate=!0,v.intersectsTriangle(Gr))return!0;return!1}});for(let p=x*3,v=(m+x)*3;p<v;p+=3){ut(Vr,p,h,d),Vr.a.applyMatrix4(qo),Vr.b.applyMatrix4(qo),Vr.c.applyMatrix4(qo),Vr.needsUpdate=!0;for(let _=0,M=f.count;_<M;_+=3)if(ut(Gr,_,f,g),Gr.needsUpdate=!0,Vr.intersectsTriangle(Gr))return!0}}else{let u=i+8,h=a[i+6];return ct(u,r,Wl),!!(s.intersectsBox(Wl)&&dd(u,e,t,n,s)||(ct(h,r,Wl),s.intersectsBox(Wl)&&dd(h,e,t,n,s)))}}var Wl,Vr,Gr,qo,I0,Xl,D0=oe(()=>{tt();Ds();Nr();as();Ls();gi();Ii();Wl=new et,Vr=new Jt,Gr=new Jt,qo=new fe,I0=new Tt,Xl=new Tt});function N0(i,e,t,n={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),fd.set(e.boundingBox.min,e.boundingBox.max,t),fd.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,h=e.index,d=Mn.getPrimitive(),f=Mn.getPrimitive(),g=sS,x=rS,m=null,p=null;s&&(m=oS,p=aS);let v=1/0,_=null,M=null;return ql.copy(t).invert(),Yo.matrix.copy(ql),i.shapecast({boundsTraverseOrder:E=>fd.distanceToBox(E),intersectsBounds:(E,T,b)=>b<v&&b<o?(T&&(Yo.min.copy(E.min),Yo.max.copy(E.max),Yo.needsUpdate=!0),!0):!1,intersectsRange:(E,T)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:I=>Yo.distanceToBox(I),intersectsBounds:(I,y,S)=>S<v&&S<o,intersectsRange:(I,y)=>{for(let S=I,z=I+y;S<z;S++){ut(f,3*S,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let D=E,O=E+T;D<O;D++){ut(d,3*D,c,l),d.needsUpdate=!0;let P=d.distanceToTriangle(f,g,m);if(P<v&&(x.copy(g),p&&p.copy(m),v=P,_=D,M=S),P<r)return!0}}}});{let b=mi(e);for(let I=0,y=b;I<y;I++){ut(f,3*I,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let S=E,z=E+T;S<z;S++){ut(d,3*S,c,l),d.needsUpdate=!0;let D=d.distanceToTriangle(f,g,m);if(D<v&&(x.copy(g),p&&p.copy(m),v=D,_=S,M=I),D<r)return!0}}}}}),Mn.releasePrimitive(d),Mn.releasePrimitive(f),v===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=v,n.faceIndex=_,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(ql),x.applyMatrix4(ql),s.distance=x.sub(s.point).length(),s.faceIndex=M),n)}var ql,fd,Yo,sS,rS,oS,aS,U0=oe(()=>{tt();Ds();as();Bo();Ul();ql=new fe,fd=new Tt,Yo=new Tt,sS=new w,rS=new w,oS=new w,aS=new w});function O0(i,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=i.geometry,n=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,u=i._roots;for(let d=0,f=u.length;d<f;d++)r=u[d],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),h(0,c),c+=r.byteLength;function h(d,f,g=!1){let x=d*2;if(a[x+15]===65535){let p=o[d+6],v=a[x+14],_=1/0,M=1/0,E=1/0,T=-1/0,b=-1/0,I=-1/0;for(let y=p,S=p+v;y<S;y++){let z=3*i.resolveTriangleIndex(y);for(let D=0;D<3;D++){let O=z+D;O=n?n[O]:O;let P=s.getX(O),N=s.getY(O),H=s.getZ(O);P<_&&(_=P),P>T&&(T=P),N<M&&(M=N),N>b&&(b=N),H<E&&(E=H),H>I&&(I=H)}}return l[d+0]!==_||l[d+1]!==M||l[d+2]!==E||l[d+3]!==T||l[d+4]!==b||l[d+5]!==I?(l[d+0]=_,l[d+1]=M,l[d+2]=E,l[d+3]=T,l[d+4]=b,l[d+5]=I,!0):!1}else{let p=d+8,v=o[d+6],_=p+f,M=v+f,E=g,T=!1,b=!1;e?E||(T=e.has(_),b=e.has(M),E=!T&&!b):(T=!0,b=!0);let I=E||T,y=E||b,S=!1;I&&(S=h(p,f,E));let z=!1;y&&(z=h(v,f,E));let D=S||z;if(D)for(let O=0;O<3;O++){let P=p+O,N=v+O,H=l[P],Y=l[P+3],q=l[N],W=l[N+3];l[d+O]=H<q?H:q,l[d+O+3]=Y>W?Y:W}return D}}}var F0=oe(()=>{});function B0(i,e,t,n,s,r,o){Qe.setBuffer(i._roots[e]),pd(0,i,t,n,s,r,o),Qe.clearBuffer()}function pd(i,e,t,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Qe,u=i*2;if(yt(u,l)){let d=Rt(i,c),f=It(u,l);A0(e,t,n,d,f,s,r,o)}else{let d=qt(i);Yn(d,a,n,r,o)&&pd(d,e,t,n,s,r,o);let f=Yt(i,c);Yn(f,a,n,r,o)&&pd(f,e,t,n,s,r,o)}}var k0=oe(()=>{Xo();gi();Ii();Gl()});function H0(i,e,t,n,s,r){Qe.setBuffer(i._roots[e]);let o=md(0,i,t,n,s,r);return Qe.clearBuffer(),o}function md(i,e,t,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Qe,c=i*2;if(yt(c,a)){let h=Rt(i,l),d=It(c,a);return E0(e,t,n,h,d,s,r)}else{let h=zl(i,l),d=lS[h],g=n.direction[d]>=0,x,m;g?(x=qt(i),m=Yt(i,l)):(x=Yt(i,l),m=qt(i));let v=Yn(x,o,n,s,r)?md(x,e,t,n,s,r):null;if(v){let E=v.point[d];if(g?E<=o[m+h]:E>=o[m+h+3])return v}let M=Yn(m,o,n,s,r)?md(m,e,t,n,s,r):null;return v&&M?v.distance<=M.distance?v:M:v||M||null}}var lS,V0=oe(()=>{gi();Ii();Xo();Gl();lS=["x","y","z"]});function W0(i,e,t,n){Qe.setBuffer(i._roots[e]);let s=gd(0,i,t,n);return Qe.clearBuffer(),s}function gd(i,e,t,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Qe,l=i*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),G0.set(t.boundingBox.min,t.boundingBox.max,n),s=G0),yt(l,o)){let u=e.geometry,h=u.index,d=u.attributes.position,f=t.index,g=t.attributes.position,x=Rt(i,a),m=It(l,o);if(Zo.copy(n).invert(),t.boundsTree)return ct(i,r,Zl),Zl.matrix.copy(Zo),Zl.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Zl.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let _=x,M=m+x;_<M;_++)if(ut(Xr,3*e.resolveTriangleIndex(_),h,d),Xr.needsUpdate=!0,v.intersectsTriangle(Xr))return!0;return!1}});for(let p=x,v=m+x;p<v;p++){let _=e.resolveTriangleIndex(p);ut(Wr,3*_,h,d),Wr.a.applyMatrix4(Zo),Wr.b.applyMatrix4(Zo),Wr.c.applyMatrix4(Zo),Wr.needsUpdate=!0;for(let M=0,E=f.count;M<E;M+=3)if(ut(Xr,M,f,g),Xr.needsUpdate=!0,Wr.intersectsTriangle(Xr))return!0}}else{let u=i+8,h=a[i+6];return ct(u,r,Yl),!!(s.intersectsBox(Yl)&&gd(u,e,t,n,s)||(ct(h,r,Yl),s.intersectsBox(Yl)&&gd(h,e,t,n,s)))}}var Yl,Wr,Xr,Zo,G0,Zl,X0=oe(()=>{tt();Ds();Nr();as();Ls();gi();Ii();Yl=new et,Wr=new Jt,Xr=new Jt,Zo=new fe,G0=new Tt,Zl=new Tt});function q0(i,e,t,n={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),xd.set(e.boundingBox.min,e.boundingBox.max,t),xd.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,h=e.index,d=Mn.getPrimitive(),f=Mn.getPrimitive(),g=cS,x=uS,m=null,p=null;s&&(m=hS,p=dS);let v=1/0,_=null,M=null;return Kl.copy(t).invert(),Ko.matrix.copy(Kl),i.shapecast({boundsTraverseOrder:E=>xd.distanceToBox(E),intersectsBounds:(E,T,b)=>b<v&&b<o?(T&&(Ko.min.copy(E.min),Ko.max.copy(E.max),Ko.needsUpdate=!0),!0):!1,intersectsRange:(E,T)=>{if(e.boundsTree){let b=e.boundsTree;return b.shapecast({boundsTraverseOrder:I=>Ko.distanceToBox(I),intersectsBounds:(I,y,S)=>S<v&&S<o,intersectsRange:(I,y)=>{for(let S=I,z=I+y;S<z;S++){let D=b.resolveTriangleIndex(S);ut(f,3*D,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let O=E,P=E+T;O<P;O++){let N=i.resolveTriangleIndex(O);ut(d,3*N,c,l),d.needsUpdate=!0;let H=d.distanceToTriangle(f,g,m);if(H<v&&(x.copy(g),p&&p.copy(m),v=H,_=O,M=S),H<r)return!0}}}})}else{let b=mi(e);for(let I=0,y=b;I<y;I++){ut(f,3*I,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let S=E,z=E+T;S<z;S++){let D=i.resolveTriangleIndex(S);ut(d,3*D,c,l),d.needsUpdate=!0;let O=d.distanceToTriangle(f,g,m);if(O<v&&(x.copy(g),p&&p.copy(m),v=O,_=S,M=I),O<r)return!0}}}}}),Mn.releasePrimitive(d),Mn.releasePrimitive(f),v===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=v,n.faceIndex=_,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(Kl),x.applyMatrix4(Kl),s.distance=x.sub(s.point).length(),s.faceIndex=M),n)}var Kl,xd,Ko,cS,uS,hS,dS,Y0=oe(()=>{tt();Ds();as();Bo();Ul();Kl=new fe,xd=new Tt,Ko=new Tt,cS=new w,uS=new w,hS=new w,dS=new w});function Z0(){return typeof SharedArrayBuffer!="undefined"}var K0=oe(()=>{});function j0(i,e,t,n){if(yd)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");yd=!0;let s=i._roots,r=e._roots,o,a=0,l=0,c=new fe().copy(t).invert();for(let u=0,h=s.length;u<h;u++){jo.setBuffer(s[u]),l=0;let d=ls.getPrimitive();ct(0,jo.float32Array,d),d.applyMatrix4(c);for(let f=0,g=r.length;f<g&&(jl.setBuffer(r[f]),o=ni(0,0,t,c,n,a,l,0,0,d),jl.clearBuffer(),l+=r[f].length,!o);f++);if(ls.releasePrimitive(d),jo.clearBuffer(),a+=s[u].length,o)break}return yd=!1,o}function ni(i,e,t,n,s,r=0,o=0,a=0,l=0,c=null,u=!1){let h,d;u?(h=jl,d=jo):(h=jo,d=jl);let f=h.float32Array,g=h.uint32Array,x=h.uint16Array,m=d.float32Array,p=d.uint32Array,v=d.uint16Array,_=i*2,M=e*2,E=yt(_,x),T=yt(M,v),b=!1;if(T&&E)u?b=s(Rt(e,p),It(e*2,v),Rt(i,g),It(i*2,x),l,o+e,a,r+i):b=s(Rt(i,g),It(i*2,x),Rt(e,p),It(e*2,v),a,r+i,l,o+e);else if(T){let I=ls.getPrimitive();ct(e,m,I),I.applyMatrix4(t);let y=qt(i),S=Yt(i,g);ct(y,f,qr),ct(S,f,Yr);let z=I.intersectsBox(qr),D=I.intersectsBox(Yr);b=z&&ni(e,y,n,t,s,o,r,l,a+1,I,!u)||D&&ni(e,S,n,t,s,o,r,l,a+1,I,!u),ls.releasePrimitive(I)}else{let I=qt(e),y=Yt(e,p);ct(I,m,_d),ct(y,m,vd);let S=c.intersectsBox(_d),z=c.intersectsBox(vd);if(S&&z)b=ni(i,I,t,n,s,r,o,a,l+1,c,u)||ni(i,y,t,n,s,r,o,a,l+1,c,u);else if(S)if(E)b=ni(i,I,t,n,s,r,o,a,l+1,c,u);else{let D=ls.getPrimitive();D.copy(_d).applyMatrix4(t);let O=qt(i),P=Yt(i,g);ct(O,f,qr),ct(P,f,Yr);let N=D.intersectsBox(qr),H=D.intersectsBox(Yr);b=N&&ni(I,O,n,t,s,o,r,l,a+1,D,!u)||H&&ni(I,P,n,t,s,o,r,l,a+1,D,!u),ls.releasePrimitive(D)}else if(z)if(E)b=ni(i,y,t,n,s,r,o,a,l+1,c,u);else{let D=ls.getPrimitive();D.copy(vd).applyMatrix4(t);let O=qt(i),P=Yt(i,g);ct(O,f,qr),ct(P,f,Yr);let N=D.intersectsBox(qr),H=D.intersectsBox(Yr);b=N&&ni(y,O,n,t,s,o,r,l,a+1,D,!u)||H&&ni(y,P,n,t,s,o,r,l,a+1,D,!u),ls.releasePrimitive(D)}}return b}var jo,jl,ls,qr,Yr,_d,vd,yd,J0=oe(()=>{tt();Ii();gi();Ls();Nl();jo=new Qe.constructor,jl=new Qe.constructor,ls=new rs(()=>new et),qr=new et,Yr=new et,_d=new et,vd=new et,yd=!1});var Jl,$0,fS,$l,Q0=oe(()=>{tt();Zh();h0();Ds();Ls();Ul();p0();g0();Vl();T0();C0();z0();D0();U0();Gl();F0();k0();V0();X0();Y0();K0();as();J0();Jl=new Tt,$0=new et,fS={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},$l=class i{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,s=e._roots,r=e._indirectBuffer,o=n.getIndex(),a;return t.cloneBuffers?a={roots:s.map(l=>l.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:s,index:o?o.array:null,indirectBuffer:r},a}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=e,a=new i(t,{...n,[Rl]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let l=t.getIndex();if(l===null){let c=new mt(e.index,1,!1);t.setIndex(c)}else l.array!==s&&(l.array.set(s),l.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(t=Object.assign({...fS,[Rl]:!1},t),t.useSharedArrayBuffer&&!Z0())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=e,this._roots=null,this._indirectBuffer=null,t[Rl]||(u0(this,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new et))),this.resolveTriangleIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n}refit(e=null){return(this.indirect?O0:b0)(this,e)}traverse(e,t=0){let n=this._roots[t],s=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,l=0){let c=a*2,u=r[c+15]===65535;if(u){let h=s[a+6],d=r[c+14];e(l,u,new Float32Array(n,a*4,6),h,d)}else{let h=a+32/4,d=s[a+6],f=s[a+7];e(l,u,new Float32Array(n,a*4,6),f)||(o(h,l+1),o(d,l+1))}}}raycast(e,t=_n,n=0,s=1/0){let r=this._roots,o=this.geometry,a=[],l=t.isMaterial,c=Array.isArray(t),u=o.groups,h=l?t.side:t,d=this.indirect?B0:R0;for(let f=0,g=r.length;f<g;f++){let x=c?t[u[f].materialIndex].side:h,m=a.length;if(d(this,f,x,e,a,n,s),c){let p=u[f].materialIndex;for(let v=m,_=a.length;v<_;v++)a[v].face.materialIndex=p}}return a}raycastFirst(e,t=_n,n=0,s=1/0){let r=this._roots,o=this.geometry,a=t.isMaterial,l=Array.isArray(t),c=null,u=o.groups,h=a?t.side:t,d=this.indirect?H0:P0;for(let f=0,g=r.length;f<g;f++){let x=l?t[u[f].materialIndex].side:h,m=d(this,f,x,e,n,s);m!=null&&(c==null||m.distance<c.distance)&&(c=m,l&&(m.face.materialIndex=u[f].materialIndex))}return c}intersectsGeometry(e,t){let n=!1,s=this._roots,r=this.indirect?W0:L0;for(let o=0,a=s.length;o<a&&(n=r(this,o,e,t),!n);o++);return n}shapecast(e){let t=Mn.getPrimitive(),n=this.indirect?w0:S0,{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=e;if(o&&a){let h=o;o=(d,f,g,x,m)=>h(d,f,g,x,m)?!0:n(d,f,this,a,g,x,t)}else o||(a?o=(h,d,f,g)=>n(h,d,this,a,f,g,t):o=(h,d,f)=>f);let l=!1,c=0,u=this._roots;for(let h=0,d=u.length;h<d;h++){let f=u[h];if(l=f0(this,h,r,o,s,c),l)break;c+=f.byteLength}return Mn.releasePrimitive(t),l}bvhcast(e,t,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=Mn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?g=>{let x=this.resolveTriangleIndex(g);ut(o,x*3,a,l)}:g=>{ut(o,g*3,a,l)},u=Mn.getPrimitive(),h=e.geometry.index,d=e.geometry.attributes.position,f=e.indirect?g=>{let x=e.resolveTriangleIndex(g);ut(u,x*3,h,d)}:g=>{ut(u,g*3,h,d)};if(r){let g=(x,m,p,v,_,M,E,T)=>{for(let b=p,I=p+v;b<I;b++){f(b),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let y=x,S=x+m;y<S;y++)if(c(y),o.needsUpdate=!0,r(o,u,y,b,_,M,E,T))return!0}return!1};if(s){let x=s;s=function(m,p,v,_,M,E,T,b){return x(m,p,v,_,M,E,T,b)?!0:g(m,p,v,_,M,E,T,b)}}else s=g}return j0(this,e,t,s)}intersectsBox(e,t){return Jl.set(e.min,e.max,t),Jl.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Jl.intersectsBox(n),intersectsTriangle:n=>Jl.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},s={},r=0,o=1/0){return(this.indirect?q0:N0)(this,e,t,n,s,r,o)}closestPointToPoint(e,t={},n=0,s=1/0){return m0(this,e,t,n,s)}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{ct(0,new Float32Array(n),$0),e.union($0)}),e}}});function Md(i,e,t){return i===null?null:(i.point.applyMatrix4(e.matrixWorld),i.distance=i.point.distanceTo(t.ray.origin),i.object=e,i)}var eg=oe(()=>{});function rg(i,e){this.isBatchedMesh?xS.call(this,i,e):_S.call(this,i,e)}function xS(i,e){if(this.boundsTrees){let t=this.boundsTrees,n=this._drawInfo,s=this._drawRanges,r=this.matrixWorld;$t.material=this.material,$t.geometry=this.geometry;let o=$t.geometry.boundsTree,a=$t.geometry.drawRange;$t.geometry.boundingSphere===null&&($t.geometry.boundingSphere=new Et);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let u=n[l].geometryIndex;if($t.geometry.boundsTree=t[u],this.getMatrixAt(l,$t.matrixWorld).premultiply(r),!$t.geometry.boundsTree){this.getBoundingBoxAt(u,$t.geometry.boundingBox),this.getBoundingSphereAt(u,$t.geometry.boundingSphere);let h=s[u];$t.geometry.setDrawRange(h.start,h.count)}$t.raycast(i,ec);for(let h=0,d=ec.length;h<d;h++){let f=ec[h];f.object=this,f.batchId=l,e.push(f)}ec.length=0}$t.geometry.boundsTree=o,$t.geometry.drawRange=a,$t.material=null,$t.geometry=null}else gS.call(this,i,e)}function _S(i,e){if(this.geometry.boundsTree){if(this.material===void 0)return;ig.copy(this.matrixWorld).invert(),Ql.copy(i.ray).applyMatrix4(ig),sg.setFromMatrixScale(this.matrixWorld),ng.copy(Ql.direction).multiply(sg);let t=ng.length(),n=i.near/t,s=i.far/t,r=this.geometry.boundsTree;if(i.firstHitOnly===!0){let o=Md(r.raycastFirst(Ql,this.material,n,s),this,i);o&&e.push(o)}else{let o=r.raycast(Ql,this.material,n,s);for(let a=0,l=o.length;a<l;a++){let c=Md(o[a],this,i);c&&e.push(c)}}}else mS.call(this,i,e)}function og(i={}){return this.boundsTree=new $l(this,i),this.boundsTree}var tg,WE,Ql,ng,ig,mS,gS,sg,$t,ec,ag=oe(()=>{tt();eg();Q0();tt();tg=Qa||null,WE=parseInt("160")>=166,Ql=new Ei,ng=new w,ig=new fe,mS=lt.prototype.raycast,gS=tg!==null?tg.prototype.raycast:null,sg=new w,$t=new lt,ec=[]});var lg=oe(()=>{});var cg=oe(()=>{});var ug=oe(()=>{});var hg,dg=oe(()=>{hg=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`});var fg=oe(()=>{});var pg,mg=oe(()=>{pg=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`});var gg=oe(()=>{});var xg=oe(()=>{dg();fg();mg();gg()});var rw,_g=oe(()=>{ag();Nr();Ds();cg();lg();ug();xg();rw=`
	${hg}
	${pg}
`});var nb=rx(()=>{tt();Sm();Tm();Am();Pm();Lm();Um();Om();Fm();Bm();km();Hm();Vm();Wm();Xm();_g();Xt.prototype.computeBoundsTree=og;lt.prototype.raycast=rg;var zd="exp-clovis-v2-m5",yS=3,Id=["recepcao","espera_sul","consultorio"].slice(0,yS),MS={recepcao:["RECEP\xC7\xC3O / ESPERA","ESPERA NORTE"],espera_sul:["ESPERA SUL"],consultorio:["CONSULT. INDIF. 01"]},vg=new Set(Id.flatMap(i=>MS[i])),Ye=i=>document.getElementById(i),ac=new URLSearchParams(location.search),Lg="ontouchstart"in window||(navigator.maxTouchPoints||0)>0,cs=Lg||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent||""),SS=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):{matches:!1},mc=()=>ac.get("rm")==="1"||SS.matches,Li=window.devicePixelRatio||1;window.__qaVersao=zd;function Dg(i,e){window.__expFalha&&window.__expFalha(i,e),console.error(i,e)}var us=[{ao:!0,shadows:!0,pr:Math.min(Li,2)},{ao:!1,shadows:!0,pr:Math.min(Li,2)},{ao:!1,shadows:!1,pr:Math.min(Li,2)},{ao:!1,shadows:!1,pr:Math.min(Li,1.5)},{ao:!1,shadows:!1,pr:Math.max(1,Math.min(Li,1.25))},{ao:!1,shadows:!1,pr:1}],hs=cs?1:0;cs&&(us[1].pr=us[2].pr=Math.min(Li,1.75));ac.get("q")!=null&&(hs=Math.max(0,Math.min(us.length-1,+ac.get("q"))));var bS=ac.get("q")==null,ri=Ye("c"),gt;try{gt=new Mo({canvas:ri,antialias:!0,powerPreference:"high-performance"})}catch(i){throw Dg("Este navegador n\xE3o abriu o WebGL (modo 3D interativo).",i),i}gt.setPixelRatio(us[hs].pr);gt.shadowMap.enabled=!0;gt.shadowMap.type=dl;gt.shadowMap.autoUpdate=!1;gt.toneMapping=zo;gt.toneMappingExposure=1;gt.outputColorSpace=ot;var TS=gt.capabilities.getMaxAnisotropy(),Jo=Math.min(TS,cs?4:8),tn=new Ka;tn.background=new ge(2766160);var Le=new Ut(36,innerWidth/innerHeight,.06,900);tn.add(Le);var Ng=new w(-.86,.3,.2).normalize(),Ns=new cl(11451346,7233104,.5);tn.add(Ns);var Mt=new Ar(16764830,3);Mt.castShadow=!0;Mt.shadow.mapSize.set(cs?1024:4096,cs?1024:4096);Mt.shadow.camera.near=5;Mt.shadow.camera.far=200;Mt.shadow.camera.left=Mt.shadow.camera.bottom=-34;Mt.shadow.camera.right=Mt.shadow.camera.top=34;Mt.shadow.bias=-25e-5;Mt.shadow.normalBias=.025;Mt.shadow.radius=1.2;var lc=new w(22,0,-8.5);Mt.position.copy(lc).addScaledVector(Ng,90);Mt.target.position.copy(lc);tn.add(Mt,Mt.target);var cc=new Ps(16773344,0,11,2);cc.position.set(.15,.1,-.2);Le.add(cc);var Kt=null,Us=null;function AS(){if(!(Kt||!us[hs].ao))try{Kt=new bl(gt),Kt.addPass(new Tl(tn,Le)),Us=new Cr(tn,Le,innerWidth,innerHeight),Us.output=Cr.OUTPUT.Default,Us.blendIntensity=.8,Us.updateGtaoMaterial({radius:.6,distanceExponent:1.5,thickness:1.5,scale:1,samples:12}),Us.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),Kt.addPass(Us),Kt.addPass(new Pr(new he(innerWidth,innerHeight),.14,.35,.93)),Kt.addPass(new wl),Kt.setPixelRatio(gt.getPixelRatio()),Kt.setSize(innerWidth,innerHeight)}catch(i){console.warn("AO desligado",i),Kt=null}}function Ug(){let i=us[hs];Math.abs(gt.getPixelRatio()-i.pr)>.001&&(gt.setPixelRatio(i.pr),Yd()),!i.ao&&Kt&&(Kt.dispose&&Kt.dispose(),Kt=null,Us=null),i.ao&&AS(),Mt.castShadow!==i.shadows&&(Mt.castShadow=i.shadows,gt.shadowMap.needsUpdate=!0,tn.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>n.needsUpdate=!0)}))}function ES(i){let e=i.name||"";i.map&&(i.map.anisotropy=Jo),i.normalMap&&(i.normalMap.anisotropy=Math.min(4,Jo)),i.envMapIntensity=.85,e.startsWith("vidro_guarda")?Object.assign(i,{transparent:!0,opacity:.22,roughness:.04,metalness:.15,depthWrite:!1,envMapIntensity:1.6}):e.startsWith("vidro_escuro")?Object.assign(i,{roughness:.06,metalness:.4,envMapIntensity:1.5}):e.startsWith("vidro")?Object.assign(i,{transparent:!0,opacity:.42,roughness:.03,metalness:.2,depthWrite:!1,envMapIntensity:1.8}):e.startsWith("luminaria")?i.emissiveIntensity=2:/inox|aluminio|metal|acm_grafite|carro/.test(e)&&(i.envMapIntensity=1.3),i.side=_n}var ii={ss2:-3.72,ss1:-1.12,terreo:1.48,pav2:5.16},wS=new Sr,Sd={};function RS(i){if(Sd[i])return Sd[i];let e=(t,n)=>{let s=wS.load("tex/"+i+"_"+t+".jpg");return s.wrapS=s.wrapT=vn,s.colorSpace=n?ot:wt,s.anisotropy=Jo,s};return Sd[i]={col:e("color",!0),nor:e("nor"),rough:e("rough")}}function CS(i,e,t){let n=RS(i==="vinyl"?"woodfloor":"tiles107"),s=i==="vinyl"?1.8:i==="ceramic"?1.4:2.2;return new wi({map:n.col,normalMap:n.nor,roughnessMap:n.rough,roughness:i==="vinyl"?.55:.28,metalness:.02,envMapIntensity:.7,color:i==="ceramic"?15921386:16777215})}var yg={};function PS(i){return yg[i]||(yg[i]=new wi({color:i,roughness:.86,metalness:0,envMapIntensity:.35,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}))}function zS(){let i=new bn;i.name="acabamentos-a4";for(let t of Gh.floors){if(!ii[t.floor]||vg.has(t.name))continue;let n=t.x1-t.x0,s=t.z1-t.z0,r=new yo(n,s),o=t.mat==="vinyl"?1.8:t.mat==="ceramic"?1.4:2.2,a=r.attributes.uv;for(let c=0;c<a.count;c++)a.setXY(c,a.getX(c)*n/o,a.getY(c)*s/o);let l=new lt(r,CS(t.mat,n,s));l.rotation.x=-Math.PI/2,l.position.set((t.x0+t.x1)/2,ii[t.floor]+.012,-(t.z0+t.z1)/2),l.receiveShadow=!0,i.add(l)}let e=new Set(Gm.indices);Gh.walls.forEach((t,n)=>{if(!ii[t.floor]||vg.has(t.room)||e.has(n))return;let s=new lt(new ws(t.sx,t.sy,t.sz),PS(t.color));s.position.set(t.x,ii[t.floor]+t.y0+t.sy/2,-t.z),s.receiveShadow=!0,i.add(s)}),tn.add(i)}var Mg=Ye("loadTxt"),IS=Ye("loadBar"),LS=new wo,Og=[],Fg=null;function DS(){let i=document.createElement("canvas");i.width=8,i.height=512;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,"#1c2742"),t.addColorStop(.22,"#3b4d78"),t.addColorStop(.36,"#8a7fa6"),t.addColorStop(.44,"#e59b7a"),t.addColorStop(.495,"#ffc58a"),t.addColorStop(.51,"#8c7b72"),t.addColorStop(1,"#2b2622"),e.fillStyle=t,e.fillRect(0,0,8,512);let n=new il(i);n.mapping=mo,n.colorSpace=ot;let s=new vr(gt);return tn.environment=s.fromEquirectangular(n).texture,s.dispose(),tn.background=n,Fg=n,Promise.resolve()}function NS(){return new Promise((i,e)=>{new Do(LS).load("modelo/obra-web.glb?v="+zd,t=>{let n=t.scene;n.traverse(s=>{let r=s.userData||{};if(r.layer){if(r.until||r.kind==="label"||r.only&&!r.only.split(",").includes("obra")){s.visible=!1;return}Og.push(s)}}),n.traverse(s=>{if(!s.isMesh)return;let r=Array.isArray(s.material)?s.material:[s.material];r.forEach(ES);let o=r.every(a=>(a.name||"").startsWith("vidro")&&a.transparent);s.castShadow=!o&&!(r[0].name||"").startsWith("luminaria"),s.receiveShadow=!0}),tn.add(n),uc=n,i(t)},t=>{if(t.total){let n=t.loaded/t.total;IS.style.width=(n*100).toFixed(0)+"%",Mg.textContent=`Carregando o modelo 3D\u2026 ${(n*100).toFixed(0)}%`}else t.loaded&&(Mg.textContent=`Carregando o modelo 3D\u2026 ${(t.loaded/1048576).toFixed(1)} MB`)},t=>e(t))})}var ic=new bn;ic.name="interiores";var sc=new bn;sc.name="interiores-luzes";var ks={},uc=null,Bg=[];function kg(){Ni(te.andar),Ui(te.andar)}var Ld={terreo:{url:"modelo/int-terreo.glb",lay:Wh},pav2:{url:"modelo/int-pav2.glb",lay:Xh},ss1:{url:"modelo/int-ss1.glb",lay:qh},ss2:{url:"modelo/int-ss2.glb",lay:Yh}},rc={};function Ni(i){let e=Ld[i];return e?rc[i]?rc[i]:rc[i]=new Promise(t=>{new Do().load(e.url+"?v="+zd,n=>{let s=n.scene;if(s.userData.andar=i,e.filtra)for(let o of[...s.children]){let a=o.userData||{};a.room!=="terreo"&&!Id.includes(a.room)&&s.remove(o)}let r=0;s.traverse(o=>{if(o.userData&&o.userData.kind&&o.name.startsWith("prop__")&&r++,!o.isMesh)return;let a=0,l=o;for(;l;){if(l.userData&&l.userData.collide!==void 0){a=l.userData.collide;break}l=l.parent}o.castShadow=!!a,o.receiveShadow=!0,o.userData.colide=!!a;let c=Array.isArray(o.material)?o.material:[o.material];for(let u of c)u.map&&(u.map.anisotropy=Jo),u.envMapIntensity=/porcelanato|quartzo|latao|aluminio|metal|tela|laca|inox|espelho|pedra|vidro/.test(u.name||"")?.9:.45,/forro/.test(u.name||"")&&(u.envMapIntensity=.12,u.emissive=new ge(6184024))}),ic.add(s),Bg.push(s),ic.parent||tn.add(ic),Gs=!1,gt.shadowMap.needsUpdate=!0,ks[i]={pecas:r,luzes:Hg(i).length},Hs===i&&(Hs=null,Ui(i)),t(!0)},void 0,n=>{console.warn("Interiores n\xE3o carregados",i,n),ks[i]={erro:String(n&&n.message||n)},t(!1)})}):Promise.resolve(!1)}var hc={spot:[],point:[]};(function(){let e=cs?2:6,t=cs?4:6;for(let n=0;n<e;n++){let s=new Tr(16777215,0,5,.6,.85,2);sc.add(s,s.target),hc.spot.push(s)}for(let n=0;n<t;n++){let s=new Ps(16777215,0,5,2);sc.add(s),hc.point.push(s)}tn.add(sc)})();var Sg=new ge(16777215);function Hg(i){let e=Ld[i];return!e||!rc[i]?[]:e.lay.lights.filter(t=>!e.filtra||Id.includes(t.room))}var Hs=null,Vg=new w(1e5,0,0);function Ui(i,e){if(i===Hs&&!e)return;Hs=i;let t=Ld[i]&&ks[i]&&!ks[i].erro?Hg(i):[],n=Le.position.x,s=-Le.position.z,r=l=>Math.hypot(l.x-n,l.z-s)-(l.k==="destaque"?2:0);Vg.copy(Le.position);let o=t.filter(l=>l.type==="spot").sort((l,c)=>r(l)-r(c)),a=t.filter(l=>l.type!=="spot").sort((l,c)=>r(l)-r(c));hc.spot.forEach((l,c)=>{let u=o[c];if(!u){l.intensity=0;return}l.color.set(u.color).lerp(Sg,.3),l.intensity=u.intensity,l.distance=u.distance,l.angle=u.angle,l.penumbra=u.penumbra,l.position.set(u.x,u.y,-u.z),l.target.position.set(u.tx,u.ty,-u.tz),l.target.updateMatrixWorld()}),hc.point.forEach((l,c)=>{let u=a[c];if(!u){l.intensity=0;return}l.color.set(u.color).lerp(Sg,.3),l.intensity=u.intensity,l.distance=u.distance,l.position.set(u.x,u.y,-u.z)})}var oi=1.65,US=ii.terreo+oi,dc={x:14.44,z:-4.59,y:ii.terreo},Rw=new w(12.9,US,dc.z),un={ss2:{nome:"Subsolo 2",num:"\u22122",y:ii.ss2,sub:"Garagem coberta \xB7 rampa interna para o subsolo 1",esconder:["ss1","ss2slab","ss1slab","terreo","terreoTeto","pav2","pav2Teto","caixa","site","entorno","acesso"]},ss1:{nome:"Subsolo 1",num:"\u22121",y:ii.ss1,sub:"Garagem coberta \xB7 acesso de ve\xEDculos pela rua",esconder:["ss1slab","terreo","terreoTeto","pav2","pav2Teto","caixa","site","entorno"]},terreo:{nome:"T\xE9rreo",num:"T",y:ii.terreo,sub:"Recep\xE7\xE3o, esperas, consult\xF3rios e salas de exames",esconder:["terreoTeto","pav2","pav2Teto","caixa"]},pav2:{nome:"2\xBA pavimento",num:"2",y:ii.pav2,sub:"Consult\xF3rios de pediatria, espera e espa\xE7o infantil",esconder:["pav2Teto","caixa"]}},oc=["ss2","ss1","terreo","pav2"],Fs=2.35,Dd=new gn(new w(0,-1,0),1e4);gt.clippingPlanes=[Dd];function ds(i){Dd.constant=i}var OS=new w(-.42,.86,.3).normalize(),bg="ouro";function Kr(i){i!==bg&&(bg=i,i==="maquete"?(Mt.position.copy(lc).addScaledVector(OS,90),Mt.color.set(16773600),Mt.intensity=2.4,Ns.color.set(16777215),Ns.groundColor.set(13616308),Ns.intensity=1.15,tn.background=new ge(15328734)):(Mt.position.copy(lc).addScaledVector(Ng,90),Mt.color.set(16764830),Mt.intensity=3,Ns.color.set(11451346),Ns.groundColor.set(7233104),Ns.intensity=.5,tn.background=Fg),gt.shadowMap.needsUpdate=!0)}var Tg="";function jr(i){let e=i||"";if(e===Tg)return;Tg=e;let t=i?new Set(un[i].esconder):new Set;for(let n of Og)n.visible=!t.has(n.userData.layer);gt.shadowMap.needsUpdate=!0}var Sn={az:Math.PI+.62,el:.8,vel:.05,arr:null,alvo:new w(23.6,0,-8.7)};function FS(){let i=innerWidth/innerHeight;return 36*Math.max(1,1.55/i)}function gc(i,e){let t=un[i].y,n=FS(),s=e===void 0?Sn.az:e,r=Sn.alvo.clone().setY(t+.8);return{pos:new w(r.x+n*Math.cos(Sn.el)*Math.cos(s),r.y+n*Math.sin(Sn.el),r.z+n*Math.cos(Sn.el)*Math.sin(s)),alvo:r,fov:30}}function Nd(){let i=innerWidth/innerHeight;return i<.8?{pos:new w(-8,4.2,-2.4),tgt:new w(22,9.6,-7.4),fov:62}:i<1.25?{pos:new w(-10,3.4,1),tgt:new w(21,7.4,-7.4),fov:44}:{pos:new w(-9,3,3.5),tgt:new w(20,6.6,-8.6),fov:34}}function Jr(){let i=innerWidth/innerHeight;if(i>=1)return 40;let e=2*Math.atan(Math.tan(29*Math.PI/180)/i)*180/Math.PI;return Math.min(78,Math.max(40,e))}function BS(i,e){let t=(zr.rooms[i]||[]).find(n=>n.name===e);return t?t.area:null}function Zt(i,e,t,n){return Math.atan2(-(t-i),-(n-e))}function bd(i){return Math.atan2(-Math.cos(i),-Math.sin(i))}var nn={terreo:[{id:"recepcao",nome:"Recep\xE7\xE3o",rotulo:"RECEP\xC7\xC3O / ESPERA",frase:"Balc\xE3o em carvalho ripado, o nome Dr. Cl\xF3vis em lat\xE3o e pendentes de luz quente.",pos:[15.4,-4.9],yaw:bd(-.62),pitch:-.05,entrada:[[12.9,-4.59],[14.2,-4.59],[15,-4.7],[15.4,-4.9]]},{id:"espera-sul",nome:"Espera",rotulo:"ESPERA SUL",frase:"Sof\xE1 de linho, poltronas de couro caramelo, tapete de l\xE3 e arte sobre a parede aqua.",pos:[15.7,-4.1],yaw:bd(1.3),pitch:-.07,de:[[15.4,-4.9],[15.6,-4.5],[15.7,-4.1]]},{id:"espera-norte",nome:"Espera",rotulo:"ESPERA NORTE",frase:"Poltronas de couro junto \xE0 parede areia, mesas laterais e quadro em tons de terra.",pos:[21,-4.75],yaw:Zt(21,-4.75,21.5,-7.6),pitch:-.08,de:[[15.7,-4.1],[17,-4.6],[19.2,-4.75],[21,-4.75]]},{id:"consult-01",nome:"Consult\xF3rio Indiferenciado 01",rotulo:"CONSULT. INDIF. 01",frase:"Mesa de carvalho, maca em vinil aqua, painel ripado e luz de 4000 K sobre o exame.",pos:[20.6,-14.4],yaw:bd(-2.05),pitch:-.08,de:[[21,-4.75],[22.6,-5.35],[26.8,-5.75],[28.3,-5.95],[28.85,-6.9],[28.9,-11.4],[28.2,-12.8],[26,-13.1],[21.6,-13.2],[20.75,-13.65],[20.6,-14.4]]},{id:"ultrassom",nome:"Ultrassonografia",rotulo:"ULTRASSONOGRAFIA",frase:"Maca de exame, aparelho de ultrassom com monitor, mocho e cadeira para acompanhante, luz baixa.",pos:[24.3,-11.3],yaw:Zt(24.3,-11.3,23.9,-9),pitch:-.14,de:[[20.6,-14.4],[20.75,-13.65],[21.6,-13.1],[23.6,-12.95],[24.3,-12.3],[24.3,-11.3]]},{id:"procedimentos",nome:"Sala de procedimentos",rotulo:"SALA DE PROCEDIMENTOS",frase:"Maca sob foco cir\xFArgico, bancada com pia em quartzo, carrinho de apoio e mocho.",pos:[27.2,-11.4],yaw:Zt(27.2,-11.4,26.2,-9.6),pitch:-.14,de:[[24.3,-11.3],[24.35,-12.3],[25,-12.95],[26.6,-12.95],[27.2,-12.3],[27.2,-11.4]]},{id:"escada-elevador",nome:"Escada e elevador",rotulo:"RECEP\xC7\xC3O / ESPERA",frase:"Degraus em carvalho com espelhos brancos, corrim\xE3o de madeira, guarda-corpo de vidro e portas de inox escovado.",pos:[21,-6.5],yaw:Zt(21,-6.5,20.3,-3.2),pitch:.03,de:[[27.2,-11.4],[27.3,-12.3],[28.2,-12.8],[28.9,-11.4],[28.85,-6.9],[28.3,-5.95],[26.8,-5.75],[22.6,-5.35],[21.5,-5.6],[21,-6.5]]}],pav2:[{id:"pav2-kids",nome:"Espa\xE7o infantil",rotulo:"ESPA\xC7O KIDS",frase:"Tapete macio, mesinha com banquinhos coloridos, estante baixa com brinquedos e pufes.",pos:[24.4,-4.9],yaw:Zt(24.4,-4.9,23.9,-1.3),pitch:-.2},{id:"pav2-espera",nome:"Espera",rotulo:"ESPERA",frase:"Poltronas de couro caramelo junto ao hall da escada e do elevador, com arte em tons de terra.",pos:[24.4,-3.7],yaw:Zt(24.4,-3.7,21.9,-5.55),pitch:-.08,de:[[24.4,-4.9],[24.45,-4.3],[24.4,-3.7]]},{id:"pav2-ped03",nome:"Consult\xF3rio de pediatria 03",rotulo:"CONSULT. PEDIATRIA 03",frase:"Mesa de carvalho, cadeiras em linho aqua, maca e arm\xE1rio \u2014 luz neutra sobre o exame.",pos:[17.1,-3.5],yaw:Zt(17.1,-3.5,15.9,-1.2),pitch:-.12,de:[[24.4,-3.7],[23,-4.4],[21.5,-4.6],[18.2,-4.7],[17.3,-4.3],[17.1,-3.5]]},{id:"pav2-ped01",nome:"Consult\xF3rio de pediatria 01",rotulo:"CONSULT. PEDIATRIA 01",frase:"Consult\xF3rio voltado ao norte: mesa junto \xE0 janela, maca na parede lateral e quadro colorido.",pos:[17.5,-6.7],yaw:Zt(17.5,-6.7,15.9,-8.9),pitch:-.12,de:[[17.1,-3.5],[17.2,-4.3],[17.4,-5.4],[17.5,-6.7]]},{id:"pav2-ped02",nome:"Consult\xF3rio de pediatria 02",rotulo:"CONSULT. PEDIATRIA 02",frase:"Mesma linguagem dos demais: carvalho, linho aqua e pendente de luz quente sobre a mesa.",pos:[19.5,-6.7],yaw:Zt(19.5,-6.7,20.6,-8.9),pitch:-.12,de:[[17.5,-6.7],[17.9,-5.6],[18.7,-5.5],[19.3,-6],[19.5,-6.7]]},{id:"pav2-ci06",nome:"Consult\xF3rio 06",rotulo:"CONSULT. INDIF. 06",frase:"Consult\xF3rio indiferenciado com mesa, maca e arm\xE1rio embutido junto \xE0 porta.",pos:[24.6,-6.85],yaw:Zt(24.6,-6.85,23.3,-8.9),pitch:-.12,de:[[19.5,-6.7],[19.6,-5.5],[21.1,-4.6],[23.6,-4.8],[24.4,-5.4],[24.6,-6.85]]}],ss1:[{id:"portao-ss1",nome:"Port\xE3o da garagem",frase:'Entrada de ve\xEDculos pela rua, no n\xEDvel do subsolo 1, com placa "Entrada \xB7 Subsolo 1".',pos:[7.6,-7.3],yaw:Zt(7.6,-7.3,1.5,-7.3),pitch:-.04},{id:"gerador-ss1",nome:"Gerador",frase:"Abrigo do gerador sinalizado, com faixa zebrada no piso e extintor ao lado.",pos:[12.6,-7.4],yaw:Zt(12.6,-7.4,10.4,-4.5),pitch:-.1,de:[[7.6,-7.3],[10,-7.6],[12.6,-7.4]]},{id:"garagem-ss1",nome:"Estacionamento coberto",frase:"Vagas 17 a 25 numeradas no piso e na parede, batentes de roda e pilares com faixa zebrada.",pos:[16,-8.6],yaw:Zt(16,-8.6,21.3,-8.6),pitch:-.05,de:[[12.6,-7.4],[14.4,-8.1],[16,-8.6]]},{id:"hall-ss1",nome:"Elevador e escada",frase:"Hall com piso de porcelanato, portal de pedra clara, portas de inox escovado e placas de sinaliza\xE7\xE3o.",pos:[21.2,-6],yaw:Zt(21.2,-6,20.4,-2.2),pitch:-.02,de:[[16,-8.6],[18.8,-7.4],[21.2,-6]]},{id:"rampa-ss1",nome:"Rampa interna \xB7 descida",frase:'Rampa interna que liga o subsolo 1 ao subsolo 2, indicada pela placa "Desce \u2192 Subsolo 2".',pos:[27.9,-14.75],yaw:Zt(27.9,-14.75,20,-14.75),pitch:-.1,de:[[21.2,-6],[23.5,-8.4],[26.6,-11.2],[27.75,-11.9],[27.85,-13.2],[27.9,-14.75]]}],ss2:[{id:"garagem-ss2",nome:"Estacionamento coberto",frase:"Vagas 1 a 16 numeradas no piso e na parede, batentes de roda e pilares com faixa zebrada.",pos:[16,-8.6],yaw:Zt(16,-8.6,20.8,-8.6),pitch:-.05},{id:"hall-ss2",nome:"Elevador e escada",frase:"Mesmo acabamento do subsolo 1: porcelanato, portal de pedra, portas de inox e luz no hall.",pos:[21.2,-6],yaw:Zt(21.2,-6,20.4,-2.2),pitch:-.02,de:[[16,-8.6],[18.8,-7.4],[21.2,-6]]},{id:"rampa-ss2",nome:"Rampa interna \xB7 subida",frase:'Chegada da rampa interna, com a placa "Sobe \u2192 Subsolo 1".',pos:[8.6,-10.55],yaw:Zt(8.6,-10.55,15,-14.75),pitch:-.06,de:[[21.2,-6],[18,-7.6],[14,-9],[12,-9.6],[8.6,-10.55]]}]},Bn=["terreo","pav2","ss1","ss2"];for(let i in nn)for(let e of nn[i])e.area=e.rotulo?BS(i,e.rotulo):null;var we="carregando",en="terreo",Qt=null,Ae={andar:"terreo",i:0,tRep:0,uYaw:0,uPitch:0},$r=document.body,Ag=Ye("fade");function Kn(i){we=i,$r.dataset.modo=i}function jn(i,e){Ag.style.transitionDuration=e+"ms",Ag.style.opacity=i?"1":"0"}var kS=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,cn=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function $o(i,e,t){let n=((e-i+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return i+n*t}function ps(i,e){let t=e.x-i.x,n=e.y-i.y,s=e.z-i.z;return{yaw:Math.atan2(-t,-s),pitch:Math.atan2(n,Math.hypot(t,s))}}function si(i,e,t,n){Le.position.copy(i),Le.rotation.order="YXZ",Le.rotation.set(t,e,0),Math.abs(Le.fov-n)>1e-4&&(Le.fov=n,Le.updateProjectionMatrix())}function xc(){return{yaw:Le.rotation.y,pitch:Le.rotation.x}}var HS=Ye("cardOver"),Gg=Ye("cardTit"),VS=Ye("cardFrase"),Eg=Ye("cardArea"),wg=Ye("pontos"),Rd=Ye("hudNome"),GS=Ye("hudSub"),WS=Ye("nivTit"),XS=Ye("nivSub"),tc=Ye("avisoNivel");function qS(i){return i.toFixed(2).replace(".",",")+" m\xB2"}function _c(){let i=we==="tour"||we==="movendo"||we==="entrando"?Ae.andar:en;document.querySelectorAll("[data-nivel]").forEach(e=>e.classList.toggle("on",e.dataset.nivel===i))}function Ud(){let i=nn[Ae.andar]||[],e=i[Ae.i];if(!e)return;HS.textContent=`${un[Ae.andar].nome} \xB7 ${String(Ae.i+1).padStart(2,"0")} / ${String(i.length).padStart(2,"0")}`,Gg.textContent=e.nome,VS.textContent=e.frase,Eg.textContent=e.area?`${qS(e.area)} \xB7 \xE1rea na planta`:"",Eg.style.display=e.area?"":"none",wg.innerHTML="",i.forEach((r,o)=>{let a=document.createElement("button");a.type="button",a.className="ponto"+(o===Ae.i?" on":""),a.setAttribute("aria-label",r.nome),a.addEventListener("click",()=>Mc(o)),wg.appendChild(a)});let t=Bn.indexOf(Ae.andar),n=Ae.i===i.length-1,s=Ae.i===0;Ye("btnAnt").disabled=s&&t===0,Ye("btnProx").disabled=n&&t===Bn.length-1,Ye("btnProxTxt").textContent=n?"Pr\xF3ximo pavimento":"Pr\xF3ximo ambiente",Ye("btnAntTxt").textContent=s&&t>0?"Pavimento anterior":"Anterior",_c(),Qr()}function Wg(){let i=un[en];WS.textContent=i.nome,XS.textContent=i.sub,Ye("btnEntrar").textContent=nn[en]?"Entrar no "+(en==="terreo"?"t\xE9rreo":i.nome.toLowerCase())+" \u2192":"Explorar no modo livre \u2192",_c(),Qr()}function Od(i){tc.textContent=i,tc.classList.remove("on"),tc.offsetWidth,tc.classList.add("on")}function Fd(i){Qt=Object.assign({t0:performance.now()},i),mc()&&(Qt.dur=Math.min(Qt.dur,450))}function fs(i,e){en=i,Wg();let t=()=>{jr(i),ds(un[i].y+Fs),Kr("maquete"),Ni(i),Ui(i);let n=gc(i),s=ps(n.pos,n.alvo);si(n.pos,s.yaw,s.pitch,n.fov),Kn("maquete"),Od(un[i].nome)};if(e){t();return}jn(!0,220),setTimeout(()=>{t(),jn(!1,260)},230)}function vc(){if(we!=="maquete")return;let i=en,e=nn[i];if(!e){kd(i);return}let t=e[0],n=un[i].y,s=n+oi,r=Le.position.clone(),o=xc(),a=Le.fov,l=Jr(),c;if(t.entrada){let f=[r,new w(2,n+11,-4.9),new w(8.2,s+1.4,-4.62),new w(11.3,s+.15,-4.59)].concat(t.entrada.map(([g,x])=>new w(g,s,x)));c=new Cs(f,!1,"centripetal")}else c=new Cs([r,new w(t.pos[0],n+12,t.pos[1]),new w(t.pos[0],s+1.2,t.pos[1]),new w(t.pos[0],s,t.pos[1])],!1,"centripetal");let u=new w(dc.x+1.5,s-.15,dc.z),h=gc(i).alvo;jr(null),Kr("ouro"),Ni(i),Ui(i);let d=Bn.indexOf(i);d>=0&&d<Bn.length-1&&setTimeout(()=>Ni(Bn[d+1]),6e3),Ae.andar=i,Ae.i=0,Ae.uYaw=Ae.uPitch=0,Kn("entrando"),Ud(),Fd({dur:t.entrada?4200:3e3,curva:c,pos:f=>c.getPointAt(f),olhar:f=>{let g=c.getPointAt(f),x=t.entrada?h.clone().lerp(u,cn(0,.6,f)):h.clone().lerp(new w(t.pos[0],n,t.pos[1]),cn(0,.5,f)),m=Math.hypot(x.x-g.x,x.z-g.z)>.6?ps(g,x):o,p=cn(.72,1,f);return{yaw:$o(m.yaw,t.yaw,p),pitch:m.pitch+(t.pitch-m.pitch)*p}},fov:f=>a+(l-a)*cn(.1,.8,f),corte:f=>t.entrada?n+Fs+40*cn(.25,.62,f):f<.82?n+Fs:n+Fs+40*cn(.82,1,f),fim:()=>{ds(1e4),yc()}})}function yc(){Kn("tour"),Ae.tRep=performance.now(),Ae.uYaw=Ae.uPitch=0,Ud()}function YS(i,e,t){let n=nn[i];return t===e+1&&n[t].de?n[t].de:t===e-1&&n[e].de?n[e].de.slice().reverse():null}function Mc(i){if(we!=="tour")return;let e=nn[Ae.andar];if(i<0||i>=e.length||i===Ae.i)return;let t=un[Ae.andar].y+oi,n=[],s=i>Ae.i?1:-1;for(let c=Ae.i;c!==i;c+=s){let u=YS(Ae.andar,c,c+s);if(!u)return;n=n.concat(n.length?u.slice(1):u)}let r=new Cs(n.map(([c,u])=>new w(c,t,u)),!1,"centripetal"),o=r.getLength(),a=xc(),l=e[i];Ae.i=i,Kn("movendo"),Ud(),Fd({dur:Math.min(9e3,Math.max(2400,o/1.35*1e3)),curva:r,pos:c=>r.getPointAt(c),olhar:c=>{let u=r.getTangentAt(Math.min(.999,Math.max(.001,c))),h=Math.atan2(-u.x,-u.z),d=$o(a.yaw,h,cn(0,.22,c));d=$o(d,l.yaw,cn(.7,1,c));let f=a.pitch*(1-cn(0,.22,c))+(l.pitch-0)*cn(.7,1,c)+-.03*(cn(0,.22,c)-cn(.7,1,c));return{yaw:d,pitch:f}},fov:()=>Jr(),corte:null,fim:()=>yc()})}function Sc(){if(we!=="tour")return;if(Ae.i<nn[Ae.andar].length-1){Mc(Ae.i+1);return}let i=Bn.indexOf(Ae.andar);i<Bn.length-1&&Bd(Bn[i+1],0)}function bc(){if(we!=="tour")return;if(Ae.i>0){Mc(Ae.i-1);return}let i=Bn.indexOf(Ae.andar);if(i>0){let e=Bn[i-1];Bd(e,nn[e].length-1)}}function Bd(i,e){we!=="tour"||!nn[i]||i===Ae.andar||(Kn("movendo"),Ni(i),jn(!0,380),setTimeout(()=>{Ae.andar=i,Ae.i=e,en=i,Ui(i);let t=nn[i][e];si(new w(t.pos[0],un[i].y+oi,t.pos[1]),t.yaw,t.pitch,Jr()),gt.shadowMap.needsUpdate=!0,yc(),Od(un[i].nome),jn(!1,420);let n=Bn.indexOf(i);n<Bn.length-1&&setTimeout(()=>Ni(Bn[n+1]),6e3)},400))}function Tc(){if(we!=="tour"&&we!=="livre")return;let i=we==="livre"?te.andar:Ae.andar;en=i,Wg();let e=un[i].y,t=Le.position.clone(),n=xc(),s=Le.fov,r=gc(i,Sn.az),o=new Cs([t,t.clone().setY(e+oi+1.2),t.clone().setY(e+9),r.pos.clone().lerp(t.clone().setY(e+14),.4),r.pos],!1,"centripetal");ds(e+Fs+40),Kn("saindo"),Fd({dur:3200,curva:o,pos:a=>o.getPointAt(a),olhar:a=>{let l=o.getPointAt(a),c=ps(l,r.alvo),u=cn(.05,.5,a);return{yaw:$o(n.yaw,c.yaw,u),pitch:n.pitch+(c.pitch-n.pitch)*u}},fov:a=>s+(r.fov-s)*cn(.2,.9,a),corte:a=>e+Fs+40*(1-cn(0,.3,a)),fim:()=>{jr(i),ds(e+Fs),Kr("maquete"),Kn("maquete"),Od(un[i].nome)}})}function ZS(){jn(!0,220),setTimeout(()=>{jr(null),ds(1e4),Kr("ouro");let i=Nd(),e=ps(i.pos,i.tgt);si(i.pos,e.yaw,e.pitch,i.fov),Kn("capa"),_c(),jn(!1,300)},230)}function kd(i){Gs||Ac();let e=Ir.places.find(t=>t.id===Zg[i]);jn(!0,220),setTimeout(()=>{jr(null),ds(1e4),Kr("ouro"),Ni(i),Ui(i),Kn("livre"),Ec(e,!0),si(Le.position,te.yaw,te.pitch,Jr()),jn(!1,260)},230)}function Xg(){if(we!=="tour")return;Gs||Ac();let i=xc();te.yaw=i.yaw,te.pitch=0,te.pes=Le.position.y-oi,te.andar=Wd(te.pes),Kn("livre"),qd(),Qo(),wc(!0)}function Hd(){if(we!=="livre")return;let i=te.andar,e=nn[i];if(Pn.clear(),Lt.fwd=Lt.strafe=0,pc(),te.vf=te.vs=0,!e){Tc();return}let t=0,n=1e9;e.forEach((s,r)=>{let o=Math.hypot(s.pos[0]-Le.position.x,s.pos[1]-Le.position.z);o<n&&(n=o,t=r)}),jn(!0,200),setTimeout(()=>{Ae.andar=i,Ae.i=t,en=i,Ui(i);let s=e[t];si(new w(s.pos[0],un[i].y+oi,s.pos[1]),s.yaw,s.pitch,Jr()),yc(),jn(!1,220)},210)}var Di=Ye("mapa"),Ct=Di.getContext("2d"),qg={x0:13.9,x1:33.1,z0:-.4,z1:17.6},KS={x0:.5,x1:33.1,z0:-.4,z1:17.6},Pt=qg;function Qr(){if(!$r.classList.contains("mapaOn"))return;let i=Di.width=Di.clientWidth*Math.min(2,Li),e=Di.height=Di.clientHeight*Math.min(2,Li),t=we==="tour"||we==="movendo"||we==="entrando"?Ae.andar:we==="livre"?te.andar:en;Pt=t.startsWith("ss")?KS:qg;let n=Math.min(i/(Pt.x1-Pt.x0),e/(Pt.z1-Pt.z0))*.94,s=(i-n*(Pt.x1-Pt.x0))/2,r=(e-n*(Pt.z1-Pt.z0))/2,o=u=>s+(u-Pt.x0)*n,a=u=>r+(Pt.z1-u)*n;Ct.clearRect(0,0,i,e),Ct.lineWidth=Math.max(1,n*.05),Ct.strokeStyle="rgba(30,34,38,.55)",Ct.fillStyle="rgba(255,255,255,.55)";let l=zr.rooms[t]||[];l.length||Ct.strokeRect(o(14.45),a(17.2),(32.7-14.45)*n,(17.2-.21)*n);for(let u of l)u.contains&&u.contains.length&&u.area>40||(Ct.fillRect(o(u.x0),a(u.z1),(u.x1-u.x0)*n,(u.z1-u.z0)*n),Ct.strokeRect(o(u.x0),a(u.z1),(u.x1-u.x0)*n,(u.z1-u.z0)*n));if((nn[t]||[]).forEach((u,h)=>{Ct.beginPath(),Ct.arc(o(u.pos[0]),a(-u.pos[1]),n*.32,0,7),Ct.fillStyle=h===Ae.i&&t===Ae.andar?"#c8873e":"#1e2226",Ct.fill()}),we!=="capa"&&we!=="maquete"){let u=o(Le.position.x),h=a(-Le.position.z),d=Le.rotation.y;Ct.beginPath(),Ct.moveTo(u,h),Ct.arc(u,h,n*1.6,-Math.PI/2-d-.45,-Math.PI/2-d+.45),Ct.closePath(),Ct.fillStyle="rgba(200,135,62,.35)",Ct.fill(),Ct.beginPath(),Ct.arc(u,h,n*.28,0,7),Ct.fillStyle="#c8873e",Ct.fill()}}Di.addEventListener("click",i=>{if(we!=="tour")return;let e=Di.getBoundingClientRect(),t=Di.width,n=Di.height,s=t/e.width,r=Math.min(t/(Pt.x1-Pt.x0),n/(Pt.z1-Pt.z0))*.94,o=(t-r*(Pt.x1-Pt.x0))/2,a=(n-r*(Pt.z1-Pt.z0))/2,l=(i.clientX-e.left)*s,c=(i.clientY-e.top)*s;(nn[Ae.andar]||[]).forEach((h,d)=>{Math.hypot(o+(h.pos[0]-Pt.x0)*r-l,a+(Pt.z1+h.pos[1])*r-c)<r*.9&&Mc(d)})});Ye("btnProx").addEventListener("click",i=>{i.preventDefault(),Sc()});Ye("btnAnt").addEventListener("click",i=>{i.preventDefault(),bc()});Ye("btnSair").addEventListener("click",i=>{i.preventDefault(),Tc()});Ye("btnEntrar").addEventListener("click",i=>{i.preventDefault(),vc()});Ye("btnExplorar").addEventListener("click",i=>{i.preventDefault(),fs("terreo")});Ye("btnCapaPav").addEventListener("click",i=>{i.preventDefault(),fs(en)});Ye("btnVoltarCapa").addEventListener("click",i=>{i.preventDefault(),ZS()});Ye("btnLivre").addEventListener("click",i=>{i.preventDefault(),we==="livre"?Hd():we==="tour"?Xg():kd(en),i.currentTarget.blur()});Ye("btnLivreVoltar").addEventListener("click",i=>{i.preventDefault(),Hd()});Ye("btnMapa").addEventListener("click",i=>{i.preventDefault(),$r.classList.toggle("mapaOn"),Qr()});Ye("btnTela").addEventListener("click",i=>{i.preventDefault();let e=document;e.fullscreenElement?e.exitFullscreen&&e.exitFullscreen():e.documentElement.requestFullscreen&&e.documentElement.requestFullscreen().catch(()=>{})});document.querySelectorAll("[data-nivel]").forEach(i=>i.addEventListener("click",e=>{e.preventDefault();let t=i.dataset.nivel;we==="capa"||we==="maquete"?fs(t):we==="tour"&&Bd(t,0)}));document.querySelectorAll("[data-menu]").forEach(i=>i.addEventListener("click",e=>{e.preventDefault();let t=i.dataset.menu;t==="ambientes"?we==="capa"&&(fs("terreo",!0),vc()):t==="pavimentos"?fs(en):t==="planta"?($r.classList.toggle("mapaOn"),Qr()):t==="livre"&&kd(en)}));var Rg=0;addEventListener("keydown",i=>{if(we==="tour")/^(ArrowRight|PageDown|Space)$/.test(i.code)?(i.preventDefault(),Sc()):/^(ArrowLeft|PageUp)$/.test(i.code)?(i.preventDefault(),bc()):i.code==="Escape"&&Tc();else if(we==="maquete"){let e=oc.indexOf(en);i.code==="ArrowUp"&&e<3?fs(oc[e+1]):i.code==="ArrowDown"&&e>0?fs(oc[e-1]):i.code==="Enter"&&vc()}});addEventListener("wheel",i=>{let e=performance.now();we==="tour"&&Math.abs(i.deltaY)>25&&e-Rg>1200?(Rg=e,i.deltaY>0?Sc():bc()):we==="maquete"&&(Sn.vel+=i.deltaY*4e-4)},{passive:!0});var zn=null;ri.addEventListener("pointerdown",i=>{if(we==="maquete"||we==="tour"){zn={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now()};try{ri.setPointerCapture(i.pointerId)}catch(e){}}});ri.addEventListener("pointermove",i=>{if(!zn||zn.id!==i.pointerId)return;let e=i.clientX-zn.x,t=i.clientY-zn.y,n=Math.max(1,performance.now()-zn.t);zn.x=i.clientX,zn.y=i.clientY,zn.t=performance.now(),we==="maquete"?(Sn.az+=e*.005,Sn.vel=e*.005/(n/1e3)*.5,Sn.el=Math.max(.45,Math.min(1.25,Sn.el+t*.003))):we==="tour"&&(Ae.uYaw+=e*.004,Ae.uPitch=Math.max(-.6,Math.min(.5,Ae.uPitch+t*.003)))});var Yg=i=>{zn&&zn.id===i.pointerId&&(zn=null)};ri.addEventListener("pointerup",Yg);ri.addEventListener("pointercancel",Yg);var Zg={ss2:"garagem-ss2",ss1:"garagem-ss1",terreo:"recepcao",pav2:"hall-pav2"},Cg=.3,te={yaw:0,pitch:0,pes:ii.terreo,andar:"terreo",vel:0,vf:0,vs:0,alvo:null},Zr=null,Vd=null,Gs=!1,Zn=new Po,Gd=new w,fc=new w,Bs=new w;function jS(i){for(;i;){if(!i.visible)return!1;i=i.parent}return!0}function Ac(){let i=[],e=t=>{if(!t.isMesh||!jS(t))return;let n=t.geometry;n.boundsTree||n.computeBoundsTree(),i.push(t)};uc&&uc.traverse(t=>{t.isMesh&&!(t.userData&&t.userData.kind==="label")&&e(t)}),Vd=i.slice();for(let t of Bg)t.traverse(n=>{n.isMesh&&n.userData.colide&&e(n)});return Zr=i,Gs=!0,i.length}function Wd(i){let e="terreo",t=1e9;for(let n of oc){let s=Math.abs(un[n].y-i);s<t&&(t=s,e=n)}return e}function JS(i,e,t,n,s,r){if(r<1e-6)return!1;fc.set(n,0,s).normalize(),Zn.near=.02,Zn.far=r+Cg;for(let o of[e+.3,e+.9,e+1.5]){Zn.set(Gd.set(i,o,t),fc);let a=Zn.intersectObjects(Zr,!1);for(let l of a)if(!(l.face&&(Bs.copy(l.face.normal).transformDirection(l.object.matrixWorld),Math.abs(Bs.y)>.55))&&l.distance<r+Cg)return!0}return!1}function Cd(i,e,t){return Zn.near=0,Zn.far=oi+.15-.5,Zn.set(Gd.set(i,t+.5,e),fc.set(0,1,0)),Zn.intersectObjects(Zr,!1).length>0}window.__qaTetoBaixo=(i,e,t)=>Cd(i,e,t!=null?t:te.pes);function $S(i,e,t){Zn.near=0,Zn.far=1.2,Zn.set(Gd.set(i,t+.45,e),fc.set(0,-1,0));let n=Zn.intersectObjects(Vd,!1);for(let s of n)if(!(s.face&&(Bs.copy(s.face.normal).transformDirection(s.object.matrixWorld),Math.abs(Bs.y)<.5)))return s.point.y;return null}var Pn=new Set,Lt={fwd:0,strafe:0};addEventListener("keydown",i=>{we==="livre"&&/^(KeyW|KeyA|KeyS|KeyD|Arrow(Up|Down|Left|Right)|ShiftLeft|ShiftRight)$/.test(i.code)&&(Pn.add(i.code),i.preventDefault())});addEventListener("keyup",i=>Pn.delete(i.code));addEventListener("blur",()=>Pn.clear());var Kg=0,nc=.22,QS={terreo:Wh.pieces,pav2:Xh.pieces,ss1:qh.pieces,ss2:Yh.pieces},jg={};for(let[i,e]of Object.entries(QS))jg[i]=(e||[]).filter(t=>t.collide&&t.kind!=="escada"&&t.kind!=="elevador"&&t.x1-t.x0>.05);function Pd(i,e,t){let n=jg[t];if(!n||!ks[t]||ks[t].erro)return!1;let s=-e;for(let r of n)if(i>r.x0-nc&&i<r.x1+nc&&s>r.z0-nc&&s<r.z1+nc)return!0;return!1}window.__qaDentroMovel=(i,e,t)=>Pd(i,e,t||te.andar);function Xd(i){let e=Lt.fwd,t=Lt.strafe;(Pn.has("KeyW")||Pn.has("ArrowUp"))&&(e+=1),(Pn.has("KeyS")||Pn.has("ArrowDown"))&&(e-=1),(Pn.has("KeyD")||Pn.has("ArrowRight"))&&(t+=1),(Pn.has("KeyA")||Pn.has("ArrowLeft"))&&(t-=1);let n=Pn.has("ShiftLeft")||Pn.has("ShiftRight");if(te.alvo)if(e||t)pc();else{let a=Le.position,l=te.alvo.x-a.x,c=te.alvo.z-a.z,u=Math.hypot(l,c),h=Math.atan2(-l,-c);te.yaw=$o(te.yaw,h,Math.min(1,i*4));let d=Math.cos(((h-te.yaw+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI);u<.22||performance.now()-te.alvo.ult>700?pc():e=Math.max(0,d)*Math.min(1,u/.8+.25)}let s=Math.hypot(e,t);s>1&&(e/=s,t/=s);let r=Math.min(1,Math.min(i,.05)*9);if(te.vf+=(e-te.vf)*r,te.vs+=(t-te.vs)*r,Math.abs(te.vf)<.002&&!e&&(te.vf=0),Math.abs(te.vs)<.002&&!t&&(te.vs=0),e=te.vf,t=te.vs,(e||t)&&Gs){let a=(n?3.2:1.6)*Math.min(i,.05),l=-Math.sin(te.yaw),c=-Math.cos(te.yaw),u=Math.cos(te.yaw),h=-Math.sin(te.yaw),d=(l*e+u*t)*a,f=(c*e+h*t)*a,g=Le.position,x=(m,p)=>{let v=Math.hypot(m,p);if(v<1e-6||JS(g.x,te.pes,g.z,m,p,v)||Pd(g.x+m,g.z+p,te.andar)&&!Pd(g.x,g.z,te.andar))return!1;let _=$S(g.x+m,g.z+p,te.pes);return _===null||_-te.pes>.42||te.pes-_>.6||Cd(g.x+m,g.z+p,_)&&!Cd(g.x,g.z,te.pes)?!1:(g.x+=m,g.z+=p,te.pes=_,te.alvo&&(te.alvo.ult=performance.now()),!0)};x(d,f)||(Kg++,x(d,0)||x(0,f))}let o=Wd(te.pes);o!==te.andar&&(te.andar=o,qd(),kg()),Qo()}function Qo(){Le.position.y=te.pes+oi,Le.rotation.order="YXZ",Le.rotation.set(te.pitch,te.yaw,0)}var Fn=null;ri.addEventListener("pointerdown",i=>{if(we==="livre"){Fn={id:i.pointerId,x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,t0:performance.now()};try{ri.setPointerCapture(i.pointerId)}catch(e){}}});ri.addEventListener("pointermove",i=>{if(we!=="livre"||!Fn||Fn.id!==i.pointerId)return;let e=i.pointerType==="touch"?.0045:.0032;te.yaw-=(i.clientX-Fn.x)*e,te.pitch=Math.max(-1.1,Math.min(1.1,te.pitch-(i.clientY-Fn.y)*e)),Fn.x=i.clientX,Fn.y=i.clientY});var Jg=i=>{if(!Fn||Fn.id!==i.pointerId)return;let e=Math.hypot(i.clientX-Fn.x0,i.clientY-Fn.y0)<7&&performance.now()-Fn.t0<350;Fn=null,e&&i.type==="pointerup"&&we==="livre"&&$g(i.clientX,i.clientY)},Vs=new lt(new sl(.16,.22,40),new En({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}));Vs.rotation.x=-Math.PI/2;Vs.visible=!1;Vs.renderOrder=5;tn.add(Vs);var Td=new Po,Pg=new he;function pc(){te.alvo=null,Vs.visible=!1}function $g(i,e){Gs||Ac(),Pg.set(i/innerWidth*2-1,-(e/innerHeight)*2+1),Le.updateMatrixWorld(),Td.setFromCamera(Pg,Le),Td.far=14;let t=Td.intersectObjects(Zr,!1)[0];return!t||!t.face?"sem alvo":(Bs.copy(t.face.normal).transformDirection(t.object.matrixWorld),Bs.y<.7||Math.abs(t.point.y-te.pes)>.45||Vd.indexOf(t.object)<0?"n\xE3o \xE9 piso: "+(t.object.name||t.object.parent&&t.object.parent.name)+" ny="+Bs.y.toFixed(2)+" y="+t.point.y.toFixed(2):(te.alvo={x:t.point.x,z:t.point.z,ult:performance.now()},Vs.position.set(t.point.x,t.point.y+.02,t.point.z),Vs.visible=!0,!0))}window.__qaClique=(i,e)=>$g(i,e);window.__qaAndarAte=(i,e)=>{Gs||Ac(),te.alvo={x:i,z:e,ult:performance.now()};for(let t=0;t<400&&te.alvo;t++)Xd(1/30);return Object.assign(window.__qaLivre(),{chegou:!te.alvo})};ri.addEventListener("pointerup",Jg);ri.addEventListener("pointercancel",Jg);(()=>{let i=Ye("joyBase"),e=Ye("joyKnob"),t=null,n=(r,o)=>{let a=i.getBoundingClientRect(),l=a.width/2,c=r-(a.left+l),u=o-(a.top+l),h=Math.hypot(c,u);h>l&&(c*=l/h,u*=l/h),e.style.transform=`translate(calc(-50% + ${c}px), calc(-50% + ${u}px))`,Lt.strafe=c/l,Lt.fwd=-u/l,Math.abs(Lt.fwd)<.12&&(Lt.fwd=0),Math.abs(Lt.strafe)<.12&&(Lt.strafe=0)},s=()=>{t=null,Lt.fwd=Lt.strafe=0,e.style.transform="translate(-50%, -50%)"};i.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),t=r.pointerId;try{i.setPointerCapture(t)}catch(o){}n(r.clientX,r.clientY)}),i.addEventListener("pointermove",r=>{t===r.pointerId&&(r.preventDefault(),n(r.clientX,r.clientY))}),i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s)})();Lg&&$r.classList.add("toque");var Os=Ye("locais");function eb(){Os.innerHTML="";let i=document.createElement("option");i.value="",i.textContent="Ir para\u2026",Os.appendChild(i);for(let e of Ir.places){if(e.floor!==te.andar||e.mode==="outside"&&te.andar!=="terreo")continue;let t=document.createElement("option");t.value=e.id,t.textContent=e.name,Os.appendChild(t)}}Os.addEventListener("change",()=>{let i=Ir.places.find(e=>e.id===Os.value);i&&Ec(i),Os.value="",Os.blur()});function qd(){document.querySelectorAll("#livre [data-pav]").forEach(i=>i.classList.toggle("on",i.dataset.pav===te.andar)),eb()}document.querySelectorAll("#livre [data-pav]").forEach(i=>i.addEventListener("click",e=>{e.preventDefault();let t=Ir.places.find(n=>n.id===Zg[i.dataset.pav]);t&&Ec(t),i.blur()}));function Ec(i,e){let t=()=>{Le.position.set(i.x,i.y+oi,i.z),te.pes=i.y,te.andar=i.floor,pc(),te.vf=te.vs=0,te.yaw=Math.atan2(-(i.look[0]-i.x),-(i.look[1]-i.z)),te.pitch=i.pitch||0,qd(),kg(),Qo(),wc(!0)};if(e||mc()){t();return}jn(!0,200),setTimeout(()=>{t(),jn(!1,200)},210)}function wc(i){let e=Le.position.x,t=-Le.position.z,n=un[te.andar].nome,s="Modo livre",r=(zr.rooms[te.andar]||[]).filter(o=>e>=o.x0&&e<=o.x1&&t>=o.z0&&t<=o.z1).sort((o,a)=>o.area-a.area);if(r.length){n=r[0].name,/^(ESPERA SUL|ESPERA NORTE|RECEPÇÃO \/ ESPERA)$/.test(n)&&(n=t<4.16?"ESPERA":e<19.7?"RECEP\xC7\xC3O":"ESPERA");let o=(nn[te.andar]||[]).find(a=>a.rotulo===r[0].name&&!/ESPERA|RECEPÇÃO/.test(a.rotulo));o&&(n=o.nome),s=un[te.andar].nome+" \xB7 modo livre"}else(te.andar==="ss1"||te.andar==="ss2")&&(s="Garagem \xB7 modo livre");(i||Rd.textContent!==n)&&(Rd.textContent=n,GS.textContent=s)}window.__qaLivre=()=>({modo:we,andar:te.andar,pes:+te.pes.toFixed(3),pos:Le.position.toArray().map(i=>+i.toFixed(3)),yaw:+te.yaw.toFixed(3),colisoes:Kg,malhasColisao:Zr?Zr.length:0,nome:Rd.textContent,alvo:te.alvo?[+te.alvo.x.toFixed(2),+te.alvo.z.toFixed(2)]:null});window.__qaPitch=i=>(te.pitch=i,Qo(),!0);window.__qaEntrarLivre=()=>(Xg(),window.__qaLivre());window.__qaSairLivre=()=>Hd();window.__qaIrPara=i=>{let e=Ir.places.find(t=>t.id===i);return e&&Ec(e,!0),window.__qaLivre()};window.__qaTeleporte=(i,e,t)=>(Le.position.set(i,e+oi,t),te.pes=e,te.andar=Wd(e),Qo(),window.__qaLivre());window.__qaPassos=(i,e,t)=>{let n=Lt.fwd,s=Lt.strafe;Lt.fwd=e,Lt.strafe=t||0;for(let r=0;r<i;r++)Xd(1/30);return Lt.fwd=n,Lt.strafe=s,wc(),window.__qaLivre()};window.__qaJoy=(i,e)=>(Lt.fwd=i||0,Lt.strafe=e||0,!0);window.__qaYaw=i=>(te.yaw=i,!0);function Yd(){if(Le.aspect=innerWidth/innerHeight,Le.updateProjectionMatrix(),gt.setSize(innerWidth,innerHeight,!1),Kt&&(Kt.setPixelRatio(gt.getPixelRatio()),Kt.setSize(innerWidth,innerHeight)),we==="capa"){let i=Nd(),e=ps(i.pos,i.tgt);si(i.pos,e.yaw,e.pitch,i.fov)}Qr()}addEventListener("resize",Yd);var Zd=0,Ad=0,Ed=performance.now(),zg=performance.now(),wd=0,Ig=0;function tb(){!bS||document.hidden||(Zd<38&&hs<us.length-1?++wd>=2&&(hs++,wd=0,Ug()):wd=0)}function Qg(i){requestAnimationFrame(Qg);let e=Math.min(.25,(i-zg)/1e3)||.016;if(zg=i,Hs&&Le.position.distanceToSquared(Vg)>2.25&&Ui(Hs,!0),Ad++,i-Ed>=1e3&&(Zd=Math.round(Ad*1e3/(i-Ed)),Ad=0,Ed=i,tb()),Qt){let n=Math.min(1,(i-Qt.t0)/Qt.dur),s=kS(n),r=Qt.olhar(s);if(si(Qt.pos(s),r.yaw,r.pitch,Qt.fov(s)),Qt.corte&&ds(Qt.corte(s)),n>=1){let o=Qt.fim;Qt=null,o&&o()}}else if(we==="maquete"){zn||(Sn.az+=Sn.vel*e,Sn.vel+=(.05-Sn.vel)*Math.min(1,e*1.2));let n=gc(en),s=ps(n.pos,n.alvo);si(n.pos,s.yaw,s.pitch,n.fov)}else if(we==="tour"){let n=nn[Ae.andar][Ae.i],s=(i-Ae.tRep)/1e3,r=mc()?0:.34*Math.sin(s*2*Math.PI/18)*cn(0,3,s);zn||(Ae.uYaw*=Math.exp(-e*.25),Ae.uPitch*=Math.exp(-e*.6)),si(Le.position,n.yaw+r+Ae.uYaw,n.pitch+Ae.uPitch,Jr())}else we==="livre"&&(Xd(e),wc());let t=we==="tour"||we==="movendo"||we==="livre"||we==="entrando"&&Le.position.x>dc.x-.5||we==="saindo"&&Qt&&performance.now()-Qt.t0<900;cc.intensity+=((t?.6:0)-cc.intensity)*Math.min(1,e*4),$r.classList.contains("mapaOn")&&i-Ig>120&&(Ig=i,Qr()),Kt?Kt.render():gt.render(tn,Le)}window.__qaFps=()=>Zd;window.__qaTier=()=>({tier:hs,...us[hs],aniso:Jo,dpr:Li,mobile:cs,reduce:mc()});window.__qaEstado=()=>({modo:we,andar:en,tourAndar:Ae.andar,no:Ae.i,nome:Gg.textContent,cam:Le.position.toArray().map(i=>+i.toFixed(3)),fov:+Le.fov.toFixed(1),corte:+Dd.constant.toFixed(2),anim:!!Qt,interiores:ks,luzes:Hs});window.__qaCam=(i,e,t,n,s,r,o,a,l)=>{Qt=null,Kn("qa"),jr(l||null),ds(a||1e4),Kr("ouro"),l&&(Ni(l),Ui(l));let c=ps(new w(i,e,t),new w(n,s,r));return si(new w(i,e,t),c.yaw,c.pitch,o||50),gt.shadowMap.needsUpdate=!0,!0};window.__qaMaquete=i=>(fs(i||"terreo",!0),window.__qaEstado());window.__qaEntrarTour=()=>vc();window.__qaProximo=()=>Sc();window.__qaAnterior=()=>bc();window.__qaSair=()=>Tc();window.__qaNos=()=>Object.fromEntries(Object.entries(nn).map(([i,e])=>[i,e.map(t=>({id:t.id,nome:t.nome,area:t.area}))]));(async()=>{try{await Promise.all([DS(),NS()]),zS(),Ni("terreo")}catch(s){Dg("N\xE3o foi poss\xEDvel carregar o modelo 3D. "+(s&&s.message?s.message:""),s);return}let i=new Set;uc.traverse(s=>{let r=/vaga_(\d+)/.exec(s.name||"");r&&i.add(r[1])}),Ye("stVagas").textContent=i.size,Ye("stAmb").textContent=(zr.rooms.terreo||[]).length+(zr.rooms.pav2||[]).length,Yd();let e=Nd(),t=ps(e.pos,e.tgt);si(e.pos,t.yaw,t.pitch,e.fov),gt.shadowMap.needsUpdate=!0,Ug(),Kn("capa"),_c();let n=Ye("loading");n.style.opacity="0",setTimeout(()=>n.remove(),700),window.__qaReady=!0,requestAnimationFrame(Qg)})()});nb();})();
