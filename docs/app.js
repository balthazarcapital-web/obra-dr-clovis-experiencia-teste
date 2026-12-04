(()=>{var le=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var ex=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Nt(i,e,t){return Math.max(e,Math.min(t,i))}function rh(i,e){return(i%e+e)%e}function qx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Yx(i,e,t){return i!==e?(t-i)/(e-i):0}function uo(i,e,t){return(1-t)*i+t*e}function Zx(i,e,t,n){return uo(i,e,1-Math.exp(-t*n))}function Kx(i,e=1){return e-Math.abs(rh(i,e*2)-e)}function jx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Jx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function $x(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Qx(i,e){return i+Math.random()*(e-i)}function e_(i){return i*(.5-Math.random())}function t_(i){i!==void 0&&(Dd=i);let e=Dd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function n_(i){return i*lo}function i_(i){return i*gr}function vu(i){return(i&i-1)===0&&i!==0}function s_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ka(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function r_(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ai(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function it(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function tm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function o_(){let i=xo("canvas");return i.style.display="block",i}function ho(i){i in Nd||(Nd[i]=!0,console.warn(i))}function hr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Bl(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Hl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_s.fromArray(i,r);let a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),c=e.dot(_s),l=t.dot(_s),u=n.dot(_s);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function v_(i,e,t,n,s,r,o,a){let c;if(e.side===an?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===xn,a),c===null)return null;ya.copy(a),ya.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ya);return l<t.near||l>t.far?null:{distance:l,point:ya.clone(),object:i}}function va(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,er),i.getVertexPosition(c,tr),i.getVertexPosition(l,nr);let u=v_(i,e,t,n,er,tr,nr,_a);if(u){s&&(ma.fromBufferAttribute(s,a),ga.fromBufferAttribute(s,c),xa.fromBufferAttribute(s,l),u.uv=On.getInterpolation(_a,er,tr,nr,ma,ga,xa,new he)),r&&(ma.fromBufferAttribute(r,a),ga.fromBufferAttribute(r,c),xa.fromBufferAttribute(r,l),u.uv1=On.getInterpolation(_a,er,tr,nr,ma,ga,xa,new he),u.uv2=u.uv1),o&&(Zd.fromBufferAttribute(o,a),Kd.fromBufferAttribute(o,c),jd.fromBufferAttribute(o,l),u.normal=On.getInterpolation(_a,er,tr,nr,Zd,Kd,jd,new w),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new w,materialIndex:0};On.getNormal(er,tr,nr,h.normal),u.face=h}return u}function xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=xr(i[t]);for(let s in n)e[s]=n[s]}return e}function M_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function im(i){return i.getRenderTarget()===null?i.outputColorSpace:$e.workingColorSpace}function sm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function E_(i,e){let t=e.isWebGL2,n=new WeakMap;function s(l,u){let h=l.array,f=l.usage,d=h.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,h,f),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,u,h){let f=u.array,d=u._updateRange,g=u.updateRanges;if(i.bindBuffer(h,l),d.count===-1&&g.length===0&&i.bufferSubData(h,0,f),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];t?i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),u.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);u&&(i.deleteBuffer(u.buffer),n.delete(l))}function c(l,u){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);if(h===void 0)n.set(l,s(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,l,u),h.version=l.version}}return{get:o,remove:a,update:c}}function ov(i,e,t,n,s,r,o){let a=new ge(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(m,p){let y=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?t:e).get(_)),_===null?x(a,c):_&&_.isColor&&(x(_,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===mc)?(u===void 0&&(u=new ct(new ws(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:xr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=$e.getTransfer(_.colorSpace)!==rt,(h!==_||f!==_.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ct(new yo(2,2),new xt({name:"BackgroundMaterial",uniforms:xr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=$e.getTransfer(_.colorSpace)!==rt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,p){m.getRGB(Sa,im(i)),n.buffers.color.setClear(Sa.r,Sa.g,Sa.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(a,c)},render:g}}function av(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,u=!1;function h(P,N,H,Y,q){let W=!1;if(o){let Z=x(Y,H,N);l!==Z&&(l=Z,d(l.object)),W=p(P,Y,H,q),W&&y(P,Y,H,q)}else{let Z=N.wireframe===!0;(l.geometry!==Y.id||l.program!==H.id||l.wireframe!==Z)&&(l.geometry=Y.id,l.program=H.id,l.wireframe=Z,W=!0)}q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(W||u)&&(u=!1,L(P,N,H,Y),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(P){return n.isWebGL2?i.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?i.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function x(P,N,H){let Y=H.wireframe===!0,q=a[P.id];q===void 0&&(q={},a[P.id]=q);let W=q[N.id];W===void 0&&(W={},q[N.id]=W);let Z=W[Y];return Z===void 0&&(Z=m(f()),W[Y]=Z),Z}function m(P){let N=[],H=[],Y=[];for(let q=0;q<s;q++)N[q]=0,H[q]=0,Y[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:Y,object:P,attributes:{},index:null}}function p(P,N,H,Y){let q=l.attributes,W=N.attributes,Z=0,$=H.getAttributes();for(let re in $)if($[re].location>=0){let K=q[re],oe=W[re];if(oe===void 0&&(re==="instanceMatrix"&&P.instanceMatrix&&(oe=P.instanceMatrix),re==="instanceColor"&&P.instanceColor&&(oe=P.instanceColor)),K===void 0||K.attribute!==oe||oe&&K.data!==oe.data)return!0;Z++}return l.attributesNum!==Z||l.index!==Y}function y(P,N,H,Y){let q={},W=N.attributes,Z=0,$=H.getAttributes();for(let re in $)if($[re].location>=0){let K=W[re];K===void 0&&(re==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),re==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));let oe={};oe.attribute=K,K&&K.data&&(oe.data=K.data),q[re]=oe,Z++}l.attributes=q,l.attributesNum=Z,l.index=Y}function _(){let P=l.newAttributes;for(let N=0,H=P.length;N<H;N++)P[N]=0}function M(P){E(P,0)}function E(P,N){let H=l.newAttributes,Y=l.enabledAttributes,q=l.attributeDivisors;H[P]=1,Y[P]===0&&(i.enableVertexAttribArray(P),Y[P]=1),q[P]!==N&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,N),q[P]=N)}function T(){let P=l.newAttributes,N=l.enabledAttributes;for(let H=0,Y=N.length;H<Y;H++)N[H]!==P[H]&&(i.disableVertexAttribArray(H),N[H]=0)}function b(P,N,H,Y,q,W,Z){Z===!0?i.vertexAttribIPointer(P,N,H,q,W):i.vertexAttribPointer(P,N,H,Y,q,W)}function L(P,N,H,Y){if(n.isWebGL2===!1&&(P.isInstancedMesh||Y.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let q=Y.attributes,W=H.getAttributes(),Z=N.defaultAttributeValues;for(let $ in W){let re=W[$];if(re.location>=0){let X=q[$];if(X===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),X!==void 0){let K=X.normalized,oe=X.itemSize,ye=t.get(X);if(ye===void 0)continue;let pe=ye.buffer,Ee=ye.type,Re=ye.bytesPerElement,ve=n.isWebGL2===!0&&(Ee===i.INT||Ee===i.UNSIGNED_INT||X.gpuType===Wp);if(X.isInterleavedBufferAttribute){let Ze=X.data,F=Ze.stride,Dt=X.offset;if(Ze.isInstancedInterleavedBuffer){for(let Se=0;Se<re.locationSize;Se++)E(re.location+Se,Ze.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Ze.meshPerAttribute*Ze.count)}else for(let Se=0;Se<re.locationSize;Se++)M(re.location+Se);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let Se=0;Se<re.locationSize;Se++)b(re.location+Se,oe/re.locationSize,Ee,K,F*Re,(Dt+oe/re.locationSize*Se)*Re,ve)}else{if(X.isInstancedBufferAttribute){for(let Ze=0;Ze<re.locationSize;Ze++)E(re.location+Ze,X.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Ze=0;Ze<re.locationSize;Ze++)M(re.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let Ze=0;Ze<re.locationSize;Ze++)b(re.location+Ze,oe/re.locationSize,Ee,K,oe*Re,oe/re.locationSize*Ze*Re,ve)}}else if(Z!==void 0){let K=Z[$];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(re.location,K);break;case 3:i.vertexAttrib3fv(re.location,K);break;case 4:i.vertexAttrib4fv(re.location,K);break;default:i.vertexAttrib1fv(re.location,K)}}}}T()}function v(){D();for(let P in a){let N=a[P];for(let H in N){let Y=N[H];for(let q in Y)g(Y[q].object),delete Y[q];delete N[H]}delete a[P]}}function S(P){if(a[P.id]===void 0)return;let N=a[P.id];for(let H in N){let Y=N[H];for(let q in Y)g(Y[q].object),delete Y[q];delete N[H]}delete a[P.id]}function I(P){for(let N in a){let H=a[N];if(H[P.id]===void 0)continue;let Y=H[P.id];for(let q in Y)g(Y[q].object),delete Y[q];delete H[P.id]}}function D(){O(),u=!0,l!==c&&(l=c,d(l.object))}function O(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:D,resetDefaultState:O,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:M,disableUnusedAttributes:T}}function cv(i,e,t,n){let s=n.isWebGL2,r;function o(u){r=u}function a(u,h){i.drawArrays(r,u,h),t.update(h,r,1)}function c(u,h,f){if(f===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,u,h,f),t.update(h,r,f)}function l(u,h,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(u[g],h[g]);else{d.multiDrawArraysWEBGL(r,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function lv(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,M=o||e.has("OES_texture_float"),E=_&&M,T=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:M,floatVertexTextures:E,maxSamples:T}}function uv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new mn,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let y=r?0:n,_=y*4,M=p.clippingState||null;c.value=M,M=u(g,f,_,d);for(let E=0;E!==_;++E)M[E]=t[E];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,M=d;_!==x;++_,M+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function hv(i){let e=new WeakMap;function t(o,a){return a===po?o.mapping=dr:a===xu&&(o.mapping=pr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===po||a===xu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Tu(c.height/2);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function fv(i){let e=[],t=[],n=[],s=i,r=i-cr+1+Jd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-cr?c=Jd[o-i+cr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),_=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let T=0;T<d;T++){let b=T%3*2/3-1,L=T>2?0:-1,v=[b,L,0,b+2/3,L,0,b+2/3,L+1,0,b,L,0,b+2/3,L+1,0,b,L+1,0];y.set(v,x*g*T),_.set(f,m*g*T);let S=[T,T,T,T,T,T];M.set(S,p*g*T)}let E=new Xt;E.setAttribute("position",new mt(y,x)),E.setAttribute("uv",new mt(_,m)),E.setAttribute("faceIndex",new mt(M,p)),e.push(E),s>cr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ep(i,e,t){let n=new Wt(i,e,t);return n.texture.mapping=mc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ba(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function dv(i,e,t){let n=new Float32Array(bs),s=new w(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oh(),fragmentShader:`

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
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function tp(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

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
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function np(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function oh(){return`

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
	`}function pv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===po||c===xu,u=c===dr||c===pr;if(l||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new yr(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{let h=a.image;if(l&&h&&h.height>0||u&&h&&s(h)){t===null&&(t=new yr(i));let f=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function mv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gv(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function l(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,M=y.length;_<M;_+=3){let E=y[_+0],T=y[_+1],b=y[_+2];f.push(E,T,T,b,b,E)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,M=y.length/3-1;_<M;_+=3){let E=_+0,T=_+1,b=_+2;f.push(E,T,T,b,b,E)}}else return;let m=new(tm(f)?qa:Xa)(f,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function xv(i,e,t,n){let s=n.isWebGL2,r;function o(d){r=d}let a,c;function l(d){a=d.type,c=d.bytesPerElement}function u(d,g){i.drawElements(r,g,a,d*c),t.update(g,r,1)}function h(d,g,x){if(x===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,d*c,x),t.update(g,r,x)}function f(d,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(d[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,d,0,x);let p=0;for(let y=0;y<x;y++)p+=g[y];t.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function _v(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yv(i,e){return i[0]-e[0]}function vv(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Mv(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new at,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,u,h){let f=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=d!==void 0?d.length:0,x=r.get(u);if(x===void 0||x.count!==g){let P=function(){D.dispose(),r.delete(u),u.removeEventListener("dispose",P)};x!==void 0&&x.texture.dispose();let y=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,M=u.morphAttributes.color!==void 0,E=u.morphAttributes.position||[],T=u.morphAttributes.normal||[],b=u.morphAttributes.color||[],L=0;y===!0&&(L=1),_===!0&&(L=2),M===!0&&(L=3);let v=u.attributes.position.count*L,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let I=new Float32Array(v*S*4*g),D=new Ga(I,v,S,g);D.type=ci,D.needsUpdate=!0;let O=L*4;for(let N=0;N<g;N++){let H=E[N],Y=T[N],q=b[N],W=v*S*4*N;for(let Z=0;Z<H.count;Z++){let $=Z*O;y===!0&&(o.fromBufferAttribute(H,Z),I[W+$+0]=o.x,I[W+$+1]=o.y,I[W+$+2]=o.z,I[W+$+3]=0),_===!0&&(o.fromBufferAttribute(Y,Z),I[W+$+4]=o.x,I[W+$+5]=o.y,I[W+$+6]=o.z,I[W+$+7]=0),M===!0&&(o.fromBufferAttribute(q,Z),I[W+$+8]=o.x,I[W+$+9]=o.y,I[W+$+10]=o.z,I[W+$+11]=q.itemSize===4?o.w:1)}}x={count:g,texture:D,size:new he(v,S)},r.set(u,x),u.addEventListener("dispose",P)}let m=0;for(let y=0;y<f.length;y++)m+=f[y];let p=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",f),h.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,g=n[u.id];if(g===void 0||g.length!==d){g=[];for(let _=0;_<d;_++)g[_]=[_,0];n[u.id]=g}for(let _=0;_<d;_++){let M=g[_];M[0]=_,M[1]=f[_]}g.sort(vv);for(let _=0;_<8;_++)_<d&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(yv);let x=u.morphAttributes.position,m=u.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let M=a[_],E=M[0],T=M[1];E!==Number.MAX_SAFE_INTEGER&&T?(x&&u.getAttribute("morphTarget"+_)!==x[E]&&u.setAttribute("morphTarget"+_,x[E]),m&&u.getAttribute("morphNormal"+_)!==m[E]&&u.setAttribute("morphNormal"+_,m[E]),s[_]=T,p+=T):(x&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),m&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),s[_]=0)}let y=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function Sv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}function wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ip[s];if(r===void 0&&(r=new Float32Array(s),ip[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _c(i,e){let t=sp[e];t===void 0&&(t=new Int32Array(e),sp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function wv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;ap.set(n),i.uniformMatrix2fv(this.addr,!1,ap),Bt(t,n)}}function Rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;op.set(n),i.uniformMatrix3fv(this.addr,!1,op),Bt(t,n)}}function Cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;rp.set(n),i.uniformMatrix4fv(this.addr,!1,rp),Bt(t,n)}}function Pv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function Dv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?om:rm;t.setTexture2D(e||r,s)}function Bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cm,s)}function kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||lm,s)}function Hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||am,s)}function Vv(i){switch(i){case 5126:return bv;case 35664:return Tv;case 35665:return Av;case 35666:return Ev;case 35674:return wv;case 35675:return Rv;case 35676:return Cv;case 5124:case 35670:return Pv;case 35667:case 35671:return Iv;case 35668:case 35672:return Lv;case 35669:case 35673:return zv;case 5125:return Dv;case 36294:return Nv;case 36295:return Uv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Hv}}function Gv(i,e){i.uniform1fv(this.addr,e)}function Wv(i,e){let t=wr(e,this.size,2);i.uniform2fv(this.addr,t)}function Xv(i,e){let t=wr(e,this.size,3);i.uniform3fv(this.addr,t)}function qv(i,e){let t=wr(e,this.size,4);i.uniform4fv(this.addr,t)}function Yv(i,e){let t=wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zv(i,e){let t=wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kv(i,e){let t=wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jv(i,e){i.uniform1iv(this.addr,e)}function Jv(i,e){i.uniform2iv(this.addr,e)}function $v(i,e){i.uniform3iv(this.addr,e)}function Qv(i,e){i.uniform4iv(this.addr,e)}function eM(i,e){i.uniform1uiv(this.addr,e)}function tM(i,e){i.uniform2uiv(this.addr,e)}function nM(i,e){i.uniform3uiv(this.addr,e)}function iM(i,e){i.uniform4uiv(this.addr,e)}function sM(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||rm,r[o])}function rM(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cm,r[o])}function oM(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||lm,r[o])}function aM(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||am,r[o])}function cM(i){switch(i){case 5126:return Gv;case 35664:return Wv;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return Zv;case 35676:return Kv;case 5124:case 35670:return jv;case 35667:case 35671:return Jv;case 35668:case 35672:return $v;case 35669:case 35673:return Qv;case 5125:return eM;case 36294:return tM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return aM}}function cp(i,e){i.seq.push(e),i.map[e.id]=e}function lM(i,e,t){let n=i.name,s=n.length;for(su.lastIndex=0;;){let r=su.exec(n),o=su.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){cp(t,l===void 0?new Au(a,i,e):new Eu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new wu(a),cp(t,h)),t=h}}}function lp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function fM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function dM(i){let e=$e.getPrimaries($e.workingColorSpace),t=$e.getPrimaries(i),n;switch(e===t?n="":e===Ba&&t===Fa?n="LinearDisplayP3ToLinearSRGB":e===Fa&&t===Ba&&(n="LinearSRGBToLinearDisplayP3"),i){case wt:case xc:return[n,"LinearTransferOETF"];case ot:case sh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function up(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+fM(i.getShaderSource(e),o)}else return s}function pM(i,e){let t=dM(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function mM(i,e){let t;switch(e){case Ju:t="Linear";break;case $u:t="Reinhard";break;case Qu:t="OptimizedCineon";break;case Po:t="ACESFilmic";break;case eh:t="AgX";break;case Ax:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function gM(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(lr).join(`
`)}function xM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(lr).join(`
`)}function _M(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function lr(i){return i!==""}function hp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ru(i){return i.replace(vM,SM)}function SM(i,e){let t=Ve[e];if(t===void 0){let n=MM.get(e);if(n!==void 0)t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ru(t)}function dp(i){return i.replace(bM,TM)}function TM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pp(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function AM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ix?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function EM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case dr:case pr:e="ENVMAP_TYPE_CUBE";break;case mc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===pr&&(e="ENVMAP_MODE_REFRACTION"),e}function RM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vp:e="ENVMAP_BLENDING_MULTIPLY";break;case bx:e="ENVMAP_BLENDING_MIX";break;case Tx:e="ENVMAP_BLENDING_ADD";break}return e}function CM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function PM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=AM(t),l=EM(t),u=wM(t),h=RM(t),f=CM(t),d=t.isWebGL2?"":gM(t),g=xM(t),x=_M(r),m=s.createProgram(),p,y,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(lr).join(`
`),p.length>0&&(p+=`
`),y=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(lr).join(`
`),y.length>0&&(y+=`
`)):(p=[pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),y=[d,pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Wi?mM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,pM("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lr).join(`
`)),o=Ru(o),o=hp(o,t),o=fp(o,t),a=Ru(a),a=hp(a,t),a=fp(a,t),o=dp(o),a=dp(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let M=_+p+o,E=_+y+a,T=lp(s,s.VERTEX_SHADER,M),b=lp(s,s.FRAGMENT_SHADER,E);s.attachShader(m,T),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function L(D){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(m).trim(),P=s.getShaderInfoLog(T).trim(),N=s.getShaderInfoLog(b).trim(),H=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,T,b);else{let q=up(s,T,"vertex"),W=up(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+O+`
`+q+`
`+W)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(P===""||N==="")&&(Y=!1);Y&&(D.diagnostics={runnable:H,programLog:O,vertexShader:{log:P,prefix:p},fragmentShader:{log:N,prefix:y}})}s.deleteShader(T),s.deleteShader(b),v=new fr(s,m),S=yM(s,m)}let v;this.getUniforms=function(){return v===void 0&&L(this),v};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,uM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=b,this}function LM(i,e,t,n,s,r,o){let a=new _o,c=new Cu,l=[],u=s.isWebGL2,h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function m(v,S,I,D,O){let P=D.fog,N=O.geometry,H=v.isMeshStandardMaterial?D.environment:null,Y=(v.isMeshStandardMaterial?t:e).get(v.envMap||H),q=Y&&Y.mapping===mc?Y.image.height:null,W=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,$=Z!==void 0?Z.length:0,re=0;N.morphAttributes.position!==void 0&&(re=1),N.morphAttributes.normal!==void 0&&(re=2),N.morphAttributes.color!==void 0&&(re=3);let X,K,oe,ye;if(W){let un=oi[W];X=un.vertexShader,K=un.fragmentShader}else X=v.vertexShader,K=v.fragmentShader,c.update(v),oe=c.getVertexShaderID(v),ye=c.getFragmentShaderID(v);let pe=i.getRenderTarget(),Ee=O.isInstancedMesh===!0,Re=O.isBatchedMesh===!0,ve=!!v.map,Ze=!!v.matcap,F=!!Y,Dt=!!v.aoMap,Se=!!v.lightMap,Ie=!!v.bumpMap,xe=!!v.normalMap,st=!!v.displacementMap,Fe=!!v.emissiveMap,C=!!v.metalnessMap,A=!!v.roughnessMap,B=v.anisotropy>0,Q=v.clearcoat>0,J=v.iridescence>0,ee=v.sheen>0,_e=v.transmission>0,se=B&&!!v.anisotropyMap,fe=Q&&!!v.clearcoatMap,be=Q&&!!v.clearcoatNormalMap,De=Q&&!!v.clearcoatRoughnessMap,j=J&&!!v.iridescenceMap,Je=J&&!!v.iridescenceThicknessMap,Ge=ee&&!!v.sheenColorMap,Ne=ee&&!!v.sheenRoughnessMap,Te=!!v.specularMap,me=!!v.specularColorMap,Be=!!v.specularIntensityMap,je=_e&&!!v.transmissionMap,nt=_e&&!!v.thicknessMap,Oe=!!v.gradientMap,te=!!v.alphaMap,z=v.alphaTest>0,ae=!!v.alphaHash,ce=!!v.extensions,Le=!!N.attributes.uv1,Ce=!!N.attributes.uv2,ht=!!N.attributes.uv3,ft=Wi;return v.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(ft=i.toneMapping),{isWebGL2:u,shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:X,fragmentShader:K,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Re,instancing:Ee,instancingColor:Ee&&O.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:wt,map:ve,matcap:Ze,envMap:F,envMapMode:F&&Y.mapping,envMapCubeUVHeight:q,aoMap:Dt,lightMap:Se,bumpMap:Ie,normalMap:xe,displacementMap:f&&st,emissiveMap:Fe,normalMapObjectSpace:xe&&v.normalMapType===Fx,normalMapTangentSpace:xe&&v.normalMapType===ih,metalnessMap:C,roughnessMap:A,anisotropy:B,anisotropyMap:se,clearcoat:Q,clearcoatMap:fe,clearcoatNormalMap:be,clearcoatRoughnessMap:De,iridescence:J,iridescenceMap:j,iridescenceThicknessMap:Je,sheen:ee,sheenColorMap:Ge,sheenRoughnessMap:Ne,specularMap:Te,specularColorMap:me,specularIntensityMap:Be,transmission:_e,transmissionMap:je,thicknessMap:nt,gradientMap:Oe,opaque:v.transparent===!1&&v.blending===ur,alphaMap:te,alphaTest:z,alphaHash:ae,combine:v.combine,mapUv:ve&&x(v.map.channel),aoMapUv:Dt&&x(v.aoMap.channel),lightMapUv:Se&&x(v.lightMap.channel),bumpMapUv:Ie&&x(v.bumpMap.channel),normalMapUv:xe&&x(v.normalMap.channel),displacementMapUv:st&&x(v.displacementMap.channel),emissiveMapUv:Fe&&x(v.emissiveMap.channel),metalnessMapUv:C&&x(v.metalnessMap.channel),roughnessMapUv:A&&x(v.roughnessMap.channel),anisotropyMapUv:se&&x(v.anisotropyMap.channel),clearcoatMapUv:fe&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:be&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&x(v.sheenRoughnessMap.channel),specularMapUv:Te&&x(v.specularMap.channel),specularColorMapUv:me&&x(v.specularColorMap.channel),specularIntensityMapUv:Be&&x(v.specularIntensityMap.channel),transmissionMapUv:je&&x(v.transmissionMap.channel),thicknessMapUv:nt&&x(v.thicknessMap.channel),alphaMapUv:te&&x(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(xe||B),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:Le,vertexUv2s:Ce,vertexUv3s:ht,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(ve||te),fog:!!P,useFog:v.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:O.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:re,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,useLegacyLights:i._useLegacyLights,decodeVideoTexture:ve&&v.map.isVideoTexture===!0&&$e.getTransfer(v.map.colorSpace)===rt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nn,flipSided:v.side===an,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:ce&&v.extensions.derivatives===!0,extensionFragDepth:ce&&v.extensions.fragDepth===!0,extensionDrawBuffers:ce&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:ce&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ce&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function p(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(y(S,v),_(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function y(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function _(v,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function M(v){let S=g[v.type],I;if(S){let D=oi[S];I=Rn.clone(D.uniforms)}else I=v.uniforms;return I}function E(v,S){let I;for(let D=0,O=l.length;D<O;D++){let P=l[D];if(P.cacheKey===S){I=P,++I.usedTimes;break}}return I===void 0&&(I=new PM(i,S,v,r),l.push(I)),I}function T(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),v.destroy()}}function b(v){c.remove(v)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:E,releaseProgram:T,releaseShaderCache:b,programs:l,dispose:L}}function zM(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function DM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function mp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||DM),n.length>1&&n.sort(f||mp),s.length>1&&s.sort(f||mp)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function NM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new gp,i.set(n,[o])):s>=r.length?(o=new gp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function UM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new ge};break;case"SpotLight":t={position:new w,direction:new w,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new w,halfWidth:new w,halfHeight:new w};break}return i[e.id]=t,t}}}function OM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function BM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kM(i,e){let t=new UM,n=OM(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new w);let r=new w,o=new de,a=new de;function c(u,h){let f=0,d=0,g=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let x=0,m=0,p=0,y=0,_=0,M=0,E=0,T=0,b=0,L=0,v=0;u.sort(BM);let S=h===!0?Math.PI:1;for(let D=0,O=u.length;D<O;D++){let P=u[D],N=P.color,H=P.intensity,Y=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=N.r*H*S,d+=N.g*H*S,g+=N.b*H*S;else if(P.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(P.sh.coefficients[W],H);v++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity*S),P.castShadow){let Z=P.shadow,$=n.get(P);$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,s.directionalShadow[x]=$,s.directionalShadowMap[x]=q,s.directionalShadowMatrix[x]=P.shadow.matrix,M++}s.directional[x]=W,x++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(N).multiplyScalar(H*S),W.distance=Y,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,s.spot[p]=W;let Z=P.shadow;if(P.map&&(s.spotLightMap[b]=P.map,b++,Z.updateMatrices(P),P.castShadow&&L++),s.spotLightMatrix[p]=Z.matrix,P.castShadow){let $=n.get(P);$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,s.spotShadow[p]=$,s.spotShadowMap[p]=q,T++}p++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(N).multiplyScalar(H),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),s.rectArea[y]=W,y++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity*S),W.distance=P.distance,W.decay=P.decay,P.castShadow){let Z=P.shadow,$=n.get(P);$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,$.shadowCameraNear=Z.camera.near,$.shadowCameraFar=Z.camera.far,s.pointShadow[m]=$,s.pointShadowMap[m]=q,s.pointShadowMatrix[m]=P.shadow.matrix,E++}s.point[m]=W,m++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(H*S),W.groundColor.copy(P.groundColor).multiplyScalar(H*S),s.hemi[_]=W,_++}}y>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ie.LTC_FLOAT_1,s.rectAreaLTC2=ie.LTC_FLOAT_2):(s.rectAreaLTC1=ie.LTC_HALF_1,s.rectAreaLTC2=ie.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ie.LTC_FLOAT_1,s.rectAreaLTC2=ie.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ie.LTC_HALF_1,s.rectAreaLTC2=ie.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;let I=s.hash;(I.directionalLength!==x||I.pointLength!==m||I.spotLength!==p||I.rectAreaLength!==y||I.hemiLength!==_||I.numDirectionalShadows!==M||I.numPointShadows!==E||I.numSpotShadows!==T||I.numSpotMaps!==b||I.numLightProbes!==v)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=y,s.point.length=m,s.hemi.length=_,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=T+b-L,s.spotLightMap.length=b,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=v,I.directionalLength=x,I.pointLength=m,I.spotLength=p,I.rectAreaLength=y,I.hemiLength=_,I.numDirectionalShadows=M,I.numPointShadows=E,I.numSpotShadows=T,I.numSpotMaps=b,I.numLightProbes=v,s.version=FM++)}function l(u,h){let f=0,d=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let y=0,_=u.length;y<_;y++){let M=u[y];if(M.isDirectionalLight){let E=s.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(M.isSpotLight){let E=s.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let E=s.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),a.identity(),o.copy(M.matrixWorld),o.premultiply(p),a.extractRotation(o),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let E=s.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let E=s.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:s}}function xp(i,e){let t=new kM(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(h){n.push(h)}function a(h){s.push(h)}function c(h){t.setup(n,h)}function l(h){t.setupView(n,h)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function HM(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),c;return a===void 0?(c=new xp(i,e),t.set(r,[c])):o>=a.length?(c=new xp(i,e),a.push(c)):c=a[o],c}function s(){t=new WeakMap}return{get:n,dispose:s}}function WM(i,e,t){let n=new _r,s=new he,r=new he,o=new at,a=new Iu({depthPacking:Ox}),c=new Lu,l={},u=t.maxTextureSize,h={[xn]:an,[an]:xn,[Nn]:Nn},f=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:VM,fragmentShader:GM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Xt;g.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ct(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let p=this.type;this.render=function(T,b,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let v=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ot),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=p!==bi&&this.type===bi,P=p===bi&&this.type!==bi;for(let N=0,H=T.length;N<H;N++){let Y=T[N],q=Y.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let W=q.getFrameExtents();if(s.multiply(W),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,q.mapSize.y=r.y)),q.map===null||O===!0||P===!0){let $=this.type!==bi?{minFilter:bt,magFilter:bt}:{};q.map!==null&&q.map.dispose(),q.map=new Wt(s.x,s.y,$),q.map.texture.name=Y.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let Z=q.getViewportCount();for(let $=0;$<Z;$++){let re=q.getViewport($);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),D.viewport(o),q.updateMatrices(Y,$),n=q.getFrustum(),M(b,L,q.camera,Y,this.type)}q.isPointLightShadow!==!0&&this.type===bi&&y(q,L),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,S,I)};function y(T,b){let L=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Wt(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,L,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,L,d,x,null)}function _(T,b,L,v){let S=null,I=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)S=I;else if(S=L.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let D=S.uuid,O=b.uuid,P=l[D];P===void 0&&(P={},l[D]=P);let N=P[O];N===void 0&&(N=S.clone(),P[O]=N,b.addEventListener("dispose",E)),S=N}if(S.visible=b.visible,S.wireframe=b.wireframe,v===bi?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:h[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=i.properties.get(S);D.light=L}return S}function M(T,b,L,v,S){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===bi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let O=e.update(T),P=T.material;if(Array.isArray(P)){let N=O.groups;for(let H=0,Y=N.length;H<Y;H++){let q=N[H],W=P[q.materialIndex];if(W&&W.visible){let Z=_(T,W,v,S);T.onBeforeShadow(i,T,b,L,O,Z,q),i.renderBufferDirect(L,null,O,Z,T,q),T.onAfterShadow(i,T,b,L,O,Z,q)}}}else if(P.visible){let N=_(T,P,v,S);T.onBeforeShadow(i,T,b,L,O,N,null),i.renderBufferDirect(L,null,O,N,T,null),T.onAfterShadow(i,T,b,L,O,N,null)}}let D=T.children;for(let O=0,P=D.length;O<P;O++)M(D[O],b,L,v,S)}function E(T){T.target.removeEventListener("dispose",E);for(let L in l){let v=l[L],S=T.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}function XM(i,e,t){let n=t.isWebGL2;function s(){let z=!1,ae=new at,ce=null,Le=new at(0,0,0,0);return{setMask:function(Ce){ce!==Ce&&!z&&(i.colorMask(Ce,Ce,Ce,Ce),ce=Ce)},setLocked:function(Ce){z=Ce},setClear:function(Ce,ht,ft,kt,un){un===!0&&(Ce*=kt,ht*=kt,ft*=kt),ae.set(Ce,ht,ft,kt),Le.equals(ae)===!1&&(i.clearColor(Ce,ht,ft,kt),Le.copy(ae))},reset:function(){z=!1,ce=null,Le.set(-1,0,0,0)}}}function r(){let z=!1,ae=null,ce=null,Le=null;return{setTest:function(Ce){Ce?Re(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(Ce){ae!==Ce&&!z&&(i.depthMask(Ce),ae=Ce)},setFunc:function(Ce){if(ce!==Ce){switch(Ce){case gx:i.depthFunc(i.NEVER);break;case xx:i.depthFunc(i.ALWAYS);break;case _x:i.depthFunc(i.LESS);break;case Na:i.depthFunc(i.LEQUAL);break;case yx:i.depthFunc(i.EQUAL);break;case vx:i.depthFunc(i.GEQUAL);break;case Mx:i.depthFunc(i.GREATER);break;case Sx:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=Ce}},setLocked:function(Ce){z=Ce},setClear:function(Ce){Le!==Ce&&(i.clearDepth(Ce),Le=Ce)},reset:function(){z=!1,ae=null,ce=null,Le=null}}}function o(){let z=!1,ae=null,ce=null,Le=null,Ce=null,ht=null,ft=null,kt=null,un=null;return{setTest:function(dt){z||(dt?Re(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(dt){ae!==dt&&!z&&(i.stencilMask(dt),ae=dt)},setFunc:function(dt,hn,ri){(ce!==dt||Le!==hn||Ce!==ri)&&(i.stencilFunc(dt,hn,ri),ce=dt,Le=hn,Ce=ri)},setOp:function(dt,hn,ri){(ht!==dt||ft!==hn||kt!==ri)&&(i.stencilOp(dt,hn,ri),ht=dt,ft=hn,kt=ri)},setLocked:function(dt){z=dt},setClear:function(dt){un!==dt&&(i.clearStencil(dt),un=dt)},reset:function(){z=!1,ae=null,ce=null,Le=null,Ce=null,ht=null,ft=null,kt=null,un=null}}}let a=new s,c=new r,l=new o,u=new WeakMap,h=new WeakMap,f={},d={},g=new WeakMap,x=[],m=null,p=!1,y=null,_=null,M=null,E=null,T=null,b=null,L=null,v=new ge(0,0,0),S=0,I=!1,D=null,O=null,P=null,N=null,H=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,W=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=W>=1):Z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=W>=2);let $=null,re={},X=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),oe=new at().fromArray(X),ye=new at().fromArray(K);function pe(z,ae,ce,Le){let Ce=new Uint8Array(4),ht=i.createTexture();i.bindTexture(z,ht),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ft=0;ft<ce;ft++)n&&(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)?i.texImage3D(ae,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(ae+ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return ht}let Ee={};Ee[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ee[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Re(i.DEPTH_TEST),c.setFunc(Na),Fe(!1),C($f),Re(i.CULL_FACE),xe(Ot);function Re(z){f[z]!==!0&&(i.enable(z),f[z]=!0)}function ve(z){f[z]!==!1&&(i.disable(z),f[z]=!1)}function Ze(z,ae){return d[z]!==ae?(i.bindFramebuffer(z,ae),d[z]=ae,n&&(z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ae),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ae)),!0):!1}function F(z,ae){let ce=x,Le=!1;if(z)if(ce=g.get(ae),ce===void 0&&(ce=[],g.set(ae,ce)),z.isWebGLMultipleRenderTargets){let Ce=z.texture;if(ce.length!==Ce.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,ft=Ce.length;ht<ft;ht++)ce[ht]=i.COLOR_ATTACHMENT0+ht;ce.length=Ce.length,Le=!0}}else ce[0]!==i.COLOR_ATTACHMENT0&&(ce[0]=i.COLOR_ATTACHMENT0,Le=!0);else ce[0]!==i.BACK&&(ce[0]=i.BACK,Le=!0);Le&&(t.isWebGL2?i.drawBuffers(ce):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ce))}function Dt(z){return m!==z?(i.useProgram(z),m=z,!0):!1}let Se={[Vn]:i.FUNC_ADD,[sx]:i.FUNC_SUBTRACT,[rx]:i.FUNC_REVERSE_SUBTRACT};if(n)Se[td]=i.MIN,Se[nd]=i.MAX;else{let z=e.get("EXT_blend_minmax");z!==null&&(Se[td]=z.MIN_EXT,Se[nd]=z.MAX_EXT)}let Ie={[Er]:i.ZERO,[ox]:i.ONE,[ax]:i.SRC_COLOR,[mu]:i.SRC_ALPHA,[hx]:i.SRC_ALPHA_SATURATE,[pc]:i.DST_COLOR,[dc]:i.DST_ALPHA,[cx]:i.ONE_MINUS_SRC_COLOR,[gu]:i.ONE_MINUS_SRC_ALPHA,[ux]:i.ONE_MINUS_DST_COLOR,[lx]:i.ONE_MINUS_DST_ALPHA,[fx]:i.CONSTANT_COLOR,[dx]:i.ONE_MINUS_CONSTANT_COLOR,[px]:i.CONSTANT_ALPHA,[mx]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(z,ae,ce,Le,Ce,ht,ft,kt,un,dt){if(z===Ot){p===!0&&(ve(i.BLEND),p=!1);return}if(p===!1&&(Re(i.BLEND),p=!0),z!==ju){if(z!==y||dt!==I){if((_!==Vn||T!==Vn)&&(i.blendEquation(i.FUNC_ADD),_=Vn,T=Vn),dt)switch(z){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Da:i.blendFunc(i.ONE,i.ONE);break;case Qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Da:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,E=null,b=null,L=null,v.set(0,0,0),S=0,y=z,I=dt}return}Ce=Ce||ae,ht=ht||ce,ft=ft||Le,(ae!==_||Ce!==T)&&(i.blendEquationSeparate(Se[ae],Se[Ce]),_=ae,T=Ce),(ce!==M||Le!==E||ht!==b||ft!==L)&&(i.blendFuncSeparate(Ie[ce],Ie[Le],Ie[ht],Ie[ft]),M=ce,E=Le,b=ht,L=ft),(kt.equals(v)===!1||un!==S)&&(i.blendColor(kt.r,kt.g,kt.b,un),v.copy(kt),S=un),y=z,I=!1}function st(z,ae){z.side===Nn?ve(i.CULL_FACE):Re(i.CULL_FACE);let ce=z.side===an;ae&&(ce=!ce),Fe(ce),z.blending===ur&&z.transparent===!1?xe(Ot):xe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),c.setFunc(z.depthFunc),c.setTest(z.depthTest),c.setMask(z.depthWrite),a.setMask(z.colorWrite);let Le=z.stencilWrite;l.setTest(Le),Le&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),B(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(z){D!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),D=z)}function C(z){z!==tx?(Re(i.CULL_FACE),z!==O&&(z===$f?i.cullFace(i.BACK):z===nx?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),O=z}function A(z){z!==P&&(q&&i.lineWidth(z),P=z)}function B(z,ae,ce){z?(Re(i.POLYGON_OFFSET_FILL),(N!==ae||H!==ce)&&(i.polygonOffset(ae,ce),N=ae,H=ce)):ve(i.POLYGON_OFFSET_FILL)}function Q(z){z?Re(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function J(z){z===void 0&&(z=i.TEXTURE0+Y-1),$!==z&&(i.activeTexture(z),$=z)}function ee(z,ae,ce){ce===void 0&&($===null?ce=i.TEXTURE0+Y-1:ce=$);let Le=re[ce];Le===void 0&&(Le={type:void 0,texture:void 0},re[ce]=Le),(Le.type!==z||Le.texture!==ae)&&($!==ce&&(i.activeTexture(ce),$=ce),i.bindTexture(z,ae||Ee[z]),Le.type=z,Le.texture=ae)}function _e(){let z=re[$];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function se(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function be(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function De(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Je(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ge(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Be(z){oe.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),oe.copy(z))}function je(z){ye.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ye.copy(z))}function nt(z,ae){let ce=h.get(ae);ce===void 0&&(ce=new WeakMap,h.set(ae,ce));let Le=ce.get(z);Le===void 0&&(Le=i.getUniformBlockIndex(ae,z.name),ce.set(z,Le))}function Oe(z,ae){let Le=h.get(ae).get(z);u.get(ae)!==Le&&(i.uniformBlockBinding(ae,Le,z.__bindingPointIndex),u.set(ae,Le))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},$=null,re={},d={},g=new WeakMap,x=[],m=null,p=!1,y=null,_=null,M=null,E=null,T=null,b=null,L=null,v=new ge(0,0,0),S=0,I=!1,D=null,O=null,P=null,N=null,H=null,oe.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Re,disable:ve,bindFramebuffer:Ze,drawBuffers:F,useProgram:Dt,setBlending:xe,setMaterial:st,setFlipSided:Fe,setCullFace:C,setLineWidth:A,setPolygonOffset:B,setScissorTest:Q,activeTexture:J,bindTexture:ee,unbindTexture:_e,compressedTexImage2D:se,compressedTexImage3D:fe,texImage2D:Te,texImage3D:me,updateUBOMapping:nt,uniformBlockBinding:Oe,texStorage2D:Ge,texStorage3D:Ne,texSubImage2D:be,texSubImage3D:De,compressedTexSubImage2D:j,compressedTexSubImage3D:Je,scissor:Be,viewport:je,reset:te}}function qM(i,e,t,n,s,r,o){let a=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function g(C,A){return d?new OffscreenCanvas(C,A):xo("canvas")}function x(C,A,B,Q){let J=1;if((C.width>Q||C.height>Q)&&(J=Q/Math.max(C.width,C.height)),J<1||A===!0)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap){let ee=A?ka:Math.floor,_e=ee(J*C.width),se=ee(J*C.height);h===void 0&&(h=g(_e,se));let fe=B?g(_e,se):h;return fe.width=_e,fe.height=se,fe.getContext("2d").drawImage(C,0,0,_e,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+_e+"x"+se+")."),fe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function m(C){return vu(C.width)&&vu(C.height)}function p(C){return a?!1:C.wrapS!==Un||C.wrapT!==Un||C.minFilter!==bt&&C.minFilter!==pn}function y(C,A){return C.generateMipmaps&&A&&C.minFilter!==bt&&C.minFilter!==pn}function _(C){i.generateMipmap(C)}function M(C,A,B,Q,J=!1){if(a===!1)return A;if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee=A;if(A===i.RED&&(B===i.FLOAT&&(ee=i.R32F),B===i.HALF_FLOAT&&(ee=i.R16F),B===i.UNSIGNED_BYTE&&(ee=i.R8)),A===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(ee=i.R8UI),B===i.UNSIGNED_SHORT&&(ee=i.R16UI),B===i.UNSIGNED_INT&&(ee=i.R32UI),B===i.BYTE&&(ee=i.R8I),B===i.SHORT&&(ee=i.R16I),B===i.INT&&(ee=i.R32I)),A===i.RG&&(B===i.FLOAT&&(ee=i.RG32F),B===i.HALF_FLOAT&&(ee=i.RG16F),B===i.UNSIGNED_BYTE&&(ee=i.RG8)),A===i.RGBA){let _e=J?Oa:$e.getTransfer(Q);B===i.FLOAT&&(ee=i.RGBA32F),B===i.HALF_FLOAT&&(ee=i.RGBA16F),B===i.UNSIGNED_BYTE&&(ee=_e===rt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function E(C,A,B){return y(C,B)===!0||C.isFramebufferTexture&&C.minFilter!==bt&&C.minFilter!==pn?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function T(C){return C===bt||C===Ua||C===co?i.NEAREST:i.LINEAR}function b(C){let A=C.target;A.removeEventListener("dispose",b),v(A),A.isVideoTexture&&u.delete(A)}function L(C){let A=C.target;A.removeEventListener("dispose",L),I(A)}function v(C){let A=n.get(C);if(A.__webglInit===void 0)return;let B=C.source,Q=f.get(B);if(Q){let J=Q[A.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(C),Object.keys(Q).length===0&&f.delete(B)}n.remove(C)}function S(C){let A=n.get(C);i.deleteTexture(A.__webglTexture);let B=C.source,Q=f.get(B);delete Q[A.__cacheKey],o.memory.textures--}function I(C){let A=C.texture,B=n.get(C),Q=n.get(A);if(Q.__webglTexture!==void 0&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(B.__webglFramebuffer[J]))for(let ee=0;ee<B.__webglFramebuffer[J].length;ee++)i.deleteFramebuffer(B.__webglFramebuffer[J][ee]);else i.deleteFramebuffer(B.__webglFramebuffer[J]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[J])}else{if(Array.isArray(B.__webglFramebuffer))for(let J=0;J<B.__webglFramebuffer.length;J++)i.deleteFramebuffer(B.__webglFramebuffer[J]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let J=0;J<B.__webglColorRenderbuffer.length;J++)B.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[J]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let J=0,ee=A.length;J<ee;J++){let _e=n.get(A[J]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(A[J])}n.remove(A),n.remove(C)}let D=0;function O(){D=0}function P(){let C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function N(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function H(C,A){let B=n.get(C);if(C.isVideoTexture&&st(C),C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){let Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(B,C,A);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+A)}function Y(C,A){let B=n.get(C);if(C.version>0&&B.__version!==C.version){oe(B,C,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+A)}function q(C,A){let B=n.get(C);if(C.version>0&&B.__version!==C.version){oe(B,C,A);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+A)}function W(C,A){let B=n.get(C);if(C.version>0&&B.__version!==C.version){ye(B,C,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+A)}let Z={[_n]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},$={[bt]:i.NEAREST,[Ua]:i.NEAREST_MIPMAP_NEAREST,[co]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[th]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},re={[Bx]:i.NEVER,[Xx]:i.ALWAYS,[kx]:i.LESS,[Qp]:i.LEQUAL,[Hx]:i.EQUAL,[Wx]:i.GEQUAL,[Vx]:i.GREATER,[Gx]:i.NOTEQUAL};function X(C,A,B){if(B?(i.texParameteri(C,i.TEXTURE_WRAP_S,Z[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Z[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Z[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,$[A.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,$[A.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(A.wrapS!==Un||A.wrapT!==Un)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(C,i.TEXTURE_MAG_FILTER,T(A.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,T(A.minFilter)),A.minFilter!==bt&&A.minFilter!==pn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,re[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===bt||A.minFilter!==co&&A.minFilter!==Xi||A.type===ci&&e.has("OES_texture_float_linear")===!1||a===!1&&A.type===Tn&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(i.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function K(C,A){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",b));let Q=A.source,J=f.get(Q);J===void 0&&(J={},f.set(Q,J));let ee=N(A);if(ee!==C.__cacheKey){J[ee]===void 0&&(J[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),J[ee].usedTimes++;let _e=J[C.__cacheKey];_e!==void 0&&(J[C.__cacheKey].usedTimes--,_e.usedTimes===0&&S(A)),C.__cacheKey=ee,C.__webglTexture=J[ee].texture}return B}function oe(C,A,B){let Q=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Q=i.TEXTURE_3D);let J=K(C,A),ee=A.source;t.bindTexture(Q,C.__webglTexture,i.TEXTURE0+B);let _e=n.get(ee);if(ee.version!==_e.__version||J===!0){t.activeTexture(i.TEXTURE0+B);let se=$e.getPrimaries($e.workingColorSpace),fe=A.colorSpace===Gn?null:$e.getPrimaries(A.colorSpace),be=A.colorSpace===Gn||se===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let De=p(A)&&m(A.image)===!1,j=x(A.image,De,!1,s.maxTextureSize);j=Fe(A,j);let Je=m(j)||a,Ge=r.convert(A.format,A.colorSpace),Ne=r.convert(A.type),Te=M(A.internalFormat,Ge,Ne,A.colorSpace,A.isVideoTexture);X(Q,A,Je);let me,Be=A.mipmaps,je=a&&A.isVideoTexture!==!0&&Te!==jp,nt=_e.__version===void 0||J===!0,Oe=E(A,j,Je);if(A.isDepthTexture)Te=i.DEPTH_COMPONENT,a?A.type===ci?Te=i.DEPTH_COMPONENT32F:A.type===Vi?Te=i.DEPTH_COMPONENT24:A.type===Ti?Te=i.DEPTH24_STENCIL8:Te=i.DEPTH_COMPONENT16:A.type===ci&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Ts&&Te===i.DEPTH_COMPONENT&&A.type!==nh&&A.type!==Vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=Vi,Ne=r.convert(A.type)),A.format===qi&&Te===i.DEPTH_COMPONENT&&(Te=i.DEPTH_STENCIL,A.type!==Ti&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Ti,Ne=r.convert(A.type))),nt&&(je?t.texStorage2D(i.TEXTURE_2D,1,Te,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,Te,j.width,j.height,0,Ge,Ne,null));else if(A.isDataTexture)if(Be.length>0&&Je){je&&nt&&t.texStorage2D(i.TEXTURE_2D,Oe,Te,Be[0].width,Be[0].height);for(let te=0,z=Be.length;te<z;te++)me=Be[te],je?t.texSubImage2D(i.TEXTURE_2D,te,0,0,me.width,me.height,Ge,Ne,me.data):t.texImage2D(i.TEXTURE_2D,te,Te,me.width,me.height,0,Ge,Ne,me.data);A.generateMipmaps=!1}else je?(nt&&t.texStorage2D(i.TEXTURE_2D,Oe,Te,j.width,j.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,j.width,j.height,Ge,Ne,j.data)):t.texImage2D(i.TEXTURE_2D,0,Te,j.width,j.height,0,Ge,Ne,j.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){je&&nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,Te,Be[0].width,Be[0].height,j.depth);for(let te=0,z=Be.length;te<z;te++)me=Be[te],A.format!==gn?Ge!==null?je?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,me.width,me.height,j.depth,Ge,me.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Te,me.width,me.height,j.depth,0,me.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,me.width,me.height,j.depth,Ge,Ne,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Te,me.width,me.height,j.depth,0,Ge,Ne,me.data)}else{je&&nt&&t.texStorage2D(i.TEXTURE_2D,Oe,Te,Be[0].width,Be[0].height);for(let te=0,z=Be.length;te<z;te++)me=Be[te],A.format!==gn?Ge!==null?je?t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,me.width,me.height,Ge,me.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Te,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?t.texSubImage2D(i.TEXTURE_2D,te,0,0,me.width,me.height,Ge,Ne,me.data):t.texImage2D(i.TEXTURE_2D,te,Te,me.width,me.height,0,Ge,Ne,me.data)}else if(A.isDataArrayTexture)je?(nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,Te,j.width,j.height,j.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,Ge,Ne,j.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,j.width,j.height,j.depth,0,Ge,Ne,j.data);else if(A.isData3DTexture)je?(nt&&t.texStorage3D(i.TEXTURE_3D,Oe,Te,j.width,j.height,j.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,Ge,Ne,j.data)):t.texImage3D(i.TEXTURE_3D,0,Te,j.width,j.height,j.depth,0,Ge,Ne,j.data);else if(A.isFramebufferTexture){if(nt)if(je)t.texStorage2D(i.TEXTURE_2D,Oe,Te,j.width,j.height);else{let te=j.width,z=j.height;for(let ae=0;ae<Oe;ae++)t.texImage2D(i.TEXTURE_2D,ae,Te,te,z,0,Ge,Ne,null),te>>=1,z>>=1}}else if(Be.length>0&&Je){je&&nt&&t.texStorage2D(i.TEXTURE_2D,Oe,Te,Be[0].width,Be[0].height);for(let te=0,z=Be.length;te<z;te++)me=Be[te],je?t.texSubImage2D(i.TEXTURE_2D,te,0,0,Ge,Ne,me):t.texImage2D(i.TEXTURE_2D,te,Te,Ge,Ne,me);A.generateMipmaps=!1}else je?(nt&&t.texStorage2D(i.TEXTURE_2D,Oe,Te,j.width,j.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ge,Ne,j)):t.texImage2D(i.TEXTURE_2D,0,Te,Ge,Ne,j);y(A,Je)&&_(Q),_e.__version=ee.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function ye(C,A,B){if(A.image.length!==6)return;let Q=K(C,A),J=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);let ee=n.get(J);if(J.version!==ee.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);let _e=$e.getPrimaries($e.workingColorSpace),se=A.colorSpace===Gn?null:$e.getPrimaries(A.colorSpace),fe=A.colorSpace===Gn||_e===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let be=A.isCompressedTexture||A.image[0].isCompressedTexture,De=A.image[0]&&A.image[0].isDataTexture,j=[];for(let te=0;te<6;te++)!be&&!De?j[te]=x(A.image[te],!1,!0,s.maxCubemapSize):j[te]=De?A.image[te].image:A.image[te],j[te]=Fe(A,j[te]);let Je=j[0],Ge=m(Je)||a,Ne=r.convert(A.format,A.colorSpace),Te=r.convert(A.type),me=M(A.internalFormat,Ne,Te,A.colorSpace),Be=a&&A.isVideoTexture!==!0,je=ee.__version===void 0||Q===!0,nt=E(A,Je,Ge);X(i.TEXTURE_CUBE_MAP,A,Ge);let Oe;if(be){Be&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,me,Je.width,Je.height);for(let te=0;te<6;te++){Oe=j[te].mipmaps;for(let z=0;z<Oe.length;z++){let ae=Oe[z];A.format!==gn?Ne!==null?Be?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,z,0,0,ae.width,ae.height,Ne,ae.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,z,me,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,z,0,0,ae.width,ae.height,Ne,Te,ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,z,me,ae.width,ae.height,0,Ne,Te,ae.data)}}}else{Oe=A.mipmaps,Be&&je&&(Oe.length>0&&nt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,me,j[0].width,j[0].height));for(let te=0;te<6;te++)if(De){Be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,j[te].width,j[te].height,Ne,Te,j[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,me,j[te].width,j[te].height,0,Ne,Te,j[te].data);for(let z=0;z<Oe.length;z++){let ce=Oe[z].image[te].image;Be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,z+1,0,0,ce.width,ce.height,Ne,Te,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,z+1,me,ce.width,ce.height,0,Ne,Te,ce.data)}}else{Be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ne,Te,j[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,me,Ne,Te,j[te]);for(let z=0;z<Oe.length;z++){let ae=Oe[z];Be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,z+1,0,0,Ne,Te,ae.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,z+1,me,Ne,Te,ae.image[te])}}}y(A,Ge)&&_(i.TEXTURE_CUBE_MAP),ee.__version=J.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function pe(C,A,B,Q,J,ee){let _e=r.convert(B.format,B.colorSpace),se=r.convert(B.type),fe=M(B.internalFormat,_e,se,B.colorSpace);if(!n.get(A).__hasExternalTextures){let De=Math.max(1,A.width>>ee),j=Math.max(1,A.height>>ee);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,ee,fe,De,j,A.depth,0,_e,se,null):t.texImage2D(J,ee,fe,De,j,0,_e,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),xe(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,J,n.get(B).__webglTexture,0,Ie(A)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,J,n.get(B).__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(C,A,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer&&!A.stencilBuffer){let Q=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(B||xe(A)){let J=A.depthTexture;J&&J.isDepthTexture&&(J.type===ci?Q=i.DEPTH_COMPONENT32F:J.type===Vi&&(Q=i.DEPTH_COMPONENT24));let ee=Ie(A);xe(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,Q,A.width,A.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Q,A.width,A.height)}else i.renderbufferStorage(i.RENDERBUFFER,Q,A.width,A.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(A.depthBuffer&&A.stencilBuffer){let Q=Ie(A);B&&xe(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,i.DEPTH24_STENCIL8,A.width,A.height):xe(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,i.DEPTH24_STENCIL8,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{let Q=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let J=0;J<Q.length;J++){let ee=Q[J],_e=r.convert(ee.format,ee.colorSpace),se=r.convert(ee.type),fe=M(ee.internalFormat,_e,se,ee.colorSpace),be=Ie(A);B&&xe(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,fe,A.width,A.height):xe(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,fe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,fe,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(C,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);let Q=n.get(A.depthTexture).__webglTexture,J=Ie(A);if(A.depthTexture.format===Ts)xe(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(A.depthTexture.format===qi)xe(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function ve(C){let A=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Re(A.__webglFramebuffer,C)}else if(B){A.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Q]),A.__webglDepthbuffer[Q]=i.createRenderbuffer(),Ee(A.__webglDepthbuffer[Q],C,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=i.createRenderbuffer(),Ee(A.__webglDepthbuffer,C,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(C,A,B){let Q=n.get(C);A!==void 0&&pe(Q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ve(C)}function F(C){let A=C.texture,B=n.get(C),Q=n.get(A);C.addEventListener("dispose",L),C.isWebGLMultipleRenderTargets!==!0&&(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=A.version,o.memory.textures++);let J=C.isWebGLCubeRenderTarget===!0,ee=C.isWebGLMultipleRenderTargets===!0,_e=m(C)||a;if(J){B.__webglFramebuffer=[];for(let se=0;se<6;se++)if(a&&A.mipmaps&&A.mipmaps.length>0){B.__webglFramebuffer[se]=[];for(let fe=0;fe<A.mipmaps.length;fe++)B.__webglFramebuffer[se][fe]=i.createFramebuffer()}else B.__webglFramebuffer[se]=i.createFramebuffer()}else{if(a&&A.mipmaps&&A.mipmaps.length>0){B.__webglFramebuffer=[];for(let se=0;se<A.mipmaps.length;se++)B.__webglFramebuffer[se]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ee)if(s.drawBuffers){let se=C.texture;for(let fe=0,be=se.length;fe<be;fe++){let De=n.get(se[fe]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&xe(C)===!1){let se=ee?A:[A];B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let fe=0;fe<se.length;fe++){let be=se[fe];B.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[fe]);let De=r.convert(be.format,be.colorSpace),j=r.convert(be.type),Je=M(be.internalFormat,De,j,be.colorSpace,C.isXRRenderTarget===!0),Ge=Ie(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,Je,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,B.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),X(i.TEXTURE_CUBE_MAP,A,_e);for(let se=0;se<6;se++)if(a&&A.mipmaps&&A.mipmaps.length>0)for(let fe=0;fe<A.mipmaps.length;fe++)pe(B.__webglFramebuffer[se][fe],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,fe);else pe(B.__webglFramebuffer[se],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);y(A,_e)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ee){let se=C.texture;for(let fe=0,be=se.length;fe<be;fe++){let De=se[fe],j=n.get(De);t.bindTexture(i.TEXTURE_2D,j.__webglTexture),X(i.TEXTURE_2D,De,_e),pe(B.__webglFramebuffer,C,De,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),y(De,_e)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(se,Q.__webglTexture),X(se,A,_e),a&&A.mipmaps&&A.mipmaps.length>0)for(let fe=0;fe<A.mipmaps.length;fe++)pe(B.__webglFramebuffer[fe],C,A,i.COLOR_ATTACHMENT0,se,fe);else pe(B.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,se,0);y(A,_e)&&_(se),t.unbindTexture()}C.depthBuffer&&ve(C)}function Dt(C){let A=m(C)||a,B=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let Q=0,J=B.length;Q<J;Q++){let ee=B[Q];if(y(ee,A)){let _e=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,se=n.get(ee).__webglTexture;t.bindTexture(_e,se),_(_e),t.unbindTexture()}}}function Se(C){if(a&&C.samples>0&&xe(C)===!1){let A=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],B=C.width,Q=C.height,J=i.COLOR_BUFFER_BIT,ee=[],_e=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=n.get(C),fe=C.isWebGLMultipleRenderTargets===!0;if(fe)for(let be=0;be<A.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let be=0;be<A.length;be++){ee.push(i.COLOR_ATTACHMENT0+be),C.depthBuffer&&ee.push(_e);let De=se.__ignoreDepthValues!==void 0?se.__ignoreDepthValues:!1;if(De===!1&&(C.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),fe&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,se.__webglColorRenderbuffer[be]),De===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[_e]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_e])),fe){let j=n.get(A[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,j,0)}i.blitFramebuffer(0,0,B,Q,0,0,B,Q,J,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let be=0;be<A.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,se.__webglColorRenderbuffer[be]);let De=n.get(A[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,De,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}}function Ie(C){return Math.min(s.maxSamples,C.samples)}function xe(C){let A=n.get(C);return a&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function st(C){let A=o.render.frame;u.get(C)!==A&&(u.set(C,A),C.update())}function Fe(C,A){let B=C.colorSpace,Q=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===yu||B!==wt&&B!==Gn&&($e.getTransfer(B)===rt?a===!1?e.has("EXT_sRGB")===!0&&Q===gn?(C.format=yu,C.minFilter=pn,C.generateMipmaps=!1):A=Ha.sRGBToLinear(A):(Q!==gn||J!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),A}this.allocateTextureUnit=P,this.resetTextureUnits=O,this.setTexture2D=H,this.setTexture2DArray=Y,this.setTexture3D=q,this.setTextureCube=W,this.rebindTextures=Ze,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=xe}function YM(i,e,t){let n=t.isWebGL2;function s(r,o=Gn){let a,c=$e.getTransfer(o);if(r===ui)return i.UNSIGNED_BYTE;if(r===Xp)return i.UNSIGNED_SHORT_4_4_4_4;if(r===qp)return i.UNSIGNED_SHORT_5_5_5_1;if(r===wx)return i.BYTE;if(r===Rx)return i.SHORT;if(r===nh)return i.UNSIGNED_SHORT;if(r===Wp)return i.INT;if(r===Vi)return i.UNSIGNED_INT;if(r===ci)return i.FLOAT;if(r===Tn)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Cx)return i.ALPHA;if(r===gn)return i.RGBA;if(r===Px)return i.LUMINANCE;if(r===Ix)return i.LUMINANCE_ALPHA;if(r===Ts)return i.DEPTH_COMPONENT;if(r===qi)return i.DEPTH_STENCIL;if(r===yu)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Lx)return i.RED;if(r===Yp)return i.RED_INTEGER;if(r===zx)return i.RG;if(r===Zp)return i.RG_INTEGER;if(r===Kp)return i.RGBA_INTEGER;if(r===Il||r===Ll||r===zl||r===Dl)if(c===rt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Il)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ll)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===zl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Dl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Il)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ll)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===zl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Dl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===sd||r===rd||r===od||r===ad)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===sd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===rd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===od)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ad)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===jp)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===cd||r===ld)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===cd)return c===rt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===ld)return c===rt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ud||r===hd||r===fd||r===dd||r===pd||r===md||r===gd||r===xd||r===_d||r===yd||r===vd||r===Md||r===Sd||r===bd)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===ud)return c===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hd)return c===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===fd)return c===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===dd)return c===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===pd)return c===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===md)return c===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===gd)return c===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===xd)return c===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===_d)return c===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===yd)return c===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===vd)return c===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Md)return c===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Sd)return c===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===bd)return c===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Nl||r===Td||r===Ad)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Nl)return c===rt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Td)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ad)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Dx||r===Ed||r===wd||r===Rd)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Nl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ed)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===wd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Rd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ti?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}function KM(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,im(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,_,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*_,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jM(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,_){let M=_.program;n.uniformBlockBinding(y,M)}function l(y,_){let M=s[y.id];M===void 0&&(g(y),M=u(y),s[y.id]=M,y.addEventListener("dispose",m));let E=_.program;n.updateUBOMapping(y,E);let T=e.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function u(y){let _=h();y.__bindingPointIndex=_;let M=i.createBuffer(),E=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,M),M}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],M=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,b=M.length;T<b;T++){let L=Array.isArray(M[T])?M[T]:[M[T]];for(let v=0,S=L.length;v<S;v++){let I=L[v];if(d(I,T,v,E)===!0){let D=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],P=0;for(let N=0;N<O.length;N++){let H=O[N],Y=x(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,D+P,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,P),P+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,M,E){let T=y.value,b=_+"_"+M;if(E[b]===void 0)return typeof T=="number"||typeof T=="boolean"?E[b]=T:E[b]=T.clone(),!0;{let L=E[b];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return E[b]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(y){let _=y.uniforms,M=0,E=16;for(let b=0,L=_.length;b<L;b++){let v=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,I=v.length;S<I;S++){let D=v[S],O=Array.isArray(D.value)?D.value:[D.value];for(let P=0,N=O.length;P<N;P++){let H=O[P],Y=x(H),q=M%E;q!==0&&E-q<Y.boundary&&(M+=E-q),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=Y.storage}}}let T=M%E;return T>0&&(M+=E-T),y.__size=M,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}function eS(i,e){return i.z-e.z}function tS(i,e){return e.z-i.z}function iS(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,i.getComponent(r,o))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function Dp(i,e,t,n,s,r,o){let a=Ou.distanceSqToPoint(i);if(a<t){let c=new w;Ou.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}function ah(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function La(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function sS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rS(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Np(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function um(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function oS(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wi;case"vector":case"vector2":case"vector3":case"vector4":return Ri;case"color":return ac;case"quaternion":return hi;case"bool":case"boolean":return Ji;case"string":return $i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function aS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=oS(i.type);if(i.times===void 0){let t=[],n=[];um(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function Bp(){return(typeof performance=="undefined"?Date:performance).now()}function kp(i,e){return i.distance-e.distance}function Ku(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Ku(s[r],e,t,!0)}}var tx,$f,nx,fc,ix,bi,xn,an,Nn,Ot,ur,Da,Qf,ed,ju,Vn,sx,rx,td,nd,Er,ox,ax,cx,mu,gu,dc,lx,pc,ux,hx,fx,dx,px,mx,gx,xx,_x,Na,yx,vx,Mx,Sx,Vp,bx,Tx,Wi,Ju,$u,Qu,Po,Ax,eh,id,Ex,Gp,dr,pr,po,xu,mc,_n,Un,mo,bt,Ua,co,pn,th,Xi,ui,wx,Rx,nh,Wp,Vi,ci,Tn,Xp,qp,Ti,Cx,gn,Px,Ix,Ts,qi,Lx,Yp,zx,Zp,Kp,Il,Ll,zl,Dl,sd,rd,od,ad,jp,cd,ld,ud,hd,fd,dd,pd,md,gd,xd,_d,yd,vd,Md,Sd,bd,Nl,Td,Ad,Dx,Ed,wd,Rd,mr,Es,Ul,Cd,Pd,Id,Nx,Jp,gc,Io,$p,As,Ux,Ox,ih,Fx,Gn,ot,wt,sh,xc,Oa,rt,Fa,Ba,Ws,Ld,Bx,kx,Hx,Qp,Vx,Gx,Wx,Xx,_u,zd,yu,li,go,Yi,sn,Dd,lo,gr,em,he,qe,Ol,Nd,Ud,Od,na,a_,$e,Xs,Ha,c_,Va,l_,Kt,at,Mu,Wt,Ga,Su,ei,w,kl,Fd,et,xi,jn,ia,qs,Ys,Zs,Ui,Oi,xs,eo,sa,ra,_s,u_,to,Vl,Et,_i,Gl,oa,Fi,Wl,aa,Xl,Ai,de,Ks,Jn,h_,f_,Bi,ca,zn,Bd,kd,Wa,_o,d_,Hd,js,yi,la,no,p_,m_,Vd,Gd,Wd,g_,x_,yt,$n,vi,ql,Mi,Js,$s,Xd,Yl,Zl,Kl,ua,On,nm,ki,ha,ge,rn,__,An,En,It,fa,mt,Xa,qa,Gt,y_,Hn,Jl,Qs,Dn,io,Vt,Xt,qd,ys,da,Yd,er,tr,nr,$l,pa,ma,ga,xa,Zd,Kd,jd,_a,ya,ct,ws,Rn,S_,b_,xt,Ya,Ut,ir,sr,bu,Za,Tu,Ql,T_,A_,mn,vs,Ma,_r,yo,w_,R_,C_,P_,I_,L_,z_,D_,N_,U_,O_,F_,B_,k_,H_,V_,G_,W_,X_,q_,Y_,Z_,K_,j_,J_,$_,Q_,e1,t1,n1,i1,s1,r1,o1,a1,c1,l1,u1,h1,f1,d1,p1,m1,g1,x1,_1,y1,v1,M1,S1,b1,T1,A1,E1,w1,R1,C1,P1,I1,L1,z1,D1,N1,U1,O1,F1,B1,k1,H1,V1,G1,W1,X1,q1,Y1,Z1,K1,j1,J1,$1,Q1,ey,ty,ny,iy,sy,ry,oy,ay,cy,ly,uy,hy,fy,dy,py,my,gy,xy,_y,yy,vy,My,Sy,by,Ty,Ay,Ey,wy,Ry,Cy,Py,Iy,Ly,zy,Dy,Ny,Uy,Oy,Fy,By,ky,Hy,Vy,Gy,Wy,Xy,qy,Yy,Zy,Ky,jy,Jy,$y,Qy,ev,tv,nv,iv,sv,rv,Ve,ie,oi,Sa,Zi,cr,Jd,bs,eu,$d,tu,nu,iu,Ss,rr,Qd,yr,vr,rm,om,am,cm,lm,ip,sp,rp,op,ap,Au,Eu,wu,su,fr,uM,hM,vM,MM,bM,IM,Cu,Pu,FM,Iu,Lu,VM,GM,zu,bn,ZM,fo,Du,vo,Nu,Ka,Mo,fn,So,_p,yp,vp,JM,Mp,Ta,ru,Sp,ou,ja,bo,Ki,bp,$M,Ja,Rs,or,Tp,Aa,Ap,QM,so,ro,$a,Uu,ar,Hi,Ep,nS,wp,au,Ea,Ms,oo,cu,on,wa,Qa,To,Rp,Cp,Pp,lu,Ra,Mr,Ip,Lp,ec,tc,Ao,zp,Ou,Ca,Pa,nc,ic,Fu,Ia,uu,hu,fu,Cs,sc,rc,Ei,Wn,oc,ji,Bu,ku,Hu,Xn,Ji,ac,wi,Vu,hi,$i,Ri,cc,Gi,Eo,cS,Ci,Si,Gu,wo,Wu,Sr,br,lc,du,Up,Op,Ro,Xu,Tr,Fp,ao,pu,qu,Ps,Yu,Ar,Qi,uc,hc,ch,lS,lh,uS,hS,fS,dS,pS,mS,gS,Zu,pt,J2,Co,Hp,za,wn,tt=le(()=>{tx=0,$f=1,nx=2,fc=1,ix=2,bi=3,xn=0,an=1,Nn=2,Ot=0,ur=1,Da=2,Qf=3,ed=4,ju=5,Vn=100,sx=101,rx=102,td=103,nd=104,Er=200,ox=201,ax=202,cx=203,mu=204,gu=205,dc=206,lx=207,pc=208,ux=209,hx=210,fx=211,dx=212,px=213,mx=214,gx=0,xx=1,_x=2,Na=3,yx=4,vx=5,Mx=6,Sx=7,Vp=0,bx=1,Tx=2,Wi=0,Ju=1,$u=2,Qu=3,Po=4,Ax=5,eh=6,id="attached",Ex="detached",Gp=300,dr=301,pr=302,po=303,xu=304,mc=306,_n=1e3,Un=1001,mo=1002,bt=1003,Ua=1004,co=1005,pn=1006,th=1007,Xi=1008,ui=1009,wx=1010,Rx=1011,nh=1012,Wp=1013,Vi=1014,ci=1015,Tn=1016,Xp=1017,qp=1018,Ti=1020,Cx=1021,gn=1023,Px=1024,Ix=1025,Ts=1026,qi=1027,Lx=1028,Yp=1029,zx=1030,Zp=1031,Kp=1033,Il=33776,Ll=33777,zl=33778,Dl=33779,sd=35840,rd=35841,od=35842,ad=35843,jp=36196,cd=37492,ld=37496,ud=37808,hd=37809,fd=37810,dd=37811,pd=37812,md=37813,gd=37814,xd=37815,_d=37816,yd=37817,vd=37818,Md=37819,Sd=37820,bd=37821,Nl=36492,Td=36494,Ad=36495,Dx=36283,Ed=36284,wd=36285,Rd=36286,mr=2300,Es=2301,Ul=2302,Cd=2400,Pd=2401,Id=2402,Nx=2500,Jp=0,gc=1,Io=2,$p=3e3,As=3001,Ux=3200,Ox=3201,ih=0,Fx=1,Gn="",ot="srgb",wt="srgb-linear",sh="display-p3",xc="display-p3-linear",Oa="linear",rt="srgb",Fa="rec709",Ba="p3",Ws=7680,Ld=519,Bx=512,kx=513,Hx=514,Qp=515,Vx=516,Gx=517,Wx=518,Xx=519,_u=35044,zd="300 es",yu=1035,li=2e3,go=2001,Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,lo=Math.PI/180,gr=180/Math.PI;em={DEG2RAD:lo,RAD2DEG:gr,generateUUID:Qn,clamp:Nt,euclideanModulo:rh,mapLinear:qx,inverseLerp:Yx,lerp:uo,damp:Zx,pingpong:Kx,smoothstep:jx,smootherstep:Jx,randInt:$x,randFloat:Qx,randFloatSpread:e_,seededRandom:t_,degToRad:n_,radToDeg:i_,isPowerOfTwo:vu,ceilPowerOfTwo:s_,floorPowerOfTwo:ka,setQuaternionFromProperEuler:r_,normalize:it,denormalize:ai},he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],_=s[4],M=s[7],E=s[2],T=s[5],b=s[8];return r[0]=o*x+a*y+c*E,r[3]=o*m+a*_+c*T,r[6]=o*p+a*M+c*b,r[1]=l*x+u*y+h*E,r[4]=l*m+u*_+h*T,r[7]=l*p+u*M+h*b,r[2]=f*x+d*y+g*E,r[5]=f*m+d*_+g*T,r[8]=f*p+d*M+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ol.makeScale(e,t)),this}rotate(e){return this.premultiply(Ol.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new qe;Nd={};Ud=new qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Od=new qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),na={[wt]:{transfer:Oa,primaries:Fa,toReference:i=>i,fromReference:i=>i},[ot]:{transfer:rt,primaries:Fa,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[xc]:{transfer:Oa,primaries:Ba,toReference:i=>i.applyMatrix3(Od),fromReference:i=>i.applyMatrix3(Ud)},[sh]:{transfer:rt,primaries:Ba,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Od),fromReference:i=>i.applyMatrix3(Ud).convertLinearToSRGB()}},a_=new Set([wt,xc]),$e={enabled:!0,_workingColorSpace:wt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!a_.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=na[e].toReference,s=na[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return na[i].primaries},getTransfer:function(i){return i===Gn?Oa:na[i].transfer}};Ha=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xs===void 0&&(Xs=xo("canvas")),Xs.width=e.width,Xs.height=e.height;let n=Xs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Xs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=xo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hr(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hr(t[n]/255)*255):t[n]=hr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},c_=0,Va=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=Qn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bl(s[o].image)):r.push(Bl(s[o]))}else r=Bl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};l_=0,Kt=class i extends Yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,s=Un,r=pn,o=Xi,a=gn,c=ui,l=i.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=Qn(),this.name="",this.source=new Va(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(ho("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===As?ot:Gn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _n:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _n:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ho("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ot?As:$p}set encoding(e){ho("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===As?ot:Gn}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Gp;Kt.DEFAULT_ANISOTROPY=1;at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,M=(d+1)/2,E=(p+1)/2,T=(u+f)/4,b=(h+x)/4,L=(g+m)/4;return _>M&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=b/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=L/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=b/r,s=L/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mu=class extends Yi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(ho("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===As?ot:Gn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Kt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Va(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wt=class extends Mu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ga=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Su=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ei=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let E=Math.sqrt(_),T=Math.atan2(E,p*y);m=Math.sin(m*T)/E,a=Math.sin(a*T)/E}let M=a*y;if(c=c*m+f*M,l=l*m+d*M,u=u*m+g*M,h=h*m+x*M,m===1-a){let E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kl=new w,Fd=new ei,et=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(eo),sa.subVectors(this.max,eo),qs.subVectors(e.a,eo),Ys.subVectors(e.b,eo),Zs.subVectors(e.c,eo),Ui.subVectors(Ys,qs),Oi.subVectors(Zs,Ys),xs.subVectors(qs,Zs);let t=[0,-Ui.z,Ui.y,0,-Oi.z,Oi.y,0,-xs.z,xs.y,Ui.z,0,-Ui.x,Oi.z,0,-Oi.x,xs.z,0,-xs.x,-Ui.y,Ui.x,0,-Oi.y,Oi.x,0,-xs.y,xs.x,0];return!Hl(t,qs,Ys,Zs,sa)||(t=[1,0,0,0,1,0,0,0,1],!Hl(t,qs,Ys,Zs,sa))?!1:(ra.crossVectors(Ui,Oi),t=[ra.x,ra.y,ra.z],Hl(t,qs,Ys,Zs,sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},xi=[new w,new w,new w,new w,new w,new w,new w,new w],jn=new w,ia=new et,qs=new w,Ys=new w,Zs=new w,Ui=new w,Oi=new w,xs=new w,eo=new w,sa=new w,ra=new w,_s=new w;u_=new et,to=new w,Vl=new w,Et=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):u_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(to,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(Vl)),this.expandByPoint(to.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new w,Gl=new w,oa=new w,Fi=new w,Wl=new w,aa=new w,Xl=new w,Ai=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gl.copy(e).add(t).multiplyScalar(.5),oa.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(Gl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(oa),a=Fi.dot(this.direction),c=-Fi.dot(oa),l=Fi.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Gl).addScaledVector(oa,f),d}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){Wl.subVectors(t,e),aa.subVectors(n,e),Xl.crossVectors(Wl,aa);let o=this.direction.dot(Xl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,e);let c=a*this.direction.dot(aa.crossVectors(Fi,aa));if(c<0)return null;let l=a*this.direction.dot(Wl.cross(Fi));if(l<0||c+l>o)return null;let u=-a*Fi.dot(Xl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(h_,e,f_)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Bi.crossVectors(n,zn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Bi.crossVectors(n,zn)),Bi.normalize(),ca.crossVectors(zn,Bi),s[0]=Bi.x,s[4]=ca.x,s[8]=zn.x,s[1]=Bi.y,s[5]=ca.y,s[9]=zn.y,s[2]=Bi.z,s[6]=ca.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],_=n[7],M=n[11],E=n[15],T=s[0],b=s[4],L=s[8],v=s[12],S=s[1],I=s[5],D=s[9],O=s[13],P=s[2],N=s[6],H=s[10],Y=s[14],q=s[3],W=s[7],Z=s[11],$=s[15];return r[0]=o*T+a*S+c*P+l*q,r[4]=o*b+a*I+c*N+l*W,r[8]=o*L+a*D+c*H+l*Z,r[12]=o*v+a*O+c*Y+l*$,r[1]=u*T+h*S+f*P+d*q,r[5]=u*b+h*I+f*N+d*W,r[9]=u*L+h*D+f*H+d*Z,r[13]=u*v+h*O+f*Y+d*$,r[2]=g*T+x*S+m*P+p*q,r[6]=g*b+x*I+m*N+p*W,r[10]=g*L+x*D+m*H+p*Z,r[14]=g*v+x*O+m*Y+p*$,r[3]=y*T+_*S+M*P+E*q,r[7]=y*b+_*I+M*N+E*W,r[11]=y*L+_*D+M*H+E*Z,r[15]=y*v+_*O+M*Y+E*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=h*m*l-x*f*l+x*c*d-a*m*d-h*c*p+a*f*p,_=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,M=u*x*l-g*h*l+g*a*d-o*x*d-u*a*p+o*h*p,E=g*h*c-u*x*c-g*a*f+o*x*f+u*a*m-o*h*m,T=t*y+n*_+s*M+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/T;return e[0]=y*b,e[1]=(x*f*r-h*m*r-x*s*d+n*m*d+h*s*p-n*f*p)*b,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*b,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*b,e[4]=_*b,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*b,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*b,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*b,e[8]=M*b,e[9]=(g*h*r-u*x*r-g*n*d+t*x*d+u*n*p-t*h*p)*b,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*b,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*b,e[12]=E*b,e[13]=(u*x*s-g*h*s+g*n*f-t*x*f-u*n*m+t*h*m)*b,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*b,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*b,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,y=c*l,_=c*u,M=c*h,E=n.x,T=n.y,b=n.z;return s[0]=(1-(x+p))*E,s[1]=(d+M)*E,s[2]=(g-_)*E,s[3]=0,s[4]=(d-M)*T,s[5]=(1-(f+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+_)*b,s[9]=(m-y)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Jn.copy(this);let l=1/r,u=1/o,h=1/a;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,t.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=li){let c=this.elements,l=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===li)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===go)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=li){let c=this.elements,l=1/(t-e),u=1/(n-s),h=1/(o-r),f=(t+e)*l,d=(n+s)*u,g,x;if(a===li)g=(o+r)*h,x=-2*h;else if(a===go)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ks=new w,Jn=new de,h_=new w(0,0,0),f_=new w(1,1,1),Bi=new w,ca=new w,zn=new w,Bd=new de,kd=new ei,Wa=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kd.setFromEuler(this),this.setFromQuaternion(kd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wa.DEFAULT_ORDER="XYZ";_o=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},d_=0,Hd=new w,js=new ei,yi=new de,la=new w,no=new w,p_=new w,m_=new ei,Vd=new w(1,0,0),Gd=new w(0,1,0),Wd=new w(0,0,1),g_={type:"added"},x_={type:"removed"},yt=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new Wa,n=new ei,s=new w(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new qe}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Vd,e)}rotateY(e){return this.rotateOnAxis(Gd,e)}rotateZ(e){return this.rotateOnAxis(Wd,e)}translateOnAxis(e,t){return Hd.copy(e).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vd,e)}translateY(e){return this.translateOnAxis(Gd,e)}translateZ(e){return this.translateOnAxis(Wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(no,la,this.up):yi.lookAt(la,no,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(yi),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(g_)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(x_)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,e,p_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,m_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};yt.DEFAULT_UP=new w(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;$n=new w,vi=new w,ql=new w,Mi=new w,Js=new w,$s=new w,Xd=new w,Yl=new w,Zl=new w,Kl=new w,ua=!1,On=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),vi.subVectors(n,t),ql.subVectors(e,t);let o=$n.dot($n),a=$n.dot(vi),c=$n.dot(ql),l=vi.dot(vi),u=vi.dot(ql),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getUV(e,t,n,s,r,o,a,c){return ua===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ua=!0),this.getInterpolation(e,t,n,s,r,o,a,c)}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),vi.subVectors(e,t),$n.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),$n.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return ua===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ua=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,n),$s.subVectors(r,n),Yl.subVectors(e,n);let c=Js.dot(Yl),l=$s.dot(Yl);if(c<=0&&l<=0)return t.copy(n);Zl.subVectors(e,s);let u=Js.dot(Zl),h=$s.dot(Zl);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Js,o);Kl.subVectors(e,r);let d=Js.dot(Kl),g=$s.dot(Kl);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector($s,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Xd.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(Xd,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Js,o).addScaledVector($s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},ha={h:0,s:0,l:0};ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=$e.workingColorSpace){if(e=rh(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=jl(o,r,e+1/3),this.g=jl(o,r,e),this.b=jl(o,r,e-1/3)}return $e.toWorkingColorSpace(this,s),this}setStyle(e,t=ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ot){let n=nm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=Fl(e.r),this.g=Fl(e.g),this.b=Fl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ot){return $e.fromWorkingColorSpace(rn.copy(this),e),Math.round(Nt(rn.r*255,0,255))*65536+Math.round(Nt(rn.g*255,0,255))*256+Math.round(Nt(rn.b*255,0,255))}getHexString(e=ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=ot){$e.fromWorkingColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(ha);let n=uo(ki.h,ha.h,t),s=uo(ki.s,ha.s,t),r=uo(ki.l,ha.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new ge;ge.NAMES=nm;__=0,An=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=ur,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mu,this.blendDst=gu,this.blendEquation=Vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(n.blending=this.blending),this.side!==xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mu&&(n.blendSrc=this.blendSrc),this.blendDst!==gu&&(n.blendDst=this.blendDst),this.blendEquation!==Vn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Na&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ld&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},En=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Vp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},It=new w,fa=new he,mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_u,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_u&&(e.usage=this.usage),e}},Xa=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},qa=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Gt=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},y_=0,Hn=new de,Jl=new yt,Qs=new w,Dn=new et,io=new et,Vt=new w,Xt=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tm(e)?qa:Xa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Gt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new et);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Et);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new w,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];io.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(Dn.min,io.min),Dn.expandByPoint(Vt),Vt.addVectors(Dn.max,io.max),Dn.expandByPoint(Vt)):(Dn.expandByPoint(io.min),Dn.expandByPoint(io.max))}Dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Vt.fromBufferAttribute(a,l),c&&(Qs.fromBufferAttribute(e,l),Vt.add(Qs)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],u=[];for(let S=0;S<a;S++)l[S]=new w,u[S]=new w;let h=new w,f=new w,d=new w,g=new he,x=new he,m=new he,p=new w,y=new w;function _(S,I,D){h.fromArray(s,S*3),f.fromArray(s,I*3),d.fromArray(s,D*3),g.fromArray(o,S*2),x.fromArray(o,I*2),m.fromArray(o,D*2),f.sub(h),d.sub(h),x.sub(g),m.sub(g);let O=1/(x.x*m.y-m.x*x.y);isFinite(O)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(d,-x.y).multiplyScalar(O),y.copy(d).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar(O),l[S].add(p),l[I].add(p),l[D].add(p),u[S].add(y),u[I].add(y),u[D].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let S=0,I=M.length;S<I;++S){let D=M[S],O=D.start,P=D.count;for(let N=O,H=O+P;N<H;N+=3)_(n[N+0],n[N+1],n[N+2])}let E=new w,T=new w,b=new w,L=new w;function v(S){b.fromArray(r,S*3),L.copy(b);let I=l[S];E.copy(I),E.sub(b.multiplyScalar(b.dot(I))).normalize(),T.crossVectors(L,I);let O=T.dot(u[S])<0?-1:1;c[S*4]=E.x,c[S*4+1]=E.y,c[S*4+2]=E.z,c[S*4+3]=O}for(let S=0,I=M.length;S<I;++S){let D=M[S],O=D.start,P=D.count;for(let N=O,H=O+P;N<H;N+=3)v(n[N+0]),v(n[N+1]),v(n[N+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new w,r=new w,o=new w,a=new w,c=new w,l=new w,u=new w,h=new w;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new mt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qd=new de,ys=new Ai,da=new Et,Yd=new w,er=new w,tr=new w,nr=new w,$l=new w,pa=new w,ma=new he,ga=new he,xa=new he,Zd=new w,Kd=new w,jd=new w,_a=new w,ya=new w,ct=class extends yt{constructor(e=new Xt,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){pa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&($l.fromBufferAttribute(h,e),o?pa.addScaledVector($l,u):pa.addScaledVector($l.sub(t),u))}t.add(pa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(da.containsPoint(ys.origin)===!1&&(ys.intersectSphere(da,Yd)===null||ys.origin.distanceToSquared(Yd)>(e.far-e.near)**2))&&(qd.copy(r).invert(),ys.copy(e.ray).applyMatrix4(qd),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,E=_;M<E;M+=3){let T=a.getX(M),b=a.getX(M+1),L=a.getX(M+2);s=va(this,p,e,n,l,u,h,T,b,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),_=a.getX(m+1),M=a.getX(m+2);s=va(this,o,e,n,l,u,h,y,_,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,E=_;M<E;M+=3){let T=M,b=M+1,L=M+2;s=va(this,p,e,n,l,u,h,T,b,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,_=m+1,M=m+2;s=va(this,o,e,n,l,u,h,y,_,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};ws=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(h,2));function g(x,m,p,y,_,M,E,T,b,L,v){let S=M/b,I=E/L,D=M/2,O=E/2,P=T/2,N=b+1,H=L+1,Y=0,q=0,W=new w;for(let Z=0;Z<H;Z++){let $=Z*I-O;for(let re=0;re<N;re++){let X=re*S-D;W[x]=X*y,W[m]=$*_,W[p]=P,l.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[p]=T>0?1:-1,u.push(W.x,W.y,W.z),h.push(re/b),h.push(1-Z/L),Y+=1}}for(let Z=0;Z<L;Z++)for(let $=0;$<b;$++){let re=f+$+N*Z,X=f+$+N*(Z+1),K=f+($+1)+N*(Z+1),oe=f+($+1)+N*Z;c.push(re,X,oe),c.push(X,K,oe),q+=6}a.addGroup(d,q,v),d+=q,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Rn={clone:xr,merge:dn},S_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S_,this.fragmentShader=b_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=M_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ya=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=li}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ut=class extends Ya{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ir=-90,sr=1,bu=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new Ut(ir,sr,e,t);r.layers=this.layers,this.add(r);let o=new Ut(ir,sr,e,t);o.layers=this.layers,this.add(o);let a=new Ut(ir,sr,e,t);a.layers=this.layers,this.add(a);let c=new Ut(ir,sr,e,t);c.layers=this.layers,this.add(c);let l=new Ut(ir,sr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Za=class extends Kt{constructor(e,t,n,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:dr,super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tu=class extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(ho("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===As?ot:Gn),this.texture=new Za(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:pn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ws(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ot});r.uniforms.tEquirect.value=t;let o=new ct(s,r),a=t.minFilter;return t.minFilter===Xi&&(t.minFilter=pn),new bu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ql=new w,T_=new w,A_=new qe,mn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ql.subVectors(n,t).cross(T_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ql),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||A_.getNormalMatrix(e),s=this.coplanarPoint(Ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new Et,Ma=new w,_r=class{constructor(e=new mn,t=new mn,n=new mn,s=new mn,r=new mn,o=new mn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],_=s[14],M=s[15];if(n[0].setComponents(c-r,f-l,m-d,M-p).normalize(),n[1].setComponents(c+r,f+l,m+d,M+p).normalize(),n[2].setComponents(c+o,f+u,m+g,M+y).normalize(),n[3].setComponents(c-o,f-u,m-g,M-y).normalize(),n[4].setComponents(c-a,f-h,m-x,M-_).normalize(),t===li)n[5].setComponents(c+a,f+h,m+x,M+_).normalize();else if(t===go)n[5].setComponents(a,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){return vs.center.set(0,0,0),vs.radius=.7071067811865476,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};yo=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let y=p*f-o;for(let _=0;_<l;_++){let M=_*h-r;g.push(M,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let _=y+l*p,M=y+l*(p+1),E=y+1+l*(p+1),T=y+1+l*p;d.push(_,M,T),d.push(M,E,T)}this.setIndex(d),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},w_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R_=`#ifdef USE_ALPHAHASH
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
#endif`,C_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,L_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z_=`#ifdef USE_AOMAP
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
#endif`,D_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N_=`#ifdef USE_BATCHING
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
#endif`,U_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,O_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k_=`#ifdef USE_IRIDESCENCE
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
#endif`,H_=`#ifdef USE_BUMPMAP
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
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Y_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Z_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,K_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,j_=`#define PI 3.141592653589793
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
} // validated`,J_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$_=`vec3 transformedNormal = objectNormal;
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
#endif`,Q_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i1="gl_FragColor = linearToOutputTexel( gl_FragColor );",s1=`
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
}`,r1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p1=`#ifdef USE_GRADIENTMAP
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
}`,m1=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,g1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y1=`uniform bool receiveShadow;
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
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,M1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A1=`PhysicalMaterial material;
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
#endif`,E1=`struct PhysicalMaterial {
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
}`,w1=`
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
#endif`,R1=`#if defined( RE_IndirectDiffuse )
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
#endif`,C1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,z1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,D1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O1=`#if defined( USE_POINTS_UV )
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
#endif`,F1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k1=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H1=`#ifdef USE_MORPHNORMALS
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
#endif`,V1=`#ifdef USE_MORPHTARGETS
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
#endif`,G1=`#ifdef USE_MORPHTARGETS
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
#endif`,W1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,K1=`#ifdef USE_NORMALMAP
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
#endif`,j1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ty=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ny=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ry=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ay=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hy=`float getShadowMask() {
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
}`,fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dy=`#ifdef USE_SKINNING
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
#endif`,py=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,my=`#ifdef USE_SKINNING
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
#endif`,gy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_y=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vy=`#ifdef USE_TRANSMISSION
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
#endif`,My=`#ifdef USE_TRANSMISSION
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
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wy=`uniform sampler2D t2D;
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`#include <common>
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
}`,zy=`#if DEPTH_PACKING == 3200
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
}`,Dy=`#define DISTANCE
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
}`,Ny=`#define DISTANCE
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`uniform float scale;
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
}`,By=`uniform vec3 diffuse;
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
}`,ky=`#include <common>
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Vy=`#define LAMBERT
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
}`,Gy=`#define LAMBERT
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
}`,Wy=`#define MATCAP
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
}`,Xy=`#define MATCAP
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
}`,qy=`#define NORMAL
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
}`,Yy=`#define NORMAL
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
}`,Zy=`#define PHONG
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
}`,Ky=`#define PHONG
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
}`,jy=`#define STANDARD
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
}`,Jy=`#define STANDARD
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
}`,$y=`#define TOON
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
}`,Qy=`#define TOON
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
}`,ev=`uniform float size;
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:w_,alphahash_pars_fragment:R_,alphamap_fragment:C_,alphamap_pars_fragment:P_,alphatest_fragment:I_,alphatest_pars_fragment:L_,aomap_fragment:z_,aomap_pars_fragment:D_,batching_pars_vertex:N_,batching_vertex:U_,begin_vertex:O_,beginnormal_vertex:F_,bsdfs:B_,iridescence_fragment:k_,bumpmap_pars_fragment:H_,clipping_planes_fragment:V_,clipping_planes_pars_fragment:G_,clipping_planes_pars_vertex:W_,clipping_planes_vertex:X_,color_fragment:q_,color_pars_fragment:Y_,color_pars_vertex:Z_,color_vertex:K_,common:j_,cube_uv_reflection_fragment:J_,defaultnormal_vertex:$_,displacementmap_pars_vertex:Q_,displacementmap_vertex:e1,emissivemap_fragment:t1,emissivemap_pars_fragment:n1,colorspace_fragment:i1,colorspace_pars_fragment:s1,envmap_fragment:r1,envmap_common_pars_fragment:o1,envmap_pars_fragment:a1,envmap_pars_vertex:c1,envmap_physical_pars_fragment:v1,envmap_vertex:l1,fog_vertex:u1,fog_pars_vertex:h1,fog_fragment:f1,fog_pars_fragment:d1,gradientmap_pars_fragment:p1,lightmap_fragment:m1,lightmap_pars_fragment:g1,lights_lambert_fragment:x1,lights_lambert_pars_fragment:_1,lights_pars_begin:y1,lights_toon_fragment:M1,lights_toon_pars_fragment:S1,lights_phong_fragment:b1,lights_phong_pars_fragment:T1,lights_physical_fragment:A1,lights_physical_pars_fragment:E1,lights_fragment_begin:w1,lights_fragment_maps:R1,lights_fragment_end:C1,logdepthbuf_fragment:P1,logdepthbuf_pars_fragment:I1,logdepthbuf_pars_vertex:L1,logdepthbuf_vertex:z1,map_fragment:D1,map_pars_fragment:N1,map_particle_fragment:U1,map_particle_pars_fragment:O1,metalnessmap_fragment:F1,metalnessmap_pars_fragment:B1,morphcolor_vertex:k1,morphnormal_vertex:H1,morphtarget_pars_vertex:V1,morphtarget_vertex:G1,normal_fragment_begin:W1,normal_fragment_maps:X1,normal_pars_fragment:q1,normal_pars_vertex:Y1,normal_vertex:Z1,normalmap_pars_fragment:K1,clearcoat_normal_fragment_begin:j1,clearcoat_normal_fragment_maps:J1,clearcoat_pars_fragment:$1,iridescence_pars_fragment:Q1,opaque_fragment:ey,packing:ty,premultiplied_alpha_fragment:ny,project_vertex:iy,dithering_fragment:sy,dithering_pars_fragment:ry,roughnessmap_fragment:oy,roughnessmap_pars_fragment:ay,shadowmap_pars_fragment:cy,shadowmap_pars_vertex:ly,shadowmap_vertex:uy,shadowmask_pars_fragment:hy,skinbase_vertex:fy,skinning_pars_vertex:dy,skinning_vertex:py,skinnormal_vertex:my,specularmap_fragment:gy,specularmap_pars_fragment:xy,tonemapping_fragment:_y,tonemapping_pars_fragment:yy,transmission_fragment:vy,transmission_pars_fragment:My,uv_pars_fragment:Sy,uv_pars_vertex:by,uv_vertex:Ty,worldpos_vertex:Ay,background_vert:Ey,background_frag:wy,backgroundCube_vert:Ry,backgroundCube_frag:Cy,cube_vert:Py,cube_frag:Iy,depth_vert:Ly,depth_frag:zy,distanceRGBA_vert:Dy,distanceRGBA_frag:Ny,equirect_vert:Uy,equirect_frag:Oy,linedashed_vert:Fy,linedashed_frag:By,meshbasic_vert:ky,meshbasic_frag:Hy,meshlambert_vert:Vy,meshlambert_frag:Gy,meshmatcap_vert:Wy,meshmatcap_frag:Xy,meshnormal_vert:qy,meshnormal_frag:Yy,meshphong_vert:Zy,meshphong_frag:Ky,meshphysical_vert:jy,meshphysical_frag:Jy,meshtoon_vert:$y,meshtoon_frag:Qy,points_vert:ev,points_frag:tv,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},ie={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},oi={basic:{uniforms:dn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:dn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ge(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:dn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:dn([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:dn([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new ge(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:dn([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:dn([ie.points,ie.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:dn([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:dn([ie.common,ie.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:dn([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:dn([ie.sprite,ie.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:dn([ie.common,ie.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:dn([ie.lights,ie.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};oi.physical={uniforms:dn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};Sa={r:0,b:0,g:0};Zi=class extends Ya{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cr=4,Jd=[.125,.215,.35,.446,.526,.582],bs=20,eu=new Zi,$d=new ge,tu=null,nu=0,iu=0,Ss=(1+Math.sqrt(5))/2,rr=1/Ss,Qd=[new w(1,1,1),new w(-1,1,1),new w(1,1,-1),new w(-1,1,-1),new w(0,Ss,rr),new w(0,Ss,-rr),new w(rr,0,Ss),new w(-rr,0,Ss),new w(Ss,rr,0),new w(-Ss,rr,0)],yr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){tu=this._renderer.getRenderTarget(),nu=this._renderer.getActiveCubeFace(),iu=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tu,nu,iu),e.scissorTest=!1,ba(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===dr||e.mapping===pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tu=this._renderer.getRenderTarget(),nu=this._renderer.getActiveCubeFace(),iu=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Tn,format:gn,colorSpace:wt,depthBuffer:!1},s=ep(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ep(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fv(r)),this._blurMaterial=dv(r,e,t)}return s}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,eu)}_sceneToCubeUV(e,t,n,s){let a=new Ut(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor($d),u.toneMapping=Wi,u.autoClear=!1;let d=new En({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new ct(new ws,d),x=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy($d),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;ba(s,y*_,p>2?_:0,_,_),u.setRenderTarget(s),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===dr||e.mapping===pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ba(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,eu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Qd[(s-1)%Qd.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ct(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*bs-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):bs;m>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);let p=[],y=0;for(let b=0;b<bs;++b){let L=b/x,v=Math.exp(-L*L/2);p.push(v),b===0?y+=v:b<m&&(y+=2*v)}for(let b=0;b<p.length;b++)p[b]=p[b]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let M=this._sizeLods[s],E=3*M*(s>_-cr?s-_+cr:0),T=4*(this._cubeSize-M);ba(t,E,T,3*M,2*M),c.setRenderTarget(t),c.render(h,eu)}};vr=class extends Kt{constructor(e,t,n,s,r,o,a,c,l,u){if(u=u!==void 0?u:Ts,u!==Ts&&u!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ts&&(n=Vi),n===void 0&&u===qi&&(n=Ti),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:bt,this.minFilter=c!==void 0?c:bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},rm=new Kt,om=new vr(1,1);om.compareFunction=Qp;am=new Ga,cm=new Su,lm=new Za,ip=[],sp=[],rp=new Float32Array(16),op=new Float32Array(9),ap=new Float32Array(4);Au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vv(t.type)}},Eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cM(t.type)}},wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},su=/(\w+)(\])?(\[|\.)?/g;fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);lM(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};uM=37297,hM=0;vM=/^[ \t]*#include +<([\w\d./]+)>/gm;MM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);bM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;IM=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pu(e),t.set(e,n)),n}},Pu=class{constructor(e){this.id=IM++,this.code=e,this.usedTimes=0}};FM=0;Iu=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ux,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lu=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},VM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GM=`uniform sampler2D shadow_pass;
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
}`;zu=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},bn=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ZM={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ZM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Du=class extends Yi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,x=t.getContextAttributes(),m=null,p=null,y=[],_=[],M=new he,E=null,T=new Ut;T.layers.enable(1),T.viewport=new at;let b=new Ut;b.layers.enable(2),b.viewport=new at;let L=[T,b],v=new zu;v.layers.enable(1),v.layers.enable(2);let S=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let K=y[X];return K===void 0&&(K=new fo,y[X]=K),K.getTargetRaySpace()},this.getControllerGrip=function(X){let K=y[X];return K===void 0&&(K=new fo,y[X]=K),K.getGripSpace()},this.getHand=function(X){let K=y[X];return K===void 0&&(K=new fo,y[X]=K),K.getHandSpace()};function D(X){let K=_.indexOf(X.inputSource);if(K===-1)return;let oe=y[K];oe!==void 0&&(oe.update(X.inputSource,X.frame,l||o),oe.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",P);for(let X=0;X<y.length;X++){let K=_[X];K!==null&&(_[X]=null,y[X].disconnect(K))}S=null,I=null,e.setRenderTarget(m),d=null,f=null,h=null,s=null,p=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",O),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(M),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Wt(d.framebufferWidth,d.framebufferHeight,{format:gn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let K=null,oe=null,ye=null;x.depth&&(ye=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=x.stencil?qi:Ts,oe=x.stencil?Ti:Vi);let pe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(pe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),p=new Wt(f.textureWidth,f.textureHeight,{format:gn,type:ui,depthTexture:new vr(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ee=e.properties.get(p);Ee.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(X){for(let K=0;K<X.removed.length;K++){let oe=X.removed[K],ye=_.indexOf(oe);ye>=0&&(_[ye]=null,y[ye].disconnect(oe))}for(let K=0;K<X.added.length;K++){let oe=X.added[K],ye=_.indexOf(oe);if(ye===-1){for(let Ee=0;Ee<y.length;Ee++)if(Ee>=_.length){_.push(oe),ye=Ee;break}else if(_[Ee]===null){_[Ee]=oe,ye=Ee;break}if(ye===-1)break}let pe=y[ye];pe&&pe.connect(oe)}}let N=new w,H=new w;function Y(X,K,oe){N.setFromMatrixPosition(K.matrixWorld),H.setFromMatrixPosition(oe.matrixWorld);let ye=N.distanceTo(H),pe=K.projectionMatrix.elements,Ee=oe.projectionMatrix.elements,Re=pe[14]/(pe[10]-1),ve=pe[14]/(pe[10]+1),Ze=(pe[9]+1)/pe[5],F=(pe[9]-1)/pe[5],Dt=(pe[8]-1)/pe[0],Se=(Ee[8]+1)/Ee[0],Ie=Re*Dt,xe=Re*Se,st=ye/(-Dt+Se),Fe=st*-Dt;K.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Fe),X.translateZ(st),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let C=Re+st,A=ve+st,B=Ie-Fe,Q=xe+(ye-Fe),J=Ze*ve/A*C,ee=F*ve/A*C;X.projectionMatrix.makePerspective(B,Q,J,ee,C,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function q(X,K){K===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(K.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;v.near=b.near=T.near=X.near,v.far=b.far=T.far=X.far,(S!==v.near||I!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,I=v.far);let K=X.parent,oe=v.cameras;q(v,K);for(let ye=0;ye<oe.length;ye++)q(oe[ye],K);oe.length===2?Y(v,T,b):v.projectionMatrix.copy(T.projectionMatrix),W(X,v,K)};function W(X,K,oe){oe===null?X.matrix.copy(K.matrixWorld):(X.matrix.copy(oe.matrixWorld),X.matrix.invert(),X.matrix.multiply(K.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=gr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)};let Z=null;function $(X,K){if(u=K.getViewerPose(l||o),g=K,u!==null){let oe=u.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let ye=!1;oe.length!==v.cameras.length&&(v.cameras.length=0,ye=!0);for(let pe=0;pe<oe.length;pe++){let Ee=oe[pe],Re=null;if(d!==null)Re=d.getViewport(Ee);else{let Ze=h.getViewSubImage(f,Ee);Re=Ze.viewport,pe===0&&(e.setRenderTargetTextures(p,Ze.colorTexture,f.ignoreDepthValues?void 0:Ze.depthStencilTexture),e.setRenderTarget(p))}let ve=L[pe];ve===void 0&&(ve=new Ut,ve.layers.enable(pe),ve.viewport=new at,L[pe]=ve),ve.matrix.fromArray(Ee.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(Ee.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(Re.x,Re.y,Re.width,Re.height),pe===0&&(v.matrix.copy(ve.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ye===!0&&v.cameras.push(ve)}}for(let oe=0;oe<y.length;oe++){let ye=_[oe],pe=y[oe];ye!==null&&pe!==void 0&&pe.update(ye,K,l||o)}Z&&Z(X,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let re=new sm;re.setAnimationLoop($),this.setAnimationLoop=function(X){Z=X},this.dispose=function(){}}};vo=class{constructor(e={}){let{canvas:t=o_(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ot,this._useLegacyLights=!1,this.toneMapping=Wi,this.toneMappingExposure=1;let _=this,M=!1,E=0,T=0,b=null,L=-1,v=null,S=new at,I=new at,D=null,O=new ge(0),P=0,N=t.width,H=t.height,Y=1,q=null,W=null,Z=new at(0,0,N,H),$=new at(0,0,N,H),re=!1,X=new _r,K=!1,oe=!1,ye=null,pe=new de,Ee=new he,Re=new w,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ze(){return b===null?Y:1}let F=n;function Dt(R,U){for(let V=0;V<R.length;V++){let G=R[V],k=t.getContext(G,U);if(k!==null)return k}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",z,!1),t.addEventListener("webglcontextcreationerror",ae,!1),F===null){let U=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&U.shift(),F=Dt(U,R),F===null)throw Dt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&F instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Se,Ie,xe,st,Fe,C,A,B,Q,J,ee,_e,se,fe,be,De,j,Je,Ge,Ne,Te,me,Be,je;function nt(){Se=new mv(F),Ie=new lv(F,Se,e),Se.init(Ie),me=new YM(F,Se,Ie),xe=new XM(F,Se,Ie),st=new _v(F),Fe=new zM,C=new qM(F,Se,xe,Fe,Ie,me,st),A=new hv(_),B=new pv(_),Q=new E_(F,Ie),Be=new av(F,Se,Q,Ie),J=new gv(F,Q,st,Be),ee=new Sv(F,J,Q,st),Ge=new Mv(F,Ie,C),De=new uv(Fe),_e=new LM(_,A,B,Se,Ie,Be,De),se=new KM(_,Fe),fe=new NM,be=new HM(Se,Ie),Je=new ov(_,A,B,xe,ee,f,c),j=new WM(_,ee,Ie),je=new jM(F,st,Ie,xe),Ne=new cv(F,Se,st,Ie),Te=new xv(F,Se,st,Ie),st.programs=_e.programs,_.capabilities=Ie,_.extensions=Se,_.properties=Fe,_.renderLists=fe,_.shadowMap=j,_.state=xe,_.info=st}nt();let Oe=new Du(_,F);this.xr=Oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let R=Se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(N,H,!1))},this.getSize=function(R){return R.set(N,H)},this.setSize=function(R,U,V=!0){if(Oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,H=U,t.width=Math.floor(R*Y),t.height=Math.floor(U*Y),V===!0&&(t.style.width=R+"px",t.style.height=U+"px"),this.setViewport(0,0,R,U)},this.getDrawingBufferSize=function(R){return R.set(N*Y,H*Y).floor()},this.setDrawingBufferSize=function(R,U,V){N=R,H=U,Y=V,t.width=Math.floor(R*V),t.height=Math.floor(U*V),this.setViewport(0,0,R,U)},this.getCurrentViewport=function(R){return R.copy(S)},this.getViewport=function(R){return R.copy(Z)},this.setViewport=function(R,U,V,G){R.isVector4?Z.set(R.x,R.y,R.z,R.w):Z.set(R,U,V,G),xe.viewport(S.copy(Z).multiplyScalar(Y).floor())},this.getScissor=function(R){return R.copy($)},this.setScissor=function(R,U,V,G){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,U,V,G),xe.scissor(I.copy($).multiplyScalar(Y).floor())},this.getScissorTest=function(){return re},this.setScissorTest=function(R){xe.setScissorTest(re=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){W=R},this.getClearColor=function(R){return R.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(R=!0,U=!0,V=!0){let G=0;if(R){let k=!1;if(b!==null){let ue=b.texture.format;k=ue===Kp||ue===Zp||ue===Yp}if(k){let ue=b.texture.type,Me=ue===ui||ue===Vi||ue===nh||ue===Ti||ue===Xp||ue===qp,Pe=Je.getClearColor(),Ue=Je.getClearAlpha(),We=Pe.r,ke=Pe.g,He=Pe.b;Me?(d[0]=We,d[1]=ke,d[2]=He,d[3]=Ue,F.clearBufferuiv(F.COLOR,0,d)):(g[0]=We,g[1]=ke,g[2]=He,g[3]=Ue,F.clearBufferiv(F.COLOR,0,g))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT),V&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",z,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),fe.dispose(),be.dispose(),Fe.dispose(),A.dispose(),B.dispose(),ee.dispose(),Be.dispose(),je.dispose(),_e.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",un),Oe.removeEventListener("sessionend",dt),ye&&(ye.dispose(),ye=null),hn.stop()};function te(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=st.autoReset,U=j.enabled,V=j.autoUpdate,G=j.needsUpdate,k=j.type;nt(),st.autoReset=R,j.enabled=U,j.autoUpdate=V,j.needsUpdate=G,j.type=k}function ae(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ce(R){let U=R.target;U.removeEventListener("dispose",ce),Le(U)}function Le(R){Ce(R),Fe.remove(R)}function Ce(R){let U=Fe.get(R).programs;U!==void 0&&(U.forEach(function(V){_e.releaseProgram(V)}),R.isShaderMaterial&&_e.releaseShaderCache(R))}this.renderBufferDirect=function(R,U,V,G,k,ue){U===null&&(U=ve);let Me=k.isMesh&&k.matrixWorld.determinant()<0,Pe=jg(R,U,V,G,k);xe.setMaterial(G,Me);let Ue=V.index,We=1;if(G.wireframe===!0){if(Ue=J.getWireframeAttribute(V),Ue===void 0)return;We=2}let ke=V.drawRange,He=V.attributes.position,At=ke.start*We,Ln=(ke.start+ke.count)*We;ue!==null&&(At=Math.max(At,ue.start*We),Ln=Math.min(Ln,(ue.start+ue.count)*We)),Ue!==null?(At=Math.max(At,0),Ln=Math.min(Ln,Ue.count)):He!=null&&(At=Math.max(At,0),Ln=Math.min(Ln,He.count));let Ht=Ln-At;if(Ht<0||Ht===1/0)return;Be.setup(k,G,Pe,V,Ue);let gi,_t=Ne;if(Ue!==null&&(gi=Q.get(Ue),_t=Te,_t.setIndex(gi)),k.isMesh)G.wireframe===!0?(xe.setLineWidth(G.wireframeLinewidth*Ze()),_t.setMode(F.LINES)):_t.setMode(F.TRIANGLES);else if(k.isLine){let Xe=G.linewidth;Xe===void 0&&(Xe=1),xe.setLineWidth(Xe*Ze()),k.isLineSegments?_t.setMode(F.LINES):k.isLineLoop?_t.setMode(F.LINE_LOOP):_t.setMode(F.LINE_STRIP)}else k.isPoints?_t.setMode(F.POINTS):k.isSprite&&_t.setMode(F.TRIANGLES);if(k.isBatchedMesh)_t.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)_t.renderInstances(At,Ht,k.count);else if(V.isInstancedBufferGeometry){let Xe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,wl=Math.min(V.instanceCount,Xe);_t.renderInstances(At,Ht,wl)}else _t.render(At,Ht)};function ht(R,U,V){R.transparent===!0&&R.side===Nn&&R.forceSinglePass===!1?(R.side=an,R.needsUpdate=!0,ta(R,U,V),R.side=xn,R.needsUpdate=!0,ta(R,U,V),R.side=Nn):ta(R,U,V)}this.compile=function(R,U,V=null){V===null&&(V=R),m=be.get(V),m.init(),y.push(m),V.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),R!==V&&R.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights(_._useLegacyLights);let G=new Set;return R.traverse(function(k){let ue=k.material;if(ue)if(Array.isArray(ue))for(let Me=0;Me<ue.length;Me++){let Pe=ue[Me];ht(Pe,V,k),G.add(Pe)}else ht(ue,V,k),G.add(ue)}),y.pop(),m=null,G},this.compileAsync=function(R,U,V=null){let G=this.compile(R,U,V);return new Promise(k=>{function ue(){if(G.forEach(function(Me){Fe.get(Me).currentProgram.isReady()&&G.delete(Me)}),G.size===0){k(R);return}setTimeout(ue,10)}Se.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let ft=null;function kt(R){ft&&ft(R)}function un(){hn.stop()}function dt(){hn.start()}let hn=new sm;hn.setAnimationLoop(kt),typeof self!="undefined"&&hn.setContext(self),this.setAnimationLoop=function(R){ft=R,Oe.setAnimationLoop(R),R===null?hn.stop():hn.start()},Oe.addEventListener("sessionstart",un),Oe.addEventListener("sessionend",dt),this.render=function(R,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(U),U=Oe.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,U,b),m=be.get(R,y.length),m.init(),y.push(m),pe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),X.setFromProjectionMatrix(pe),oe=this.localClippingEnabled,K=De.init(this.clippingPlanes,oe),x=fe.get(R,p.length),x.init(),p.push(x),ri(R,U,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(q,W),this.info.render.frame++,K===!0&&De.beginShadows();let V=m.state.shadowsArray;if(j.render(V,R,U),K===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset(),Je.render(x,R),m.setupLights(_._useLegacyLights),U.isArrayCamera){let G=U.cameras;for(let k=0,ue=G.length;k<ue;k++){let Me=G[k];qf(x,R,Me,Me.viewport)}}else qf(x,R,U);b!==null&&(C.updateMultisampleRenderTarget(b),C.updateRenderTargetMipmap(b)),R.isScene===!0&&R.onAfterRender(_,R,U),Be.resetDefaultState(),L=-1,v=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function ri(R,U,V,G){if(R.visible===!1)return;if(R.layers.test(U.layers)){if(R.isGroup)V=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(U);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||X.intersectsSprite(R)){G&&Re.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pe);let Me=ee.update(R),Pe=R.material;Pe.visible&&x.push(R,Me,Pe,V,Re.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||X.intersectsObject(R))){let Me=ee.update(R),Pe=R.material;if(G&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Re.copy(R.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Re.copy(Me.boundingSphere.center)),Re.applyMatrix4(R.matrixWorld).applyMatrix4(pe)),Array.isArray(Pe)){let Ue=Me.groups;for(let We=0,ke=Ue.length;We<ke;We++){let He=Ue[We],At=Pe[He.materialIndex];At&&At.visible&&x.push(R,Me,At,V,Re.z,He)}}else Pe.visible&&x.push(R,Me,Pe,V,Re.z,null)}}let ue=R.children;for(let Me=0,Pe=ue.length;Me<Pe;Me++)ri(ue[Me],U,V,G)}function qf(R,U,V,G){let k=R.opaque,ue=R.transmissive,Me=R.transparent;m.setupLightsView(V),K===!0&&De.setGlobalState(_.clippingPlanes,V),ue.length>0&&Kg(k,ue,U,V),G&&xe.viewport(S.copy(G)),k.length>0&&ea(k,U,V),ue.length>0&&ea(ue,U,V),Me.length>0&&ea(Me,U,V),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Kg(R,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let ue=Ie.isWebGL2;ye===null&&(ye=new Wt(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")?Tn:ui,minFilter:Xi,samples:ue?4:0})),_.getDrawingBufferSize(Ee),ue?ye.setSize(Ee.x,Ee.y):ye.setSize(ka(Ee.x),ka(Ee.y));let Me=_.getRenderTarget();_.setRenderTarget(ye),_.getClearColor(O),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear();let Pe=_.toneMapping;_.toneMapping=Wi,ea(R,V,G),C.updateMultisampleRenderTarget(ye),C.updateRenderTargetMipmap(ye);let Ue=!1;for(let We=0,ke=U.length;We<ke;We++){let He=U[We],At=He.object,Ln=He.geometry,Ht=He.material,gi=He.group;if(Ht.side===Nn&&At.layers.test(G.layers)){let _t=Ht.side;Ht.side=an,Ht.needsUpdate=!0,Yf(At,V,G,Ln,Ht,gi),Ht.side=_t,Ht.needsUpdate=!0,Ue=!0}}Ue===!0&&(C.updateMultisampleRenderTarget(ye),C.updateRenderTargetMipmap(ye)),_.setRenderTarget(Me),_.setClearColor(O,P),_.toneMapping=Pe}function ea(R,U,V){let G=U.isScene===!0?U.overrideMaterial:null;for(let k=0,ue=R.length;k<ue;k++){let Me=R[k],Pe=Me.object,Ue=Me.geometry,We=G===null?Me.material:G,ke=Me.group;Pe.layers.test(V.layers)&&Yf(Pe,U,V,Ue,We,ke)}}function Yf(R,U,V,G,k,ue){R.onBeforeRender(_,U,V,G,k,ue),R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),k.onBeforeRender(_,U,V,G,R,ue),k.transparent===!0&&k.side===Nn&&k.forceSinglePass===!1?(k.side=an,k.needsUpdate=!0,_.renderBufferDirect(V,U,G,k,R,ue),k.side=xn,k.needsUpdate=!0,_.renderBufferDirect(V,U,G,k,R,ue),k.side=Nn):_.renderBufferDirect(V,U,G,k,R,ue),R.onAfterRender(_,U,V,G,k,ue)}function ta(R,U,V){U.isScene!==!0&&(U=ve);let G=Fe.get(R),k=m.state.lights,ue=m.state.shadowsArray,Me=k.state.version,Pe=_e.getParameters(R,k.state,ue,U,V),Ue=_e.getProgramCacheKey(Pe),We=G.programs;G.environment=R.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(R.isMeshStandardMaterial?B:A).get(R.envMap||G.environment),We===void 0&&(R.addEventListener("dispose",ce),We=new Map,G.programs=We);let ke=We.get(Ue);if(ke!==void 0){if(G.currentProgram===ke&&G.lightsStateVersion===Me)return Kf(R,Pe),ke}else Pe.uniforms=_e.getUniforms(R),R.onBuild(V,Pe,_),R.onBeforeCompile(Pe,_),ke=_e.acquireProgram(Pe,Ue),We.set(Ue,ke),G.uniforms=Pe.uniforms;let He=G.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(He.clippingPlanes=De.uniform),Kf(R,Pe),G.needsLights=$g(R),G.lightsStateVersion=Me,G.needsLights&&(He.ambientLightColor.value=k.state.ambient,He.lightProbe.value=k.state.probe,He.directionalLights.value=k.state.directional,He.directionalLightShadows.value=k.state.directionalShadow,He.spotLights.value=k.state.spot,He.spotLightShadows.value=k.state.spotShadow,He.rectAreaLights.value=k.state.rectArea,He.ltc_1.value=k.state.rectAreaLTC1,He.ltc_2.value=k.state.rectAreaLTC2,He.pointLights.value=k.state.point,He.pointLightShadows.value=k.state.pointShadow,He.hemisphereLights.value=k.state.hemi,He.directionalShadowMap.value=k.state.directionalShadowMap,He.directionalShadowMatrix.value=k.state.directionalShadowMatrix,He.spotShadowMap.value=k.state.spotShadowMap,He.spotLightMatrix.value=k.state.spotLightMatrix,He.spotLightMap.value=k.state.spotLightMap,He.pointShadowMap.value=k.state.pointShadowMap,He.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=ke,G.uniformsList=null,ke}function Zf(R){if(R.uniformsList===null){let U=R.currentProgram.getUniforms();R.uniformsList=fr.seqWithValue(U.seq,R.uniforms)}return R.uniformsList}function Kf(R,U){let V=Fe.get(R);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function jg(R,U,V,G,k){U.isScene!==!0&&(U=ve),C.resetTextureUnits();let ue=U.fog,Me=G.isMeshStandardMaterial?U.environment:null,Pe=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:wt,Ue=(G.isMeshStandardMaterial?B:A).get(G.envMap||Me),We=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ke=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),He=!!V.morphAttributes.position,At=!!V.morphAttributes.normal,Ln=!!V.morphAttributes.color,Ht=Wi;G.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Ht=_.toneMapping);let gi=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_t=gi!==void 0?gi.length:0,Xe=Fe.get(G),wl=m.state.lights;if(K===!0&&(oe===!0||R!==v)){let kn=R===v&&G.id===L;De.setState(G,R,kn)}let St=!1;G.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==wl.state.version||Xe.outputColorSpace!==Pe||k.isBatchedMesh&&Xe.batching===!1||!k.isBatchedMesh&&Xe.batching===!0||k.isInstancedMesh&&Xe.instancing===!1||!k.isInstancedMesh&&Xe.instancing===!0||k.isSkinnedMesh&&Xe.skinning===!1||!k.isSkinnedMesh&&Xe.skinning===!0||k.isInstancedMesh&&Xe.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Xe.instancingColor===!1&&k.instanceColor!==null||Xe.envMap!==Ue||G.fog===!0&&Xe.fog!==ue||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==De.numPlanes||Xe.numIntersection!==De.numIntersection)||Xe.vertexAlphas!==We||Xe.vertexTangents!==ke||Xe.morphTargets!==He||Xe.morphNormals!==At||Xe.morphColors!==Ln||Xe.toneMapping!==Ht||Ie.isWebGL2===!0&&Xe.morphTargetsCount!==_t)&&(St=!0):(St=!0,Xe.__version=G.version);let ms=Xe.currentProgram;St===!0&&(ms=ta(G,U,k));let jf=!1,Qr=!1,Rl=!1,nn=ms.getUniforms(),gs=Xe.uniforms;if(xe.useProgram(ms.program)&&(jf=!0,Qr=!0,Rl=!0),G.id!==L&&(L=G.id,Qr=!0),jf||v!==R){nn.setValue(F,"projectionMatrix",R.projectionMatrix),nn.setValue(F,"viewMatrix",R.matrixWorldInverse);let kn=nn.map.cameraPosition;kn!==void 0&&kn.setValue(F,Re.setFromMatrixPosition(R.matrixWorld)),Ie.logarithmicDepthBuffer&&nn.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&nn.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,Qr=!0,Rl=!0)}if(k.isSkinnedMesh){nn.setOptional(F,k,"bindMatrix"),nn.setOptional(F,k,"bindMatrixInverse");let kn=k.skeleton;kn&&(Ie.floatVertexTextures?(kn.boneTexture===null&&kn.computeBoneTexture(),nn.setValue(F,"boneTexture",kn.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&(nn.setOptional(F,k,"batchingTexture"),nn.setValue(F,"batchingTexture",k._matricesTexture,C));let Cl=V.morphAttributes;if((Cl.position!==void 0||Cl.normal!==void 0||Cl.color!==void 0&&Ie.isWebGL2===!0)&&Ge.update(k,V,ms),(Qr||Xe.receiveShadow!==k.receiveShadow)&&(Xe.receiveShadow=k.receiveShadow,nn.setValue(F,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(gs.envMap.value=Ue,gs.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),Qr&&(nn.setValue(F,"toneMappingExposure",_.toneMappingExposure),Xe.needsLights&&Jg(gs,Rl),ue&&G.fog===!0&&se.refreshFogUniforms(gs,ue),se.refreshMaterialUniforms(gs,G,Y,H,ye),fr.upload(F,Zf(Xe),gs,C)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(fr.upload(F,Zf(Xe),gs,C),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&nn.setValue(F,"center",k.center),nn.setValue(F,"modelViewMatrix",k.modelViewMatrix),nn.setValue(F,"normalMatrix",k.normalMatrix),nn.setValue(F,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let kn=G.uniformsGroups;for(let Pl=0,Qg=kn.length;Pl<Qg;Pl++)if(Ie.isWebGL2){let Jf=kn[Pl];je.update(Jf,ms),je.bind(Jf,ms)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ms}function Jg(R,U){R.ambientLightColor.needsUpdate=U,R.lightProbe.needsUpdate=U,R.directionalLights.needsUpdate=U,R.directionalLightShadows.needsUpdate=U,R.pointLights.needsUpdate=U,R.pointLightShadows.needsUpdate=U,R.spotLights.needsUpdate=U,R.spotLightShadows.needsUpdate=U,R.rectAreaLights.needsUpdate=U,R.hemisphereLights.needsUpdate=U}function $g(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(R,U,V){Fe.get(R.texture).__webglTexture=U,Fe.get(R.depthTexture).__webglTexture=V;let G=Fe.get(R);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,U){let V=Fe.get(R);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(R,U=0,V=0){b=R,E=U,T=V;let G=!0,k=null,ue=!1,Me=!1;if(R){let Ue=Fe.get(R);Ue.__useDefaultFramebuffer!==void 0?(xe.bindFramebuffer(F.FRAMEBUFFER,null),G=!1):Ue.__webglFramebuffer===void 0?C.setupRenderTarget(R):Ue.__hasExternalTextures&&C.rebindTextures(R,Fe.get(R.texture).__webglTexture,Fe.get(R.depthTexture).__webglTexture);let We=R.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Me=!0);let ke=Fe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ke[U])?k=ke[U][V]:k=ke[U],ue=!0):Ie.isWebGL2&&R.samples>0&&C.useMultisampledRTT(R)===!1?k=Fe.get(R).__webglMultisampledFramebuffer:Array.isArray(ke)?k=ke[V]:k=ke,S.copy(R.viewport),I.copy(R.scissor),D=R.scissorTest}else S.copy(Z).multiplyScalar(Y).floor(),I.copy($).multiplyScalar(Y).floor(),D=re;if(xe.bindFramebuffer(F.FRAMEBUFFER,k)&&Ie.drawBuffers&&G&&xe.drawBuffers(R,k),xe.viewport(S),xe.scissor(I),xe.setScissorTest(D),ue){let Ue=Fe.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ue.__webglTexture,V)}else if(Me){let Ue=Fe.get(R.texture),We=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.__webglTexture,V||0,We)}L=-1},this.readRenderTargetPixels=function(R,U,V,G,k,ue,Me){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Me!==void 0&&(Pe=Pe[Me]),Pe){xe.bindFramebuffer(F.FRAMEBUFFER,Pe);try{let Ue=R.texture,We=Ue.format,ke=Ue.type;if(We!==gn&&me.convert(We)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let He=ke===Tn&&(Se.has("EXT_color_buffer_half_float")||Ie.isWebGL2&&Se.has("EXT_color_buffer_float"));if(ke!==ui&&me.convert(ke)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ke===ci&&(Ie.isWebGL2||Se.has("OES_texture_float")||Se.has("WEBGL_color_buffer_float")))&&!He){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=R.width-G&&V>=0&&V<=R.height-k&&F.readPixels(U,V,G,k,me.convert(We),me.convert(ke),ue)}finally{let Ue=b!==null?Fe.get(b).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,Ue)}}},this.copyFramebufferToTexture=function(R,U,V=0){let G=Math.pow(2,-V),k=Math.floor(U.image.width*G),ue=Math.floor(U.image.height*G);C.setTexture2D(U,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,R.x,R.y,k,ue),xe.unbindTexture()},this.copyTextureToTexture=function(R,U,V,G=0){let k=U.image.width,ue=U.image.height,Me=me.convert(V.format),Pe=me.convert(V.type);C.setTexture2D(V,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment),U.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,G,R.x,R.y,k,ue,Me,Pe,U.image.data):U.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,G,R.x,R.y,U.mipmaps[0].width,U.mipmaps[0].height,Me,U.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,G,R.x,R.y,Me,Pe,U.image),G===0&&V.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),xe.unbindTexture()},this.copyTextureToTexture3D=function(R,U,V,G,k=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ue=R.max.x-R.min.x+1,Me=R.max.y-R.min.y+1,Pe=R.max.z-R.min.z+1,Ue=me.convert(G.format),We=me.convert(G.type),ke;if(G.isData3DTexture)C.setTexture3D(G,0),ke=F.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)C.setTexture2DArray(G,0),ke=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let He=F.getParameter(F.UNPACK_ROW_LENGTH),At=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ln=F.getParameter(F.UNPACK_SKIP_PIXELS),Ht=F.getParameter(F.UNPACK_SKIP_ROWS),gi=F.getParameter(F.UNPACK_SKIP_IMAGES),_t=V.isCompressedTexture?V.mipmaps[k]:V.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,_t.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_t.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,R.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,R.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,R.min.z),V.isDataTexture||V.isData3DTexture?F.texSubImage3D(ke,k,U.x,U.y,U.z,ue,Me,Pe,Ue,We,_t.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),F.compressedTexSubImage3D(ke,k,U.x,U.y,U.z,ue,Me,Pe,Ue,_t.data)):F.texSubImage3D(ke,k,U.x,U.y,U.z,ue,Me,Pe,Ue,We,_t),F.pixelStorei(F.UNPACK_ROW_LENGTH,He),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ln),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ht),F.pixelStorei(F.UNPACK_SKIP_IMAGES,gi),k===0&&G.generateMipmaps&&F.generateMipmap(ke),xe.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),xe.unbindTexture()},this.resetState=function(){E=0,T=0,b=null,xe.reset(),Be.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===sh?"display-p3":"srgb",t.unpackColorSpace=$e.workingColorSpace===xc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ot?As:$p}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===As?ot:wt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Nu=class extends vo{};Nu.prototype.isWebGL1Renderer=!0;Ka=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Mo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_u,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new w,So=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ai(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_p=new w,yp=new at,vp=new at,JM=new w,Mp=new de,Ta=new w,ru=new Et,Sp=new de,ou=new Ai,ja=class extends ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=id,this.bindMatrix=new de,this.bindMatrixInverse=new de,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new et),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingBox.expandByPoint(Ta)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Et),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingSphere.expandByPoint(Ta)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ru.copy(this.boundingSphere),ru.applyMatrix4(s),e.ray.intersectsSphere(ru)!==!1&&(Sp.copy(s).invert(),ou.copy(e.ray).applyMatrix4(Sp),!(this.boundingBox!==null&&ou.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ou)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===id?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ex?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;yp.fromBufferAttribute(s.attributes.skinIndex,e),vp.fromBufferAttribute(s.attributes.skinWeight,e),_p.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=vp.getComponent(r);if(o!==0){let a=yp.getComponent(r);Mp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(JM.copy(_p).applyMatrix4(Mp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},bo=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ki=class extends Kt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=bt,u=bt,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bp=new de,$M=new de,Ja=class i{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new de)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new de;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:$M;bp.multiplyMatrices(a,t[r]),bp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ki(t,e,e,gn,ci);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new bo),this.bones.push(o),this.boneInverses.push(new de().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Rs=class extends mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},or=new de,Tp=new de,Aa=[],Ap=new et,QM=new de,so=new ct,ro=new Et,$a=class extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,QM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new et),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),Ap.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(Ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Et),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),ro.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(so.geometry=this.geometry,so.material=this.material,so.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(n),e.ray.intersectsSphere(ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),Tp.multiplyMatrices(n,or),so.matrixWorld=Tp,so.raycast(e,Aa);for(let o=0,a=Aa.length;o<a;o++){let c=Aa[o];c.instanceId=r,c.object=this,t.push(c)}Aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};Uu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,s=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let r=n[this.index];s.push(r),this.index++,r.start=e.start,r.count=e.count,r.z=t}reset(){this.list.length=0,this.index=0}},ar="batchId",Hi=new de,Ep=new de,nS=new de,wp=new de,au=new _r,Ea=new et,Ms=new Et,oo=new w,cu=new Uu,on=new ct,wa=[];Qa=class extends ct{get maxGeometryCount(){return this._maxGeometryCount}constructor(e,t,n=t*2,s){super(new Xt,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawRanges=[],this._reservedRanges=[],this._visibility=[],this._active=[],this._bounds=[],this._maxGeometryCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._visibilityChanged=!0,this._matricesTexture=null,this._initMatricesTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxGeometryCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Ki(t,e,e,gn,ci);this._matricesTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,s=this._maxGeometryCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let a in e.attributes){let c=e.getAttribute(a),{array:l,itemSize:u,normalized:h}=c,f=new l.constructor(n*u),d=new c.constructor(f,u,h);d.setUsage(c.usage),t.setAttribute(a,d)}if(e.getIndex()!==null){let a=n>65536?new Uint32Array(r):new Uint16Array(r);t.setIndex(new mt(a,1))}let o=s>65536?new Uint32Array(n):new Uint16Array(n);t.setAttribute(ar,new mt(o,1)),this._geometryInitialized=!0}}_validateGeometry(e){if(e.getAttribute(ar))throw new Error(`BatchedMesh: Geometry cannot use attribute "${ar}"`);let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(n===ar)continue;if(!e.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=e.getAttribute(n),r=t.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new et);let e=this._geometryCount,t=this.boundingBox,n=this._active;t.makeEmpty();for(let s=0;s<e;s++)n[s]!==!1&&(this.getMatrixAt(s,Hi),this.getBoundingBoxAt(s,Ea).applyMatrix4(Hi),t.union(Ea))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Et);let e=this._geometryCount,t=this.boundingSphere,n=this._active;t.makeEmpty();for(let s=0;s<e;s++)n[s]!==!1&&(this.getMatrixAt(s,Hi),this.getBoundingSphereAt(s,Ms).applyMatrix4(Hi),t.union(Ms))}addGeometry(e,t=-1,n=-1){if(this._initializeGeometry(e),this._validateGeometry(e),this._geometryCount>=this._maxGeometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");let s={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1},r=null,o=this._reservedRanges,a=this._drawRanges,c=this._bounds;this._geometryCount!==0&&(r=o[o.length-1]),t===-1?s.vertexCount=e.getAttribute("position").count:s.vertexCount=t,r===null?s.vertexStart=0:s.vertexStart=r.vertexStart+r.vertexCount;let l=e.getIndex(),u=l!==null;if(u&&(n===-1?s.indexCount=l.count:s.indexCount=n,r===null?s.indexStart=0:s.indexStart=r.indexStart+r.indexCount),s.indexStart!==-1&&s.indexStart+s.indexCount>this._maxIndexCount||s.vertexStart+s.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let h=this._visibility,f=this._active,d=this._matricesTexture,g=this._matricesTexture.image.data;h.push(!0),f.push(!0);let x=this._geometryCount;this._geometryCount++,nS.toArray(g,x*16),d.needsUpdate=!0,o.push(s),a.push({start:u?s.indexStart:s.vertexStart,count:-1}),c.push({boxInitialized:!1,box:new et,sphereInitialized:!1,sphere:new Et});let m=this.geometry.getAttribute(ar);for(let p=0;p<s.vertexCount;p++)m.setX(s.vertexStart+p,x);return m.needsUpdate=!0,this.setGeometryAt(x,e),x}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._reservedRanges[e];if(s&&o.count>a.indexCount||t.attributes.position.count>a.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.vertexCount;for(let d in n.attributes){if(d===ar)continue;let g=t.getAttribute(d),x=n.getAttribute(d);iS(g,x,c);let m=g.itemSize;for(let p=g.count,y=l;p<y;p++){let _=c+p;for(let M=0;M<m;M++)x.setComponent(_,M,0)}x.needsUpdate=!0}if(s){let d=a.indexStart;for(let g=0;g<o.count;g++)r.setX(d+g,c+o.getX(g));for(let g=o.count,x=a.indexCount;g<x;g++)r.setX(d+g,c);r.needsUpdate=!0}let u=this._bounds[e];t.boundingBox!==null?(u.box.copy(t.boundingBox),u.boxInitialized=!0):u.boxInitialized=!1,t.boundingSphere!==null?(u.sphere.copy(t.boundingSphere),u.sphereInitialized=!0):u.sphereInitialized=!1;let h=this._drawRanges[e],f=t.getAttribute("position");return h.count=s?o.count:f.count,this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._active;return e>=t.length||t[e]===!1?this:(t[e]=!1,this._visibilityChanged=!0,this)}getBoundingBoxAt(e,t){if(this._active[e]===!1)return this;let s=this._bounds[e],r=s.box,o=this.geometry;if(s.boxInitialized===!1){r.makeEmpty();let a=o.index,c=o.attributes.position,l=this._drawRanges[e];for(let u=l.start,h=l.start+l.count;u<h;u++){let f=u;a&&(f=a.getX(f)),r.expandByPoint(oo.fromBufferAttribute(c,f))}s.boxInitialized=!0}return t.copy(r),t}getBoundingSphereAt(e,t){if(this._active[e]===!1)return this;let s=this._bounds[e],r=s.sphere,o=this.geometry;if(s.sphereInitialized===!1){r.makeEmpty(),this.getBoundingBoxAt(e,Ea),Ea.getCenter(r.center);let a=o.index,c=o.attributes.position,l=this._drawRanges[e],u=0;for(let h=l.start,f=l.start+l.count;h<f;h++){let d=h;a&&(d=a.getX(d)),oo.fromBufferAttribute(c,d),u=Math.max(u,r.center.distanceToSquared(oo))}r.radius=Math.sqrt(u),s.sphereInitialized=!0}return t.copy(r),t}setMatrixAt(e,t){let n=this._active,s=this._matricesTexture,r=this._matricesTexture.image.data,o=this._geometryCount;return e>=o||n[e]===!1?this:(t.toArray(r,e*16),s.needsUpdate=!0,this)}getMatrixAt(e,t){let n=this._active,s=this._matricesTexture.image.data,r=this._geometryCount;return e>=r||n[e]===!1?null:t.fromArray(s,e*16)}setVisibleAt(e,t){let n=this._visibility,s=this._active,r=this._geometryCount;return e>=r||s[e]===!1||n[e]===t?this:(n[e]=t,this._visibilityChanged=!0,this)}getVisibleAt(e){let t=this._visibility,n=this._active,s=this._geometryCount;return e>=s||n[e]===!1?!1:t[e]}raycast(e,t){let n=this._visibility,s=this._active,r=this._drawRanges,o=this._geometryCount,a=this.matrixWorld,c=this.geometry;on.material=this.material,on.geometry.index=c.index,on.geometry.attributes=c.attributes,on.geometry.boundingBox===null&&(on.geometry.boundingBox=new et),on.geometry.boundingSphere===null&&(on.geometry.boundingSphere=new Et);for(let l=0;l<o;l++){if(!n[l]||!s[l])continue;let u=r[l];on.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(l,on.matrixWorld).premultiply(a),this.getBoundingBoxAt(l,on.geometry.boundingBox),this.getBoundingSphereAt(l,on.geometry.boundingSphere),on.raycast(e,wa);for(let h=0,f=wa.length;h<f;h++){let d=wa[h];d.object=this,d.batchId=l,t.push(d)}wa.length=0}on.material=null,on.geometry.index=null,on.geometry.attributes={},on.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._drawRanges=e._drawRanges.map(t=>({...t})),this._reservedRanges=e._reservedRanges.map(t=>({...t})),this._visibility=e._visibility.slice(),this._active=e._active.slice(),this._bounds=e._bounds.map(t=>({boxInitialized:t.boxInitialized,box:t.box.clone(),sphereInitialized:t.sphereInitialized,sphere:t.sphere.clone()})),this._maxGeometryCount=e._maxGeometryCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.slice(),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this}onBeforeRender(e,t,n,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=s.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._visibility,l=this._multiDrawStarts,u=this._multiDrawCounts,h=this._drawRanges,f=this.perObjectFrustumCulled;f&&(wp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),au.setFromProjectionMatrix(wp,e.isWebGPURenderer?go:li));let d=0;if(this.sortObjects){Ep.copy(this.matrixWorld).invert(),oo.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Ep);for(let m=0,p=c.length;m<p;m++)if(c[m]){this.getMatrixAt(m,Hi),this.getBoundingSphereAt(m,Ms).applyMatrix4(Hi);let y=!1;if(f&&(y=!au.intersectsSphere(Ms)),!y){let _=oo.distanceTo(Ms.center);cu.push(h[m],_)}}let g=cu.list,x=this.customSort;x===null?g.sort(r.transparent?tS:eS):x.call(this,g,n);for(let m=0,p=g.length;m<p;m++){let y=g[m];l[d]=y.start*a,u[d]=y.count,d++}cu.reset()}else for(let g=0,x=c.length;g<x;g++)if(c[g]){let m=!1;if(f&&(this.getMatrixAt(g,Hi),this.getBoundingSphereAt(g,Ms).applyMatrix4(Hi),m=!au.intersectsSphere(Ms)),!m){let p=h[g];l[d]=p.start*a,u[d]=p.count,d++}}this._multiDrawCount=d,this._visibilityChanged=!1}onBeforeShadow(e,t,n,s,r,o){this.onBeforeRender(e,null,s,r,o)}},To=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rp=new w,Cp=new w,Pp=new de,lu=new Ai,Ra=new Et,Mr=class extends yt{constructor(e=new Xt,t=new To){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Rp.fromBufferAttribute(t,s-1),Cp.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Rp.distanceTo(Cp);e.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;Pp.copy(s).invert(),lu.copy(e.ray).applyMatrix4(Pp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new w,u=new w,h=new w,f=new w,d=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let _=p,M=y-1;_<M;_+=d){let E=g.getX(_),T=g.getX(_+1);if(l.fromBufferAttribute(m,E),u.fromBufferAttribute(m,T),lu.distanceSqToSegment(l,u,f,h)>c)continue;f.applyMatrix4(this.matrixWorld);let L=e.ray.origin.distanceTo(f);L<e.near||L>e.far||t.push({distance:L,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let _=p,M=y-1;_<M;_+=d){if(l.fromBufferAttribute(m,_),u.fromBufferAttribute(m,_+1),lu.distanceSqToSegment(l,u,f,h)>c)continue;f.applyMatrix4(this.matrixWorld);let T=e.ray.origin.distanceTo(f);T<e.near||T>e.far||t.push({distance:T,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Ip=new w,Lp=new w,ec=class extends Mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ip.fromBufferAttribute(t,s),Lp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ip.distanceTo(Lp);e.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},tc=class extends Mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ao=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zp=new de,Ou=new Ai,Ca=new Et,Pa=new w,nc=class extends yt{constructor(e=new Xt,t=new Ao){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;zp.copy(s).invert(),Ou.copy(e.ray).applyMatrix4(zp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);Pa.fromBufferAttribute(h,m),Dp(Pa,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Pa.fromBufferAttribute(h,g),Dp(Pa,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ic=class extends Kt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fu=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new he:new w);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new w,s=[],r=[],o=[],a=new w,c=new de;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new w)}r[0]=new w,o[0]=new w;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Nt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Nt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};Ia=new w,uu=new ah,hu=new ah,fu=new ah,Cs=class extends Fu{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new w){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ia.subVectors(s[0],s[1]).add(s[0]),l=Ia);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ia.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ia),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),uu.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,x,m),hu.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,x,m),fu.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),hu.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),fu.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(uu.calc(c),hu.calc(c),fu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new w().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},sc=class i extends Xt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new w,g=new he;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let y=p+m,_=y,M=y+n+1,E=y+n+2,T=y+1;a.push(_,M,T),a.push(M,E,T)}}this.setIndex(a),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},rc=class extends xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ei=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wn=class extends Ei{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},oc=class extends An{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bu=class extends ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cd,endingEnd:Cd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pd:r=e,a=2*t-n;break;case Id:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Pd:o=e,c=2*n-t;break;case Id:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,M=d*m-d*x;for(let E=0;E!==a;++E)r[E]=p*o[u+E]+y*o[l+E]+_*o[c+E]+M*o[h+E];return r}},ku=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Hu=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=La(t,this.TimeBufferType),this.values=La(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:La(e.times,Array),values:La(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case Es:t=this.InterpolantFactoryMethodLinear;break;case Ul:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Es;case this.InterpolantFactoryMethodSmooth:return Ul}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&sS(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ul,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Es;Ji=class extends Xn{};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=mr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;ac=class extends Xn{};ac.prototype.ValueTypeName="color";wi=class extends Xn{};wi.prototype.ValueTypeName="number";Vu=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)ei.slerpFlat(r,0,o,l-a,o,l,c);return r}},hi=class extends Xn{InterpolantFactoryMethodLinear(e){return new Vu(this.times,this.values,this.getValueSize(),e)}};hi.prototype.ValueTypeName="quaternion";hi.prototype.DefaultInterpolation=Es;hi.prototype.InterpolantFactoryMethodSmooth=void 0;$i=class extends Xn{};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=mr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;Ri=class extends Xn{};Ri.prototype.ValueTypeName="vector";cc=class{constructor(e,t=-1,n,s=Nx){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Qn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(aS(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=rS(c);c=Np(c,1,u),l=Np(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new wi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,x){if(d.length!==0){let m=[],p=[];um(d,m,p,g),m.length!==0&&x.push(new h(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){let _=f[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}s.push(new wi(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(Ri,d+".position",f,"pos",s),n(hi,d+".quaternion",f,"rot",s),n(Ri,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};Gi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Eo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},cS=new Eo,Ci=class{constructor(e){this.manager=e!==void 0?e:cS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ci.DEFAULT_MATERIAL_NAME="__DEFAULT";Si={},Gu=class extends Error{constructor(e,t){super(e),this.response=t}},wo=class extends Ci{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Gi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Si[e]!==void 0){Si[e].push({onLoad:t,onProgress:n,onError:s});return}Si[e]=[],Si[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||l.body===void 0||l.body.getReader===void 0)return l;let u=Si[e],h=l.body.getReader(),f=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){y();function y(){h.read().then(({done:_,value:M})=>{if(_)p.close();else{x+=M.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let T=0,b=u.length;T<b;T++){let L=u[T];L.onProgress&&L.onProgress(E)}p.enqueue(M),y()}})}}});return new Response(m)}else throw new Gu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Gi.add(e,l);let u=Si[e];delete Si[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Si[e];if(u===void 0)throw this.manager.itemError(e),l;delete Si[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Wu=class extends Ci{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Gi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=xo("img");function c(){u(),Gi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},Sr=class extends Ci{constructor(e){super(e)}load(e,t,n,s){let r=new Kt,o=new Wu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},br=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},lc=class extends br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},du=new de,Up=new w,Op=new w,Ro=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Up.setFromMatrixPosition(e.matrixWorld),t.position.copy(Up),Op.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Op),t.updateMatrixWorld(),du.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(du),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(du)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xu=class extends Ro{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Tr=class extends br{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Xu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Fp=new de,ao=new w,pu=new w,qu=class extends Ro{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ao.setFromMatrixPosition(e.matrixWorld),n.position.copy(ao),pu.copy(n.position),pu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(pu),n.updateMatrixWorld(),s.makeTranslation(-ao.x,-ao.y,-ao.z),Fp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fp)}},Ps=class extends br{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Yu=class extends Ro{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ar=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Yu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Qi=class{static decodeText(e){if(typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch(n){return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},uc=class extends Ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Gi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Gi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Gi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Gi.add(e,c),r.manager.itemStart(e)}},hc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Bp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Bp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};ch="\\[\\]\\.:\\/",lS=new RegExp("["+ch+"]","g"),lh="[^"+ch+"]",uS="[^"+ch.replace("\\.","")+"]",hS=/((?:WC+[\/:])*)/.source.replace("WC",lh),fS=/(WCOD+)?/.source.replace("WCOD",uS),dS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),pS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),mS=new RegExp("^"+hS+fS+dS+pS+"$"),gS=["material","materials","bones","map"],Zu=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lS,"")}static parseTrackName(e){let t=mS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gS.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Zu;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];J2=new Float32Array(1),Co=class{constructor(e,t,n=0,s=1/0){this.ray=new Ai(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new _o,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Ku(e,this,n,t),n.sort(kp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ku(e[s],this,n,t);return n.sort(kp),n}};Hp=new w,za=new w,wn=class{constructor(e=new w,t=new w){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Hp.subVectors(e,this.start),za.subVectors(this.end,this.start);let n=za.dot(za),r=za.dot(Hp)/n;return t&&(r=Nt(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160")});function uh(i,e){if(e===Jp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Io||e===gc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Io)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var fm=le(()=>{tt()});function xS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function vS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ei({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xn})),i.DefaultMaterial}function Is(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ts(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function MS(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function SS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function bS(i){let e,t=i.extensions&&i.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+dh(t.attributes):e=i.indices+":"+dh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+dh(i.targets[n]);return e}function dh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Oh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function TS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}function ES(i,e,t){let n=e.attributes,s=new et;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new w(c[0],c[1],c[2]),new w(l[0],l[1],l[2])),a.normalized){let u=Oh(Rr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new w,c=new w;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Oh(Rr[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Et;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function gm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Uh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return $e.workingColorSpace!==wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),ts(i,e),ES(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?MS(i,e.targets,t):i})}var zo,Ke,ph,mh,gh,xh,_h,yh,vh,Mh,Sh,bh,Th,Ah,Eh,wh,Rh,Ch,Ph,xm,Lo,dm,Ih,Lh,zh,Dh,yc,_S,Nh,qn,Rr,pm,mm,hh,Uh,es,yS,fh,AS,Fh,_m=le(()=>{tt();fm();zo=class extends Ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Ph(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Qi.extractUrlBase(e);o=Qi.resolveURL(l,this.path)}else o=Qi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new wo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===xm){try{o[Ke.KHR_BINARY_GLTF]=new Ih(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Fh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Ke.KHR_MATERIALS_UNLIT:o[h]=new mh;break;case Ke.KHR_DRACO_MESH_COMPRESSION:o[h]=new Lh(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:o[h]=new zh;break;case Ke.KHR_MESH_QUANTIZATION:o[h]=new Dh;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ph=class{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new ge(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],wt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ar(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ps(u),l.distance=h;break;case"spot":l=new Tr(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ts(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},mh=class{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return En}extendParams(e,t,n){let s=[];e.color=new ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],wt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ot))}return Promise.all(s)}},gh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},xh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(a,a)}return Promise.all(r)}},_h=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},yh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],wt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ot)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},vh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(a[0],a[1],a[2],wt),Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},bh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(a[0],a[1],a[2],wt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ot)),Promise.all(r)}},Th=class{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ah=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Eh=class{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},wh=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Rh=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ch=class{constructor(e){this.name=Ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Ph=class{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==qn.TRIANGLES&&l.mode!==qn.TRIANGLE_STRIP&&l.mode!==qn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let g of h){let x=new de,m=new w,p=new ei,y=new w(1,1,1),_=new $a(g.geometry,g.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&y.fromBufferAttribute(c.SCALE,M),_.setMatrixAt(M,x.compose(m,p,y));for(let M in c)if(M==="_COLOR_0"){let E=c[M];_.instanceColor=new Rs(E.array,E.itemSize,E.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,c[M]);yt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},xm="glTF",Lo=12,dm={JSON:1313821514,BIN:5130562},Ih=class{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Lo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Lo,r=new DataView(e,Lo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===dm.JSON){let l=new Uint8Array(e,Lo+o,a);this.content=n.decode(l)}else if(c===dm.BIN){let l=Lo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Lh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Uh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Uh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Rr[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}h(d)},a,l,wt,f)})})}},zh=class{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Dh=class{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}},yc=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,y=1-m,_=p-f+h;for(let M=0;M!==a;M++){let E=o[x+M+a],T=o[x+M+c]*u,b=o[g+M+a],L=o[g+M]*u;r[M]=y*E+_*T+m*b+p*L}return r}},_S=new ei,Nh=class extends yc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return _S.fromArray(r).normalize().toArray(r),r}},qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Rr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pm={9728:bt,9729:pn,9984:Ua,9985:th,9986:co,9987:Xi},mm={33071:Un,33648:mo,10497:_n},hh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Uh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},yS={CUBICSPLINE:void 0,LINEAR:Es,STEP:mr},fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};AS=new de,Fh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new xS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator!="undefined"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap=="undefined"||n||s&&r<98?this.textureLoader=new Sr(this.options.manager):this.textureLoader=new uc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Is(r,a,s),ts(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Qi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=hh[s.type],a=Rr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new mt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=hh[s.type],l=Rr[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==h){let p=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(y);_||(x=new l(a,p*d,s.count*d/u),_=new Mo(x,d/u),t.cache.add(y,_)),m=new So(_,c,f%d/u,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),m=new mt(x,c,g);if(s.sparse!==void 0){let p=hh.SCALAR,y=Rr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,E=new y(o[1],_,s.sparse.count*p),T=new l(o[2],M,s.sparse.count*c);a!==null&&(m=new mt(m.array.slice(),m.itemSize,m.normalized));for(let b=0,L=E.length;b<L;b++){let v=E[b];if(m.setX(v,T[b*c]),c>=2&&m.setY(v,T[b*c+1]),c>=3&&m.setZ(v,T[b*c+2]),c>=4&&m.setW(v,T[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=pm[f.magFilter]||pn,u.minFilter=pm[f.minFilter]||Xi,u.wrapS=mm[f.wrapS]||_n,u.wrapT=mm[f.wrapT]||_n,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Kt(x);m.needsUpdate=!0,f(m)}),t.load(Qi.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),h.userData.mimeType=o.mimeType||TS(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ao,An.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new To,An.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ei}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Ke.KHR_MATERIALS_UNLIT]){let h=s[Ke.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new ge(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],wt),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,ot)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Nn);let u=r.alphaMode||fh.OPAQUE;if(u===fh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===fh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==En&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==En&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==En){let h=r.emissiveFactor;a.emissive=new ge().setRGB(h[0],h[1],h[2],wt)}return r.emissiveTexture!==void 0&&o!==En&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ot)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ts(h,r),t.associations.set(h,{materials:e}),r.extensions&&Is(s,h,r),h})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return gm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=bS(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=gm(new Xt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?vS(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let x=u[d],m=o[d],p,y=l[d];if(m.mode===qn.TRIANGLES||m.mode===qn.TRIANGLE_STRIP||m.mode===qn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ja(x,y):new ct(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===qn.TRIANGLE_STRIP?p.geometry=uh(p.geometry,gc):m.mode===qn.TRIANGLE_FAN&&(p.geometry=uh(p.geometry,Io));else if(m.mode===qn.LINES)p=new ec(x,y);else if(m.mode===qn.LINE_STRIP)p=new Mr(x,y);else if(m.mode===qn.LINE_LOOP)p=new tc(x,y);else if(m.mode===qn.POINTS)p=new nc(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&SS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ts(p,r),m.extensions&&Is(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Is(s,h[0],r),h[0];let f=new bn;r.extensions&&Is(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ut(em.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Zi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ts(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new de;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ja(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let y=0,_=f.length;y<_;y++){let M=f[y],E=d[y],T=g[y],b=x[y],L=m[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let v=n._createAnimationTracks(M,E,T,b,L);if(v)for(let S=0;S<v.length;S++)p.push(v[S])}return new cc(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,AS)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new bo:l.length>1?u=new bn:l.length===1?u=l[0]:u=new yt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ts(u,r),r.extensions&&Is(n,u,r),r.matrix!==void 0){let h=new de;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new bn;n.name&&(r.name=s.createUniqueName(n.name)),ts(r,n),n.extensions&&Is(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof An||f instanceof Kt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];es[r.path]===es.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(es[r.path]){case es.weights:l=wi;break;case es.rotation:l=hi;break;case es.position:case es.scale:l=Ri;break;default:n.itemSize===1?l=wi:l=Ri;break}let u=s.interpolation!==void 0?yS[s.interpolation]:Es,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+es[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Oh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof hi?Nh:yc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var ns,vc=le(()=>{ns={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var yn,wS,Bh,RS,fi,Ls=le(()=>{tt();yn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},wS=new Zi(-1,1,1,-1,0,1),Bh=class extends Xt{constructor(){super(),this.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gt([0,2,0,0,2,0],2))}},RS=new Bh,fi=class{constructor(e){this._mesh=new ct(RS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,wS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Mc,ym=le(()=>{tt();Ls();Mc=class extends yn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Rn.clone(e.uniforms),this.material=new xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new fi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Do,Sc,kh=le(()=>{Ls();Do=class extends yn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Sc=class extends yn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var bc,vm=le(()=>{tt();vc();ym();kh();kh();bc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new he);this._width=n.width,this._height=n.height,t=new Wt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mc(ns),this.copyPass.material.blending=Ot,this.clock=new hc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Do!==void 0&&(o instanceof Do?n=!0:o instanceof Sc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Tc,Mm=le(()=>{tt();Ls();Tc=class extends yn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ge}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}});function Sm(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=CS(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],c=2*Math.PI*a/n,l=new w(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Ki(s,e,e);return r.wrapS=_n,r.wrapT=_n,r.needsUpdate=!0,r}function CS(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var No,Uo,Ac,bm=le(()=>{tt();No={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new he},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new de},cameraProjectionMatrixInverse:{value:new de},cameraWorldMatrix:{value:new de},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new w(-1,-1,-1)},sceneBoxMax:{value:new w(1,1,1)}},vertexShader:`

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
		}`},Uo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Ac={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`}});function Hh(i,e,t){let n=PS(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function PS(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new w(Math.cos(r),Math.sin(r),o))}return n}var Oo,Tm=le(()=>{tt();Oo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Hh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new he},cameraProjectionMatrixInverse:{value:new de},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`}});var Ec,Am=le(()=>{Ec=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,c=Math.floor(e+a),l=Math.floor(t+a),u=(3-Math.sqrt(3))/6,h=(c+l)*u,f=c-h,d=l-h,g=e-f,x=t-d,m,p;g>x?(m=1,p=0):(m=0,p=1);let y=g-m+u,_=x-p+u,M=g-1+2*u,E=x-1+2*u,T=c&255,b=l&255,L=this.perm[T+this.perm[b]]%12,v=this.perm[T+m+this.perm[b+p]]%12,S=this.perm[T+1+this.perm[b+1]]%12,I=.5-g*g-x*x;I<0?n=0:(I*=I,n=I*I*this.dot(this.grad3[L],g,x));let D=.5-y*y-_*_;D<0?s=0:(D*=D,s=D*D*this.dot(this.grad3[v],y,_));let O=.5-M*M-E*E;return O<0?r=0:(O*=O,r=O*O*this.dot(this.grad3[S],M,E)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,l=(e+t+n)*.3333333333333333,u=Math.floor(e+l),h=Math.floor(t+l),f=Math.floor(n+l),d=1/6,g=(u+h+f)*d,x=u-g,m=h-g,p=f-g,y=e-x,_=t-m,M=n-p,E,T,b,L,v,S;y>=_?_>=M?(E=1,T=0,b=0,L=1,v=1,S=0):y>=M?(E=1,T=0,b=0,L=1,v=0,S=1):(E=0,T=0,b=1,L=1,v=0,S=1):_<M?(E=0,T=0,b=1,L=0,v=1,S=1):y<M?(E=0,T=1,b=0,L=0,v=1,S=1):(E=0,T=1,b=0,L=1,v=1,S=0);let I=y-E+d,D=_-T+d,O=M-b+d,P=y-L+2*d,N=_-v+2*d,H=M-S+2*d,Y=y-1+3*d,q=_-1+3*d,W=M-1+3*d,Z=u&255,$=h&255,re=f&255,X=this.perm[Z+this.perm[$+this.perm[re]]]%12,K=this.perm[Z+E+this.perm[$+T+this.perm[re+b]]]%12,oe=this.perm[Z+L+this.perm[$+v+this.perm[re+S]]]%12,ye=this.perm[Z+1+this.perm[$+1+this.perm[re+1]]]%12,pe=.6-y*y-_*_-M*M;pe<0?s=0:(pe*=pe,s=pe*pe*this.dot3(this.grad3[X],y,_,M));let Ee=.6-I*I-D*D-O*O;Ee<0?r=0:(Ee*=Ee,r=Ee*Ee*this.dot3(this.grad3[K],I,D,O));let Re=.6-P*P-N*N-H*H;Re<0?o=0:(Re*=Re,o=Re*Re*this.dot3(this.grad3[oe],P,N,H));let ve=.6-Y*Y-q*q-W*W;return ve<0?a=0:(ve*=ve,a=ve*ve*this.dot3(this.grad3[ye],Y,q,W)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,u,h,f,d,g,x=(e+t+n+s)*c,m=Math.floor(e+x),p=Math.floor(t+x),y=Math.floor(n+x),_=Math.floor(s+x),M=(m+p+y+_)*l,E=m-M,T=p-M,b=y-M,L=_-M,v=e-E,S=t-T,I=n-b,D=s-L,O=v>S?32:0,P=v>I?16:0,N=S>I?8:0,H=v>D?4:0,Y=S>D?2:0,q=I>D?1:0,W=O+P+N+H+Y+q,Z=o[W][0]>=3?1:0,$=o[W][1]>=3?1:0,re=o[W][2]>=3?1:0,X=o[W][3]>=3?1:0,K=o[W][0]>=2?1:0,oe=o[W][1]>=2?1:0,ye=o[W][2]>=2?1:0,pe=o[W][3]>=2?1:0,Ee=o[W][0]>=1?1:0,Re=o[W][1]>=1?1:0,ve=o[W][2]>=1?1:0,Ze=o[W][3]>=1?1:0,F=v-Z+l,Dt=S-$+l,Se=I-re+l,Ie=D-X+l,xe=v-K+2*l,st=S-oe+2*l,Fe=I-ye+2*l,C=D-pe+2*l,A=v-Ee+3*l,B=S-Re+3*l,Q=I-ve+3*l,J=D-Ze+3*l,ee=v-1+4*l,_e=S-1+4*l,se=I-1+4*l,fe=D-1+4*l,be=m&255,De=p&255,j=y&255,Je=_&255,Ge=a[be+a[De+a[j+a[Je]]]]%32,Ne=a[be+Z+a[De+$+a[j+re+a[Je+X]]]]%32,Te=a[be+K+a[De+oe+a[j+ye+a[Je+pe]]]]%32,me=a[be+Ee+a[De+Re+a[j+ve+a[Je+Ze]]]]%32,Be=a[be+1+a[De+1+a[j+1+a[Je+1]]]]%32,je=.6-v*v-S*S-I*I-D*D;je<0?u=0:(je*=je,u=je*je*this.dot4(r[Ge],v,S,I,D));let nt=.6-F*F-Dt*Dt-Se*Se-Ie*Ie;nt<0?h=0:(nt*=nt,h=nt*nt*this.dot4(r[Ne],F,Dt,Se,Ie));let Oe=.6-xe*xe-st*st-Fe*Fe-C*C;Oe<0?f=0:(Oe*=Oe,f=Oe*Oe*this.dot4(r[Te],xe,st,Fe,C));let te=.6-A*A-B*B-Q*Q-J*J;te<0?d=0:(te*=te,d=te*te*this.dot4(r[me],A,B,Q,J));let z=.6-ee*ee-_e*_e-se*se-fe*fe;return z<0?g=0:(z*=z,g=z*z*this.dot4(r[Be],ee,_e,se,fe)),27*(u+h+f+d+g)}}});var Cr,Em=le(()=>{tt();Ls();bm();Tm();vc();Am();Cr=class i extends yn{constructor(e,t,n,s,r,o,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Sm(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Wt(this.width,this.height,{type:Tn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new xt({defines:Object.assign({},No.defines),uniforms:Rn.clone(No.uniforms),vertexShader:No.vertexShader,fragmentShader:No.fragmentShader,blending:Ot,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.definesPERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new oc,this.normalMaterial.blending=Ot,this.pdMaterial=new xt({defines:Object.assign({},Oo.defines),uniforms:Rn.clone(Oo.uniforms),vertexShader:Oo.vertexShader,fragmentShader:Oo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new xt({defines:Object.assign({},Uo.defines),uniforms:Rn.clone(Uo.uniforms),vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader,blending:Ot}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new xt({uniforms:Rn.clone(ns.uniforms),vertexShader:ns.vertexShader,fragmentShader:ns.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:pc,blendDst:Er,blendEquation:Vn,blendSrcAlpha:dc,blendDstAlpha:Er,blendEquationAlpha:Vn}),this.blendMaterial=new xt({uniforms:Rn.clone(Ac.uniforms),vertexShader:Ac.vertexShader,fragmentShader:Ac.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ju,blendSrc:pc,blendDst:Er,blendEquation:Vn,blendSrcAlpha:dc,blendDstAlpha:Er,blendEquationAlpha:Vn}),this.fsQuad=new fi(null),this.originalClearColor=new ge,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new vr,this.depthTexture.format=qi,this.depthTexture.type=Ti,this.normalRenderTarget=new Wt(this.width,this.height,{minFilter:bt,magFilter:bt,type:Tn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Hh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ot,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ot,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ot,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ot,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ot,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,s,r){e.getClearColor(this.originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}renderOverride(e,t,n,s,r){e.getClearColor(this.originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){let s=t.get(n);n.visible=s}),t.clear()}generateNoise(e=64){let t=new Ec,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let c=o,l=a;s[(o*e+a)*4]=(t.noise(c,l)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let r=new Ki(s,e,e,gn,ui);return r.wrapS=_n,r.wrapT=_n,r.needsUpdate=!0,r}};Cr.OUTPUT={Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5}});var wm,Rm=le(()=>{wm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var wc,Cm=le(()=>{tt();Ls();Rm();wc=class extends yn{constructor(){super();let e=wm;this.uniforms=Rn.clone(e.uniforms),this.material=new rc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new fi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ju?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===$u?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Qu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Po?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===eh&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Pm,Im=le(()=>{tt();Pm={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var Pr,Lm=le(()=>{tt();Ls();vc();Im();Pr=class i extends yn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new ge(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Wt(r,o,{type:Tn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Wt(r,o,{type:Tn});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Wt(r,o,{type:Tn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Pm;this.highPassUniforms=Rn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new he(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=ns;this.copyUniforms=Rn.clone(u.uniforms),this.blendMaterial=new xt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Da,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ge,this.oldClearAlpha=1,this.basic=new En,this.fsQuad=new fi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new he(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new xt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};Pr.BlurDirectionX=new he(1,0);Pr.BlurDirectionY=new he(0,1)});var Vh,zm=le(()=>{Vh={floors:[{name:"CONSULT. INDIF. 01",floor:"terreo",kind:"consultorio",x0:17.95,x1:21.35,z0:13.86,z1:17.08,mat:"porcelain"},{name:"CONSULT. INDIF. 02",floor:"terreo",kind:"consultorio",x0:21.46,x1:24.85,z0:13.86,z1:17.08,mat:"porcelain"},{name:"CONSULT. INDIF. 03",floor:"terreo",kind:"consultorio",x0:24.96,x1:28.35,z0:13.86,z1:17.08,mat:"porcelain"},{name:"CONSULT. UROLOGIA / GINECOLOGIA",floor:"terreo",kind:"consultorio",x0:28.47,x1:32.55,z0:13.87,z1:17.08,mat:"porcelain"},{name:"TESTE ERGOM\xC9TRICO",floor:"terreo",kind:"exame",x0:17.96,x1:20.94,z0:8.11,z1:12.16,mat:"porcelain"},{name:"VESTI\xC1RIO",floor:"terreo",kind:"vestiario",x0:21.05,x1:22.55,z0:8.11,z1:9.98,mat:"vinyl"},{name:"ULTRASSONOGRAFIA",floor:"terreo",kind:"exame",x0:22.65,x1:25.04,z0:8.11,z1:12.1,mat:"porcelain"},{name:"SALA DE PROCEDIMENTOS",floor:"terreo",kind:"exame",x0:25.17,x1:28.05,z0:8.11,z1:12.1,mat:"porcelain"},{name:"CONSULT. INDIF. 04",floor:"terreo",kind:"consultorio",x0:29.75,x1:32.55,z0:7.94,z1:12.1,mat:"porcelain"},{name:"SALA DE UTILIDADES",floor:"terreo",kind:"utilidades",x0:29.73,x1:32.55,z0:5.76,z1:7.82,mat:"porcelain"},{name:"CONSULT. INDIF. 05",floor:"terreo",kind:"consultorio",x0:29.75,x1:32.55,z0:3.45,z1:5.62,mat:"porcelain"},{name:"T.I.",floor:"terreo",kind:"ti",x0:23.45,x1:24.45,z0:5.98,z1:8,mat:"porcelain"},{name:"I.S. NORTE",floor:"terreo",kind:"wc",x0:30.96,x1:32.55,z0:12.21,z1:13.7,mat:"ceramic"},{name:"I.S. CENTRO",floor:"terreo",kind:"wc",x0:21.05,x1:22.54,z0:11.19,z1:12.11,mat:"ceramic"},{name:"I.S.M. FUNC.",floor:"terreo",kind:"wc",x0:25.76,x1:26.85,z0:6.01,z1:8,mat:"ceramic"},{name:"I.S.F. FUNC.",floor:"terreo",kind:"wc",x0:26.95,x1:28.05,z0:5.99,z1:8,mat:"ceramic"},{name:"I.S. P.C.D. PAC.",floor:"terreo",kind:"wc",x0:22.88,x1:24.45,z0:1.95,z1:5.9,mat:"ceramic"},{name:"I.S.F. PAC.",floor:"terreo",kind:"wc",x0:25.47,x1:26.34,z0:.82,z1:4.44,mat:"ceramic"},{name:"I.S.M. PAC.",floor:"terreo",kind:"wc",x0:27.38,x1:28.35,z0:2.04,z1:4.36,mat:"ceramic"},{name:"INFUS\xC3O",floor:"terreo",kind:"infusao",x0:28.46,x1:30.7,z0:.61,z1:3.28,mat:"vinyl"},{name:"RECEP\xC7\xC3O / ESPERA",floor:"terreo",kind:"recepcao",x0:14.75,x1:17.4,z0:5.35,z1:7.4,mat:"porcelain"},{name:"ESPERA SUL",floor:"terreo",kind:"espera",x0:14.75,x1:17.4,z0:.45,z1:3.8,mat:"vinyl"},{name:"ESPERA NORTE",floor:"terreo",kind:"espera_faixa",x0:17.9,x1:21.2,z0:6.9,z1:7.95,mat:"vinyl"},{name:"CONSULT. PEDIATRIA 01",floor:"pav2",kind:"consultorio",x0:14.55,x1:18.2,z0:6.06,z1:9.8,mat:"porcelain"},{name:"CONSULT. PEDIATRIA 02",floor:"pav2",kind:"consultorio",x0:18.31,x1:21.7,z0:6.06,z1:9.8,mat:"porcelain"},{name:"CONSULT. INDIF. 06",floor:"pav2",kind:"consultorio",x0:21.8,x1:25.21,z0:6.1,z1:9.8,mat:"porcelain"},{name:"CONSULT. PEDIATRIA 03",floor:"pav2",kind:"consultorio",x0:14.55,x1:17.8,z0:.2,z1:4.04,mat:"porcelain"},{name:"I.S. FEM / FRALD\xC1RIO",floor:"pav2",kind:"wc_fraldario",x0:14.55,x1:16.55,z0:4.16,z1:5.95,mat:"ceramic"},{name:"I.S. MASC.",floor:"pav2",kind:"wc",x0:16.55,x1:17.86,z0:4.16,z1:5.95,mat:"ceramic"},{name:"ESPERA",floor:"pav2",kind:"espera",x0:21.1,x1:24.7,z0:3.25,z1:5.6,mat:"vinyl"},{name:"ESPA\xC7O KIDS",floor:"pav2",kind:"kids",x0:22.75,x1:24.75,z0:.75,z1:2.45,mat:"vinyl"}],walls:[{room:"CONSULT. INDIF. 01",floor:"terreo",side:"s",feature:!1,x:19.043,z:13.865,sx:2.178,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. INDIF. 01",floor:"terreo",side:"s",feature:!1,x:21.28,z:13.865,sx:.132,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. INDIF. 01",floor:"terreo",side:"s",feature:!1,x:19.65,z:13.865,sx:3.392,sz:.002,y0:2.1,sy:1.21,color:"#d5ebe6"},{room:"CONSULT. INDIF. 01",floor:"terreo",side:"n",feature:!1,x:19.65,z:17.075,sx:3.392,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. INDIF. 01",floor:"terreo",side:"n",feature:!1,x:19.65,z:17.075,sx:3.392,sz:.002,y0:2.1,sy:1.21,color:"#d5ebe6"},{room:"CONSULT. INDIF. 02",floor:"terreo",side:"s",feature:!1,x:22.549,z:13.865,sx:2.17,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 02",floor:"terreo",side:"s",feature:!1,x:24.7805,z:13.865,sx:.131,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 02",floor:"terreo",side:"s",feature:!1,x:23.155,z:13.865,sx:3.382,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"CONSULT. INDIF. 02",floor:"terreo",side:"n",feature:!1,x:23.155,z:17.075,sx:3.382,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 02",floor:"terreo",side:"n",feature:!1,x:23.155,z:17.075,sx:3.382,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"CONSULT. INDIF. 03",floor:"terreo",side:"s",feature:!1,x:26.0495,z:13.865,sx:2.171,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 03",floor:"terreo",side:"s",feature:!1,x:28.281,z:13.865,sx:.13,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 03",floor:"terreo",side:"s",feature:!1,x:26.655,z:13.865,sx:3.382,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"CONSULT. INDIF. 03",floor:"terreo",side:"n",feature:!1,x:26.655,z:17.075,sx:3.382,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 03",floor:"terreo",side:"n",feature:!1,x:26.655,z:17.075,sx:3.382,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"CONSULT. UROLOGIA / GINECOLOGIA",floor:"terreo",side:"s",feature:!1,x:30.51,z:13.875,sx:4.072,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. UROLOGIA / GINECOLOGIA",floor:"terreo",side:"s",feature:!1,x:30.51,z:13.875,sx:4.072,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"CONSULT. UROLOGIA / GINECOLOGIA",floor:"terreo",side:"n",feature:!1,x:30.51,z:17.075,sx:4.072,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. UROLOGIA / GINECOLOGIA",floor:"terreo",side:"n",feature:!1,x:30.51,z:17.075,sx:4.072,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"TESTE ERGOM\xC9TRICO",floor:"terreo",side:"s",feature:!1,x:19.45,z:8.115,sx:2.972,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"TESTE ERGOM\xC9TRICO",floor:"terreo",side:"s",feature:!1,x:19.45,z:8.115,sx:2.972,sz:.002,y0:2.1,sy:1.21,color:"#d6e5f0"},{room:"TESTE ERGOM\xC9TRICO",floor:"terreo",side:"n",feature:!1,x:18.7605,z:12.155,sx:1.593,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"TESTE ERGOM\xC9TRICO",floor:"terreo",side:"n",feature:!1,x:20.886,z:12.155,sx:.1,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"TESTE ERGOM\xC9TRICO",floor:"terreo",side:"n",feature:!1,x:19.45,z:12.155,sx:2.972,sz:.002,y0:2.1,sy:1.21,color:"#d6e5f0"},{room:"VESTI\xC1RIO",floor:"terreo",side:"s",feature:!1,x:21.8,z:8.115,sx:1.492,sz:.002,y0:0,sy:2.1,color:"#e6dfd2"},{room:"VESTI\xC1RIO",floor:"terreo",side:"s",feature:!1,x:21.8,z:8.115,sx:1.492,sz:.002,y0:2.1,sy:1.21,color:"#e6dfd2"},{room:"VESTI\xC1RIO",floor:"terreo",side:"n",feature:!1,x:21.8,z:9.975,sx:1.492,sz:.002,y0:0,sy:2.1,color:"#e6dfd2"},{room:"VESTI\xC1RIO",floor:"terreo",side:"n",feature:!1,x:21.8,z:9.975,sx:1.492,sz:.002,y0:2.1,sy:1.21,color:"#e6dfd2"},{room:"ULTRASSONOGRAFIA",floor:"terreo",side:"s",feature:!1,x:23.845,z:8.115,sx:2.382,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"ULTRASSONOGRAFIA",floor:"terreo",side:"s",feature:!1,x:23.845,z:8.115,sx:2.382,sz:.002,y0:2.1,sy:1.21,color:"#d6e5f0"},{room:"ULTRASSONOGRAFIA",floor:"terreo",side:"n",feature:!1,x:23.141,z:12.095,sx:.974,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"ULTRASSONOGRAFIA",floor:"terreo",side:"n",feature:!1,x:24.9715,z:12.095,sx:.129,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"ULTRASSONOGRAFIA",floor:"terreo",side:"n",feature:!1,x:23.845,z:12.095,sx:2.382,sz:.002,y0:2.1,sy:1.21,color:"#d6e5f0"},{room:"SALA DE PROCEDIMENTOS",floor:"terreo",side:"s",feature:!1,x:26.61,z:8.115,sx:2.872,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"SALA DE PROCEDIMENTOS",floor:"terreo",side:"s",feature:!1,x:26.61,z:8.115,sx:2.872,sz:.002,y0:2.1,sy:1.21,color:"#d6e5f0"},{room:"SALA DE PROCEDIMENTOS",floor:"terreo",side:"n",feature:!1,x:25.9025,z:12.095,sx:1.457,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"SALA DE PROCEDIMENTOS",floor:"terreo",side:"n",feature:!1,x:27.978,z:12.095,sx:.136,sz:.002,y0:0,sy:2.1,color:"#d6e5f0"},{room:"SALA DE PROCEDIMENTOS",floor:"terreo",side:"n",feature:!1,x:26.61,z:12.095,sx:2.872,sz:.002,y0:2.1,sy:1.21,color:"#d6e5f0"},{room:"CONSULT. INDIF. 04",floor:"terreo",side:"s",feature:!1,x:31.15,z:7.945,sx:2.792,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 04",floor:"terreo",side:"s",feature:!1,x:31.15,z:7.945,sx:2.792,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"CONSULT. INDIF. 04",floor:"terreo",side:"n",feature:!1,x:31.15,z:12.095,sx:2.792,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 04",floor:"terreo",side:"n",feature:!1,x:31.15,z:12.095,sx:2.792,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"SALA DE UTILIDADES",floor:"terreo",side:"s",feature:!1,x:31.67,z:5.765,sx:1.752,sz:.002,y0:0,sy:2.1,color:"#e6e0d4"},{room:"SALA DE UTILIDADES",floor:"terreo",side:"s",feature:!1,x:31.14,z:5.765,sx:2.812,sz:.002,y0:2.1,sy:1.21,color:"#e6e0d4"},{room:"SALA DE UTILIDADES",floor:"terreo",side:"n",feature:!1,x:31.14,z:7.815,sx:2.812,sz:.002,y0:0,sy:2.1,color:"#e6e0d4"},{room:"SALA DE UTILIDADES",floor:"terreo",side:"n",feature:!1,x:31.14,z:7.815,sx:2.812,sz:.002,y0:2.1,sy:1.21,color:"#e6e0d4"},{room:"CONSULT. INDIF. 05",floor:"terreo",side:"s",feature:!1,x:31.15,z:3.455,sx:2.792,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 05",floor:"terreo",side:"s",feature:!1,x:31.15,z:3.455,sx:2.792,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"CONSULT. INDIF. 05",floor:"terreo",side:"n",feature:!1,x:31.15,z:5.615,sx:2.792,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 05",floor:"terreo",side:"n",feature:!1,x:31.15,z:5.615,sx:2.792,sz:.002,y0:2.1,sy:1.21,color:"#d4e4ef"},{room:"T.I.",floor:"terreo",side:"s",feature:!1,x:23.95,z:5.985,sx:.992,sz:.002,y0:0,sy:2.1,color:"#e4e8e6"},{room:"T.I.",floor:"terreo",side:"s",feature:!1,x:23.95,z:5.985,sx:.992,sz:.002,y0:2.1,sy:1.21,color:"#e4e8e6"},{room:"T.I.",floor:"terreo",side:"n",feature:!1,x:23.95,z:7.995,sx:.992,sz:.002,y0:0,sy:2.1,color:"#e4e8e6"},{room:"T.I.",floor:"terreo",side:"n",feature:!1,x:23.95,z:7.995,sx:.992,sz:.002,y0:2.1,sy:1.21,color:"#e4e8e6"},{room:"I.S. NORTE",floor:"terreo",side:"s",feature:!1,x:31.755,z:12.215,sx:1.582,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. NORTE",floor:"terreo",side:"s",feature:!1,x:31.755,z:12.215,sx:1.582,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S. NORTE",floor:"terreo",side:"n",feature:!1,x:31.755,z:13.695,sx:1.582,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. NORTE",floor:"terreo",side:"n",feature:!1,x:31.755,z:13.695,sx:1.582,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S. CENTRO",floor:"terreo",side:"s",feature:!1,x:21.795,z:11.195,sx:1.482,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. CENTRO",floor:"terreo",side:"s",feature:!1,x:21.795,z:11.195,sx:1.482,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S. CENTRO",floor:"terreo",side:"n",feature:!1,x:21.795,z:12.105,sx:1.482,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. CENTRO",floor:"terreo",side:"n",feature:!1,x:21.795,z:12.105,sx:1.482,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S.M. FUNC.",floor:"terreo",side:"s",feature:!1,x:26.305,z:6.015,sx:1.082,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S.M. FUNC.",floor:"terreo",side:"s",feature:!1,x:26.305,z:6.015,sx:1.082,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S.M. FUNC.",floor:"terreo",side:"n",feature:!1,x:26.305,z:7.995,sx:1.082,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S.M. FUNC.",floor:"terreo",side:"n",feature:!1,x:26.305,z:7.995,sx:1.082,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S.F. FUNC.",floor:"terreo",side:"s",feature:!1,x:27.0445,z:5.995,sx:.181,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S.F. FUNC.",floor:"terreo",side:"s",feature:!1,x:27.5,z:5.995,sx:1.092,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S.F. FUNC.",floor:"terreo",side:"n",feature:!1,x:27.5,z:7.995,sx:1.092,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S.F. FUNC.",floor:"terreo",side:"n",feature:!1,x:27.5,z:7.995,sx:1.092,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S. P.C.D. PAC.",floor:"terreo",side:"s",feature:!1,x:24.143,z:1.955,sx:.606,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. P.C.D. PAC.",floor:"terreo",side:"s",feature:!1,x:23.665,z:1.955,sx:1.562,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S. P.C.D. PAC.",floor:"terreo",side:"n",feature:!1,x:23.665,z:5.895,sx:1.562,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. P.C.D. PAC.",floor:"terreo",side:"n",feature:!1,x:23.665,z:5.895,sx:1.562,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S.F. PAC.",floor:"terreo",side:"s",feature:!1,x:25.905,z:.825,sx:.862,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S.F. PAC.",floor:"terreo",side:"s",feature:!1,x:25.905,z:.825,sx:.862,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S.F. PAC.",floor:"terreo",side:"n",feature:!1,x:25.978,z:4.435,sx:.716,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S.F. PAC.",floor:"terreo",side:"n",feature:!1,x:25.905,z:4.435,sx:.862,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S.M. PAC.",floor:"terreo",side:"s",feature:!1,x:27.865,z:2.045,sx:.962,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"I.S.M. PAC.",floor:"terreo",side:"n",feature:!1,x:27.9095,z:4.355,sx:.873,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S.M. PAC.",floor:"terreo",side:"n",feature:!1,x:27.865,z:4.355,sx:.962,sz:.002,y0:2.1,sy:1.21,color:"#d7e6f2"},{room:"INFUS\xC3O",floor:"terreo",side:"s",feature:!1,x:29.58,z:.615,sx:2.232,sz:.002,y0:0,sy:2.1,color:"#d9ebe4"},{room:"INFUS\xC3O",floor:"terreo",side:"s",feature:!1,x:29.58,z:.615,sx:2.232,sz:.002,y0:2.1,sy:1.21,color:"#d9ebe4"},{room:"INFUS\xC3O",floor:"terreo",side:"n",feature:!1,x:29.58,z:3.275,sx:2.232,sz:.002,y0:0,sy:2.1,color:"#d9ebe4"},{room:"INFUS\xC3O",floor:"terreo",side:"n",feature:!1,x:29.58,z:3.275,sx:2.232,sz:.002,y0:2.1,sy:1.21,color:"#d9ebe4"},{room:"RECEP\xC7\xC3O / ESPERA",floor:"terreo",side:"s",feature:!1,x:16.075,z:5.355,sx:2.642,sz:.002,y0:0,sy:2.1,color:"#e7efe9"},{room:"RECEP\xC7\xC3O / ESPERA",floor:"terreo",side:"s",feature:!1,x:16.075,z:5.355,sx:2.642,sz:.002,y0:2.1,sy:1.21,color:"#e7efe9"},{room:"RECEP\xC7\xC3O / ESPERA",floor:"terreo",side:"n",feature:!0,x:16.075,z:7.395,sx:2.642,sz:.002,y0:0,sy:2.1,color:"#4e8a86"},{room:"RECEP\xC7\xC3O / ESPERA",floor:"terreo",side:"n",feature:!0,x:16.075,z:7.395,sx:2.642,sz:.002,y0:2.1,sy:1.21,color:"#4e8a86"},{room:"ESPERA SUL",floor:"terreo",side:"s",feature:!1,x:16.075,z:.455,sx:2.642,sz:.002,y0:0,sy:2.1,color:"#eadfce"},{room:"ESPERA SUL",floor:"terreo",side:"s",feature:!1,x:16.075,z:.455,sx:2.642,sz:.002,y0:2.1,sy:1.21,color:"#eadfce"},{room:"ESPERA SUL",floor:"terreo",side:"n",feature:!1,x:16.075,z:3.795,sx:2.642,sz:.002,y0:0,sy:2.1,color:"#eadfce"},{room:"ESPERA SUL",floor:"terreo",side:"n",feature:!1,x:16.075,z:3.795,sx:2.642,sz:.002,y0:2.1,sy:1.21,color:"#eadfce"},{room:"ESPERA NORTE",floor:"terreo",side:"s",feature:!1,x:19.55,z:6.905,sx:3.292,sz:.002,y0:0,sy:2.1,color:"#eadfce"},{room:"ESPERA NORTE",floor:"terreo",side:"s",feature:!1,x:19.55,z:6.905,sx:3.292,sz:.002,y0:2.1,sy:1.21,color:"#eadfce"},{room:"ESPERA NORTE",floor:"terreo",side:"n",feature:!1,x:19.55,z:7.945,sx:3.292,sz:.002,y0:0,sy:2.1,color:"#eadfce"},{room:"ESPERA NORTE",floor:"terreo",side:"n",feature:!1,x:19.55,z:7.945,sx:3.292,sz:.002,y0:2.1,sy:1.21,color:"#eadfce"},{room:"CONSULT. PEDIATRIA 01",floor:"pav2",side:"s",feature:!1,x:15.7665,z:6.065,sx:2.425,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 01",floor:"pav2",side:"s",feature:!1,x:18.128,z:6.065,sx:.136,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 01",floor:"pav2",side:"s",feature:!1,x:16.375,z:6.065,sx:3.642,sz:.002,y0:2.1,sy:.7,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 01",floor:"pav2",side:"n",feature:!1,x:16.375,z:9.795,sx:3.642,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 01",floor:"pav2",side:"n",feature:!1,x:16.375,z:9.795,sx:3.642,sz:.002,y0:2.1,sy:.7,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 02",floor:"pav2",side:"s",feature:!1,x:20.005,z:6.065,sx:3.382,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. PEDIATRIA 02",floor:"pav2",side:"s",feature:!1,x:20.005,z:6.065,sx:3.382,sz:.002,y0:2.1,sy:.7,color:"#d4e4ef"},{room:"CONSULT. PEDIATRIA 02",floor:"pav2",side:"n",feature:!1,x:20.005,z:9.795,sx:3.382,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. PEDIATRIA 02",floor:"pav2",side:"n",feature:!1,x:20.005,z:9.795,sx:3.382,sz:.002,y0:2.1,sy:.7,color:"#d4e4ef"},{room:"CONSULT. INDIF. 06",floor:"pav2",side:"s",feature:!1,x:22.919,z:6.105,sx:2.23,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 06",floor:"pav2",side:"s",feature:!1,x:23.505,z:6.105,sx:3.402,sz:.002,y0:2.1,sy:.7,color:"#d4e4ef"},{room:"CONSULT. INDIF. 06",floor:"pav2",side:"n",feature:!1,x:23.505,z:9.795,sx:3.402,sz:.002,y0:0,sy:2.1,color:"#d4e4ef"},{room:"CONSULT. INDIF. 06",floor:"pav2",side:"n",feature:!1,x:23.505,z:9.795,sx:3.402,sz:.002,y0:2.1,sy:.7,color:"#d4e4ef"},{room:"CONSULT. PEDIATRIA 03",floor:"pav2",side:"s",feature:!1,x:16.175,z:.205,sx:3.242,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 03",floor:"pav2",side:"s",feature:!1,x:16.175,z:.205,sx:3.242,sz:.002,y0:2.1,sy:.7,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 03",floor:"pav2",side:"n",feature:!1,x:15.572,z:4.035,sx:2.036,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 03",floor:"pav2",side:"n",feature:!1,x:17.732,z:4.035,sx:.128,sz:.002,y0:0,sy:2.1,color:"#d5ebe6"},{room:"CONSULT. PEDIATRIA 03",floor:"pav2",side:"n",feature:!1,x:16.175,z:4.035,sx:3.242,sz:.002,y0:2.1,sy:.7,color:"#d5ebe6"},{room:"I.S. FEM / FRALD\xC1RIO",floor:"pav2",side:"s",feature:!1,x:15.55,z:4.165,sx:1.992,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. FEM / FRALD\xC1RIO",floor:"pav2",side:"s",feature:!1,x:15.55,z:4.165,sx:1.992,sz:.002,y0:2.1,sy:.7,color:"#d7e6f2"},{room:"I.S. FEM / FRALD\xC1RIO",floor:"pav2",side:"n",feature:!1,x:15.55,z:5.945,sx:1.992,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. FEM / FRALD\xC1RIO",floor:"pav2",side:"n",feature:!1,x:15.55,z:5.945,sx:1.992,sz:.002,y0:2.1,sy:.7,color:"#d7e6f2"},{room:"I.S. MASC.",floor:"pav2",side:"s",feature:!1,x:17.762,z:4.165,sx:.188,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. MASC.",floor:"pav2",side:"s",feature:!1,x:17.205,z:4.165,sx:1.302,sz:.002,y0:2.1,sy:.7,color:"#d7e6f2"},{room:"I.S. MASC.",floor:"pav2",side:"n",feature:!1,x:16.7665,z:5.945,sx:.425,sz:.002,y0:0,sy:2.1,color:"#d7e6f2"},{room:"I.S. MASC.",floor:"pav2",side:"n",feature:!1,x:17.205,z:5.945,sx:1.302,sz:.002,y0:2.1,sy:.7,color:"#d7e6f2"},{room:"ESPERA",floor:"pav2",side:"s",feature:!1,x:22.9,z:3.255,sx:3.592,sz:.002,y0:0,sy:2.1,color:"#eadfce"},{room:"ESPERA",floor:"pav2",side:"s",feature:!1,x:22.9,z:3.255,sx:3.592,sz:.002,y0:2.1,sy:.7,color:"#eadfce"},{room:"ESPERA",floor:"pav2",side:"n",feature:!1,x:22.9,z:5.595,sx:3.592,sz:.002,y0:0,sy:2.1,color:"#eadfce"},{room:"ESPERA",floor:"pav2",side:"n",feature:!1,x:22.9,z:5.595,sx:3.592,sz:.002,y0:2.1,sy:.7,color:"#eadfce"},{room:"ESPA\xC7O KIDS",floor:"pav2",side:"s",feature:!1,x:23.75,z:.755,sx:1.992,sz:.002,y0:0,sy:2.1,color:"#e8dcc8"},{room:"ESPA\xC7O KIDS",floor:"pav2",side:"s",feature:!1,x:23.75,z:.755,sx:1.992,sz:.002,y0:2.1,sy:.7,color:"#e8dcc8"},{room:"ESPA\xC7O KIDS",floor:"pav2",side:"n",feature:!1,x:23.75,z:2.445,sx:1.992,sz:.002,y0:0,sy:2.1,color:"#e8dcc8"},{room:"ESPA\xC7O KIDS",floor:"pav2",side:"n",feature:!1,x:23.75,z:2.445,sx:1.992,sz:.002,y0:2.1,sy:.7,color:"#e8dcc8"}],notes:{gap:.004,thick:.002,door_h:2.1,feature:"RECEP\xC7\xC3O / ESPERA, parede norte (de frente para quem entra pela porta oeste)"},credits:[{item:"C\xE9u HDR",license:"CC0",source:"Poly Haven"},{item:"WoodFloor051, Tiles107 (pisos)",license:"CC0 1.0",source:"https://ambientcg.com",author:"ambientCG"}]}});var Gh,Dm=le(()=>{Gh={rooms:{recepcao:{nome:"Recep\xE7\xE3o",x0:14.55,x1:23.35,z0:4.16,z1:8},espera_sul:{nome:"Espera (sul)",x0:14.55,x1:17.74,z0:.21,z1:4.16},consultorio:{nome:"Consult\xF3rio Indif. 01",x0:17.95,x1:21.35,z0:13.88,z1:17.08},c02:{nome:"c02"},c03:{nome:"c03"},urologia:{nome:"urologia"},ergometrico:{nome:"ergometrico"},ultrassom:{nome:"ultrassom"},procedimentos:{nome:"procedimentos"},c04:{nome:"c04"},c05:{nome:"c05"},infusao:{nome:"infusao"},utilidades:{nome:"utilidades"},ti:{nome:"ti"},dml:{nome:"dml"},vestiario:{nome:"vestiario"},is_norte:{nome:"is_norte"},is_centro:{nome:"is_centro"},ism_func:{nome:"ism_func"},isf_func:{nome:"isf_func"},is_pcd:{nome:"is_pcd"},isf_pac:{nome:"isf_pac"},ism_pac:{nome:"ism_pac"},gr_ae:{nome:"gr_ae"},gr_b:{nome:"gr_b"},escada:{nome:"escada"},elevador:{nome:"elevador"}},doors:[{nome:"porta de entrada (fachada oeste)",x0:14.55,x1:15.8,z0:3.7,z1:5.5},{nome:"porta T.I. (parede x=23,35)",x0:22.35,x1:23.35,z0:5.9,z1:6.9},{nome:"porta consult\xF3rio 01",x0:20.1,x1:21.35,z0:13.88,z1:14.95}],pieces:[{name:"balcao_recepcao",room:"recepcao",kind:"balcao",x:17.45,z:6.72,rot:0,x0:16.25,x1:18.65,z0:6.345,z1:7.095,collide:!0},{name:"cadeira_recepcionista",room:"recepcao",kind:"cadeira_escritorio",x:17,z:7.52,rot:0,x0:16.69,x1:17.31,z0:7.21,z1:7.83,collide:!0},{name:"painel_ripado_letreiro",room:"recepcao",kind:"painel_ripado",x:17.45,z:7.995,rot:0,x0:15.85,x1:19.05,z0:7.98,z1:8.01,collide:!1},{name:"planta_rec_1",room:"recepcao",kind:"potted_plant_01",x:15.25,z:7.55,rot:0,x0:14.956,x1:15.544,z0:7.233,z1:7.867,collide:!0},{name:"planta_rec_2",room:"recepcao",kind:"potted_plant_02",x:19.32,z:7.55,rot:0,x0:18.987,x1:19.653,z0:7.238,z1:7.862,collide:!0},{name:"poltrona_norte_0",room:"recepcao",kind:"poltrona",x:20.1,z:7.5,rot:0,x0:19.739,x1:20.461,z0:7.066,z1:7.934,collide:!0},{name:"poltrona_norte_1",room:"recepcao",kind:"poltrona",x:21.4,z:7.5,rot:0,x0:21.039,x1:21.761,z0:7.066,z1:7.934,collide:!0},{name:"poltrona_norte_2",room:"recepcao",kind:"poltrona",x:22.7,z:7.5,rot:0,x0:22.339,x1:23.061,z0:7.066,z1:7.934,collide:!0},{name:"mesa_lateral_norte_0",room:"recepcao",kind:"mesa_lateral",x:20.75,z:7.7,rot:90,x0:20.525,x1:20.975,z0:7.425,z1:7.975,collide:!0},{name:"mesa_lateral_norte_1",room:"recepcao",kind:"mesa_lateral",x:22.05,z:7.7,rot:90,x0:21.825,x1:22.275,z0:7.425,z1:7.975,collide:!0},{name:"quadro_espera_norte",room:"recepcao",kind:"quadro",x:21.4,z:7.995,rot:0,x0:20.7,x1:22.1,z0:7.975,z1:8.015,collide:!1},{name:"tapete_espera",room:"espera_sul",kind:"tapete",x:16.05,z:2.05,rot:0,x0:15.05,x1:17.05,z0:.75,z1:3.35,collide:!1},{name:"sofa_espera",room:"espera_sul",kind:"sofa",x:17.28,z:2,rot:-90,x0:16.83,x1:17.73,z0:.9,z1:3.1,collide:!0},{name:"poltrona_sul_0",room:"espera_sul",kind:"poltrona",x:15.04,z:1.45,rot:90,x0:14.606,x1:15.474,z0:1.089,z1:1.811,collide:!0},{name:"poltrona_sul_1",room:"espera_sul",kind:"poltrona",x:15.04,z:2.65,rot:90,x0:14.606,x1:15.474,z0:2.289,z1:3.011,collide:!0},{name:"mesa_centro",room:"espera_sul",kind:"mesa_centro",x:16.15,z:2.05,rot:0,x0:15.874,x1:16.426,z0:1.497,z1:2.603,collide:!0},{name:"mesa_lateral_sul",room:"espera_sul",kind:"mesa_lateral",x:17.25,z:.6,rot:90,x0:17.025,x1:17.475,z0:.325,z1:.875,collide:!0},{name:"planta_mesa_lateral",room:"espera_sul",kind:"planta_pequena",x:17.25,z:.6,rot:0,x0:17.166,x1:17.334,z0:.508,z1:.692,collide:!1},{name:"planta_mesa_centro",room:"espera_sul",kind:"planta_pequena",x:16.15,z:2.4,rot:0,x0:16.074,x1:16.226,z0:2.317,z1:2.483,collide:!1},{name:"planta_sul_alta",room:"espera_sul",kind:"potted_plant_01",x:14.95,z:.6,rot:0,x0:14.656,x1:15.244,z0:.283,z1:.917,collide:!0},{name:"planta_sul_2",room:"espera_sul",kind:"potted_plant_02",x:17.35,z:3.52,rot:0,x0:17.027,x1:17.673,z0:3.218,z1:3.822,collide:!0},{name:"quadro_sofa",room:"espera_sul",kind:"quadro",x:17.74,z:2,rot:-90,x0:17.72,x1:17.76,z0:1.2,z1:2.8,collide:!1},{name:"quadro_parede_sul",room:"espera_sul",kind:"quadro",x:16.1,z:.21,rot:180,x0:15.8,x1:16.4,z0:.19,z1:.23,collide:!1},{name:"mesa_medico",room:"consultorio",kind:"mesa",x:18.85,z:15.93,rot:0,x0:18.15,x1:19.55,z0:15.58,z1:16.28,collide:!0},{name:"cadeira_medico",room:"consultorio",kind:"cadeira_escritorio",x:18.85,z:16.7,rot:0,x0:18.54,x1:19.16,z0:16.39,z1:17.01,collide:!0},{name:"cadeira_paciente_0",room:"consultorio",kind:"cadeira_paciente",x:18.5,z:15.2,rot:180,x0:18.26,x1:18.74,z0:14.94,z1:15.46,collide:!0},{name:"cadeira_paciente_1",room:"consultorio",kind:"cadeira_paciente",x:19.2,z:15.2,rot:180,x0:18.96,x1:19.44,z0:14.94,z1:15.46,collide:!0},{name:"maca",room:"consultorio",kind:"maca",x:20.98,z:16.04,rot:0,x0:20.655,x1:21.305,z0:15.115,z1:16.965,collide:!0},{name:"armario",room:"consultorio",kind:"armario",x:18.45,z:14.13,rot:180,x0:18.05,x1:18.85,z0:13.92,z1:14.34,collide:!0},{name:"planta_consultorio",room:"consultorio",kind:"potted_plant_01",x:18.18,z:16.82,rot:0,x0:17.969,x1:18.391,z0:16.592,z1:17.048,collide:!0},{name:"planta_mesa_medico",room:"consultorio",kind:"planta_pequena",x:19.4,z:15.8,rot:0,x0:19.333,x1:19.467,z0:15.726,z1:15.874,collide:!1},{name:"painel_ripado_consultorio",room:"consultorio",kind:"painel_ripado",x:18.85,z:17.08,rot:0,x0:17.95,x1:19.75,z0:17.065,z1:17.095,collide:!1},{name:"quadro_consultorio",room:"consultorio",kind:"quadro",x:21.35,z:16.05,rot:-90,x0:21.33,x1:21.37,z0:15.45,z1:16.65,collide:!1},{name:"mesa_c02",room:"c02",kind:"mesa",x:22.363,z:15.93,rot:0,x0:21.663,x1:23.063,z0:15.58,z1:16.28,collide:!0},{name:"cadeira_medico_c02",room:"c02",kind:"cadeira_escritorio",x:22.363,z:16.7,rot:0,x0:22.053,x1:22.673,z0:16.39,z1:17.01,collide:!0},{name:"cadeira_paciente_c02_0",room:"c02",kind:"cadeira_paciente",x:22.012999999999998,z:15.2,rot:180,x0:21.773,x1:22.253,z0:14.94,z1:15.46,collide:!0},{name:"cadeira_paciente_c02_1",room:"c02",kind:"cadeira_paciente",x:22.713,z:15.2,rot:180,x0:22.473,x1:22.953,z0:14.94,z1:15.46,collide:!0},{name:"maca_c02",room:"c02",kind:"maca",x:24.493000000000002,z:16.04,rot:0,x0:24.168,x1:24.818,z0:15.115,z1:16.965,collide:!0},{name:"armario_c02",room:"c02",kind:"armario",x:21.963,z:14.13,rot:180,x0:21.563,x1:22.363,z0:13.92,z1:14.34,collide:!0},{name:"planta_c02",room:"c02",kind:"potted_plant_01",x:21.692999999999998,z:16.82,rot:0,x0:21.482,x1:21.904,z0:16.592,z1:17.048,collide:!0},{name:"painel_ripado_c02",room:"c02",kind:"painel_ripado",x:22.363,z:17.08,rot:0,x0:21.463,x1:23.263,z0:17.065,z1:17.095,collide:!1},{name:"quadro_c02",room:"c02",kind:"quadro",x:24.863,z:16.05,rot:-90,x0:24.843,x1:24.883,z0:15.45,z1:16.65,collide:!1},{name:"mesa_c03",room:"c03",kind:"mesa",x:25.864,z:15.93,rot:0,x0:25.164,x1:26.564,z0:15.58,z1:16.28,collide:!0},{name:"cadeira_medico_c03",room:"c03",kind:"cadeira_escritorio",x:25.864,z:16.7,rot:0,x0:25.554,x1:26.174,z0:16.39,z1:17.01,collide:!0},{name:"cadeira_paciente_c03_0",room:"c03",kind:"cadeira_paciente",x:25.514,z:15.2,rot:180,x0:25.274,x1:25.754,z0:14.94,z1:15.46,collide:!0},{name:"cadeira_paciente_c03_1",room:"c03",kind:"cadeira_paciente",x:26.214,z:15.2,rot:180,x0:25.974,x1:26.454,z0:14.94,z1:15.46,collide:!0},{name:"maca_c03",room:"c03",kind:"maca",x:27.994,z:16.04,rot:0,x0:27.669,x1:28.319,z0:15.115,z1:16.965,collide:!0},{name:"armario_c03",room:"c03",kind:"armario",x:25.464,z:14.13,rot:180,x0:25.064,x1:25.864,z0:13.92,z1:14.34,collide:!0},{name:"planta_c03",room:"c03",kind:"potted_plant_01",x:25.194,z:16.82,rot:0,x0:24.983,x1:25.405,z0:16.592,z1:17.048,collide:!0},{name:"painel_ripado_c03",room:"c03",kind:"painel_ripado",x:25.864,z:17.08,rot:0,x0:24.964,x1:26.764,z0:17.065,z1:17.095,collide:!1},{name:"quadro_c03",room:"c03",kind:"quadro",x:28.364,z:16.05,rot:-90,x0:28.344,x1:28.384,z0:15.45,z1:16.65,collide:!1},{name:"mesa_ug",room:"urologia",kind:"mesa",x:31.3,z:15.93,rot:0,x0:30.6,x1:32,z0:15.58,z1:16.28,collide:!0},{name:"cadeira_medico_ug",room:"urologia",kind:"cadeira_escritorio",x:31.3,z:16.7,rot:0,x0:30.99,x1:31.61,z0:16.39,z1:17.01,collide:!0},{name:"cadeira_paciente_ug_0",room:"urologia",kind:"cadeira_paciente",x:30.95,z:15.2,rot:180,x0:30.71,x1:31.19,z0:14.94,z1:15.46,collide:!0},{name:"cadeira_paciente_ug_1",room:"urologia",kind:"cadeira_paciente",x:31.65,z:15.2,rot:180,x0:31.41,x1:31.89,z0:14.94,z1:15.46,collide:!0},{name:"maca_ug",room:"urologia",kind:"maca_ginecologica",x:29.42,z:16.62,rot:90,x0:28.495,x1:30.345,z0:16.295,z1:16.945,collide:!0},{name:"biombo_ug",room:"urologia",kind:"biombo",x:29.42,z:15.62,rot:0,x0:28.65,x1:30.19,z0:15.595,z1:15.645,collide:!0},{name:"armario_ug",room:"urologia",kind:"armario",x:32.33,z:14.55,rot:-90,x0:32.12,x1:32.54,z0:14.15,z1:14.95,collide:!0},{name:"carrinho_ug",room:"urologia",kind:"carrinho",x:28.85,z:15.2,rot:90,x0:28.625,x1:29.075,z0:14.925,z1:15.475,collide:!0},{name:"quadro_ug",room:"urologia",kind:"quadro",x:32.55,z:16.2,rot:-90,x0:32.53,x1:32.57,z0:15.7,z1:16.7,collide:!1},{name:"esteira_te",room:"ergometrico",kind:"esteira",x:18.55,z:9.45,rot:180,x0:18.15,x1:18.95,z0:8.5,z1:10.4,collide:!0},{name:"maca_te",room:"ergometrico",kind:"maca",x:19.95,z:8.52,rot:90,x0:19.025,x1:20.875,z0:8.195,z1:8.845,collide:!0},{name:"mesa_te",room:"ergometrico",kind:"mesa_ecg",x:18.25,z:11.05,rot:90,x0:17.975,x1:18.525,z0:10.55,z1:11.55,collide:!0},{name:"cadeira_te",room:"ergometrico",kind:"cadeira_escritorio",x:18.95,z:11.05,rot:-90,x0:18.64,x1:19.26,z0:10.74,z1:11.36,collide:!0},{name:"carrinho_ecg_te",room:"ergometrico",kind:"carrinho_ecg",x:19.65,z:10.05,rot:-90,x0:19.425,x1:19.875,z0:9.775,z1:10.325,collide:!0},{name:"maca_us",room:"ultrassom",kind:"maca",x:24.66,z:9.45,rot:0,x0:24.335,x1:24.985,z0:8.525,z1:10.375,collide:!0},{name:"aparelho_us",room:"ultrassom",kind:"ultrassom",x:23.85,z:8.95,rot:-90,x0:23.55,x1:24.15,z0:8.675,z1:9.225,collide:!0},{name:"mocho_us",room:"ultrassom",kind:"mocho",x:23.95,z:9.85,rot:0,x0:23.71,x1:24.19,z0:9.61,z1:10.09,collide:!0},{name:"cadeira_acomp_us",room:"ultrassom",kind:"cadeira_paciente",x:22.95,z:9.75,rot:90,x0:22.69,x1:23.21,z0:9.51,z1:9.99,collide:!0},{name:"armario_us",room:"ultrassom",kind:"armario",x:23.4,z:8.33,rot:180,x0:23,x1:23.8,z0:8.12,z1:8.54,collide:!0},{name:"maca_pr",room:"procedimentos",kind:"maca",x:26.2,z:9.9,rot:0,x0:25.875,x1:26.525,z0:8.975,z1:10.825,collide:!0},{name:"foco_pr",room:"procedimentos",kind:"foco",x:26.2,z:9.9,rot:0,x0:25.9,x1:26.5,z0:9.6,z1:10.2,collide:!1},{name:"bancada_pr",room:"procedimentos",kind:"bancada_pia",x:27.74,z:9.2,rot:-90,x0:27.44,x1:28.04,z0:8.4,z1:10,collide:!0},{name:"carrinho_pr",room:"procedimentos",kind:"carrinho",x:27,z:8.55,rot:0,x0:26.725,x1:27.275,z0:8.325,z1:8.775,collide:!0},{name:"mocho_pr",room:"procedimentos",kind:"mocho",x:26.95,z:10.45,rot:0,x0:26.71,x1:27.19,z0:10.21,z1:10.69,collide:!0},{name:"armario_pr",room:"procedimentos",kind:"armario",x:25.7,z:8.33,rot:180,x0:25.3,x1:26.1,z0:8.12,z1:8.54,collide:!0},{name:"mesa_c04",room:"c04",kind:"mesa",x:31.65,z:11,rot:180,x0:31.15,x1:32.15,z0:10.725,z1:11.275,collide:!0},{name:"cadeira_medico_c04",room:"c04",kind:"cadeira_escritorio",x:31.65,z:11.72,rot:0,x0:31.34,x1:31.96,z0:11.41,z1:12.03,collide:!0},{name:"cadeira_paciente_c04",room:"c04",kind:"cadeira_paciente",x:31.65,z:10.33,rot:180,x0:31.41,x1:31.89,z0:10.07,z1:10.59,collide:!0},{name:"mesa_c05",room:"c05",kind:"mesa",x:31.68,z:4.5,rot:0,x0:31.18,x1:32.18,z0:4.225,z1:4.775,collide:!0},{name:"cadeira_medico_c05",room:"c05",kind:"cadeira_escritorio",x:31.68,z:3.86,rot:180,x0:31.37,x1:31.99,z0:3.55,z1:4.17,collide:!0},{name:"cadeira_paciente_c05",room:"c05",kind:"cadeira_paciente",x:31.68,z:5.18,rot:0,x0:31.44,x1:31.92,z0:4.92,z1:5.44,collide:!0},{name:"poltrona_infusao_0",room:"infusao",kind:"poltrona_infusao",x:30.12,z:1.32,rot:-90,x0:29.69,x1:30.55,z0:.97,z1:1.67,collide:!0},{name:"suporte_soro_0",room:"infusao",kind:"suporte_soro",x:29.55,z:.9000000000000001,rot:0,x0:29.4,x1:29.7,z0:.75,z1:1.05,collide:!1},{name:"poltrona_infusao_1",room:"infusao",kind:"poltrona_infusao",x:30.12,z:2.45,rot:-90,x0:29.69,x1:30.55,z0:2.1,z1:2.8,collide:!0},{name:"suporte_soro_1",room:"infusao",kind:"suporte_soro",x:29.55,z:2.0300000000000002,rot:0,x0:29.4,x1:29.7,z0:1.88,z1:2.18,collide:!1},{name:"mesa_lateral_infusao",room:"infusao",kind:"mesa_lateral",x:30.3,z:1.88,rot:90,x0:30.12,x1:30.48,z0:1.66,z1:2.1,collide:!0},{name:"bancada_ut",room:"utilidades",kind:"bancada_expurgo",x:32.25,z:6.8,rot:-90,x0:31.95,x1:32.55,z0:6,z1:7.6,collide:!0},{name:"armario_ut",room:"utilidades",kind:"armario",x:30.9,z:7.61,rot:0,x0:30.5,x1:31.3,z0:7.4,z1:7.82,collide:!0},{name:"rack_ti",room:"ti",kind:"rack",x:23.95,z:7.58,rot:0,x0:23.65,x1:24.25,z0:7.18,z1:7.98,collide:!0},{name:"prateleira_dml",room:"dml",kind:"prateleira",x:25.4,z:7.83,rot:0,x0:25.175,x1:25.625,z0:7.68,z1:7.98,collide:!0},{name:"tanque_dml",room:"dml",kind:"tanque",x:25.4,z:7.25,rot:0,x0:25.175,x1:25.625,z0:7.05,z1:7.45,collide:!0},{name:"lockers_ve",room:"vestiario",kind:"armario_vestiario",x:22.33,z:9,rot:-90,x0:22.105,x1:22.555,z0:8.4,z1:9.6,collide:!0},{name:"banco_ve",room:"vestiario",kind:"banco",x:21.48,z:9,rot:90,x0:21.305,x1:21.655,z0:8.5,z1:9.5,collide:!0},{name:"vaso_is_norte",room:"is_norte",kind:"vaso",x:32.22,z:13.2,rot:-90,x0:31.89,x1:32.55,z0:13,z1:13.4,collide:!0},{name:"lavatorio_is_norte",room:"is_norte",kind:"lavatorio",x:32.32,z:12.55,rot:-90,x0:32.095,x1:32.545,z0:12.3,z1:12.8,collide:!0},{name:"vaso_is_centro",room:"is_centro",kind:"vaso",x:21.4,z:11.78,rot:0,x0:21.2,x1:21.6,z0:11.45,z1:12.11,collide:!0},{name:"lavatorio_is_centro",room:"is_centro",kind:"lavatorio",x:22.15,z:11.88,rot:0,x0:21.9,x1:22.4,z0:11.655,z1:12.105,collide:!0},{name:"vaso_ism_func",room:"ism_func",kind:"vaso",x:26,z:7.67,rot:0,x0:25.8,x1:26.2,z0:7.34,z1:8,collide:!0},{name:"lavatorio_ism_func",room:"ism_func",kind:"lavatorio",x:26.55,z:7.77,rot:0,x0:26.3,x1:26.8,z0:7.545,z1:7.995,collide:!0},{name:"vaso_isf_func",room:"isf_func",kind:"vaso",x:27.2,z:7.67,rot:0,x0:27,x1:27.4,z0:7.34,z1:8,collide:!0},{name:"lavatorio_isf_func",room:"isf_func",kind:"lavatorio",x:27.75,z:7.77,rot:0,x0:27.5,x1:28,z0:7.545,z1:7.995,collide:!0},{name:"vaso_is_pcd",room:"is_pcd",kind:"vaso",x:24.1,z:.55,rot:180,x0:23.9,x1:24.3,z0:.22,z1:.88,collide:!0},{name:"lavatorio_is_pcd",room:"is_pcd",kind:"lavatorio",x:23.4,z:.45,rot:180,x0:23.15,x1:23.65,z0:.225,z1:.675,collide:!0},{name:"barra_is_pcd_0",room:"is_pcd",kind:"barra_apoio",x:24.4,z:.8,rot:-90,x0:24.365,x1:24.435,z0:.4,z1:1.2,collide:!1},{name:"vaso_isf_pac",room:"isf_pac",kind:"vaso",x:25.9,z:1.15,rot:180,x0:25.7,x1:26.1,z0:.82,z1:1.48,collide:!0},{name:"lavatorio_isf_pac",room:"isf_pac",kind:"lavatorio",x:24.8,z:3.2,rot:90,x0:24.575,x1:25.025,z0:2.95,z1:3.45,collide:!0},{name:"vaso_ism_pac",room:"ism_pac",kind:"vaso",x:27.65,z:3.93,rot:0,x0:27.45,x1:27.85,z0:3.6,z1:4.26,collide:!0},{name:"lavatorio_ism_pac",room:"ism_pac",kind:"lavatorio",x:28.1,z:4.03,rot:0,x0:27.85,x1:28.35,z0:3.805,z1:4.255,collide:!0},{name:"conteiner_gra_0",room:"gr_ae",kind:"conteiner",x:17.4,z:8.55,rot:-90,x0:17.11,x1:17.69,z0:8.31,z1:8.79,collide:!0},{name:"conteiner_gra_1",room:"gr_ae",kind:"conteiner",x:17.4,z:9.08,rot:-90,x0:17.11,x1:17.69,z0:8.84,z1:9.32,collide:!0},{name:"conteiner_grb_0",room:"gr_b",kind:"conteiner",x:17.4,z:10.2,rot:-90,x0:17.11,x1:17.69,z0:9.96,z1:10.44,collide:!0},{name:"escada_acabamento",room:"escada",kind:"escada",x:0,z:0,rot:0,x0:-.005,x1:.005,z0:-.005,z1:.005,collide:!0},{name:"elevador_portal",room:"elevador",kind:"elevador",x:0,z:0,rot:0,x0:-.005,x1:.005,z0:-.005,z1:.005,collide:!0}],lights:[{type:"spot",name:"spot_letreiro",room:"recepcao",x:17.45,z:7.35,y:4.73,tx:17.45,tz:7.98,ty:3.58,color:"#ffd2a1",intensity:6,distance:5,angle:.55,penumbra:.8,k:"destaque"},{type:"point",name:"pendente_balcao_0",room:"recepcao",x:16.75,z:6.72,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"point",name:"pendente_balcao_1",room:"recepcao",x:17.45,z:6.72,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"point",name:"pendente_balcao_2",room:"recepcao",x:18.15,z:6.72,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_rec_0",room:"recepcao",x:15.6,z:5.1,y:4.76,tx:15.6,tz:5.101,ty:1.48,color:"#ffd9ad",intensity:7,distance:5.5,angle:.85,penumbra:.9,k:"embutido"},{type:"spot",name:"spot_rec_1",room:"recepcao",x:19.3,z:5.1,y:4.76,tx:19.3,tz:5.101,ty:1.48,color:"#ffd9ad",intensity:7,distance:5.5,angle:.85,penumbra:.9,k:"embutido"},{type:"spot",name:"spot_rec_2",room:"recepcao",x:21.4,z:7,y:4.76,tx:21.4,tz:7.001,ty:1.48,color:"#ffd9ad",intensity:7,distance:5.5,angle:.85,penumbra:.9,k:"embutido"},{type:"point",name:"pendente_espera_0",room:"espera_sul",x:16.15,z:1.6,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"point",name:"pendente_espera_1",room:"espera_sul",x:16.15,z:2.5,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_quadro_sofa",room:"espera_sul",x:17,z:2,y:4.76,tx:17.74,tz:2,ty:3.08,color:"#ffd9ad",intensity:5,distance:4,angle:.5,penumbra:.85,k:"destaque"},{type:"point",name:"pendente_mesa",room:"consultorio",x:18.85,z:15.93,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_maca",room:"consultorio",x:20.5,z:16,y:4.76,tx:20.98,tz:16,ty:2.1799999999999997,color:"#fff1de",intensity:7,distance:4.5,angle:.7,penumbra:.85,k:"embutido 4000K"},{type:"spot",name:"spot_c01_porta",room:"consultorio",x:19.6,z:14.6,y:4.76,tx:19.6,tz:14.601,ty:1.48,color:"#ffe2c0",intensity:5,distance:4.5,angle:.9,penumbra:.9,k:"embutido"},{type:"point",name:"pendente_c02",room:"c02",x:22.363,z:15.93,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_maca_c02",room:"c02",x:24.012999999999998,z:16,y:4.76,tx:24.493000000000002,tz:16,ty:2.1799999999999997,color:"#fff1de",intensity:6,distance:4.5,angle:.7,penumbra:.85,k:"embutido 4000K"},{type:"point",name:"pendente_c03",room:"c03",x:25.864,z:15.93,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_maca_c03",room:"c03",x:27.514,z:16,y:4.76,tx:27.994,tz:16,ty:2.1799999999999997,color:"#fff1de",intensity:6,distance:4.5,angle:.7,penumbra:.85,k:"embutido 4000K"},{type:"point",name:"pendente_ug",room:"urologia",x:31.3,z:15.93,y:3.848448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"point",name:"luz_urologia_18",room:"urologia",x:29.6,z:15.6,y:4.43,color:"#ffe6c8",intensity:2,distance:4.5,k:"embutido"},{type:"point",name:"luz_ergometrico_19",room:"ergometrico",x:19.4,z:10,y:4.43,color:"#fff1de",intensity:2,distance:4.5,k:"embutido"},{type:"point",name:"luz_ultrassom_20",room:"ultrassom",x:23.9,z:10.2,y:4.43,color:"#ffe6c8",intensity:1.4,distance:4.5,k:"embutido"},{type:"point",name:"luz_procedimentos_21",room:"procedimentos",x:26.6,z:10,y:4.43,color:"#fff4e6",intensity:2.4,distance:4.5,k:"embutido"},{type:"point",name:"luz_c04_22",room:"c04",x:31.65,z:11,y:4.43,color:"#ffe6c8",intensity:1.4,distance:4.5,k:"embutido"},{type:"point",name:"luz_c05_23",room:"c05",x:31.68,z:4.5,y:4.43,color:"#ffe6c8",intensity:1.4,distance:4.5,k:"embutido"},{type:"point",name:"luz_infusao_24",room:"infusao",x:29.6,z:2,y:4.43,color:"#ffe6c8",intensity:2,distance:4.5,k:"embutido"},{type:"point",name:"luz_utilidades_25",room:"utilidades",x:31.2,z:6.8,y:4.43,color:"#ffe6c8",intensity:1.4,distance:4.5,k:"embutido"},{type:"spot",name:"spot_escada",room:"escada",x:19.2,z:4,y:4.76,tx:19.2,tz:3,ty:3.23,color:"#ffe6c8",intensity:5,distance:6,angle:.7,penumbra:.9,k:"destaque"},{type:"spot",name:"spot_elevador",room:"elevador",x:21.45,z:2.7,y:4.76,tx:21.45,tz:1.9,ty:2.6799999999999997,color:"#fff0dc",intensity:7,distance:5,angle:.6,penumbra:.85,k:"destaque"}],floor_y:1.48,ceil_y:4.779999999999999,credits:[{item:"Poltronas (modern_arm_chair_01, couro recolorido), mesa de centro (modern_coffee_table_01), mesas laterais (side_table_01), plantas (potted_plant_01/02/04), pendentes (modern_ceiling_lamp_01)",license:"CC0",source:"https://polyhaven.com"},{item:"Texturas oak_veneer_01, natural_walnut_veneer, rough_linen, velour_velvet, poly_wool_herringbone",license:"CC0",source:"https://polyhaven.com"},{item:"Balc\xE3o, sof\xE1, mesa, cadeiras, maca, arm\xE1rio, pain\xE9is ripados, quadros, tapete, pisos",license:"modelados para esta proposta",source:"Blender 4.2"}]}});var Wh,Nm=le(()=>{Wh={rooms:{ped01:{nome:"Consult. Pediatria 01",x0:14.6,x1:18.1,z0:6.1,z1:9.75},ped02:{nome:"Consult. Pediatria 02",x0:18.45,x1:22,z0:6.1,z1:9.75},ci06:{nome:"Consult. Indif. 06",x0:22.3,x1:25.1,z0:6.2,z1:9.75},ped03:{nome:"Consult. Pediatria 03",x0:14.6,x1:17.75,z0:.3,z1:4},espera_pav2:{nome:"Espera",x0:20.2,x1:24,z0:4.2,z1:5.9},kids:{nome:"Espa\xE7o Kids",x0:22.9,x1:25.1,z0:.3,z1:4.2}},doors:[],pieces:[{name:"mesa_ped01",room:"ped01",kind:"mesa",x:15.95,z:8.65,rot:0,x0:15.25,x1:16.65,z0:8.3,z1:9,collide:!0},{name:"cadeira_medico_ped01",room:"ped01",kind:"cadeira_escritorio",x:15.95,z:9.35,rot:0,x0:15.64,x1:16.26,z0:9.04,z1:9.66,collide:!0},{name:"cadeira_paciente_ped01_0",room:"ped01",kind:"cadeira_paciente",x:15.6,z:7.9,rot:180,x0:15.36,x1:15.84,z0:7.64,z1:8.16,collide:!0},{name:"cadeira_paciente_ped01_1",room:"ped01",kind:"cadeira_paciente",x:16.3,z:7.9,rot:180,x0:16.06,x1:16.54,z0:7.64,z1:8.16,collide:!0},{name:"maca_ped01",room:"ped01",kind:"maca",x:17.7,z:8.45,rot:0,x0:17.375,x1:18.025,z0:7.525,z1:9.375,collide:!0},{name:"armario_ped01",room:"ped01",kind:"armario",x:15.2,z:6.33,rot:180,x0:14.8,x1:15.6,z0:6.12,z1:6.54,collide:!0},{name:"planta_ped01",room:"ped01",kind:"potted_plant_01",x:14.9,z:9.45,rot:0,x0:14.689,x1:15.111,z0:9.222,z1:9.678,collide:!0},{name:"quadro_ped01",room:"ped01",kind:"quadro",x:15.95,z:9.75,rot:0,x0:15.45,x1:16.45,z0:9.73,z1:9.77,collide:!1},{name:"mesa_ped02",room:"ped02",kind:"mesa",x:20.6,z:8.65,rot:0,x0:19.9,x1:21.3,z0:8.3,z1:9,collide:!0},{name:"cadeira_medico_ped02",room:"ped02",kind:"cadeira_escritorio",x:20.6,z:9.35,rot:0,x0:20.29,x1:20.91,z0:9.04,z1:9.66,collide:!0},{name:"cadeira_paciente_ped02_0",room:"ped02",kind:"cadeira_paciente",x:20.25,z:7.9,rot:180,x0:20.01,x1:20.49,z0:7.64,z1:8.16,collide:!0},{name:"cadeira_paciente_ped02_1",room:"ped02",kind:"cadeira_paciente",x:20.950000000000003,z:7.9,rot:180,x0:20.71,x1:21.19,z0:7.64,z1:8.16,collide:!0},{name:"maca_ped02",room:"ped02",kind:"maca",x:18.85,z:8.5,rot:0,x0:18.525,x1:19.175,z0:7.575,z1:9.425,collide:!0},{name:"armario_ped02",room:"ped02",kind:"armario",x:21.5,z:6.33,rot:180,x0:21.1,x1:21.9,z0:6.12,z1:6.54,collide:!0},{name:"planta_ped02",room:"ped02",kind:"potted_plant_01",x:21.75,z:9.45,rot:0,x0:21.539,x1:21.961,z0:9.222,z1:9.678,collide:!0},{name:"quadro_ped02",room:"ped02",kind:"quadro",x:20.6,z:9.75,rot:0,x0:20.1,x1:21.1,z0:9.73,z1:9.77,collide:!1},{name:"mesa_ci06",room:"ci06",kind:"mesa",x:23.4,z:8.65,rot:0,x0:22.7,x1:24.1,z0:8.3,z1:9,collide:!0},{name:"cadeira_medico_ci06",room:"ci06",kind:"cadeira_escritorio",x:23.4,z:9.35,rot:0,x0:23.09,x1:23.71,z0:9.04,z1:9.66,collide:!0},{name:"cadeira_paciente_ci06_0",room:"ci06",kind:"cadeira_paciente",x:23.049999999999997,z:7.9,rot:180,x0:22.81,x1:23.29,z0:7.64,z1:8.16,collide:!0},{name:"cadeira_paciente_ci06_1",room:"ci06",kind:"cadeira_paciente",x:23.75,z:7.9,rot:180,x0:23.51,x1:23.99,z0:7.64,z1:8.16,collide:!0},{name:"maca_ci06",room:"ci06",kind:"maca",x:24.75,z:8.5,rot:0,x0:24.425,x1:25.075,z0:7.575,z1:9.425,collide:!0},{name:"armario_ci06",room:"ci06",kind:"armario",x:22.55,z:6.9,rot:90,x0:22.34,x1:22.76,z0:6.5,z1:7.3,collide:!0},{name:"planta_ci06",room:"ci06",kind:"potted_plant_01",x:22.6,z:9.45,rot:0,x0:22.389,x1:22.811,z0:9.222,z1:9.678,collide:!0},{name:"quadro_ci06",room:"ci06",kind:"quadro",x:23.4,z:9.75,rot:0,x0:22.9,x1:23.9,z0:9.73,z1:9.77,collide:!1},{name:"mesa_ped03",room:"ped03",kind:"mesa",x:16,z:1.35,rot:180,x0:15.3,x1:16.7,z0:1,z1:1.7,collide:!0},{name:"cadeira_medico_ped03",room:"ped03",kind:"cadeira_escritorio",x:16,z:.6500000000000001,rot:180,x0:15.69,x1:16.31,z0:.34,z1:.96,collide:!0},{name:"cadeira_paciente_ped03_0",room:"ped03",kind:"cadeira_paciente",x:15.65,z:2.1,rot:0,x0:15.41,x1:15.89,z0:1.84,z1:2.36,collide:!0},{name:"cadeira_paciente_ped03_1",room:"ped03",kind:"cadeira_paciente",x:16.35,z:2.1,rot:0,x0:16.11,x1:16.59,z0:1.84,z1:2.36,collide:!0},{name:"maca_ped03",room:"ped03",kind:"maca",x:17.35,z:2.3,rot:0,x0:17.025,x1:17.675,z0:1.375,z1:3.225,collide:!0},{name:"armario_ped03",room:"ped03",kind:"armario",x:14.82,z:3.3,rot:90,x0:14.61,x1:15.03,z0:2.9,z1:3.7,collide:!0},{name:"planta_ped03",room:"ped03",kind:"potted_plant_01",x:14.9,z:.6,rot:0,x0:14.689,x1:15.111,z0:.372,z1:.828,collide:!0},{name:"quadro_ped03",room:"ped03",kind:"quadro",x:16,z:.3,rot:180,x0:15.5,x1:16.5,z0:.28,z1:.32,collide:!1},{name:"poltrona_p2_0",room:"espera_pav2",kind:"poltrona",x:21.05,z:5.42,rot:0,x0:20.705,x1:21.395,z0:5.006,z1:5.834,collide:!0},{name:"poltrona_p2_1",room:"espera_pav2",kind:"poltrona",x:22.05,z:5.42,rot:0,x0:21.705,x1:22.395,z0:5.006,z1:5.834,collide:!0},{name:"poltrona_p2_2",room:"espera_pav2",kind:"poltrona",x:23.05,z:5.42,rot:0,x0:22.705,x1:23.395,z0:5.006,z1:5.834,collide:!0},{name:"mesa_lateral_p2_0",room:"espera_pav2",kind:"mesa_lateral",x:21.55,z:5.62,rot:90,x0:21.347,x1:21.753,z0:5.372,z1:5.868,collide:!0},{name:"mesa_lateral_p2_1",room:"espera_pav2",kind:"mesa_lateral",x:22.55,z:5.62,rot:90,x0:22.347,x1:22.753,z0:5.372,z1:5.868,collide:!0},{name:"planta_espera_p2",room:"espera_pav2",kind:"potted_plant_02",x:23.7,z:5.55,rot:0,x0:23.384,x1:24.016,z0:5.254,z1:5.846,collide:!0},{name:"quadro_espera_p2",room:"espera_pav2",kind:"quadro",x:22.05,z:5.9,rot:0,x0:21.4,x1:22.7,z0:5.88,z1:5.92,collide:!1},{name:"tapete_kids",room:"kids",kind:"tapete",x:24,z:1.45,rot:0,x0:23,x1:25,z0:.55,z1:2.35,collide:!1},{name:"mesinha_kids",room:"kids",kind:"mesa_infantil",x:24,z:1.45,rot:0,x0:23.6,x1:24.4,z0:1.15,z1:1.75,collide:!0},{name:"banquinho_kids_0",room:"kids",kind:"banquinho",x:23.42,z:1.45,rot:0,x0:23.28,x1:23.56,z0:1.31,z1:1.59,collide:!0},{name:"banquinho_kids_1",room:"kids",kind:"banquinho",x:24.58,z:1.45,rot:0,x0:24.44,x1:24.72,z0:1.31,z1:1.59,collide:!0},{name:"banquinho_kids_2",room:"kids",kind:"banquinho",x:24,z:.95,rot:0,x0:23.86,x1:24.14,z0:.81,z1:1.09,collide:!0},{name:"banquinho_kids_3",room:"kids",kind:"banquinho",x:24,z:1.95,rot:0,x0:23.86,x1:24.14,z0:1.81,z1:2.09,collide:!0},{name:"estante_kids",room:"kids",kind:"estante",x:24.9,z:2.7,rot:-90,x0:24.73,x1:25.07,z0:2.1,z1:3.3,collide:!0},{name:"pufe_kids_0",room:"kids",kind:"pufe",x:23.3,z:3.1,rot:0,x0:23.05,x1:23.55,z0:2.85,z1:3.35,collide:!0},{name:"pufe_kids_1",room:"kids",kind:"pufe",x:23.8,z:3.4,rot:0,x0:23.55,x1:24.05,z0:3.15,z1:3.65,collide:!0}],lights:[{type:"point",name:"pendente_ped01",room:"ped01",x:15.95,z:8.65,y:6.928448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_maca_ped01",room:"ped01",x:17.4,z:8.45,y:7.840000000000001,tx:17.7,tz:8.45,ty:5.86,color:"#fff1de",intensity:6,distance:4,angle:.7,penumbra:.85,k:"embutido 4000K"},{type:"point",name:"pendente_ped02",room:"ped02",x:20.6,z:8.65,y:6.928448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_maca_ped02",room:"ped02",x:18.55,z:8.5,y:7.840000000000001,tx:18.85,tz:8.5,ty:5.86,color:"#fff1de",intensity:6,distance:4,angle:.7,penumbra:.85,k:"embutido 4000K"},{type:"point",name:"pendente_ci06",room:"ci06",x:23.4,z:8.65,y:6.928448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_maca_ci06",room:"ci06",x:24.45,z:8.5,y:7.840000000000001,tx:24.75,tz:8.5,ty:5.86,color:"#fff1de",intensity:6,distance:4,angle:.7,penumbra:.85,k:"embutido 4000K"},{type:"point",name:"pendente_ped03",room:"ped03",x:16,z:1.35,y:6.928448503017425,color:"#ffbf80",intensity:2.2,distance:4.5,k:"pendente"},{type:"spot",name:"spot_maca_ped03",room:"ped03",x:17.05,z:2.3,y:7.840000000000001,tx:17.35,tz:2.3,ty:5.86,color:"#fff1de",intensity:6,distance:4,angle:.7,penumbra:.85,k:"embutido 4000K"},{type:"spot",name:"spot_quadro_p2",room:"espera_pav2",x:22.05,z:5.2,y:7.840000000000001,tx:22.05,tz:5.9,ty:6.76,color:"#ffe0b8",intensity:5,distance:4,angle:.5,penumbra:.85,k:"destaque"},{type:"point",name:"luz_espera_p2",room:"espera_pav2",x:22.5,z:4.9,y:7.5600000000000005,color:"#ffe6c8",intensity:2,distance:5,k:"embutido"},{type:"point",name:"luz_kids",room:"kids",x:24,z:1.8,y:7.5600000000000005,color:"#ffe9cf",intensity:2.4,distance:5,k:"destaque"}],floor_y:5.16,ceil_y:7.86,credits:[{item:"Poltronas (modern_arm_chair_01, couro recolorido), mesa de centro (modern_coffee_table_01), mesas laterais (side_table_01), plantas (potted_plant_01/02/04), pendentes (modern_ceiling_lamp_01)",license:"CC0",source:"https://polyhaven.com"},{item:"Texturas oak_veneer_01, natural_walnut_veneer, rough_linen, velour_velvet, poly_wool_herringbone",license:"CC0",source:"https://polyhaven.com"},{item:"Balc\xE3o, sof\xE1, mesa, cadeiras, maca, arm\xE1rio, pain\xE9is ripados, quadros, tapete, pisos",license:"modelados para esta proposta",source:"Blender 4.2"}]}});var Om,Um=le(()=>{Om={origem:"a4-flutuantes.mjs: pain\xE9is da a4 que n\xE3o encostam em parede real do GLB (<=25% dos pontos a 8 cm)",indices:[1,6,11,22,31,36,50,51,56,57,58,59,62,63,70,71,72,73,74,75,76,77,81,82,85,86,87,88,89,90,91,92,93,94,98,113,123,124,125,126,127,128,129,130]}});var Ir,Fm=le(()=>{Ir={rooms:{terreo:[{name:"CONSULT. INDIF. 01",ok:!0,label:[19.67,16.2],floor:"terreo",x0:17.95,x1:21.351,z0:13.863,z1:17.08,w:3.401,d:3.217,area:10.94,contains:[]},{name:"CONSULT. INDIF. 02",ok:!0,label:[23.3,16.2],floor:"terreo",x0:21.463,x1:24.853,z0:13.857,z1:17.08,w:3.39,d:3.223,area:10.92,contains:[]},{name:"CONSULT. INDIF. 03",ok:!0,label:[26.8,16.2],floor:"terreo",x0:24.964,x1:28.354,z0:13.857,z1:17.08,w:3.39,d:3.223,area:10.92,contains:[]},{name:"CONSULT. UROLOGIA / GINECOLOGIA",ok:!0,label:[30.4,15.6],floor:"terreo",x0:28.466,x1:32.55,z0:13.872,z1:17.08,w:4.084,d:3.208,area:13.1,contains:[]},{name:"CIRCULA\xC7\xC3O",ok:!0,label:[27.2,12.9],floor:"terreo",x0:27.153,x1:28.048,z0:12.141,z1:13.748,w:.895,d:1.607,area:1.44,contains:[]},{name:"I.S. NORTE",ok:!0,label:[31.4,13.3],floor:"terreo",x0:30.96,x1:32.55,z0:12.21,z1:13.699,w:1.59,d:1.489,area:2.37,contains:[]},{name:"TESTE ERGOM\xC9TRICO",ok:!0,label:[19.7,10.3],floor:"terreo",x0:17.956,x1:20.938,z0:8.11,z1:12.157,w:2.982,d:4.047,area:12.07,contains:[]},{name:"GR.B. RES\xCDD.",ok:!0,label:[16.6,10.5],floor:"terreo",x0:16.353,x1:17.743,z0:9.722,z1:10.666,w:1.39,d:.944,area:1.31,contains:[]},{name:"GR.A/E RES\xCDD.",ok:!0,label:[16.6,9.3],floor:"terreo",x0:16.35,x1:17.742,z0:8.214,z1:9.411,w:1.392,d:1.197,area:1.67,contains:[]},{name:"I.S. CENTRO",ok:!0,label:[21.7,11.3],floor:"terreo",x0:21.05,x1:22.538,z0:11.193,z1:12.105,w:1.488,d:.912,area:1.36,contains:[]},{name:"VESTI\xC1RIO",ok:!0,label:[21.7,9.4],floor:"terreo",x0:21.05,x1:22.545,z0:8.11,z1:9.981,w:1.495,d:1.871,area:2.8,contains:[]},{name:"ULTRASSONOGRAFIA",ok:!0,label:[23.9,9.6],floor:"terreo",x0:22.65,x1:25.044,z0:8.11,z1:12.103,w:2.394,d:3.993,area:9.56,contains:[]},{name:"SALA DE PROCEDIMENTOS",ok:!0,label:[26.8,10.7],floor:"terreo",x0:25.172,x1:28.048,z0:8.11,z1:12.102,w:2.876,d:3.992,area:11.48,contains:[]},{name:"CONSULT. INDIF. 04",ok:!0,label:[31.1,10.3],floor:"terreo",x0:30.756,x1:32.55,z0:9.98,z1:12.098,w:1.794,d:2.118,area:3.8,contains:[]},{name:"SALA DE UTILIDADES",ok:!0,label:[31.2,7],floor:"terreo",x0:29.726,x1:32.55,z0:5.758,z1:7.824,w:2.824,d:2.066,area:5.83,contains:[]},{name:"CONSULT. INDIF. 05",ok:!0,label:[31.1,4.2],floor:"terreo",x0:30.807,x1:32.55,z0:3.451,z1:5.624,w:1.743,d:2.173,area:3.79,contains:[]},{name:"T.I.",ok:!0,label:[24,7],floor:"terreo",x0:23.454,x1:24.445,z0:5.979,z1:7.998,w:.991,d:2.019,area:2,contains:[]},{name:"DML",ok:!0,label:[25.2,7.6],floor:"terreo",x0:25.15,x1:25.643,z0:5.995,z1:7.998,w:.493,d:2.003,area:.99,contains:[]},{name:"I.S.M. FUNC.",ok:!0,label:[26.3,7.7],floor:"terreo",x0:25.756,x1:26.849,z0:6.008,z1:7.998,w:1.093,d:1.99,area:2.17,contains:[]},{name:"I.S.F. FUNC.",ok:!0,label:[27.4,7.7],floor:"terreo",x0:26.955,x1:28.048,z0:5.993,z1:7.998,w:1.093,d:2.005,area:2.19,contains:[]},{name:"ESPERA NORTE",ok:!0,label:[19.9,6.6],floor:"terreo",x0:14.55,x1:23.348,z0:4.321,z1:7.998,w:8.798,d:3.677,area:32.35,contains:["RECEP\xC7\xC3O / ESPERA"]},{name:"RECEP\xC7\xC3O / ESPERA",ok:!0,label:[16,5.6],floor:"terreo",x0:14.55,x1:23.348,z0:.208,z1:7.998,w:8.798,d:7.79,area:68.54,contains:["ESPERA NORTE","ESPERA SUL"]},{name:"ESPERA SUL",ok:!0,label:[16,2.6],floor:"terreo",x0:14.55,x1:17.742,z0:.208,z1:7.998,w:3.192,d:7.79,area:24.87,contains:["RECEP\xC7\xC3O / ESPERA"]},{name:"I.S. P.C.D. PAC.",ok:!0,label:[23.3,2.3],floor:"terreo",x0:22.878,x1:24.445,z0:1.953,z1:5.899,w:1.567,d:3.946,area:6.18,contains:[]},{name:"I.S.F. PAC.",ok:!0,label:[25.5,2.3],floor:"terreo",x0:25.468,x1:26.345,z0:.824,z1:4.438,w:.877,d:3.614,area:3.17,contains:[]},{name:"I.S.M. PAC.",ok:!0,label:[27.4,2.3],floor:"terreo",x0:27.377,x1:28.348,z0:2.042,z1:4.36,w:.971,d:2.318,area:2.25,contains:[]},{name:"INFUS\xC3O",ok:!0,label:[29.4,2.2],floor:"terreo",x0:28.46,x1:30.698,z0:.612,z1:3.279,w:2.238,d:2.667,area:5.97,contains:[]}],pav2:[{name:"CONSULT. PEDIATRIA 01",ok:!0,label:[16.3,7.9],floor:"pav2",x0:14.553,x1:18.198,z0:6.056,z1:9.798,w:3.645,d:3.742,area:13.64,contains:[]},{name:"CONSULT. PEDIATRIA 02",ok:!0,label:[20,7.9],floor:"pav2",x0:18.305,x1:21.699,z0:6.056,z1:9.795,w:3.394,d:3.739,area:12.69,contains:[]},{name:"CONSULT. INDIF. 06",ok:!0,label:[23.5,7.9],floor:"pav2",x0:21.805,x1:25.21,z0:6.104,z1:9.8,w:3.405,d:3.696,area:12.58,contains:[]},{name:"CONSULT. PEDIATRIA 03",ok:!0,label:[16.2,2.1],floor:"pav2",x0:14.55,x1:17.797,z0:.2,z1:4.045,w:3.247,d:3.845,area:12.48,contains:[]},{name:"I.S. FEM / FRALD\xC1RIO",ok:!0,label:[15.6,5.05],floor:"pav2",x0:15.345,x1:16.503,z0:4.899,z1:5.95,w:1.158,d:1.051,area:1.22,contains:[]},{name:"I.S. MASC.",ok:!0,label:[17,5.05],floor:"pav2",x0:16.557,x1:17.842,z0:4.899,z1:5.992,w:1.285,d:1.093,area:1.4,contains:[]},{name:"ESPERA",ok:!0,label:[22.8,5],floor:"pav2",x0:20.744,x1:24.046,z0:2.903,z1:5.95,w:3.302,d:3.047,area:10.06,contains:[]},{name:"ESPA\xC7O KIDS",ok:!0,label:[23.6,1.6],floor:"pav2",x0:22.385,x1:25.21,z0:.2,z1:5.971,w:2.825,d:5.771,area:16.3,contains:["ESPERA"]}]},doors:{terreo:[{x0:29.633,x1:29.733,z0:6.201,z1:7.1},{x0:16.35,x1:17.151,z0:9.313,z1:9.466},{x0:16.278,x1:16.428,z0:9.84,z1:10.638},{x0:24.433,x1:24.593,z0:6.004,z1:6.807},{x0:27.175,x1:27.976,z0:5.928,z1:6.081},{x0:25.469,x1:25.812,z0:6.007,z1:6.809},{x0:26.671,x1:27.87,z0:12.031,z1:12.181},{x0:20.172,x1:21.174,z0:13.728,z1:13.878},{x0:26.533,x1:27.433,z0:4.328,z1:4.478},{x0:23.333,x1:23.496,z0:6.007,z1:6.808},{x0:26.339,x1:26.442,z0:2.044,z1:2.845},{x0:24.44,x1:24.543,z0:2.044,z1:2.845},{x0:27.504,x1:28.305,z0:1.965,z1:2.118},{x0:26.34,x1:26.443,z0:2.043,z1:2.845},{x0:29.635,x1:29.735,z0:3.401,z1:4.402},{x0:29.678,x1:29.831,z0:8.111,z1:9.109},{x0:19.597,x1:20.796,z0:12.133,z1:12.283},{x0:29.752,x1:30.754,z0:5.623,z1:5.984},{x0:28.34,x1:28.52,z0:13.803,z1:14.804},{x0:27.175,x1:28.176,z0:13.728,z1:13.878},{x0:23.674,x1:24.675,z0:13.728,z1:13.878},{x0:23.668,x1:24.867,z0:12.031,z1:12.181},{x0:17.948,x1:19.147,z0:13.595,z1:13.695},{x0:14.35,x1:14.549999999999999,z0:3.96,z1:5.21},{x0:17.75,x1:17.95,z0:12.33,z1:13.59},{x0:24.68,x1:25.58,z0:4.402,z1:4.503},{x0:22.9,x1:23.8,z0:1.875,z1:2.025}],pav2:[{x0:16.477,x1:16.627,z0:4.921,z1:5.82},{x0:16.63,x1:17.628,z0:3.971,z1:4.124},{x0:17.019,x1:18.02,z0:5.979,z1:6.129},{x0:25.182,x1:25.405,z0:4.8,z1:5.799},{x0:24.074,x1:25.072,z0:5.979,z1:6.132},{x0:25.21,x1:25.41,z0:4.74,z1:5.8},{x0:17.71,x1:18.012,z0:4.151,z1:4.952},{x0:18.182,x1:18.442,z0:6.054,z1:7.055}]}}});var Lr,Bm=le(()=>{Lr={groups:["\xC1rea externa","T\xE9rreo","Segundo pavimento","Garagem \xB7 Subsolo 1","Garagem \xB7 Subsolo 2"],places:[{id:"fachada-rua",name:"Cal\xE7ada e fachada",group:0,floor:"terreo",x:-20.5,z:-2.5,y:.25,look:[15,-5.1],mode:"outside"},{id:"acesso-pedestres",name:"Acesso de pedestres",group:0,floor:"terreo",x:11.25,z:-4.585,y:1.48,look:[14.45,-4.585],mode:"outside"},{id:"patio",name:"P\xE1tio externo",group:0,floor:"terreo",x:10.35,z:-3.55,y:1.48,look:[14.45,-4.59],mode:"outside"},{id:"estacionamento",name:"Estacionamento descoberto",group:0,floor:"terreo",x:12.4,z:-12.4,y:1.48,look:[7.1,-14],mode:"outside"},{id:"rampa-externa",name:"Rampa de acesso de ve\xEDculos",group:0,floor:"ss1",x:-8,z:-7.3,y:.25,look:[3,-7.3],mode:"garage"},{id:"recepcao",name:"Recep\xE7\xE3o",group:1,floor:"terreo",x:15.72,z:-4.61,y:1.48,look:[16.3,-7.15],mode:"indoor",pitch:-.12},{id:"sala-de-espera",name:"Sala de espera",group:1,floor:"terreo",x:19.3,z:-5.72,y:1.48,look:[19.58,-7.53],mode:"indoor",pitch:-.3},{id:"hall-vertical",name:"Hall da escada e do elevador",group:1,floor:"terreo",x:21.2,z:-4.66,y:1.48,look:[20.55,-2.25],mode:"indoor"},{id:"dml-porta",name:"DML \xB7 vista da porta",group:1,floor:"terreo",x:25.52,z:-5.38,y:1.48,look:[25.45,-6.45],mode:"indoor"},{id:"terreo-consult-indif-01",name:"Consult\xF3rio 01",group:1,floor:"terreo",x:18.57,z:-16.146,y:1.48,look:[19.6505,-15.471499999999999],mode:"indoor"},{id:"terreo-consult-indif-02",name:"Consult\xF3rio 02",group:1,floor:"terreo",x:22.082,z:-16.144,y:1.48,look:[23.158,-15.468499999999999],mode:"indoor"},{id:"terreo-consult-indif-03",name:"Consult\xF3rio 03",group:1,floor:"terreo",x:27.018,z:-15.131,y:1.48,look:[26.659,-15.468499999999999],mode:"indoor"},{id:"terreo-consult-urologia-ginecologia",name:"Consult\xF3rio de urologia e ginecologia",group:1,floor:"terreo",x:29.617,z:-15.476,y:1.48,look:[30.508,-15.475999999999999],mode:"indoor"},{id:"terreo-circulacao",name:"Circula\xE7\xE3o",group:1,floor:"terreo",x:27.413,z:-12.944,y:1.48,look:[27.828,-12.9445],mode:"indoor"},{id:"terreo-i-s-norte",name:"I.s. norte",group:1,floor:"terreo",x:31.22,z:-13.318,y:1.48,look:[31.755,-12.9545],mode:"indoor"},{id:"terreo-teste-ergometrico",name:"Teste ergom\xE9trico",group:1,floor:"terreo",x:19.755,z:-10.133,y:1.48,look:[18.176,-10.1335],mode:"indoor"},{id:"terreo-gr-b-resid",name:"Gr.b. res\xEDd.",group:1,floor:"terreo",x:16.613,z:-10.406,y:1.48,look:[17.048000000000002,-10.193999999999999],mode:"indoor"},{id:"terreo-gr-a-e-resid",name:"Gr.a/e res\xEDd.",group:1,floor:"terreo",x:16.61,z:-9.151,y:1.48,look:[17.046,-8.8125],mode:"indoor"},{id:"terreo-i-s-centro",name:"I.s. centro",group:1,floor:"terreo",x:21.31,z:-11.453,y:1.48,look:[21.794,-11.649000000000001],mode:"indoor"},{id:"terreo-vestiario",name:"Vesti\xE1rio",group:1,floor:"terreo",x:21.676,z:-9.045,y:1.48,look:[22.325000000000003,-9.0455],mode:"indoor"},{id:"terreo-ultrassonografia",name:"Ultrassonografia",group:1,floor:"terreo",x:23.847,z:-9.672,y:1.48,look:[22.869999999999997,-10.1065],mode:"indoor"},{id:"terreo-sala-de-procedimentos",name:"Sala de procedimentos",group:1,floor:"terreo",x:26.905,z:-10.54,y:1.48,look:[26.61,-10.106],mode:"indoor"},{id:"terreo-consult-indif-04",name:"Consult\xF3rio 04",group:1,floor:"terreo",x:32.131,z:-10.639,y:1.48,look:[31.653,-11.039000000000001],mode:"indoor"},{id:"terreo-sala-de-utilidades",name:"Sala de utilidades",group:1,floor:"terreo",x:31.138,z:-6.984,y:1.48,look:[32.33,-6.791],mode:"indoor"},{id:"terreo-consult-indif-05",name:"Consult\xF3rio 05",group:1,floor:"terreo",x:32.137,z:-3.918,y:1.48,look:[31.6785,-4.5375],mode:"indoor"},{id:"terreo-t-i",name:"T.i.",group:1,floor:"terreo",x:24.008,z:-6.614,y:1.48,look:[23.674,-6.9885],mode:"indoor"},{id:"terreo-i-s-m-func",name:"I.s.m. func.",group:1,floor:"terreo",x:26.303,z:-6.819,y:1.48,look:[25.976,-7.003],mode:"indoor"},{id:"terreo-i-s-f-func",name:"I.s.f. func.",group:1,floor:"terreo",x:27.43,z:-6.81,y:1.48,look:[27.828,-6.9955],mode:"indoor"},{id:"terreo-espera-sul",name:"Sala de espera sul",group:1,floor:"terreo",x:16.146,z:-1.377,y:1.48,look:[16.146,-4.103],mode:"indoor"},{id:"terreo-i-s-p-c-d-pac",name:"I.s. p.c.d. pac.",group:1,floor:"terreo",x:23.269,z:-2.213,y:1.48,look:[23.6615,-3.926],mode:"indoor"},{id:"terreo-i-s-f-pac",name:"I.s.f. pac.",group:1,floor:"terreo",x:25.728,z:-2.244,y:1.48,look:[26.125,-2.631],mode:"indoor"},{id:"terreo-i-s-m-pac",name:"I.s.m. pac.",group:1,floor:"terreo",x:27.637,z:-2.302,y:1.48,look:[27.862499999999997,-3.201],mode:"indoor"},{id:"terreo-infusao",name:"Infus\xE3o",group:1,floor:"terreo",x:30.223,z:-2.214,y:1.48,look:[29.579,-1.9455],mode:"indoor"},{id:"pav2-espera",name:"Sala de espera",group:2,floor:"pav2",x:23.438,z:-4.427,y:5.16,look:[22.395,-4.4265],mode:"indoor",pitch:-.23},{id:"terraco",name:"Terra\xE7o descoberto",group:2,floor:"pav2",x:27,z:-9.5,y:5.16,look:[31,-9.65],mode:"indoor"},{id:"hall-pav2",name:"Hall da escada e do elevador",group:2,floor:"pav2",x:21.15,z:-4.32,y:5.16,look:[20.8,-2.05],mode:"indoor"},{id:"pav2-consult-pediatria-01",name:"Consult\xF3rio de pediatria 01",group:2,floor:"pav2",x:15.594,z:-7.927,y:5.16,look:[16.375500000000002,-7.927],mode:"indoor"},{id:"pav2-consult-pediatria-02",name:"Consult\xF3rio de pediatria 02",group:2,floor:"pav2",x:19.643,z:-7.121,y:5.16,look:[20.002000000000002,-7.9254999999999995],mode:"indoor"},{id:"pav2-consult-indif-06",name:"Consult\xF3rio 06",group:2,floor:"pav2",x:22.786,z:-7.952,y:5.16,look:[23.5075,-7.952],mode:"indoor"},{id:"pav2-consult-pediatria-03",name:"Consult\xF3rio de pediatria 03",group:2,floor:"pav2",x:15.492,z:-2.123,y:5.16,look:[16.1735,-2.1225],mode:"indoor"},{id:"pav2-i-s-fem-fraldario",name:"I.s. fem / frald\xE1rio",group:2,floor:"pav2",x:15.605,z:-5.159,y:5.16,look:[16.283,-5.4245],mode:"indoor"},{id:"pav2-i-s-masc",name:"I.s. masc.",group:2,floor:"pav2",x:17.008,z:-5.159,y:5.16,look:[17.622,-5.4455],mode:"indoor"},{id:"pav2-espaco-kids",name:"Espa\xE7o infantil",group:2,floor:"pav2",x:22.933,z:-1.773,y:5.16,look:[23.7975,-3.0855],mode:"indoor"},{id:"garagem-ss1",name:"Estacionamento coberto",group:3,floor:"ss1",x:16,z:-8.6,y:-1.12,look:[21.3,-8.6],mode:"garage"},{id:"portao-ss1",name:"Port\xE3o da garagem",group:3,floor:"ss1",x:7.6,z:-7.3,y:-1.12,look:[1.5,-7.3],mode:"garage"},{id:"rampa-ss1",name:"Rampa interna \xB7 descida",group:3,floor:"ss1",x:27.9,z:-14.75,y:-1.12,look:[20,-14.75],mode:"garage"},{id:"garagem-ss2",name:"Estacionamento coberto",group:4,floor:"ss2",x:16,z:-8.6,y:-3.72,look:[20.8,-8.6],mode:"garage"},{id:"rampa-ss2",name:"Rampa interna \xB7 subida",group:4,floor:"ss2",x:8.6,z:-10.55,y:-3.72,look:[15,-14.75],mode:"garage"}]}});var km,Rc,Xh=le(()=>{km=Math.pow(2,-24),Rc=Symbol("SKIP_GENERATION")});function OS(i){return i.index?i.index.count:i.attributes.position.count}function di(i){return OS(i)/3}function FS(i,e=ArrayBuffer){return i>65535?new Uint32Array(new e(4*i)):new Uint16Array(new e(2*i))}function Hm(i,e){if(!i.index){let t=i.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=FS(t,n);i.setIndex(new mt(s,1));for(let r=0;r<t;r++)s[r]=r}}function qh(i,e){let t=di(i),n=e||i.drawRange,s=n.start/3,r=(n.start+n.count)/3,o=Math.max(0,s),a=Math.min(t,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function Yh(i,e){if(!i.groups||!i.groups.length)return qh(i,e);let t=[],n=new Set,s=e||i.drawRange,r=s.start/3,o=(s.start+s.count)/3;for(let c of i.groups){let l=c.start/3,u=(c.start+c.count)/3;n.add(Math.max(r,l)),n.add(Math.min(o,u))}let a=Array.from(n.values()).sort((c,l)=>c-l);for(let c=0;c<a.length-1;c++){let l=a[c],u=a[c+1];t.push({offset:Math.floor(l),count:Math.floor(u-l)})}return t}function Vm(i,e){let t=di(i),n=Yh(i,e).sort((o,a)=>o.offset-a.offset),s=n[n.length-1];s.count=Math.min(t-s.offset,s.count);let r=0;return n.forEach(({count:o})=>r+=o),t!==r}var Fo=le(()=>{tt()});function Cc(i,e,t,n,s){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,h=1/0,f=1/0,d=1/0,g=-1/0,x=-1/0,m=-1/0;for(let p=e*6,y=(e+t)*6;p<y;p+=6){let _=i[p+0],M=i[p+1],E=_-M,T=_+M;E<r&&(r=E),T>c&&(c=T),_<h&&(h=_),_>g&&(g=_);let b=i[p+2],L=i[p+3],v=b-L,S=b+L;v<o&&(o=v),S>l&&(l=S),b<f&&(f=b),b>x&&(x=b);let I=i[p+4],D=i[p+5],O=I-D,P=I+D;O<a&&(a=O),P>u&&(u=P),I<d&&(d=I),I>m&&(m=I)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,s[0]=h,s[1]=f,s[2]=d,s[3]=g,s[4]=x,s[5]=m}function Gm(i,e=null,t=null,n=null){let s=i.attributes.position,r=i.index?i.index.array:null,o=di(i),a=s.normalized,c;e===null?(c=new Float32Array(o*6*4),t=0,n=o):(c=e,t=t||0,n=n||o);let l=s.array,u=s.offset||0,h=3;s.isInterleavedBufferAttribute&&(h=s.data.stride);let f=["getX","getY","getZ"];for(let d=t;d<t+n;d++){let g=d*3,x=d*6,m=g+0,p=g+1,y=g+2;r&&(m=r[m],p=r[p],y=r[y]),a||(m=m*h+u,p=p*h+u,y=y*h+u);for(let _=0;_<3;_++){let M,E,T;a?(M=s[f[_]](m),E=s[f[_]](p),T=s[f[_]](y)):(M=l[m+_],E=l[p+_],T=l[y+_]);let b=M;E<b&&(b=E),T<b&&(b=T);let L=M;E>L&&(L=E),T>L&&(L=T);let v=(L-b)/2,S=_*2;c[x+S+0]=b+v,c[x+S+1]=v+(Math.abs(b)+v)*km}}return c}var Wm=le(()=>{Xh();Fo()});function lt(i,e,t){return t.min.x=e[i],t.min.y=e[i+1],t.min.z=e[i+2],t.max.x=e[i+3],t.max.y=e[i+4],t.max.z=e[i+5],t}function Zh(i){let e=-1,t=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>t&&(t=s,e=n)}return e}function Kh(i,e){e.set(i)}function jh(i,e,t){let n,s;for(let r=0;r<3;r++){let o=r+3;n=i[r],s=e[r],t[r]=n<s?n:s,n=i[o],s=e[o],t[o]=n>s?n:s}}function Bo(i,e,t){for(let n=0;n<3;n++){let s=e[i+2*n],r=e[i+2*n+1],o=s-r,a=s+r;o<t[n]&&(t[n]=o),a>t[n+3]&&(t[n+3]=a)}}function zr(i){let e=i[3]-i[0],t=i[4]-i[1],n=i[5]-i[2];return 2*(e*t+t*n+n*e)}var zs=le(()=>{});function Ym(i,e,t,n,s,r){let o=-1,a=0;if(r===0)o=Zh(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=Zh(i),o!==-1&&(a=HS(t,n,s,o));else if(r===2){let c=zr(i),l=1.25*s,u=n*6,h=(n+s)*6;for(let f=0;f<3;f++){let d=e[f],m=(e[f+3]-d)/Pi;if(s<Pi/4){let p=[...is];p.length=s;let y=0;for(let M=u;M<h;M+=6,y++){let E=p[y];E.candidate=t[M+2*f],E.count=0;let{bounds:T,leftCacheBounds:b,rightCacheBounds:L}=E;for(let v=0;v<3;v++)L[v]=1/0,L[v+3]=-1/0,b[v]=1/0,b[v+3]=-1/0,T[v]=1/0,T[v+3]=-1/0;Bo(M,t,T)}p.sort(kS);let _=s;for(let M=0;M<_;M++){let E=p[M];for(;M+1<_&&p[M+1].candidate===E.candidate;)p.splice(M+1,1),_--}for(let M=u;M<h;M+=6){let E=t[M+2*f];for(let T=0;T<_;T++){let b=p[T];E>=b.candidate?Bo(M,t,b.rightCacheBounds):(Bo(M,t,b.leftCacheBounds),b.count++)}}for(let M=0;M<_;M++){let E=p[M],T=E.count,b=s-E.count,L=E.leftCacheBounds,v=E.rightCacheBounds,S=0;T!==0&&(S=zr(L)/c);let I=0;b!==0&&(I=zr(v)/c);let D=1+1.25*(S*T+I*b);D<l&&(o=f,l=D,a=E.candidate)}}else{for(let _=0;_<Pi;_++){let M=is[_];M.count=0,M.candidate=d+m+_*m;let E=M.bounds;for(let T=0;T<3;T++)E[T]=1/0,E[T+3]=-1/0}for(let _=u;_<h;_+=6){let T=~~((t[_+2*f]-d)/m);T>=Pi&&(T=Pi-1);let b=is[T];b.count++,Bo(_,t,b.bounds)}let p=is[Pi-1];Kh(p.bounds,p.rightCacheBounds);for(let _=Pi-2;_>=0;_--){let M=is[_],E=is[_+1];jh(M.bounds,E.rightCacheBounds,M.rightCacheBounds)}let y=0;for(let _=0;_<Pi-1;_++){let M=is[_],E=M.count,T=M.bounds,L=is[_+1].rightCacheBounds;E!==0&&(y===0?Kh(T,Pc):jh(T,Pc,Pc)),y+=E;let v=0,S=0;y!==0&&(v=zr(Pc)/c);let I=s-y;I!==0&&(S=zr(L)/c);let D=1+1.25*(v*y+S*I);D<l&&(o=f,l=D,a=M.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function HS(i,e,t,n){let s=0;for(let r=e,o=e+t;r<o;r++)s+=i[r*6+n*2];return s/t}var Pi,kS,is,Pc,Zm=le(()=>{zs();Pi=32,kS=(i,e)=>i.candidate-e.candidate,is=new Array(Pi).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),Pc=new Float32Array(6)});var Dr,Km=le(()=>{Dr=class{constructor(){this.boundingData=new Float32Array(6)}}});function jm(i,e,t,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&t[o*6+l]<c;)o++;for(;o<=a&&t[a*6+l]>=c;)a--;if(o<a){for(let u=0;u<3;u++){let h=e[o*3+u];e[o*3+u]=e[a*3+u],e[a*3+u]=h}for(let u=0;u<6;u++){let h=t[o*6+u];t[o*6+u]=t[a*6+u],t[a*6+u]=h}o++,a--}else return o}}var Jm=le(()=>{});function $m(i,e,t,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&t[o*6+l]<c;)o++;for(;o<=a&&t[a*6+l]>=c;)a--;if(o<a){let u=i[o];i[o]=i[a],i[a]=u;for(let h=0;h<6;h++){let f=t[o*6+h];t[o*6+h]=t[a*6+h],t[a*6+h]=f}o++,a--}else return o}}var Qm=le(()=>{});function vt(i,e){return e[i+15]===65535}function Rt(i,e){return e[i+6]}function Lt(i,e){return e[i+14]}function qt(i){return i+8}function Yt(i,e){return e[i+6]}function Ic(i,e){return e[i+7]}var pi=le(()=>{});function zc(i){return"count"in i?1:1+zc(i.left)+zc(i.right)}function n0(i,e,t){return e0=new Float32Array(t),ko=new Uint32Array(t),Lc=new Uint16Array(t),t0=new Uint8Array(t),Jh(i,e)}function Jh(i,e){let t=i/4,n=i/2,s="count"in e,r=e.boundingData;for(let o=0;o<6;o++)e0[t+o]=r[o];if(s)if(e.buffer){let o=e.buffer;t0.set(new Uint8Array(o),i);for(let a=i,c=i+o.byteLength;a<c;a+=32){let l=a/2;vt(l,Lc)||(ko[a/4+6]+=t)}return i+o.byteLength}else{let o=e.offset,a=e.count;return ko[t+6]=o,Lc[n+14]=a,Lc[n+15]=65535,i+32}else{let o=e.left,a=e.right,c=e.splitAxis,l;if(l=Jh(i+32,o),l/4>VS)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return ko[t+6]=l/4,l=Jh(l,a),ko[t+7]=c,l}}var e0,ko,Lc,t0,VS,i0=le(()=>{pi();VS=Math.pow(2,32)});function GS(i,e){let t=(i.index?i.index.count:i.attributes.position.count)/3,n=t>2**16,s=n?4:2,r=e?new SharedArrayBuffer(t*s):new ArrayBuffer(t*s),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,c=o.length;a<c;a++)o[a]=a;return o}function WS(i,e,t,n,s){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:c,onProgress:l,indirect:u}=s,h=i._indirectBuffer,f=i.geometry,d=f.index?f.index.array:null,g=u?$m:jm,x=di(f),m=new Float32Array(6),p=!1,y=new Dr;return Cc(e,t,n,y.boundingData,m),M(y,t,n,m),y;function _(E){l&&l(E/x)}function M(E,T,b,L=null,v=0){if(!p&&v>=r&&(p=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),b<=a||v>=r)return _(T+b),E.offset=T,E.count=b,E;let S=Ym(E.boundingData,L,e,T,b,c);if(S.axis===-1)return _(T+b),E.offset=T,E.count=b,E;let I=g(h,d,e,T,b,S);if(I===T||I===T+b)_(T+b),E.offset=T,E.count=b;else{E.splitAxis=S.axis;let D=new Dr,O=T,P=I-T;E.left=D,Cc(e,O,P,D.boundingData,m),M(D,O,P,m,v+1);let N=new Dr,H=I,Y=b-P;E.right=N,Cc(e,H,Y,N.boundingData,m),M(N,H,Y,m,v+1)}return E}}function s0(i,e){let t=i.geometry;e.indirect&&(i._indirectBuffer=GS(t,e.useSharedArrayBuffer),Vm(t,e.range)&&!e.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||Hm(t,e);let n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Gm(t),r=e.indirect?qh(t,e.range):Yh(t,e.range);i._roots=r.map(o=>{let a=WS(i,s,o.offset,o.count,e),c=zc(a),l=new n(32*c);return n0(0,a,l),l})}var r0=le(()=>{Fo();Wm();Zm();Km();Jm();Qm();i0()});var Cn,ST,$h=le(()=>{tt();Cn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let c=e[r][t];n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}setFromPoints(e,t){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],c=e.dot(a);n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}isSeparated(e){return this.min>e.max||e.min>this.max}};Cn.prototype.setFromBox=(function(){let i=new w;return function(t,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){i.x=s.x*c+r.x*(1-c),i.y=s.y*l+r.y*(1-l),i.z=s.z*u+r.z*(1-u);let h=t.dot(i);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();ST=(function(){let i=new Cn;return function(t,n){let s=t.points,r=t.satAxes,o=t.satBounds,a=n.points,c=n.satAxes,l=n.satBounds;for(let u=0;u<3;u++){let h=o[u],f=r[u];if(i.setFromPoints(f,a),h.isSeparated(i))return!1}for(let u=0;u<3;u++){let h=l[u],f=c[u];if(i.setFromPoints(f,s),h.isSeparated(i))return!1}}})()});var XS,Vo,o0,Qh=le(()=>{tt();XS=(function(){let i=new w,e=new w,t=new w;return function(s,r,o){let a=s.start,c=i,l=r.start,u=e;t.subVectors(a,l),i.subVectors(s.end,s.start),e.subVectors(r.end,r.start);let h=t.dot(u),f=u.dot(c),d=u.dot(u),g=t.dot(c),m=c.dot(c)*d-f*f,p,y;m!==0?p=(h*f-g*d)/m:p=0,y=(h+p*f)/d,o.x=p,o.y=y}})(),Vo=(function(){let i=new he,e=new w,t=new w;return function(s,r,o,a){XS(s,r,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){s.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=s.start:u=s.end;let h;l<0?h=r.start:h=r.end;let f=e,d=t;if(s.closestPointToPoint(h,!0,e),r.closestPointToPoint(u,!0,t),f.distanceToSquared(h)<=d.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(d);return}}}})(),o0=(function(){let i=new w,e=new w,t=new mn,n=new wn;return function(r,o){let{radius:a,center:c}=r,{a:l,b:u,c:h}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=l,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;let x=o.getPlane(t);if(Math.abs(x.distanceToPoint(c))<=a){let p=x.projectPoint(c,e);if(o.containsPoint(p))return!0}return!1}})()});function ef(i){return Math.abs(i)<qS}var qS,jt,Nr=le(()=>{tt();$h();Qh();qS=1e-15;jt=class extends On{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new w),this.satBounds=new Array(4).fill().map(()=>new Cn),this.points=[this.a,this.b,this.c],this.sphere=new Et,this.plane=new mn,this.needsUpdate=!0}intersectsSphere(e){return o0(e,this)}update(){let e=this.a,t=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,s);let l=r[1],u=o[1];l.subVectors(e,t),u.setFromPoints(l,s);let h=r[2],f=o[2];h.subVectors(t,n),f.setFromPoints(h,s);let d=r[3],g=o[3];d.subVectors(n,e),g.setFromPoints(d,s),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};jt.prototype.closestPointToSegment=(function(){let i=new w,e=new w,t=new wn;return function(s,r=null,o=null){let{start:a,end:c}=s,l=this.points,u,h=1/0;for(let f=0;f<3;f++){let d=(f+1)%3;t.start.copy(l[f]),t.end.copy(l[d]),Vo(t,s,i,e),u=i.distanceToSquared(e),u<h&&(h=u,r&&r.copy(i),o&&o.copy(e))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(c,i),u=c.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(c)),Math.sqrt(h)}})();jt.prototype.intersectsTriangle=(function(){let i=new jt,e=new Array(3),t=new Array(3),n=new Cn,s=new Cn,r=new w,o=new w,a=new w,c=new w,l=new w,u=new wn,h=new wn,f=new wn,d=new w;function g(x,m,p){let y=x.points,_=0,M=-1;for(let E=0;E<3;E++){let{start:T,end:b}=u;T.copy(y[E]),b.copy(y[(E+1)%3]),u.delta(o);let L=ef(m.distanceToPoint(T));if(ef(m.normal.dot(o))&&L){p.copy(u),_=2;break}let v=m.intersectLine(u,d);if(!v&&L&&d.copy(T),(v||L)&&!ef(d.distanceTo(b))){if(_<=1)(_===1?p.start:p.end).copy(d),L&&(M=_);else if(_>=2){(M===1?p.start:p.end).copy(d),_=2;break}if(_++,_===2&&M===-1)break}}return _}return function(m,p=null,y=!1){this.needsUpdate&&this.update(),m.isExtendedTriangle?m.needsUpdate&&m.update():(i.copy(m),i.update(),m=i);let _=this.plane,M=m.plane;if(Math.abs(_.normal.dot(M.normal))>1-1e-10){let E=this.satBounds,T=this.satAxes;t[0]=m.a,t[1]=m.b,t[2]=m.c;for(let v=0;v<4;v++){let S=E[v],I=T[v];if(n.setFromPoints(I,t),S.isSeparated(n))return!1}let b=m.satBounds,L=m.satAxes;e[0]=this.a,e[1]=this.b,e[2]=this.c;for(let v=0;v<4;v++){let S=b[v],I=L[v];if(n.setFromPoints(I,e),S.isSeparated(n))return!1}for(let v=0;v<4;v++){let S=T[v];for(let I=0;I<4;I++){let D=L[I];if(r.crossVectors(S,D),n.setFromPoints(r,e),s.setFromPoints(r,t),n.isSeparated(s))return!1}}return p&&(y||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),p.start.set(0,0,0),p.end.set(0,0,0)),!0}else{let E=g(this,M,h);if(E===1&&m.containsPoint(h.end))return p&&(p.start.copy(h.end),p.end.copy(h.end)),!0;if(E!==2)return!1;let T=g(m,_,f);if(T===1&&this.containsPoint(f.end))return p&&(p.start.copy(f.end),p.end.copy(f.end)),!0;if(T!==2)return!1;if(h.delta(a),f.delta(c),a.dot(c)<0){let O=f.start;f.start=f.end,f.end=O}let b=h.start.dot(a),L=h.end.dot(a),v=f.start.dot(a),S=f.end.dot(a),I=L<v,D=b<S;return b!==S&&v!==L&&I===D?!1:(p&&(l.subVectors(h.start,f.start),l.dot(a)>0?p.start.copy(h.start):p.start.copy(f.start),l.subVectors(h.end,f.end),l.dot(a)<0?p.end.copy(h.end):p.end.copy(f.end)),!0)}}})();jt.prototype.distanceToPoint=(function(){let i=new w;return function(t){return this.closestPointToPoint(t,i),t.distanceTo(i)}})();jt.prototype.distanceToTriangle=(function(){let i=new w,e=new w,t=["a","b","c"],n=new wn,s=new wn;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let h=0;h<3;h++){let f,d=t[h],g=o[d];this.closestPointToPoint(g,i),f=g.distanceToSquared(i),f<u&&(u=f,a&&a.copy(i),c&&c.copy(g));let x=this[d];o.closestPointToPoint(x,i),f=x.distanceToSquared(i),f<u&&(u=f,a&&a.copy(x),c&&c.copy(i))}for(let h=0;h<3;h++){let f=t[h],d=t[(h+1)%3];n.set(this[f],this[d]);for(let g=0;g<3;g++){let x=t[g],m=t[(g+1)%3];s.set(o[x],o[m]),Vo(n,s,i,e);let p=i.distanceToSquared(e);p<u&&(u=p,a&&a.copy(i),c&&c.copy(e))}}return Math.sqrt(u)}})()});var Tt,Ds=le(()=>{tt();$h();Nr();Qh();Tt=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new w,this.max=new w,this.matrix=new de,this.invMatrix=new de,this.points=new Array(8).fill().map(()=>new w),this.satAxes=new Array(3).fill().map(()=>new w),this.satBounds=new Array(3).fill().map(()=>new Cn),this.alignedSatBounds=new Array(3).fill().map(()=>new Cn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Tt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,s=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let f=1*l|2*u|4*h,d=s[f];d.x=l?n.x:t.x,d.y=u?n.y:t.y,d.z=h?n.z:t.z,d.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let l=0;l<3;l++){let u=o[l],h=r[l],f=1<<l,d=s[f];u.subVectors(a,d),h.setFromPoints(u,s)}let c=this.alignedSatBounds;c[0].setFromPointsField(s,"x"),c[1].setFromPointsField(s,"y"),c[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Tt.prototype.intersectsBox=(function(){let i=new Cn;return function(t){this.needsUpdate&&this.update();let n=t.min,s=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let l=o[c],u=r[c];if(i.setFromBox(l,t),u.isSeparated(i))return!1}return!0}})();Tt.prototype.intersectsTriangle=(function(){let i=new jt,e=new Array(3),t=new Cn,n=new Cn,s=new w;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,c=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let f=0;f<3;f++){let d=a[f],g=c[f];if(t.setFromPoints(g,e),d.isSeparated(t))return!1}let l=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){let d=l[f],g=u[f];if(t.setFromPoints(g,h),d.isSeparated(t))return!1}for(let f=0;f<3;f++){let d=c[f];for(let g=0;g<4;g++){let x=u[g];if(s.crossVectors(d,x),t.setFromPoints(s,e),n.setFromPoints(s,h),t.isSeparated(n))return!1}}return!0}})();Tt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Tt.prototype.distanceToPoint=(function(){let i=new w;return function(t){return this.closestPointToPoint(t,i),t.distanceTo(i)}})();Tt.prototype.distanceToBox=(function(){let i=["x","y","z"],e=new Array(12).fill().map(()=>new wn),t=new Array(12).fill().map(()=>new wn),n=new w,s=new w;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.closestPointToPoint(n,s),c&&c.copy(n),l&&l.copy(s)),0;let u=a*a,h=o.min,f=o.max,d=this.points,g=1/0;for(let m=0;m<8;m++){let p=d[m];s.copy(p).clamp(h,f);let y=p.distanceToSquared(s);if(y<g&&(g=y,c&&c.copy(p),l&&l.copy(s),y<u))return Math.sqrt(y)}let x=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let y=0;y<=1;y++){let _=(m+1)%3,M=(m+2)%3,E=p<<_|y<<M,T=1<<m|p<<_|y<<M,b=d[E],L=d[T];e[x].set(b,L);let S=i[m],I=i[_],D=i[M],O=t[x],P=O.start,N=O.end;P[S]=h[S],P[I]=p?h[I]:f[I],P[D]=y?h[D]:f[I],N[S]=f[S],N[I]=p?h[I]:f[I],N[D]=y?h[D]:f[I],x++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let y=0;y<=1;y++){s.x=m?f.x:h.x,s.y=p?f.y:h.y,s.z=y?f.z:h.z,this.closestPointToPoint(s,n);let _=s.distanceToSquared(n);if(_<g&&(g=_,c&&c.copy(n),l&&l.copy(s),_<u))return Math.sqrt(_)}for(let m=0;m<12;m++){let p=e[m];for(let y=0;y<12;y++){let _=t[y];Vo(p,_,n,s);let M=n.distanceToSquared(s);if(M<g&&(g=M,c&&c.copy(n),l&&l.copy(s),M<u))return Math.sqrt(M)}}return Math.sqrt(g)}})()});var ss,Nc=le(()=>{ss=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}}});var tf,vn,Uc=le(()=>{Nr();Nc();tf=class extends ss{constructor(){super(()=>new jt)}},vn=new tf});var nf,Qe,Ii=le(()=>{nf=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Qe=new nf});function a0(i,e,t,n,s,r){rs=Oc.getPrimitive(),Or=Oc.getPrimitive(),Ur.push(rs,Or),Qe.setBuffer(i._roots[e]);let o=sf(0,i.geometry,t,n,s,r);Qe.clearBuffer(),Oc.releasePrimitive(rs),Oc.releasePrimitive(Or),Ur.pop(),Ur.pop();let a=Ur.length;return a>0&&(Or=Ur[a-1],rs=Ur[a-2]),o}function sf(i,e,t,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=Qe,u=i*2;if(vt(u,c)){let f=Rt(i,l),d=Lt(u,c);return lt(i,a,rs),n(f,d,!1,o,r+i,rs)}else{let S=function(D){let{uint16Array:O,uint32Array:P}=Qe,N=D*2;for(;!vt(N,O);)D=qt(D),N=D*2;return Rt(D,P)},I=function(D){let{uint16Array:O,uint32Array:P}=Qe,N=D*2;for(;!vt(N,O);)D=Yt(D,P),N=D*2;return Rt(D,P)+Lt(N,O)},f=qt(i),d=Yt(i,l),g=f,x=d,m,p,y,_;if(s&&(y=rs,_=Or,lt(g,a,y),lt(x,a,_),m=s(y),p=s(_),p<m)){g=d,x=f;let D=m;m=p,p=D,y=_}y||(y=rs,lt(g,a,y));let M=vt(g*2,c),E=t(y,M,m,o+1,r+g),T;if(E===2){let D=S(g),P=I(g)-D;T=n(D,P,!0,o+1,r+g,y)}else T=E&&sf(g,e,t,n,s,r,o+1);if(T)return!0;_=Or,lt(x,a,_);let b=vt(x*2,c),L=t(_,b,p,o+1,r+x),v;if(L===2){let D=S(x),P=I(x)-D;v=n(D,P,!0,o+1,r+x,_)}else v=L&&sf(x,e,t,n,s,r,o+1);return!!v}}var rs,Or,Ur,Oc,c0=le(()=>{tt();zs();Nc();pi();Ii();Ur=[],Oc=new ss(()=>new et)});function l0(i,e,t={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:u=>(Go.copy(e).clamp(u.min,u.max),Go.distanceToSquared(e)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(e,Go);let f=e.distanceToSquared(Go);return f<a&&(of.copy(Go),a=f,c=h),f<r}}),a===1/0)return null;let l=Math.sqrt(a);return t.point?t.point.copy(of):t.point=of.clone(),t.distance=l,t.faceIndex=c,t}var Go,of,u0=le(()=>{tt();Go=new w,of=new w});function ZS(i,e,t,n,s,r,o,a){let c;if(r===an?c=i.intersectTriangle(n,t,e,!0,s):c=i.intersectTriangle(e,t,n,r!==Nn,s),c===null)return null;let l=i.origin.distanceTo(s);return l<o||l>a?null:{distance:l,point:s.clone()}}function KS(i,e,t,n,s,r,o,a,c,l,u){Fr.fromBufferAttribute(e,r),Br.fromBufferAttribute(e,o),kr.fromBufferAttribute(e,a);let h=ZS(i,Fr,Br,kr,Hc,c,l,u);if(h){n&&(Fc.fromBufferAttribute(n,r),Bc.fromBufferAttribute(n,o),kc.fromBufferAttribute(n,a),h.uv=On.getInterpolation(Hc,Fr,Br,kr,Fc,Bc,kc,new he)),s&&(Fc.fromBufferAttribute(s,r),Bc.fromBufferAttribute(s,o),kc.fromBufferAttribute(s,a),h.uv1=On.getInterpolation(Hc,Fr,Br,kr,Fc,Bc,kc,new he)),t&&(h0.fromBufferAttribute(t,r),f0.fromBufferAttribute(t,o),d0.fromBufferAttribute(t,a),h.normal=On.getInterpolation(Hc,Fr,Br,kr,h0,f0,d0,new w),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:r,b:o,c:a,normal:new w,materialIndex:0};On.getNormal(Fr,Br,kr,f.normal),h.face=f,h.faceIndex=r}return h}function Hr(i,e,t,n,s,r,o){let a=n*3,c=a+0,l=a+1,u=a+2,h=i.index;i.index&&(c=h.getX(c),l=h.getX(l),u=h.getX(u));let{position:f,normal:d,uv:g,uv1:x}=i.attributes,m=KS(t,f,d,g,x,c,l,u,e,r,o);return m?(m.faceIndex=n,s&&s.push(m),m):null}var Fr,Br,kr,Fc,Bc,kc,h0,f0,d0,Hc,af=le(()=>{tt();Fr=new w,Br=new w,kr=new w,Fc=new he,Bc=new he,kc=new he,h0=new w,f0=new w,d0=new w,Hc=new w});function ut(i,e,t,n){let s=i.a,r=i.b,o=i.c,a=e,c=e+1,l=e+2;t&&(a=t.getX(a),c=t.getX(c),l=t.getX(l)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}var os=le(()=>{});function p0(i,e,t,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+s;u<h;u++)Hr(c,e,t,u,r,o,a)}function m0(i,e,t,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=Hr(a,e,t,h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function g0(i,e,t,n,s,r,o){let{geometry:a}=t,{index:c}=a,l=a.attributes.position;for(let u=i,h=e+i;u<h;u++){let f;if(f=u,ut(o,f*3,c,l),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}var Vc=le(()=>{af();os()});function x0(i,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=i.geometry,n=t.index?t.index.array:null,s=t.attributes.position,r,o,a,c,l=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,g=!1){let x=f*2;if(a[x+15]===65535){let p=o[f+6],y=a[x+14],_=1/0,M=1/0,E=1/0,T=-1/0,b=-1/0,L=-1/0;for(let v=3*p,S=3*(p+y);v<S;v++){let I=n[v],D=s.getX(I),O=s.getY(I),P=s.getZ(I);D<_&&(_=D),D>T&&(T=D),O<M&&(M=O),O>b&&(b=O),P<E&&(E=P),P>L&&(L=P)}return c[f+0]!==_||c[f+1]!==M||c[f+2]!==E||c[f+3]!==T||c[f+4]!==b||c[f+5]!==L?(c[f+0]=_,c[f+1]=M,c[f+2]=E,c[f+3]=T,c[f+4]=b,c[f+5]=L,!0):!1}else{let p=f+8,y=o[f+6],_=p+d,M=y+d,E=g,T=!1,b=!1;e?E||(T=e.has(_),b=e.has(M),E=!T&&!b):(T=!0,b=!0);let L=E||T,v=E||b,S=!1;L&&(S=h(p,d,E));let I=!1;v&&(I=h(y,d,E));let D=S||I;if(D)for(let O=0;O<3;O++){let P=p+O,N=y+O,H=c[P],Y=c[P+3],q=c[N],W=c[N+3];c[f+O]=H<q?H:q,c[f+O+3]=Y>W?Y:W}return D}}}var _0=le(()=>{});function Yn(i,e,t,n,s){let r,o,a,c,l,u,h=1/t.direction.x,f=1/t.direction.y,d=1/t.direction.z,g=t.origin.x,x=t.origin.y,m=t.origin.z,p=e[i],y=e[i+3],_=e[i+1],M=e[i+3+1],E=e[i+2],T=e[i+3+2];return h>=0?(r=(p-g)*h,o=(y-g)*h):(r=(y-g)*h,o=(p-g)*h),f>=0?(a=(_-x)*f,c=(M-x)*f):(a=(M-x)*f,c=(_-x)*f),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(E-m)*d,u=(T-m)*d):(l=(T-m)*d,u=(E-m)*d),r>u||l>o)?!1:((l>r||r!==r)&&(r=l),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}var Wo=le(()=>{});function y0(i,e,t,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+s;u<h;u++){let f=l?l[u]:u;Hr(c,e,t,f,r,o,a)}}function v0(i,e,t,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=Hr(a,e,t,c?c[h]:h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function M0(i,e,t,n,s,r,o){let{geometry:a}=t,{index:c}=a,l=a.attributes.position;for(let u=i,h=e+i;u<h;u++){let f;if(f=t.resolveTriangleIndex(u),ut(o,f*3,c,l),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}var Gc=le(()=>{af();os()});function S0(i,e,t,n,s,r,o){Qe.setBuffer(i._roots[e]),cf(0,i,t,n,s,r,o),Qe.clearBuffer()}function cf(i,e,t,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=Qe,u=i*2;if(vt(u,c)){let f=Rt(i,l),d=Lt(u,c);p0(e,t,n,f,d,s,r,o)}else{let f=qt(i);Yn(f,a,n,r,o)&&cf(f,e,t,n,s,r,o);let d=Yt(i,l);Yn(d,a,n,r,o)&&cf(d,e,t,n,s,r,o)}}var b0=le(()=>{Wo();pi();Ii();Vc()});function T0(i,e,t,n,s,r){Qe.setBuffer(i._roots[e]);let o=lf(0,i,t,n,s,r);return Qe.clearBuffer(),o}function lf(i,e,t,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=Qe,l=i*2;if(vt(l,a)){let h=Rt(i,c),f=Lt(l,a);return m0(e,t,n,h,f,s,r)}else{let h=Ic(i,c),f=jS[h],g=n.direction[f]>=0,x,m;g?(x=qt(i),m=Yt(i,c)):(x=Yt(i,c),m=qt(i));let y=Yn(x,o,n,s,r)?lf(x,e,t,n,s,r):null;if(y){let E=y.point[f];if(g?E<=o[m+h]:E>=o[m+h+3])return y}let M=Yn(m,o,n,s,r)?lf(m,e,t,n,s,r):null;return y&&M?y.distance<=M.distance?y:M:y||M||null}}var jS,A0=le(()=>{pi();Ii();Wo();Vc();jS=["x","y","z"]});function w0(i,e,t,n){Qe.setBuffer(i._roots[e]);let s=uf(0,i,t,n);return Qe.clearBuffer(),s}function uf(i,e,t,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Qe,c=i*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),E0.set(t.boundingBox.min,t.boundingBox.max,n),s=E0),vt(c,o)){let u=e.geometry,h=u.index,f=u.attributes.position,d=t.index,g=t.attributes.position,x=Rt(i,a),m=Lt(c,o);if(Xo.copy(n).invert(),t.boundsTree)return lt(i,r,Xc),Xc.matrix.copy(Xo),Xc.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:y=>Xc.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let _=x*3,M=(m+x)*3;_<M;_+=3)if(ut(Gr,_,h,f),Gr.needsUpdate=!0,y.intersectsTriangle(Gr))return!0;return!1}});for(let p=x*3,y=(m+x)*3;p<y;p+=3){ut(Vr,p,h,f),Vr.a.applyMatrix4(Xo),Vr.b.applyMatrix4(Xo),Vr.c.applyMatrix4(Xo),Vr.needsUpdate=!0;for(let _=0,M=d.count;_<M;_+=3)if(ut(Gr,_,d,g),Gr.needsUpdate=!0,Vr.intersectsTriangle(Gr))return!0}}else{let u=i+8,h=a[i+6];return lt(u,r,Wc),!!(s.intersectsBox(Wc)&&uf(u,e,t,n,s)||(lt(h,r,Wc),s.intersectsBox(Wc)&&uf(h,e,t,n,s)))}}var Wc,Vr,Gr,Xo,E0,Xc,R0=le(()=>{tt();Ds();Nr();os();zs();pi();Ii();Wc=new et,Vr=new jt,Gr=new jt,Xo=new de,E0=new Tt,Xc=new Tt});function C0(i,e,t,n={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),hf.set(e.boundingBox.min,e.boundingBox.max,t),hf.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=e.attributes.position,h=e.index,f=vn.getPrimitive(),d=vn.getPrimitive(),g=JS,x=$S,m=null,p=null;s&&(m=QS,p=e2);let y=1/0,_=null,M=null;return qc.copy(t).invert(),qo.matrix.copy(qc),i.shapecast({boundsTraverseOrder:E=>hf.distanceToBox(E),intersectsBounds:(E,T,b)=>b<y&&b<o?(T&&(qo.min.copy(E.min),qo.max.copy(E.max),qo.needsUpdate=!0),!0):!1,intersectsRange:(E,T)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:L=>qo.distanceToBox(L),intersectsBounds:(L,v,S)=>S<y&&S<o,intersectsRange:(L,v)=>{for(let S=L,I=L+v;S<I;S++){ut(d,3*S,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let D=E,O=E+T;D<O;D++){ut(f,3*D,l,c),f.needsUpdate=!0;let P=f.distanceToTriangle(d,g,m);if(P<y&&(x.copy(g),p&&p.copy(m),y=P,_=D,M=S),P<r)return!0}}}});{let b=di(e);for(let L=0,v=b;L<v;L++){ut(d,3*L,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let S=E,I=E+T;S<I;S++){ut(f,3*S,l,c),f.needsUpdate=!0;let D=f.distanceToTriangle(d,g,m);if(D<y&&(x.copy(g),p&&p.copy(m),y=D,_=S,M=L),D<r)return!0}}}}}),vn.releasePrimitive(f),vn.releasePrimitive(d),y===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=y,n.faceIndex=_,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(qc),x.applyMatrix4(qc),s.distance=x.sub(s.point).length(),s.faceIndex=M),n)}var qc,hf,qo,JS,$S,QS,e2,P0=le(()=>{tt();Ds();os();Fo();Uc();qc=new de,hf=new Tt,qo=new Tt,JS=new w,$S=new w,QS=new w,e2=new w});function I0(i,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=i.geometry,n=t.index?t.index.array:null,s=t.attributes.position,r,o,a,c,l=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,g=!1){let x=f*2;if(a[x+15]===65535){let p=o[f+6],y=a[x+14],_=1/0,M=1/0,E=1/0,T=-1/0,b=-1/0,L=-1/0;for(let v=p,S=p+y;v<S;v++){let I=3*i.resolveTriangleIndex(v);for(let D=0;D<3;D++){let O=I+D;O=n?n[O]:O;let P=s.getX(O),N=s.getY(O),H=s.getZ(O);P<_&&(_=P),P>T&&(T=P),N<M&&(M=N),N>b&&(b=N),H<E&&(E=H),H>L&&(L=H)}}return c[f+0]!==_||c[f+1]!==M||c[f+2]!==E||c[f+3]!==T||c[f+4]!==b||c[f+5]!==L?(c[f+0]=_,c[f+1]=M,c[f+2]=E,c[f+3]=T,c[f+4]=b,c[f+5]=L,!0):!1}else{let p=f+8,y=o[f+6],_=p+d,M=y+d,E=g,T=!1,b=!1;e?E||(T=e.has(_),b=e.has(M),E=!T&&!b):(T=!0,b=!0);let L=E||T,v=E||b,S=!1;L&&(S=h(p,d,E));let I=!1;v&&(I=h(y,d,E));let D=S||I;if(D)for(let O=0;O<3;O++){let P=p+O,N=y+O,H=c[P],Y=c[P+3],q=c[N],W=c[N+3];c[f+O]=H<q?H:q,c[f+O+3]=Y>W?Y:W}return D}}}var L0=le(()=>{});function z0(i,e,t,n,s,r,o){Qe.setBuffer(i._roots[e]),ff(0,i,t,n,s,r,o),Qe.clearBuffer()}function ff(i,e,t,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=Qe,u=i*2;if(vt(u,c)){let f=Rt(i,l),d=Lt(u,c);y0(e,t,n,f,d,s,r,o)}else{let f=qt(i);Yn(f,a,n,r,o)&&ff(f,e,t,n,s,r,o);let d=Yt(i,l);Yn(d,a,n,r,o)&&ff(d,e,t,n,s,r,o)}}var D0=le(()=>{Wo();pi();Ii();Gc()});function N0(i,e,t,n,s,r){Qe.setBuffer(i._roots[e]);let o=df(0,i,t,n,s,r);return Qe.clearBuffer(),o}function df(i,e,t,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=Qe,l=i*2;if(vt(l,a)){let h=Rt(i,c),f=Lt(l,a);return v0(e,t,n,h,f,s,r)}else{let h=Ic(i,c),f=t2[h],g=n.direction[f]>=0,x,m;g?(x=qt(i),m=Yt(i,c)):(x=Yt(i,c),m=qt(i));let y=Yn(x,o,n,s,r)?df(x,e,t,n,s,r):null;if(y){let E=y.point[f];if(g?E<=o[m+h]:E>=o[m+h+3])return y}let M=Yn(m,o,n,s,r)?df(m,e,t,n,s,r):null;return y&&M?y.distance<=M.distance?y:M:y||M||null}}var t2,U0=le(()=>{pi();Ii();Wo();Gc();t2=["x","y","z"]});function F0(i,e,t,n){Qe.setBuffer(i._roots[e]);let s=pf(0,i,t,n);return Qe.clearBuffer(),s}function pf(i,e,t,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Qe,c=i*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),O0.set(t.boundingBox.min,t.boundingBox.max,n),s=O0),vt(c,o)){let u=e.geometry,h=u.index,f=u.attributes.position,d=t.index,g=t.attributes.position,x=Rt(i,a),m=Lt(c,o);if(Yo.copy(n).invert(),t.boundsTree)return lt(i,r,Zc),Zc.matrix.copy(Yo),Zc.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:y=>Zc.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let _=x,M=m+x;_<M;_++)if(ut(Xr,3*e.resolveTriangleIndex(_),h,f),Xr.needsUpdate=!0,y.intersectsTriangle(Xr))return!0;return!1}});for(let p=x,y=m+x;p<y;p++){let _=e.resolveTriangleIndex(p);ut(Wr,3*_,h,f),Wr.a.applyMatrix4(Yo),Wr.b.applyMatrix4(Yo),Wr.c.applyMatrix4(Yo),Wr.needsUpdate=!0;for(let M=0,E=d.count;M<E;M+=3)if(ut(Xr,M,d,g),Xr.needsUpdate=!0,Wr.intersectsTriangle(Xr))return!0}}else{let u=i+8,h=a[i+6];return lt(u,r,Yc),!!(s.intersectsBox(Yc)&&pf(u,e,t,n,s)||(lt(h,r,Yc),s.intersectsBox(Yc)&&pf(h,e,t,n,s)))}}var Yc,Wr,Xr,Yo,O0,Zc,B0=le(()=>{tt();Ds();Nr();os();zs();pi();Ii();Yc=new et,Wr=new jt,Xr=new jt,Yo=new de,O0=new Tt,Zc=new Tt});function k0(i,e,t,n={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),mf.set(e.boundingBox.min,e.boundingBox.max,t),mf.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=e.attributes.position,h=e.index,f=vn.getPrimitive(),d=vn.getPrimitive(),g=n2,x=i2,m=null,p=null;s&&(m=s2,p=r2);let y=1/0,_=null,M=null;return Kc.copy(t).invert(),Zo.matrix.copy(Kc),i.shapecast({boundsTraverseOrder:E=>mf.distanceToBox(E),intersectsBounds:(E,T,b)=>b<y&&b<o?(T&&(Zo.min.copy(E.min),Zo.max.copy(E.max),Zo.needsUpdate=!0),!0):!1,intersectsRange:(E,T)=>{if(e.boundsTree){let b=e.boundsTree;return b.shapecast({boundsTraverseOrder:L=>Zo.distanceToBox(L),intersectsBounds:(L,v,S)=>S<y&&S<o,intersectsRange:(L,v)=>{for(let S=L,I=L+v;S<I;S++){let D=b.resolveTriangleIndex(S);ut(d,3*D,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let O=E,P=E+T;O<P;O++){let N=i.resolveTriangleIndex(O);ut(f,3*N,l,c),f.needsUpdate=!0;let H=f.distanceToTriangle(d,g,m);if(H<y&&(x.copy(g),p&&p.copy(m),y=H,_=O,M=S),H<r)return!0}}}})}else{let b=di(e);for(let L=0,v=b;L<v;L++){ut(d,3*L,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let S=E,I=E+T;S<I;S++){let D=i.resolveTriangleIndex(S);ut(f,3*D,l,c),f.needsUpdate=!0;let O=f.distanceToTriangle(d,g,m);if(O<y&&(x.copy(g),p&&p.copy(m),y=O,_=S,M=L),O<r)return!0}}}}}),vn.releasePrimitive(f),vn.releasePrimitive(d),y===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=y,n.faceIndex=_,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(Kc),x.applyMatrix4(Kc),s.distance=x.sub(s.point).length(),s.faceIndex=M),n)}var Kc,mf,Zo,n2,i2,s2,r2,H0=le(()=>{tt();Ds();os();Fo();Uc();Kc=new de,mf=new Tt,Zo=new Tt,n2=new w,i2=new w,s2=new w,r2=new w});function V0(){return typeof SharedArrayBuffer!="undefined"}var G0=le(()=>{});function W0(i,e,t,n){if(_f)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");_f=!0;let s=i._roots,r=e._roots,o,a=0,c=0,l=new de().copy(t).invert();for(let u=0,h=s.length;u<h;u++){Ko.setBuffer(s[u]),c=0;let f=as.getPrimitive();lt(0,Ko.float32Array,f),f.applyMatrix4(l);for(let d=0,g=r.length;d<g&&(jc.setBuffer(r[d]),o=ti(0,0,t,l,n,a,c,0,0,f),jc.clearBuffer(),c+=r[d].length,!o);d++);if(as.releasePrimitive(f),Ko.clearBuffer(),a+=s[u].length,o)break}return _f=!1,o}function ti(i,e,t,n,s,r=0,o=0,a=0,c=0,l=null,u=!1){let h,f;u?(h=jc,f=Ko):(h=Ko,f=jc);let d=h.float32Array,g=h.uint32Array,x=h.uint16Array,m=f.float32Array,p=f.uint32Array,y=f.uint16Array,_=i*2,M=e*2,E=vt(_,x),T=vt(M,y),b=!1;if(T&&E)u?b=s(Rt(e,p),Lt(e*2,y),Rt(i,g),Lt(i*2,x),c,o+e,a,r+i):b=s(Rt(i,g),Lt(i*2,x),Rt(e,p),Lt(e*2,y),a,r+i,c,o+e);else if(T){let L=as.getPrimitive();lt(e,m,L),L.applyMatrix4(t);let v=qt(i),S=Yt(i,g);lt(v,d,qr),lt(S,d,Yr);let I=L.intersectsBox(qr),D=L.intersectsBox(Yr);b=I&&ti(e,v,n,t,s,o,r,c,a+1,L,!u)||D&&ti(e,S,n,t,s,o,r,c,a+1,L,!u),as.releasePrimitive(L)}else{let L=qt(e),v=Yt(e,p);lt(L,m,gf),lt(v,m,xf);let S=l.intersectsBox(gf),I=l.intersectsBox(xf);if(S&&I)b=ti(i,L,t,n,s,r,o,a,c+1,l,u)||ti(i,v,t,n,s,r,o,a,c+1,l,u);else if(S)if(E)b=ti(i,L,t,n,s,r,o,a,c+1,l,u);else{let D=as.getPrimitive();D.copy(gf).applyMatrix4(t);let O=qt(i),P=Yt(i,g);lt(O,d,qr),lt(P,d,Yr);let N=D.intersectsBox(qr),H=D.intersectsBox(Yr);b=N&&ti(L,O,n,t,s,o,r,c,a+1,D,!u)||H&&ti(L,P,n,t,s,o,r,c,a+1,D,!u),as.releasePrimitive(D)}else if(I)if(E)b=ti(i,v,t,n,s,r,o,a,c+1,l,u);else{let D=as.getPrimitive();D.copy(xf).applyMatrix4(t);let O=qt(i),P=Yt(i,g);lt(O,d,qr),lt(P,d,Yr);let N=D.intersectsBox(qr),H=D.intersectsBox(Yr);b=N&&ti(v,O,n,t,s,o,r,c,a+1,D,!u)||H&&ti(v,P,n,t,s,o,r,c,a+1,D,!u),as.releasePrimitive(D)}}return b}var Ko,jc,as,qr,Yr,gf,xf,_f,X0=le(()=>{tt();Ii();pi();zs();Nc();Ko=new Qe.constructor,jc=new Qe.constructor,as=new ss(()=>new et),qr=new et,Yr=new et,gf=new et,xf=new et,_f=!1});var Jc,q0,o2,$c,Y0=le(()=>{tt();Xh();r0();Ds();zs();Uc();c0();u0();Vc();_0();b0();A0();R0();P0();Gc();L0();D0();U0();B0();H0();G0();os();X0();Jc=new Tt,q0=new et,o2={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},$c=class i{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,s=e._roots,r=e._indirectBuffer,o=n.getIndex(),a;return t.cloneBuffers?a={roots:s.map(c=>c.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:s,index:o?o.array:null,indirectBuffer:r},a}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=e,a=new i(t,{...n,[Rc]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=t.getIndex();if(c===null){let l=new mt(e.index,1,!1);t.setIndex(l)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(t=Object.assign({...o2,[Rc]:!1},t),t.useSharedArrayBuffer&&!V0())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=e,this._roots=null,this._indirectBuffer=null,t[Rc]||(s0(this,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new et))),this.resolveTriangleIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n}refit(e=null){return(this.indirect?I0:x0)(this,e)}traverse(e,t=0){let n=this._roots[t],s=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,c=0){let l=a*2,u=r[l+15]===65535;if(u){let h=s[a+6],f=r[l+14];e(c,u,new Float32Array(n,a*4,6),h,f)}else{let h=a+32/4,f=s[a+6],d=s[a+7];e(c,u,new Float32Array(n,a*4,6),d)||(o(h,c+1),o(f,c+1))}}}raycast(e,t=xn,n=0,s=1/0){let r=this._roots,o=this.geometry,a=[],c=t.isMaterial,l=Array.isArray(t),u=o.groups,h=c?t.side:t,f=this.indirect?z0:S0;for(let d=0,g=r.length;d<g;d++){let x=l?t[u[d].materialIndex].side:h,m=a.length;if(f(this,d,x,e,a,n,s),l){let p=u[d].materialIndex;for(let y=m,_=a.length;y<_;y++)a[y].face.materialIndex=p}}return a}raycastFirst(e,t=xn,n=0,s=1/0){let r=this._roots,o=this.geometry,a=t.isMaterial,c=Array.isArray(t),l=null,u=o.groups,h=a?t.side:t,f=this.indirect?N0:T0;for(let d=0,g=r.length;d<g;d++){let x=c?t[u[d].materialIndex].side:h,m=f(this,d,x,e,n,s);m!=null&&(l==null||m.distance<l.distance)&&(l=m,c&&(m.face.materialIndex=u[d].materialIndex))}return l}intersectsGeometry(e,t){let n=!1,s=this._roots,r=this.indirect?F0:w0;for(let o=0,a=s.length;o<a&&(n=r(this,o,e,t),!n);o++);return n}shapecast(e){let t=vn.getPrimitive(),n=this.indirect?M0:g0,{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=e;if(o&&a){let h=o;o=(f,d,g,x,m)=>h(f,d,g,x,m)?!0:n(f,d,this,a,g,x,t)}else o||(a?o=(h,f,d,g)=>n(h,f,this,a,d,g,t):o=(h,f,d)=>d);let c=!1,l=0,u=this._roots;for(let h=0,f=u.length;h<f;h++){let d=u[h];if(c=a0(this,h,r,o,s,l),c)break;l+=d.byteLength}return vn.releasePrimitive(t),c}bvhcast(e,t,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=vn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let x=this.resolveTriangleIndex(g);ut(o,x*3,a,c)}:g=>{ut(o,g*3,a,c)},u=vn.getPrimitive(),h=e.geometry.index,f=e.geometry.attributes.position,d=e.indirect?g=>{let x=e.resolveTriangleIndex(g);ut(u,x*3,h,f)}:g=>{ut(u,g*3,h,f)};if(r){let g=(x,m,p,y,_,M,E,T)=>{for(let b=p,L=p+y;b<L;b++){d(b),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let v=x,S=x+m;v<S;v++)if(l(v),o.needsUpdate=!0,r(o,u,v,b,_,M,E,T))return!0}return!1};if(s){let x=s;s=function(m,p,y,_,M,E,T,b){return x(m,p,y,_,M,E,T,b)?!0:g(m,p,y,_,M,E,T,b)}}else s=g}return W0(this,e,t,s)}intersectsBox(e,t){return Jc.set(e.min,e.max,t),Jc.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Jc.intersectsBox(n),intersectsTriangle:n=>Jc.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},s={},r=0,o=1/0){return(this.indirect?k0:C0)(this,e,t,n,s,r,o)}closestPointToPoint(e,t={},n=0,s=1/0){return l0(this,e,t,n,s)}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{lt(0,new Float32Array(n),q0),e.union(q0)}),e}}});function yf(i,e,t){return i===null?null:(i.point.applyMatrix4(e.matrixWorld),i.distance=i.point.distanceTo(t.ray.origin),i.object=e,i)}var Z0=le(()=>{});function Q0(i,e){this.isBatchedMesh?u2.call(this,i,e):h2.call(this,i,e)}function u2(i,e){if(this.boundsTrees){let t=this.boundsTrees,n=this._drawInfo,s=this._drawRanges,r=this.matrixWorld;Jt.material=this.material,Jt.geometry=this.geometry;let o=Jt.geometry.boundsTree,a=Jt.geometry.drawRange;Jt.geometry.boundingSphere===null&&(Jt.geometry.boundingSphere=new Et);for(let c=0,l=n.length;c<l;c++){if(!this.getVisibleAt(c))continue;let u=n[c].geometryIndex;if(Jt.geometry.boundsTree=t[u],this.getMatrixAt(c,Jt.matrixWorld).premultiply(r),!Jt.geometry.boundsTree){this.getBoundingBoxAt(u,Jt.geometry.boundingBox),this.getBoundingSphereAt(u,Jt.geometry.boundingSphere);let h=s[u];Jt.geometry.setDrawRange(h.start,h.count)}Jt.raycast(i,el);for(let h=0,f=el.length;h<f;h++){let d=el[h];d.object=this,d.batchId=c,e.push(d)}el.length=0}Jt.geometry.boundsTree=o,Jt.geometry.drawRange=a,Jt.material=null,Jt.geometry=null}else l2.call(this,i,e)}function h2(i,e){if(this.geometry.boundsTree){if(this.material===void 0)return;J0.copy(this.matrixWorld).invert(),Qc.copy(i.ray).applyMatrix4(J0),$0.setFromMatrixScale(this.matrixWorld),j0.copy(Qc.direction).multiply($0);let t=j0.length(),n=i.near/t,s=i.far/t,r=this.geometry.boundsTree;if(i.firstHitOnly===!0){let o=yf(r.raycastFirst(Qc,this.material,n,s),this,i);o&&e.push(o)}else{let o=r.raycast(Qc,this.material,n,s);for(let a=0,c=o.length;a<c;a++){let l=yf(o[a],this,i);l&&e.push(l)}}}else c2.call(this,i,e)}function eg(i={}){return this.boundsTree=new $c(this,i),this.boundsTree}var K0,NE,Qc,j0,J0,c2,l2,$0,Jt,el,tg=le(()=>{tt();Z0();Y0();tt();K0=Qa||null,NE=parseInt("160")>=166,Qc=new Ai,j0=new w,J0=new de,c2=ct.prototype.raycast,l2=K0!==null?K0.prototype.raycast:null,$0=new w,Jt=new ct,el=[]});var ng=le(()=>{});var ig=le(()=>{});var sg=le(()=>{});var rg,og=le(()=>{rg=`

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
`});var ag=le(()=>{});var cg,lg=le(()=>{cg=`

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
`});var ug=le(()=>{});var hg=le(()=>{og();ag();lg();ug()});var jE,fg=le(()=>{tg();Nr();Ds();ig();ng();sg();hg();jE=`
	${rg}
	${cg}
`});var K2=ex(()=>{tt();_m();vm();Mm();Em();Cm();Lm();zm();Dm();Nm();Um();Fm();Bm();fg();Xt.prototype.computeBoundsTree=eg;ct.prototype.raycast=Q0;var Cf="exp-clovis-v2-m4b",d2=3,Pf=["recepcao","espera_sul","consultorio"].slice(0,d2),p2={recepcao:["RECEP\xC7\xC3O / ESPERA","ESPERA NORTE"],espera_sul:["ESPERA SUL"],consultorio:["CONSULT. INDIF. 01"]},dg=new Set(Pf.flatMap(i=>p2[i])),Ye=i=>document.getElementById(i),al=new URLSearchParams(location.search),wg="ontouchstart"in window||(navigator.maxTouchPoints||0)>0,ls=wg||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent||""),m2=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):{matches:!1},pl=()=>al.get("rm")==="1"||m2.matches,Li=window.devicePixelRatio||1;window.__qaVersao=Cf;function Rg(i,e){window.__expFalha&&window.__expFalha(i,e),console.error(i,e)}var us=[{ao:!0,shadows:!0,pr:Math.min(Li,2)},{ao:!1,shadows:!0,pr:Math.min(Li,2)},{ao:!1,shadows:!1,pr:Math.min(Li,2)},{ao:!1,shadows:!1,pr:Math.min(Li,1.5)},{ao:!1,shadows:!1,pr:Math.max(1,Math.min(Li,1.25))},{ao:!1,shadows:!1,pr:1}],hs=ls?1:0;ls&&(us[1].pr=us[2].pr=Math.min(Li,1.75));al.get("q")!=null&&(hs=Math.max(0,Math.min(us.length-1,+al.get("q"))));var g2=al.get("q")==null,si=Ye("c"),gt;try{gt=new vo({canvas:si,antialias:!0,powerPreference:"high-performance"})}catch(i){throw Rg("Este navegador n\xE3o abriu o WebGL (modo 3D interativo).",i),i}gt.setPixelRatio(us[hs].pr);gt.shadowMap.enabled=!0;gt.shadowMap.type=fc;gt.shadowMap.autoUpdate=!1;gt.toneMapping=Po;gt.toneMappingExposure=1;gt.outputColorSpace=ot;var x2=gt.capabilities.getMaxAnisotropy(),jo=Math.min(x2,ls?4:8),en=new Ka;en.background=new ge(2766160);var ze=new Ut(36,innerWidth/innerHeight,.06,900);en.add(ze);var Cg=new w(-.86,.3,.2).normalize(),Ns=new lc(11451346,7233104,.5);en.add(Ns);var Mt=new Ar(16764830,3);Mt.castShadow=!0;Mt.shadow.mapSize.set(ls?1024:4096,ls?1024:4096);Mt.shadow.camera.near=5;Mt.shadow.camera.far=200;Mt.shadow.camera.left=Mt.shadow.camera.bottom=-34;Mt.shadow.camera.right=Mt.shadow.camera.top=34;Mt.shadow.bias=-25e-5;Mt.shadow.normalBias=.025;Mt.shadow.radius=1.2;var cl=new w(22,0,-8.5);Mt.position.copy(cl).addScaledVector(Cg,90);Mt.target.position.copy(cl);en.add(Mt,Mt.target);var ll=new Ps(16773344,0,11,2);ll.position.set(.15,.1,-.2);ze.add(ll);var Zt=null,Us=null;function _2(){if(!(Zt||!us[hs].ao))try{Zt=new bc(gt),Zt.addPass(new Tc(en,ze)),Us=new Cr(en,ze,innerWidth,innerHeight),Us.output=Cr.OUTPUT.Default,Us.blendIntensity=.8,Us.updateGtaoMaterial({radius:.6,distanceExponent:1.5,thickness:1.5,scale:1,samples:12}),Us.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),Zt.addPass(Us),Zt.addPass(new Pr(new he(innerWidth,innerHeight),.14,.35,.93)),Zt.addPass(new wc),Zt.setPixelRatio(gt.getPixelRatio()),Zt.setSize(innerWidth,innerHeight)}catch(i){console.warn("AO desligado",i),Zt=null}}function Pg(){let i=us[hs];Math.abs(gt.getPixelRatio()-i.pr)>.001&&(gt.setPixelRatio(i.pr),Wf()),!i.ao&&Zt&&(Zt.dispose&&Zt.dispose(),Zt=null,Us=null),i.ao&&_2(),Mt.castShadow!==i.shadows&&(Mt.castShadow=i.shadows,gt.shadowMap.needsUpdate=!0,en.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>n.needsUpdate=!0)}))}function y2(i){let e=i.name||"";i.map&&(i.map.anisotropy=jo),i.normalMap&&(i.normalMap.anisotropy=Math.min(4,jo)),i.envMapIntensity=.85,e.startsWith("vidro_guarda")?Object.assign(i,{transparent:!0,opacity:.22,roughness:.04,metalness:.15,depthWrite:!1,envMapIntensity:1.6}):e.startsWith("vidro_escuro")?Object.assign(i,{roughness:.06,metalness:.4,envMapIntensity:1.5}):e.startsWith("vidro")?Object.assign(i,{transparent:!0,opacity:.42,roughness:.03,metalness:.2,depthWrite:!1,envMapIntensity:1.8}):e.startsWith("luminaria")?i.emissiveIntensity=2:/inox|aluminio|metal|acm_grafite|carro/.test(e)&&(i.envMapIntensity=1.3),i.side=xn}var ni={ss2:-3.72,ss1:-1.12,terreo:1.48,pav2:5.16},v2=new Sr,vf={};function M2(i){if(vf[i])return vf[i];let e=(t,n)=>{let s=v2.load("tex/"+i+"_"+t+".jpg");return s.wrapS=s.wrapT=_n,s.colorSpace=n?ot:wt,s.anisotropy=jo,s};return vf[i]={col:e("color",!0),nor:e("nor"),rough:e("rough")}}function S2(i,e,t){let n=M2(i==="vinyl"?"woodfloor":"tiles107"),s=i==="vinyl"?1.8:i==="ceramic"?1.4:2.2;return new Ei({map:n.col,normalMap:n.nor,roughnessMap:n.rough,roughness:i==="vinyl"?.55:.28,metalness:.02,envMapIntensity:.7,color:i==="ceramic"?15921386:16777215})}var pg={};function b2(i){return pg[i]||(pg[i]=new Ei({color:i,roughness:.86,metalness:0,envMapIntensity:.35,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}))}function T2(){let i=new bn;i.name="acabamentos-a4";for(let t of Vh.floors){if(!ni[t.floor]||dg.has(t.name))continue;let n=t.x1-t.x0,s=t.z1-t.z0,r=new yo(n,s),o=t.mat==="vinyl"?1.8:t.mat==="ceramic"?1.4:2.2,a=r.attributes.uv;for(let l=0;l<a.count;l++)a.setXY(l,a.getX(l)*n/o,a.getY(l)*s/o);let c=new ct(r,S2(t.mat,n,s));c.rotation.x=-Math.PI/2,c.position.set((t.x0+t.x1)/2,ni[t.floor]+.012,-(t.z0+t.z1)/2),c.receiveShadow=!0,i.add(c)}let e=new Set(Om.indices);Vh.walls.forEach((t,n)=>{if(!ni[t.floor]||dg.has(t.room)||e.has(n))return;let s=new ct(new ws(t.sx,t.sy,t.sz),b2(t.color));s.position.set(t.x,ni[t.floor]+t.y0+t.sy/2,-t.z),s.receiveShadow=!0,i.add(s)}),en.add(i)}var mg=Ye("loadTxt"),A2=Ye("loadBar"),E2=new Eo,Ig=[],Lg=null;function w2(){let i=document.createElement("canvas");i.width=8,i.height=512;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,"#1c2742"),t.addColorStop(.22,"#3b4d78"),t.addColorStop(.36,"#8a7fa6"),t.addColorStop(.44,"#e59b7a"),t.addColorStop(.495,"#ffc58a"),t.addColorStop(.51,"#8c7b72"),t.addColorStop(1,"#2b2622"),e.fillStyle=t,e.fillRect(0,0,8,512);let n=new ic(i);n.mapping=po,n.colorSpace=ot;let s=new yr(gt);return en.environment=s.fromEquirectangular(n).texture,s.dispose(),en.background=n,Lg=n,Promise.resolve()}function R2(){return new Promise((i,e)=>{new zo(E2).load("modelo/obra-web.glb?v="+Cf,t=>{let n=t.scene;n.traverse(s=>{let r=s.userData||{};if(r.layer){if(r.until||r.kind==="label"||r.only&&!r.only.split(",").includes("obra")){s.visible=!1;return}Ig.push(s)}}),n.traverse(s=>{if(!s.isMesh)return;let r=Array.isArray(s.material)?s.material:[s.material];r.forEach(y2);let o=r.every(a=>(a.name||"").startsWith("vidro")&&a.transparent);s.castShadow=!o&&!(r[0].name||"").startsWith("luminaria"),s.receiveShadow=!0}),en.add(n),ul=n,i(t)},t=>{if(t.total){let n=t.loaded/t.total;A2.style.width=(n*100).toFixed(0)+"%",mg.textContent=`Carregando o modelo 3D\u2026 ${(n*100).toFixed(0)}%`}else t.loaded&&(mg.textContent=`Carregando o modelo 3D\u2026 ${(t.loaded/1048576).toFixed(1)} MB`)},t=>e(t))})}var il=new bn;il.name="interiores";var sl=new bn;sl.name="interiores-luzes";var ks={},ul=null,zg=[];function Dg(){Di(ne.andar),Ni(ne.andar)}var If={terreo:{url:"modelo/int-terreo.glb",lay:Gh},pav2:{url:"modelo/int-pav2.glb",lay:Wh}},rl={};function Di(i){let e=If[i];return e?rl[i]?rl[i]:rl[i]=new Promise(t=>{new zo().load(e.url+"?v="+Cf,n=>{let s=n.scene;if(s.userData.andar=i,e.filtra)for(let o of[...s.children]){let a=o.userData||{};a.room!=="terreo"&&!Pf.includes(a.room)&&s.remove(o)}let r=0;s.traverse(o=>{if(o.userData&&o.userData.kind&&o.name.startsWith("prop__")&&r++,!o.isMesh)return;let a=0,c=o;for(;c;){if(c.userData&&c.userData.collide!==void 0){a=c.userData.collide;break}c=c.parent}o.castShadow=!!a,o.receiveShadow=!0,o.userData.colide=!!a;let l=Array.isArray(o.material)?o.material:[o.material];for(let u of l)u.map&&(u.map.anisotropy=jo),u.envMapIntensity=/porcelanato|quartzo|latao|aluminio|metal|tela|laca|inox|espelho|pedra|vidro/.test(u.name||"")?.9:.45,/forro/.test(u.name||"")&&(u.envMapIntensity=.12,u.emissive=new ge(6184024))}),il.add(s),zg.push(s),il.parent||en.add(il),Gs=!1,gt.shadowMap.needsUpdate=!0,ks[i]={pecas:r,luzes:Ng(i).length},Hs===i&&(Hs=null,Ni(i)),t(!0)},void 0,n=>{console.warn("Interiores n\xE3o carregados",i,n),ks[i]={erro:String(n&&n.message||n)},t(!1)})}):Promise.resolve(!1)}var hl={spot:[],point:[]};(function(){let e=ls?2:6,t=ls?4:6;for(let n=0;n<e;n++){let s=new Tr(16777215,0,5,.6,.85,2);sl.add(s,s.target),hl.spot.push(s)}for(let n=0;n<t;n++){let s=new Ps(16777215,0,5,2);sl.add(s),hl.point.push(s)}en.add(sl)})();var gg=new ge(16777215);function Ng(i){let e=If[i];return!e||!rl[i]?[]:e.lay.lights.filter(t=>!e.filtra||Pf.includes(t.room))}var Hs=null,Ug=new w(1e5,0,0);function Ni(i,e){if(i===Hs&&!e)return;Hs=i;let t=If[i]&&ks[i]&&!ks[i].erro?Ng(i):[],n=ze.position.x,s=-ze.position.z,r=c=>Math.hypot(c.x-n,c.z-s)-(c.k==="destaque"?2:0);Ug.copy(ze.position);let o=t.filter(c=>c.type==="spot").sort((c,l)=>r(c)-r(l)),a=t.filter(c=>c.type!=="spot").sort((c,l)=>r(c)-r(l));hl.spot.forEach((c,l)=>{let u=o[l];if(!u){c.intensity=0;return}c.color.set(u.color).lerp(gg,.3),c.intensity=u.intensity,c.distance=u.distance,c.angle=u.angle,c.penumbra=u.penumbra,c.position.set(u.x,u.y,-u.z),c.target.position.set(u.tx,u.ty,-u.tz),c.target.updateMatrixWorld()}),hl.point.forEach((c,l)=>{let u=a[l];if(!u){c.intensity=0;return}c.color.set(u.color).lerp(gg,.3),c.intensity=u.intensity,c.distance=u.distance,c.position.set(u.x,u.y,-u.z)})}var mi=1.65,C2=ni.terreo+mi,fl={x:14.44,z:-4.59,y:ni.terreo},xw=new w(12.9,C2,fl.z),ln={ss2:{nome:"Subsolo 2",num:"\u22122",y:ni.ss2,sub:"Garagem coberta \xB7 rampa interna para o subsolo 1",esconder:["ss1","ss2slab","ss1slab","terreo","terreoTeto","pav2","pav2Teto","caixa","site","entorno","acesso"]},ss1:{nome:"Subsolo 1",num:"\u22121",y:ni.ss1,sub:"Garagem coberta \xB7 acesso de ve\xEDculos pela rua",esconder:["ss1slab","terreo","terreoTeto","pav2","pav2Teto","caixa","site","entorno"]},terreo:{nome:"T\xE9rreo",num:"T",y:ni.terreo,sub:"Recep\xE7\xE3o, esperas, consult\xF3rios e salas de exames",esconder:["terreoTeto","pav2","pav2Teto","caixa"]},pav2:{nome:"2\xBA pavimento",num:"2",y:ni.pav2,sub:"Consult\xF3rios de pediatria, espera e espa\xE7o infantil",esconder:["pav2Teto","caixa"]}},ol=["ss2","ss1","terreo","pav2"],Fs=2.35,Lf=new mn(new w(0,-1,0),1e4);gt.clippingPlanes=[Lf];function fs(i){Lf.constant=i}var P2=new w(-.42,.86,.3).normalize(),xg="ouro";function Zr(i){i!==xg&&(xg=i,i==="maquete"?(Mt.position.copy(cl).addScaledVector(P2,90),Mt.color.set(16773600),Mt.intensity=2.4,Ns.color.set(16777215),Ns.groundColor.set(13616308),Ns.intensity=1.15,en.background=new ge(15328734)):(Mt.position.copy(cl).addScaledVector(Cg,90),Mt.color.set(16764830),Mt.intensity=3,Ns.color.set(11451346),Ns.groundColor.set(7233104),Ns.intensity=.5,en.background=Lg),gt.shadowMap.needsUpdate=!0)}var _g="";function Kr(i){let e=i||"";if(e===_g)return;_g=e;let t=i?new Set(ln[i].esconder):new Set;for(let n of Ig)n.visible=!t.has(n.userData.layer);gt.shadowMap.needsUpdate=!0}var Sn={az:Math.PI+.62,el:.8,vel:.05,arr:null,alvo:new w(23.6,0,-8.7)};function I2(){let i=innerWidth/innerHeight;return 36*Math.max(1,1.55/i)}function ml(i,e){let t=ln[i].y,n=I2(),s=e===void 0?Sn.az:e,r=Sn.alvo.clone().setY(t+.8);return{pos:new w(r.x+n*Math.cos(Sn.el)*Math.cos(s),r.y+n*Math.sin(Sn.el),r.z+n*Math.cos(Sn.el)*Math.sin(s)),alvo:r,fov:30}}function zf(){let i=innerWidth/innerHeight;return i<.8?{pos:new w(-8,4.2,-2.4),tgt:new w(22,9.6,-7.4),fov:62}:i<1.25?{pos:new w(-10,3.4,1),tgt:new w(21,7.4,-7.4),fov:44}:{pos:new w(-9,3,3.5),tgt:new w(20,6.6,-8.6),fov:34}}function jr(){let i=innerWidth/innerHeight;if(i>=1)return 40;let e=2*Math.atan(Math.tan(29*Math.PI/180)/i)*180/Math.PI;return Math.min(78,Math.max(40,e))}function L2(i,e){let t=(Ir.rooms[i]||[]).find(n=>n.name===e);return t?t.area:null}function Mn(i,e,t,n){return Math.atan2(-(t-i),-(n-e))}function Mf(i){return Math.atan2(-Math.cos(i),-Math.sin(i))}var tn={terreo:[{id:"recepcao",nome:"Recep\xE7\xE3o",rotulo:"RECEP\xC7\xC3O / ESPERA",frase:"Balc\xE3o em carvalho ripado, o nome Dr. Cl\xF3vis em lat\xE3o e pendentes de luz quente.",pos:[15.4,-4.9],yaw:Mf(-.62),pitch:-.05,entrada:[[12.9,-4.59],[14.2,-4.59],[15,-4.7],[15.4,-4.9]]},{id:"espera-sul",nome:"Espera",rotulo:"ESPERA SUL",frase:"Sof\xE1 de linho, poltronas de couro caramelo, tapete de l\xE3 e arte sobre a parede aqua.",pos:[15.7,-4.1],yaw:Mf(1.3),pitch:-.07,de:[[15.4,-4.9],[15.6,-4.5],[15.7,-4.1]]},{id:"espera-norte",nome:"Espera",rotulo:"ESPERA NORTE",frase:"Poltronas de couro junto \xE0 parede areia, mesas laterais e quadro em tons de terra.",pos:[21,-4.75],yaw:Mn(21,-4.75,21.5,-7.6),pitch:-.08,de:[[15.7,-4.1],[17,-4.6],[19.2,-4.75],[21,-4.75]]},{id:"consult-01",nome:"Consult\xF3rio Indiferenciado 01",rotulo:"CONSULT. INDIF. 01",frase:"Mesa de carvalho, maca em vinil aqua, painel ripado e luz de 4000 K sobre o exame.",pos:[20.6,-14.4],yaw:Mf(-2.05),pitch:-.08,de:[[21,-4.75],[22.6,-5.35],[26.8,-5.75],[28.3,-5.95],[28.85,-6.9],[28.9,-11.4],[28.2,-12.8],[26,-13.1],[21.6,-13.2],[20.75,-13.65],[20.6,-14.4]]},{id:"ultrassom",nome:"Ultrassonografia",rotulo:"ULTRASSONOGRAFIA",frase:"Maca de exame, aparelho de ultrassom com monitor, mocho e cadeira para acompanhante, luz baixa.",pos:[24.3,-11.3],yaw:Mn(24.3,-11.3,23.9,-9),pitch:-.14,de:[[20.6,-14.4],[20.75,-13.65],[21.6,-13.1],[23.6,-12.95],[24.3,-12.3],[24.3,-11.3]]},{id:"procedimentos",nome:"Sala de procedimentos",rotulo:"SALA DE PROCEDIMENTOS",frase:"Maca sob foco cir\xFArgico, bancada com pia em quartzo, carrinho de apoio e mocho.",pos:[27.2,-11.4],yaw:Mn(27.2,-11.4,26.2,-9.6),pitch:-.14,de:[[24.3,-11.3],[24.35,-12.3],[25,-12.95],[26.6,-12.95],[27.2,-12.3],[27.2,-11.4]]},{id:"escada-elevador",nome:"Escada e elevador",rotulo:"RECEP\xC7\xC3O / ESPERA",frase:"Degraus em carvalho com espelhos brancos, corrim\xE3o de madeira, guarda-corpo de vidro e portas de inox escovado.",pos:[21,-6.5],yaw:Mn(21,-6.5,20.3,-3.2),pitch:.03,de:[[27.2,-11.4],[27.3,-12.3],[28.2,-12.8],[28.9,-11.4],[28.85,-6.9],[28.3,-5.95],[26.8,-5.75],[22.6,-5.35],[21.5,-5.6],[21,-6.5]]}],pav2:[{id:"pav2-kids",nome:"Espa\xE7o infantil",rotulo:"ESPA\xC7O KIDS",frase:"Tapete macio, mesinha com banquinhos coloridos, estante baixa com brinquedos e pufes.",pos:[24.4,-4.9],yaw:Mn(24.4,-4.9,23.9,-1.3),pitch:-.2},{id:"pav2-espera",nome:"Espera",rotulo:"ESPERA",frase:"Poltronas de couro caramelo junto ao hall da escada e do elevador, com arte em tons de terra.",pos:[24.4,-3.7],yaw:Mn(24.4,-3.7,21.9,-5.55),pitch:-.08,de:[[24.4,-4.9],[24.45,-4.3],[24.4,-3.7]]},{id:"pav2-ped03",nome:"Consult\xF3rio de pediatria 03",rotulo:"CONSULT. PEDIATRIA 03",frase:"Mesa de carvalho, cadeiras em linho aqua, maca e arm\xE1rio \u2014 luz neutra sobre o exame.",pos:[17.1,-3.5],yaw:Mn(17.1,-3.5,15.9,-1.2),pitch:-.12,de:[[24.4,-3.7],[23,-4.4],[21.5,-4.6],[18.2,-4.7],[17.3,-4.3],[17.1,-3.5]]},{id:"pav2-ped01",nome:"Consult\xF3rio de pediatria 01",rotulo:"CONSULT. PEDIATRIA 01",frase:"Consult\xF3rio voltado ao norte: mesa junto \xE0 janela, maca na parede lateral e quadro colorido.",pos:[17.5,-6.7],yaw:Mn(17.5,-6.7,15.9,-8.9),pitch:-.12,de:[[17.1,-3.5],[17.2,-4.3],[17.4,-5.4],[17.5,-6.7]]},{id:"pav2-ped02",nome:"Consult\xF3rio de pediatria 02",rotulo:"CONSULT. PEDIATRIA 02",frase:"Mesma linguagem dos demais: carvalho, linho aqua e pendente de luz quente sobre a mesa.",pos:[19.5,-6.7],yaw:Mn(19.5,-6.7,20.6,-8.9),pitch:-.12,de:[[17.5,-6.7],[17.9,-5.6],[18.7,-5.5],[19.3,-6],[19.5,-6.7]]},{id:"pav2-ci06",nome:"Consult\xF3rio 06",rotulo:"CONSULT. INDIF. 06",frase:"Consult\xF3rio indiferenciado com mesa, maca e arm\xE1rio embutido junto \xE0 porta.",pos:[24.6,-6.85],yaw:Mn(24.6,-6.85,23.3,-8.9),pitch:-.12,de:[[19.5,-6.7],[19.6,-5.5],[21.1,-4.6],[23.6,-4.8],[24.4,-5.4],[24.6,-6.85]]}],ss1:[{id:"portao-ss1",nome:"Port\xE3o da garagem",frase:"Entrada de ve\xEDculos pela rua, no n\xEDvel do subsolo 1.",pos:[7.6,-7.3],yaw:Mn(7.6,-7.3,1.5,-7.3),pitch:-.04},{id:"garagem-ss1",nome:"Estacionamento coberto",frase:"Vagas cobertas do subsolo 1, com acesso \xE0 escada e ao elevador.",pos:[16,-8.6],yaw:Mn(16,-8.6,21.3,-8.6),pitch:-.05,de:[[7.6,-7.3],[11.5,-7.8],[16,-8.6]]},{id:"rampa-ss1",nome:"Rampa interna \xB7 descida",frase:"Rampa interna que liga o subsolo 1 ao subsolo 2.",pos:[27.9,-14.75],yaw:Mn(27.9,-14.75,20,-14.75),pitch:-.1,de:[[16,-8.6],[22,-10.2],[26.6,-11.2],[27.75,-11.9],[27.85,-13.2],[27.9,-14.75]]}],ss2:[{id:"garagem-ss2",nome:"Estacionamento coberto",frase:"Vagas cobertas do subsolo 2.",pos:[16,-8.6],yaw:Mn(16,-8.6,20.8,-8.6),pitch:-.05},{id:"rampa-ss2",nome:"Rampa interna \xB7 subida",frase:"Chegada da rampa interna que sobe para o subsolo 1.",pos:[8.6,-10.55],yaw:Mn(8.6,-10.55,15,-14.75),pitch:-.06,de:[[16,-8.6],[12,-9.6],[8.6,-10.55]]}]},Bn=["terreo","pav2","ss1","ss2"];for(let i in tn)for(let e of tn[i])e.area=e.rotulo?L2(i,e.rotulo):null;var we="carregando",Qt="terreo",$t=null,Ae={andar:"terreo",i:0,tRep:0,uYaw:0,uPitch:0},Jr=document.body,yg=Ye("fade");function Zn(i){we=i,Jr.dataset.modo=i}function Kn(i,e){yg.style.transitionDuration=e+"ms",yg.style.opacity=i?"1":"0"}var z2=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,cn=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function Jo(i,e,t){let n=((e-i+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return i+n*t}function ps(i,e){let t=e.x-i.x,n=e.y-i.y,s=e.z-i.z;return{yaw:Math.atan2(-t,-s),pitch:Math.atan2(n,Math.hypot(t,s))}}function ii(i,e,t,n){ze.position.copy(i),ze.rotation.order="YXZ",ze.rotation.set(t,e,0),Math.abs(ze.fov-n)>1e-4&&(ze.fov=n,ze.updateProjectionMatrix())}function gl(){return{yaw:ze.rotation.y,pitch:ze.rotation.x}}var D2=Ye("cardOver"),Og=Ye("cardTit"),N2=Ye("cardFrase"),vg=Ye("cardArea"),Mg=Ye("pontos"),Ef=Ye("hudNome"),U2=Ye("hudSub"),O2=Ye("nivTit"),F2=Ye("nivSub"),tl=Ye("avisoNivel");function B2(i){return i.toFixed(2).replace(".",",")+" m\xB2"}function xl(){let i=we==="tour"||we==="movendo"||we==="entrando"?Ae.andar:Qt;document.querySelectorAll("[data-nivel]").forEach(e=>e.classList.toggle("on",e.dataset.nivel===i))}function Df(){let i=tn[Ae.andar]||[],e=i[Ae.i];if(!e)return;D2.textContent=`${ln[Ae.andar].nome} \xB7 ${String(Ae.i+1).padStart(2,"0")} / ${String(i.length).padStart(2,"0")}`,Og.textContent=e.nome,N2.textContent=e.frase,vg.textContent=e.area?`${B2(e.area)} \xB7 \xE1rea na planta`:"",vg.style.display=e.area?"":"none",Mg.innerHTML="",i.forEach((r,o)=>{let a=document.createElement("button");a.type="button",a.className="ponto"+(o===Ae.i?" on":""),a.setAttribute("aria-label",r.nome),a.addEventListener("click",()=>vl(o)),Mg.appendChild(a)});let t=Bn.indexOf(Ae.andar),n=Ae.i===i.length-1,s=Ae.i===0;Ye("btnAnt").disabled=s&&t===0,Ye("btnProx").disabled=n&&t===Bn.length-1,Ye("btnProxTxt").textContent=n?"Pr\xF3ximo pavimento":"Pr\xF3ximo ambiente",Ye("btnAntTxt").textContent=s&&t>0?"Pavimento anterior":"Anterior",xl(),$r()}function Fg(){let i=ln[Qt];O2.textContent=i.nome,F2.textContent=i.sub,Ye("btnEntrar").textContent=tn[Qt]?"Entrar no "+(Qt==="terreo"?"t\xE9rreo":i.nome.toLowerCase())+" \u2192":"Explorar no modo livre \u2192",xl(),$r()}function Nf(i){tl.textContent=i,tl.classList.remove("on"),tl.offsetWidth,tl.classList.add("on")}function Uf(i){$t=Object.assign({t0:performance.now()},i),pl()&&($t.dur=Math.min($t.dur,450))}function ds(i,e){Qt=i,Fg();let t=()=>{Kr(i),fs(ln[i].y+Fs),Zr("maquete"),Di(i),Ni(i);let n=ml(i),s=ps(n.pos,n.alvo);ii(n.pos,s.yaw,s.pitch,n.fov),Zn("maquete"),Nf(ln[i].nome)};if(e){t();return}Kn(!0,220),setTimeout(()=>{t(),Kn(!1,260)},230)}function _l(){if(we!=="maquete")return;let i=Qt,e=tn[i];if(!e){Ff(i);return}let t=e[0],n=ln[i].y,s=n+mi,r=ze.position.clone(),o=gl(),a=ze.fov,c=jr(),l;if(t.entrada){let d=[r,new w(2,n+11,-4.9),new w(8.2,s+1.4,-4.62),new w(11.3,s+.15,-4.59)].concat(t.entrada.map(([g,x])=>new w(g,s,x)));l=new Cs(d,!1,"centripetal")}else l=new Cs([r,new w(t.pos[0],n+12,t.pos[1]),new w(t.pos[0],s+1.2,t.pos[1]),new w(t.pos[0],s,t.pos[1])],!1,"centripetal");let u=new w(fl.x+1.5,s-.15,fl.z),h=ml(i).alvo;Kr(null),Zr("ouro"),Di(i),Ni(i);let f=Bn.indexOf(i);f>=0&&f<Bn.length-1&&setTimeout(()=>Di(Bn[f+1]),6e3),Ae.andar=i,Ae.i=0,Ae.uYaw=Ae.uPitch=0,Zn("entrando"),Df(),Uf({dur:t.entrada?4200:3e3,curva:l,pos:d=>l.getPointAt(d),olhar:d=>{let g=l.getPointAt(d),x=t.entrada?h.clone().lerp(u,cn(0,.6,d)):h.clone().lerp(new w(t.pos[0],n,t.pos[1]),cn(0,.5,d)),m=Math.hypot(x.x-g.x,x.z-g.z)>.6?ps(g,x):o,p=cn(.72,1,d);return{yaw:Jo(m.yaw,t.yaw,p),pitch:m.pitch+(t.pitch-m.pitch)*p}},fov:d=>a+(c-a)*cn(.1,.8,d),corte:d=>t.entrada?n+Fs+40*cn(.25,.62,d):d<.82?n+Fs:n+Fs+40*cn(.82,1,d),fim:()=>{fs(1e4),yl()}})}function yl(){Zn("tour"),Ae.tRep=performance.now(),Ae.uYaw=Ae.uPitch=0,Df()}function k2(i,e,t){let n=tn[i];return t===e+1&&n[t].de?n[t].de:t===e-1&&n[e].de?n[e].de.slice().reverse():null}function vl(i){if(we!=="tour")return;let e=tn[Ae.andar];if(i<0||i>=e.length||i===Ae.i)return;let t=ln[Ae.andar].y+mi,n=[],s=i>Ae.i?1:-1;for(let l=Ae.i;l!==i;l+=s){let u=k2(Ae.andar,l,l+s);if(!u)return;n=n.concat(n.length?u.slice(1):u)}let r=new Cs(n.map(([l,u])=>new w(l,t,u)),!1,"centripetal"),o=r.getLength(),a=gl(),c=e[i];Ae.i=i,Zn("movendo"),Df(),Uf({dur:Math.min(9e3,Math.max(2400,o/1.35*1e3)),curva:r,pos:l=>r.getPointAt(l),olhar:l=>{let u=r.getTangentAt(Math.min(.999,Math.max(.001,l))),h=Math.atan2(-u.x,-u.z),f=Jo(a.yaw,h,cn(0,.22,l));f=Jo(f,c.yaw,cn(.7,1,l));let d=a.pitch*(1-cn(0,.22,l))+(c.pitch-0)*cn(.7,1,l)+-.03*(cn(0,.22,l)-cn(.7,1,l));return{yaw:f,pitch:d}},fov:()=>jr(),corte:null,fim:()=>yl()})}function Ml(){if(we!=="tour")return;if(Ae.i<tn[Ae.andar].length-1){vl(Ae.i+1);return}let i=Bn.indexOf(Ae.andar);i<Bn.length-1&&Of(Bn[i+1],0)}function Sl(){if(we!=="tour")return;if(Ae.i>0){vl(Ae.i-1);return}let i=Bn.indexOf(Ae.andar);if(i>0){let e=Bn[i-1];Of(e,tn[e].length-1)}}function Of(i,e){we!=="tour"||!tn[i]||i===Ae.andar||(Zn("movendo"),Di(i),Kn(!0,380),setTimeout(()=>{Ae.andar=i,Ae.i=e,Qt=i,Ni(i);let t=tn[i][e];ii(new w(t.pos[0],ln[i].y+mi,t.pos[1]),t.yaw,t.pitch,jr()),gt.shadowMap.needsUpdate=!0,yl(),Nf(ln[i].nome),Kn(!1,420);let n=Bn.indexOf(i);n<Bn.length-1&&setTimeout(()=>Di(Bn[n+1]),6e3)},400))}function bl(){if(we!=="tour"&&we!=="livre")return;let i=we==="livre"?ne.andar:Ae.andar;Qt=i,Fg();let e=ln[i].y,t=ze.position.clone(),n=gl(),s=ze.fov,r=ml(i,Sn.az),o=new Cs([t,t.clone().setY(e+mi+1.2),t.clone().setY(e+9),r.pos.clone().lerp(t.clone().setY(e+14),.4),r.pos],!1,"centripetal");fs(e+Fs+40),Zn("saindo"),Uf({dur:3200,curva:o,pos:a=>o.getPointAt(a),olhar:a=>{let c=o.getPointAt(a),l=ps(c,r.alvo),u=cn(.05,.5,a);return{yaw:Jo(n.yaw,l.yaw,u),pitch:n.pitch+(l.pitch-n.pitch)*u}},fov:a=>s+(r.fov-s)*cn(.2,.9,a),corte:a=>e+Fs+40*(1-cn(0,.3,a)),fim:()=>{Kr(i),fs(e+Fs),Zr("maquete"),Zn("maquete"),Nf(ln[i].nome)}})}function H2(){Kn(!0,220),setTimeout(()=>{Kr(null),fs(1e4),Zr("ouro");let i=zf(),e=ps(i.pos,i.tgt);ii(i.pos,e.yaw,e.pitch,i.fov),Zn("capa"),xl(),Kn(!1,300)},230)}function Ff(i){Gs||Tl();let e=Lr.places.find(t=>t.id===Vg[i]);Kn(!0,220),setTimeout(()=>{Kr(null),fs(1e4),Zr("ouro"),Di(i),Ni(i),Zn("livre"),Al(e,!0),ii(ze.position,ne.yaw,ne.pitch,jr()),Kn(!1,260)},230)}function Bg(){if(we!=="tour")return;Gs||Tl();let i=gl();ne.yaw=i.yaw,ne.pitch=0,ne.pes=ze.position.y-mi,ne.andar=Hf(ne.pes),Zn("livre"),Gf(),Qo(),El(!0)}function Bf(){if(we!=="livre")return;let i=ne.andar,e=tn[i];if(Pn.clear(),zt.fwd=zt.strafe=0,dl(),ne.vf=ne.vs=0,!e){bl();return}let t=0,n=1e9;e.forEach((s,r)=>{let o=Math.hypot(s.pos[0]-ze.position.x,s.pos[1]-ze.position.z);o<n&&(n=o,t=r)}),Kn(!0,200),setTimeout(()=>{Ae.andar=i,Ae.i=t,Qt=i,Ni(i);let s=e[t];ii(new w(s.pos[0],ln[i].y+mi,s.pos[1]),s.yaw,s.pitch,jr()),yl(),Kn(!1,220)},210)}var zi=Ye("mapa"),Ct=zi.getContext("2d"),kg={x0:13.9,x1:33.1,z0:-.4,z1:17.6},V2={x0:.5,x1:33.1,z0:-.4,z1:17.6},Pt=kg;function $r(){if(!Jr.classList.contains("mapaOn"))return;let i=zi.width=zi.clientWidth*Math.min(2,Li),e=zi.height=zi.clientHeight*Math.min(2,Li),t=we==="tour"||we==="movendo"||we==="entrando"?Ae.andar:we==="livre"?ne.andar:Qt;Pt=t.startsWith("ss")?V2:kg;let n=Math.min(i/(Pt.x1-Pt.x0),e/(Pt.z1-Pt.z0))*.94,s=(i-n*(Pt.x1-Pt.x0))/2,r=(e-n*(Pt.z1-Pt.z0))/2,o=u=>s+(u-Pt.x0)*n,a=u=>r+(Pt.z1-u)*n;Ct.clearRect(0,0,i,e),Ct.lineWidth=Math.max(1,n*.05),Ct.strokeStyle="rgba(30,34,38,.55)",Ct.fillStyle="rgba(255,255,255,.55)";let c=Ir.rooms[t]||[];c.length||Ct.strokeRect(o(14.45),a(17.2),(32.7-14.45)*n,(17.2-.21)*n);for(let u of c)u.contains&&u.contains.length&&u.area>40||(Ct.fillRect(o(u.x0),a(u.z1),(u.x1-u.x0)*n,(u.z1-u.z0)*n),Ct.strokeRect(o(u.x0),a(u.z1),(u.x1-u.x0)*n,(u.z1-u.z0)*n));if((tn[t]||[]).forEach((u,h)=>{Ct.beginPath(),Ct.arc(o(u.pos[0]),a(-u.pos[1]),n*.32,0,7),Ct.fillStyle=h===Ae.i&&t===Ae.andar?"#c8873e":"#1e2226",Ct.fill()}),we!=="capa"&&we!=="maquete"){let u=o(ze.position.x),h=a(-ze.position.z),f=ze.rotation.y;Ct.beginPath(),Ct.moveTo(u,h),Ct.arc(u,h,n*1.6,-Math.PI/2-f-.45,-Math.PI/2-f+.45),Ct.closePath(),Ct.fillStyle="rgba(200,135,62,.35)",Ct.fill(),Ct.beginPath(),Ct.arc(u,h,n*.28,0,7),Ct.fillStyle="#c8873e",Ct.fill()}}zi.addEventListener("click",i=>{if(we!=="tour")return;let e=zi.getBoundingClientRect(),t=zi.width,n=zi.height,s=t/e.width,r=Math.min(t/(Pt.x1-Pt.x0),n/(Pt.z1-Pt.z0))*.94,o=(t-r*(Pt.x1-Pt.x0))/2,a=(n-r*(Pt.z1-Pt.z0))/2,c=(i.clientX-e.left)*s,l=(i.clientY-e.top)*s;(tn[Ae.andar]||[]).forEach((h,f)=>{Math.hypot(o+(h.pos[0]-Pt.x0)*r-c,a+(Pt.z1+h.pos[1])*r-l)<r*.9&&vl(f)})});Ye("btnProx").addEventListener("click",i=>{i.preventDefault(),Ml()});Ye("btnAnt").addEventListener("click",i=>{i.preventDefault(),Sl()});Ye("btnSair").addEventListener("click",i=>{i.preventDefault(),bl()});Ye("btnEntrar").addEventListener("click",i=>{i.preventDefault(),_l()});Ye("btnExplorar").addEventListener("click",i=>{i.preventDefault(),ds("terreo")});Ye("btnCapaPav").addEventListener("click",i=>{i.preventDefault(),ds(Qt)});Ye("btnVoltarCapa").addEventListener("click",i=>{i.preventDefault(),H2()});Ye("btnLivre").addEventListener("click",i=>{i.preventDefault(),we==="livre"?Bf():we==="tour"?Bg():Ff(Qt),i.currentTarget.blur()});Ye("btnLivreVoltar").addEventListener("click",i=>{i.preventDefault(),Bf()});Ye("btnMapa").addEventListener("click",i=>{i.preventDefault(),Jr.classList.toggle("mapaOn"),$r()});Ye("btnTela").addEventListener("click",i=>{i.preventDefault();let e=document;e.fullscreenElement?e.exitFullscreen&&e.exitFullscreen():e.documentElement.requestFullscreen&&e.documentElement.requestFullscreen().catch(()=>{})});document.querySelectorAll("[data-nivel]").forEach(i=>i.addEventListener("click",e=>{e.preventDefault();let t=i.dataset.nivel;we==="capa"||we==="maquete"?ds(t):we==="tour"&&Of(t,0)}));document.querySelectorAll("[data-menu]").forEach(i=>i.addEventListener("click",e=>{e.preventDefault();let t=i.dataset.menu;t==="ambientes"?we==="capa"&&(ds("terreo",!0),_l()):t==="pavimentos"?ds(Qt):t==="planta"?(Jr.classList.toggle("mapaOn"),$r()):t==="livre"&&Ff(Qt)}));var Sg=0;addEventListener("keydown",i=>{if(we==="tour")/^(ArrowRight|PageDown|Space)$/.test(i.code)?(i.preventDefault(),Ml()):/^(ArrowLeft|PageUp)$/.test(i.code)?(i.preventDefault(),Sl()):i.code==="Escape"&&bl();else if(we==="maquete"){let e=ol.indexOf(Qt);i.code==="ArrowUp"&&e<3?ds(ol[e+1]):i.code==="ArrowDown"&&e>0?ds(ol[e-1]):i.code==="Enter"&&_l()}});addEventListener("wheel",i=>{let e=performance.now();we==="tour"&&Math.abs(i.deltaY)>25&&e-Sg>1200?(Sg=e,i.deltaY>0?Ml():Sl()):we==="maquete"&&(Sn.vel+=i.deltaY*4e-4)},{passive:!0});var In=null;si.addEventListener("pointerdown",i=>{if(we==="maquete"||we==="tour"){In={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now()};try{si.setPointerCapture(i.pointerId)}catch(e){}}});si.addEventListener("pointermove",i=>{if(!In||In.id!==i.pointerId)return;let e=i.clientX-In.x,t=i.clientY-In.y,n=Math.max(1,performance.now()-In.t);In.x=i.clientX,In.y=i.clientY,In.t=performance.now(),we==="maquete"?(Sn.az+=e*.005,Sn.vel=e*.005/(n/1e3)*.5,Sn.el=Math.max(.45,Math.min(1.25,Sn.el+t*.003))):we==="tour"&&(Ae.uYaw+=e*.004,Ae.uPitch=Math.max(-.6,Math.min(.5,Ae.uPitch+t*.003)))});var Hg=i=>{In&&In.id===i.pointerId&&(In=null)};si.addEventListener("pointerup",Hg);si.addEventListener("pointercancel",Hg);var Vg={ss2:"garagem-ss2",ss1:"garagem-ss1",terreo:"recepcao",pav2:"hall-pav2"},bg=.3,ne={yaw:0,pitch:0,pes:ni.terreo,andar:"terreo",vel:0,vf:0,vs:0,alvo:null},$o=null,kf=null,Gs=!1,cs=new Co,Gg=new w,wf=new w,Bs=new w;function G2(i){for(;i;){if(!i.visible)return!1;i=i.parent}return!0}function Tl(){let i=[],e=t=>{if(!t.isMesh||!G2(t))return;let n=t.geometry;n.boundsTree||n.computeBoundsTree(),i.push(t)};ul&&ul.traverse(t=>{t.isMesh&&!(t.userData&&t.userData.kind==="label")&&e(t)}),kf=i.slice();for(let t of zg)t.traverse(n=>{n.isMesh&&n.userData.colide&&e(n)});return $o=i,Gs=!0,i.length}function Hf(i){let e="terreo",t=1e9;for(let n of ol){let s=Math.abs(ln[n].y-i);s<t&&(t=s,e=n)}return e}function W2(i,e,t,n,s,r){if(r<1e-6)return!1;wf.set(n,0,s).normalize(),cs.near=.02,cs.far=r+bg;for(let o of[e+.3,e+.9,e+1.5]){cs.set(Gg.set(i,o,t),wf);let a=cs.intersectObjects($o,!1);for(let c of a)if(!(c.face&&(Bs.copy(c.face.normal).transformDirection(c.object.matrixWorld),Math.abs(Bs.y)>.55))&&c.distance<r+bg)return!0}return!1}function X2(i,e,t){cs.near=0,cs.far=1.2,cs.set(Gg.set(i,t+.45,e),wf.set(0,-1,0));let n=cs.intersectObjects(kf,!1);for(let s of n)if(!(s.face&&(Bs.copy(s.face.normal).transformDirection(s.object.matrixWorld),Math.abs(Bs.y)<.5)))return s.point.y;return null}var Pn=new Set,zt={fwd:0,strafe:0};addEventListener("keydown",i=>{we==="livre"&&/^(KeyW|KeyA|KeyS|KeyD|Arrow(Up|Down|Left|Right)|ShiftLeft|ShiftRight)$/.test(i.code)&&(Pn.add(i.code),i.preventDefault())});addEventListener("keyup",i=>Pn.delete(i.code));addEventListener("blur",()=>Pn.clear());var Wg=0,nl=.22,q2={terreo:Gh.pieces,pav2:Wh.pieces},Xg={};for(let[i,e]of Object.entries(q2))Xg[i]=(e||[]).filter(t=>t.collide&&t.kind!=="escada"&&t.kind!=="elevador"&&t.x1-t.x0>.05);function Rf(i,e,t){let n=Xg[t];if(!n||!ks[t]||ks[t].erro)return!1;let s=-e;for(let r of n)if(i>r.x0-nl&&i<r.x1+nl&&s>r.z0-nl&&s<r.z1+nl)return!0;return!1}window.__qaDentroMovel=(i,e,t)=>Rf(i,e,t||ne.andar);function Vf(i){let e=zt.fwd,t=zt.strafe;(Pn.has("KeyW")||Pn.has("ArrowUp"))&&(e+=1),(Pn.has("KeyS")||Pn.has("ArrowDown"))&&(e-=1),(Pn.has("KeyD")||Pn.has("ArrowRight"))&&(t+=1),(Pn.has("KeyA")||Pn.has("ArrowLeft"))&&(t-=1);let n=Pn.has("ShiftLeft")||Pn.has("ShiftRight");if(ne.alvo)if(e||t)dl();else{let a=ze.position,c=ne.alvo.x-a.x,l=ne.alvo.z-a.z,u=Math.hypot(c,l),h=Math.atan2(-c,-l);ne.yaw=Jo(ne.yaw,h,Math.min(1,i*4));let f=Math.cos(((h-ne.yaw+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI);u<.22||performance.now()-ne.alvo.ult>700?dl():e=Math.max(0,f)*Math.min(1,u/.8+.25)}let s=Math.hypot(e,t);s>1&&(e/=s,t/=s);let r=Math.min(1,Math.min(i,.05)*9);if(ne.vf+=(e-ne.vf)*r,ne.vs+=(t-ne.vs)*r,Math.abs(ne.vf)<.002&&!e&&(ne.vf=0),Math.abs(ne.vs)<.002&&!t&&(ne.vs=0),e=ne.vf,t=ne.vs,(e||t)&&Gs){let a=(n?3.2:1.6)*Math.min(i,.05),c=-Math.sin(ne.yaw),l=-Math.cos(ne.yaw),u=Math.cos(ne.yaw),h=-Math.sin(ne.yaw),f=(c*e+u*t)*a,d=(l*e+h*t)*a,g=ze.position,x=(m,p)=>{let y=Math.hypot(m,p);if(y<1e-6||W2(g.x,ne.pes,g.z,m,p,y)||Rf(g.x+m,g.z+p,ne.andar)&&!Rf(g.x,g.z,ne.andar))return!1;let _=X2(g.x+m,g.z+p,ne.pes);return _===null||_-ne.pes>.42||ne.pes-_>.6?!1:(g.x+=m,g.z+=p,ne.pes=_,ne.alvo&&(ne.alvo.ult=performance.now()),!0)};x(f,d)||(Wg++,x(f,0)||x(0,d))}let o=Hf(ne.pes);o!==ne.andar&&(ne.andar=o,Gf(),Dg()),Qo()}function Qo(){ze.position.y=ne.pes+mi,ze.rotation.order="YXZ",ze.rotation.set(ne.pitch,ne.yaw,0)}var Fn=null;si.addEventListener("pointerdown",i=>{if(we==="livre"){Fn={id:i.pointerId,x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,t0:performance.now()};try{si.setPointerCapture(i.pointerId)}catch(e){}}});si.addEventListener("pointermove",i=>{if(we!=="livre"||!Fn||Fn.id!==i.pointerId)return;let e=i.pointerType==="touch"?.0045:.0032;ne.yaw-=(i.clientX-Fn.x)*e,ne.pitch=Math.max(-1.1,Math.min(1.1,ne.pitch-(i.clientY-Fn.y)*e)),Fn.x=i.clientX,Fn.y=i.clientY});var qg=i=>{if(!Fn||Fn.id!==i.pointerId)return;let e=Math.hypot(i.clientX-Fn.x0,i.clientY-Fn.y0)<7&&performance.now()-Fn.t0<350;Fn=null,e&&i.type==="pointerup"&&we==="livre"&&Yg(i.clientX,i.clientY)},Vs=new ct(new sc(.16,.22,40),new En({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}));Vs.rotation.x=-Math.PI/2;Vs.visible=!1;Vs.renderOrder=5;en.add(Vs);var Sf=new Co,Tg=new he;function dl(){ne.alvo=null,Vs.visible=!1}function Yg(i,e){Gs||Tl(),Tg.set(i/innerWidth*2-1,-(e/innerHeight)*2+1),ze.updateMatrixWorld(),Sf.setFromCamera(Tg,ze),Sf.far=14;let t=Sf.intersectObjects($o,!1)[0];return!t||!t.face?"sem alvo":(Bs.copy(t.face.normal).transformDirection(t.object.matrixWorld),Bs.y<.7||Math.abs(t.point.y-ne.pes)>.45||kf.indexOf(t.object)<0?"n\xE3o \xE9 piso: "+(t.object.name||t.object.parent&&t.object.parent.name)+" ny="+Bs.y.toFixed(2)+" y="+t.point.y.toFixed(2):(ne.alvo={x:t.point.x,z:t.point.z,ult:performance.now()},Vs.position.set(t.point.x,t.point.y+.02,t.point.z),Vs.visible=!0,!0))}window.__qaClique=(i,e)=>Yg(i,e);window.__qaAndarAte=(i,e)=>{Gs||Tl(),ne.alvo={x:i,z:e,ult:performance.now()};for(let t=0;t<400&&ne.alvo;t++)Vf(1/30);return Object.assign(window.__qaLivre(),{chegou:!ne.alvo})};si.addEventListener("pointerup",qg);si.addEventListener("pointercancel",qg);(()=>{let i=Ye("joyBase"),e=Ye("joyKnob"),t=null,n=(r,o)=>{let a=i.getBoundingClientRect(),c=a.width/2,l=r-(a.left+c),u=o-(a.top+c),h=Math.hypot(l,u);h>c&&(l*=c/h,u*=c/h),e.style.transform=`translate(calc(-50% + ${l}px), calc(-50% + ${u}px))`,zt.strafe=l/c,zt.fwd=-u/c,Math.abs(zt.fwd)<.12&&(zt.fwd=0),Math.abs(zt.strafe)<.12&&(zt.strafe=0)},s=()=>{t=null,zt.fwd=zt.strafe=0,e.style.transform="translate(-50%, -50%)"};i.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),t=r.pointerId;try{i.setPointerCapture(t)}catch(o){}n(r.clientX,r.clientY)}),i.addEventListener("pointermove",r=>{t===r.pointerId&&(r.preventDefault(),n(r.clientX,r.clientY))}),i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s)})();wg&&Jr.classList.add("toque");var Os=Ye("locais");function Y2(){Os.innerHTML="";let i=document.createElement("option");i.value="",i.textContent="Ir para\u2026",Os.appendChild(i);for(let e of Lr.places){if(e.floor!==ne.andar||e.mode==="outside"&&ne.andar!=="terreo")continue;let t=document.createElement("option");t.value=e.id,t.textContent=e.name,Os.appendChild(t)}}Os.addEventListener("change",()=>{let i=Lr.places.find(e=>e.id===Os.value);i&&Al(i),Os.value="",Os.blur()});function Gf(){document.querySelectorAll("#livre [data-pav]").forEach(i=>i.classList.toggle("on",i.dataset.pav===ne.andar)),Y2()}document.querySelectorAll("#livre [data-pav]").forEach(i=>i.addEventListener("click",e=>{e.preventDefault();let t=Lr.places.find(n=>n.id===Vg[i.dataset.pav]);t&&Al(t),i.blur()}));function Al(i,e){let t=()=>{ze.position.set(i.x,i.y+mi,i.z),ne.pes=i.y,ne.andar=i.floor,dl(),ne.vf=ne.vs=0,ne.yaw=Math.atan2(-(i.look[0]-i.x),-(i.look[1]-i.z)),ne.pitch=i.pitch||0,Gf(),Dg(),Qo(),El(!0)};if(e||pl()){t();return}Kn(!0,200),setTimeout(()=>{t(),Kn(!1,200)},210)}function El(i){let e=ze.position.x,t=-ze.position.z,n=ln[ne.andar].nome,s="Modo livre",r=(Ir.rooms[ne.andar]||[]).filter(o=>e>=o.x0&&e<=o.x1&&t>=o.z0&&t<=o.z1).sort((o,a)=>o.area-a.area);if(r.length){n=r[0].name,/^(ESPERA SUL|ESPERA NORTE|RECEPÇÃO \/ ESPERA)$/.test(n)&&(n=t<4.16?"ESPERA":e<19.7?"RECEP\xC7\xC3O":"ESPERA");let o=(tn[ne.andar]||[]).find(a=>a.rotulo===r[0].name&&!/ESPERA|RECEPÇÃO/.test(a.rotulo));o&&(n=o.nome),s=ln[ne.andar].nome+" \xB7 modo livre"}else(ne.andar==="ss1"||ne.andar==="ss2")&&(s="Garagem \xB7 modo livre");(i||Ef.textContent!==n)&&(Ef.textContent=n,U2.textContent=s)}window.__qaLivre=()=>({modo:we,andar:ne.andar,pes:+ne.pes.toFixed(3),pos:ze.position.toArray().map(i=>+i.toFixed(3)),yaw:+ne.yaw.toFixed(3),colisoes:Wg,malhasColisao:$o?$o.length:0,nome:Ef.textContent,alvo:ne.alvo?[+ne.alvo.x.toFixed(2),+ne.alvo.z.toFixed(2)]:null});window.__qaPitch=i=>(ne.pitch=i,Qo(),!0);window.__qaEntrarLivre=()=>(Bg(),window.__qaLivre());window.__qaSairLivre=()=>Bf();window.__qaIrPara=i=>{let e=Lr.places.find(t=>t.id===i);return e&&Al(e,!0),window.__qaLivre()};window.__qaTeleporte=(i,e,t)=>(ze.position.set(i,e+mi,t),ne.pes=e,ne.andar=Hf(e),Qo(),window.__qaLivre());window.__qaPassos=(i,e,t)=>{let n=zt.fwd,s=zt.strafe;zt.fwd=e,zt.strafe=t||0;for(let r=0;r<i;r++)Vf(1/30);return zt.fwd=n,zt.strafe=s,El(),window.__qaLivre()};window.__qaJoy=(i,e)=>(zt.fwd=i||0,zt.strafe=e||0,!0);window.__qaYaw=i=>(ne.yaw=i,!0);function Wf(){if(ze.aspect=innerWidth/innerHeight,ze.updateProjectionMatrix(),gt.setSize(innerWidth,innerHeight,!1),Zt&&(Zt.setPixelRatio(gt.getPixelRatio()),Zt.setSize(innerWidth,innerHeight)),we==="capa"){let i=zf(),e=ps(i.pos,i.tgt);ii(i.pos,e.yaw,e.pitch,i.fov)}$r()}addEventListener("resize",Wf);var Xf=0,bf=0,Tf=performance.now(),Ag=performance.now(),Af=0,Eg=0;function Z2(){!g2||document.hidden||(Xf<38&&hs<us.length-1?++Af>=2&&(hs++,Af=0,Pg()):Af=0)}function Zg(i){requestAnimationFrame(Zg);let e=Math.min(.25,(i-Ag)/1e3)||.016;if(Ag=i,Hs&&ze.position.distanceToSquared(Ug)>2.25&&Ni(Hs,!0),bf++,i-Tf>=1e3&&(Xf=Math.round(bf*1e3/(i-Tf)),bf=0,Tf=i,Z2()),$t){let n=Math.min(1,(i-$t.t0)/$t.dur),s=z2(n),r=$t.olhar(s);if(ii($t.pos(s),r.yaw,r.pitch,$t.fov(s)),$t.corte&&fs($t.corte(s)),n>=1){let o=$t.fim;$t=null,o&&o()}}else if(we==="maquete"){In||(Sn.az+=Sn.vel*e,Sn.vel+=(.05-Sn.vel)*Math.min(1,e*1.2));let n=ml(Qt),s=ps(n.pos,n.alvo);ii(n.pos,s.yaw,s.pitch,n.fov)}else if(we==="tour"){let n=tn[Ae.andar][Ae.i],s=(i-Ae.tRep)/1e3,r=pl()?0:.34*Math.sin(s*2*Math.PI/18)*cn(0,3,s);In||(Ae.uYaw*=Math.exp(-e*.25),Ae.uPitch*=Math.exp(-e*.6)),ii(ze.position,n.yaw+r+Ae.uYaw,n.pitch+Ae.uPitch,jr())}else we==="livre"&&(Vf(e),El());let t=we==="tour"||we==="movendo"||we==="livre"||we==="entrando"&&ze.position.x>fl.x-.5||we==="saindo"&&$t&&performance.now()-$t.t0<900;ll.intensity+=((t?.6:0)-ll.intensity)*Math.min(1,e*4),Jr.classList.contains("mapaOn")&&i-Eg>120&&(Eg=i,$r()),Zt?Zt.render():gt.render(en,ze)}window.__qaFps=()=>Xf;window.__qaTier=()=>({tier:hs,...us[hs],aniso:jo,dpr:Li,mobile:ls,reduce:pl()});window.__qaEstado=()=>({modo:we,andar:Qt,tourAndar:Ae.andar,no:Ae.i,nome:Og.textContent,cam:ze.position.toArray().map(i=>+i.toFixed(3)),fov:+ze.fov.toFixed(1),corte:+Lf.constant.toFixed(2),anim:!!$t,interiores:ks,luzes:Hs});window.__qaCam=(i,e,t,n,s,r,o,a,c)=>{$t=null,Zn("qa"),Kr(c||null),fs(a||1e4),Zr("ouro"),c&&(Di(c),Ni(c));let l=ps(new w(i,e,t),new w(n,s,r));return ii(new w(i,e,t),l.yaw,l.pitch,o||50),gt.shadowMap.needsUpdate=!0,!0};window.__qaMaquete=i=>(ds(i||"terreo",!0),window.__qaEstado());window.__qaEntrarTour=()=>_l();window.__qaProximo=()=>Ml();window.__qaAnterior=()=>Sl();window.__qaSair=()=>bl();window.__qaNos=()=>Object.fromEntries(Object.entries(tn).map(([i,e])=>[i,e.map(t=>({id:t.id,nome:t.nome,area:t.area}))]));(async()=>{try{await Promise.all([w2(),R2()]),T2(),Di("terreo")}catch(s){Rg("N\xE3o foi poss\xEDvel carregar o modelo 3D. "+(s&&s.message?s.message:""),s);return}let i=new Set;ul.traverse(s=>{let r=/vaga_(\d+)/.exec(s.name||"");r&&i.add(r[1])}),Ye("stVagas").textContent=i.size,Ye("stAmb").textContent=(Ir.rooms.terreo||[]).length+(Ir.rooms.pav2||[]).length,Wf();let e=zf(),t=ps(e.pos,e.tgt);ii(e.pos,t.yaw,t.pitch,e.fov),gt.shadowMap.needsUpdate=!0,Pg(),Zn("capa"),xl();let n=Ye("loading");n.style.opacity="0",setTimeout(()=>n.remove(),700),window.__qaReady=!0,requestAnimationFrame(Zg)})()});K2();})();
