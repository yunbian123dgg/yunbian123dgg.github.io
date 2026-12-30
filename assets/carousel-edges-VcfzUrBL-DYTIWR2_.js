import{d as ze,_ as Ie,z as re,h as Oe,f as ne,t as Ue}from"./index-ByICdj-i.js";const k=16,N=8,Be=4*1024*1024,Re={push:2,reach:2,swell:.095,swellReach:.89,bow:.31,depth:3.15,split:1.255};function Te(r){const o={...Re};for(const s of Object.keys(Re)){const d=r[s];d!=null&&Number.isFinite(d)&&(o[s]=Math.max(0,Math.min(s==="swell"?.5:4,d)))}return o}const De=`#version 300 es
void main() {
vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Fe=`#version 300 es
precision highp float;
uniform sampler2D pictures;
uniform vec4 boxes[${k}];
uniform float opacity[${k}];
uniform int count, columns;
uniform vec2 cell, pixelSize, windowSize;
uniform bool vertical;
uniform float depth, endAt, push, reach, swell, swellReach, bow, split, fade;
out vec4 color;
vec2 turn(vec2 p) { return vertical ? p.yx : p; }
float fall(float d, float lengthPx) {
  float e = exp(-depth / lengthPx);
  return max(0., (exp(-d / lengthPx) - e) / max(1. - e, 0.00001));
}
vec4 slide(vec2 point, vec2 dx, vec2 dy) {
  vec2 atlas = vec2(textureSize(pictures, 0));
  for (int i=0; i<${k}; i++) {
    if (i >= count) break;
    vec4 b = boxes[i];
    vec2 uv = (point - b.xy) / b.zw;
    if (all(lessThan(abs(uv - 0.5), vec2(0.5)))) {
      vec2 start = vec2(i % columns, i / columns) * (cell + ${2*N}.) + ${N}.;
      vec2 scale = cell / (atlas * b.zw);
      return textureGrad(pictures, (start + uv * cell) / atlas, dx * scale, dy * scale) * opacity[i];
    }
  }
  return vec4(0.);
}
void main() {
  vec2 p = turn(gl_FragCoord.xy * pixelSize);
  // WebGL's origin is at the bottom. In the vertical case the top strip
  // occupies the top half of the packed buffer.
  if (vertical) p.x = 2. * endAt - p.x;
  else p.y = windowSize.y - p.y;
  bool second = p.x >= endAt;
  float d = second ? 2. * endAt - p.x : p.x;
  float mid = windowSize.y * 0.5;
  float y = (p.y - mid) / (mid * 1.3);
  float shift = push * (1. + bow * (1. - y*y)) * fall(d, reach);
  float x = second ? windowSize.x - d : d;
  float spread = 1. + swell * fall(d, swellReach);
  vec2 s = turn(vec2(x + (second ? -shift : shift), mid + (p.y - mid) / spread));
  vec2 dx = dFdx(s), dy = dFdy(s);
  vec4 c = slide(s, dx, dy);
  if (split > 0. && shift > 0. && c.a > 0.) {
    vec2 offset = turn(vec2((second ? -shift : shift) * split, 0.));
    vec4 r = slide(s + offset, dx, dy), b = slide(s - offset, dx, dy);
    if (r.a > 0.) c.r = r.r * c.a / r.a;
    if (b.a > 0.) c.b = b.b * c.a / b.a;
  }
  // Compensate for source-over compositing against the masked DOM below.
  float mask = clamp((d - depth) / (endAt - depth), 0., 1.);
  float coverage = fade > 0. ? min(1., d / fade) : 1.;
  color = c * (max(0., coverage - mask) / max(1. - c.a * mask, 0.0001));
}`;function Ne(){const r=re(),o=r.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,stencil:!1});if(!o)return;const s=()=>{const n=o.createProgram();if(!n)return;for(const[a,g]of[[o.VERTEX_SHADER,De],[o.FRAGMENT_SHADER,Fe]]){const f=o.createShader(a);if(!f){o.deleteProgram(n);return}o.shaderSource(f,g),o.compileShader(f),o.attachShader(n,f),o.deleteShader(f)}const x=Oe(o,n),E=new Map;return{program:n,link:x,at:a=>(E.has(a)||E.set(a,o.getUniformLocation(n,a)),E.get(a))}};let d=s();const u=new Set;return r.addEventListener("webglcontextlost",n=>{n.preventDefault(),d=void 0;for(const x of u)x(!0)}),r.addEventListener("webglcontextrestored",()=>{d=s();for(const n of u)n(!1)}),{gl:o,canvas:r,clients:u,configured:null,get shader(){return d},dispose(){var n;d==null||d.link.cancel(),d&&o.deleteProgram(d.program),r.width=r.height=0,(n=o.getExtension("WEBGL_lose_context"))==null||n.loseContext()}}}let Me;function ke(r,o){const s=r[0].getBoundingClientRect(),d=re(),u=d.getContext("2d");if(!u||!s.width||!s.height)return;const n=Math.min(2,window.devicePixelRatio||1),x=Math.ceil(s.width*n),E=Math.ceil(s.height*n),a=x+2*N,g=E+2*N,f=Math.min(r.length,Math.floor(4096/a));if(!f)return;const i=Math.ceil(r.length/f);if(i*g>4096||f*a*i*g>Be)return;d.width=f*a,d.height=i*g;const m=r[0].parentElement;m.setAttribute("data-glass-capture","");try{r.forEach((v,c)=>{const p=v.getBoundingClientRect();u.save(),u.setTransform(x/p.width,0,0,E/p.height,c%f*a+N,Math.floor(c/f)*g+N),u.beginPath(),u.rect(0,0,p.width,p.height),u.clip(),Ue(u,v,{origin:p,onStale:o}),u.restore()})}finally{m.removeAttribute("data-glass-capture")}return{sheet:d,width:x,height:E,columns:f}}function Ge(r,o,s,d){var ge;const u=r.querySelector(".glass-carousel-viewport"),n=u.querySelector(".glass-carousel-track"),x=r.querySelector(".glass-carousel-measure"),E=o.map(t=>t.getContext("2d"));let a=Te(d);const g=new Float32Array(k*4),f=new Float32Array(k);let i,m=null,v,c=null,p=!0,V=!1,j=!1,z,K=0,J=0,M=[],U,oe="",ie=0,q=0,L=!0;function y(t){t||(L=!0,se()),r.toggleAttribute("data-glass-bent",t),r.toggleAttribute("data-edge-fade",t&&q>0)}function se(){if(c){for(const t of o)ne.delete(t);c.canvas.width=c.canvas.height=0,c=null}}function ae(t){m=null,t?y(!1):b()}function le(){y(!1),z==null||z(),z=void 0,Ie(b),i&&(i.clients.delete(ae),m&&(i.configured===m&&(i.configured=null),i.gl.deleteTexture(m)),i.clients.size||(i.dispose(),Me=void 0),i=void 0),v=void 0,m=null,p=!0;for(const t of o)t.width=t.height=0}function _e(){if(j||!V||!r.isConnected)return!1;if(p&&(M=Array.from(n.children).filter(l=>l instanceof HTMLElement&&l.classList.contains("glass-carousel-item")),U!==M[0]&&(U&&H.unobserve(U),U=M[0],U&&H.observe(U)),M.length<2||M.length>k||n.querySelector("canvas,video,iframe")||Array.from(n.querySelectorAll("img")).some(l=>!l.complete||!l.naturalWidth||!l.crossOrigin&&/^https?:/.test(l.currentSrc)&&new URL(l.currentSrc).origin!==location.origin)))return y(!1),!1;const t=u.getBoundingClientRect(),w=M[0].getBoundingClientRect(),[Y,B,$]=s?[t.height,t.width,w.height]:[t.width,t.height,w.width],Le=a.reach*a.depth*$,R=Math.floor(Math.min(Le,(Y-$)/2));if(R<8||!B||!$||E.some(l=>!l)||(i||(i=Me??(Me=Ne()),i==null||i.clients.add(ae)),!(i!=null&&i.shader)))return y(!1),!1;const{gl:e,canvas:P,shader:{program:Se,at:h,link:Pe}}=i,me=Pe.poll();if(me===null)return!0;if(!me)return y(!1),!1;const ee=Math.min(2,window.devicePixelRatio||1),pe=Math.ceil(R*ee),ve=Math.ceil(B*ee),[_,A]=s?[ve,pe]:[pe,ve],we=s?x.getBoundingClientRect().height:x.getBoundingClientRect().width,be=we<=R?we:0;be!==q&&(q=be,L=!0);const xe=[Y,B,$,ee].join("/"),Ee=oe!==xe;if(p||Ee||!v||!m){if(p=!0,v=ke(M,b),!v||(m??(m=e.createTexture()),!m)||(i.configured=null,e.bindTexture(e.TEXTURE_2D,m),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,v.sheet),e.generateMipmap(e.TEXTURE_2D),v.sheet.width=v.sheet.height=0,e.getError()!==e.NO_ERROR))return y(!1),!1;p=!1,L=!0}const te=R*.6;(Ee||ie!==R)&&(oe=xe,ie=R,r.style.setProperty("--bend-end",R+"px"),r.style.setProperty("--bend-depth",te+"px"));const Ce=L;if(M.forEach((l,O)=>{const X=l.firstElementChild,T=X.getBoundingClientRect(),G=Math.fround(T.left-t.left),W=Math.fround(T.top-t.top),ye=Math.fround(Number(getComputedStyle(X).opacity)),C=O*4;(g[C]!==G||g[C+1]!==W||g[C+2]!==Math.fround(T.width)||g[C+3]!==Math.fround(T.height)||f[O]!==ye)&&(g[C]=G,g[C+1]=W,g[C+2]=T.width,g[C+3]=T.height,f[O]=ye,L=!0)}),!L)return performance.now()<J;const D=s?_:_*2,F=s?A*2:A;if(P.width!==D&&(P.width=D),P.height!==F&&(P.height=F),e.drawingBufferWidth!==D||e.drawingBufferHeight!==F)return y(!1),!1;if(i.configured!==m||Ce){e.useProgram(Se),e.bindTexture(e.TEXTURE_2D,m),e.viewport(0,0,P.width,P.height),e.uniform2f(h("windowSize"),Y,B),e.uniform2f(h("pixelSize"),s?B/_:R/_,s?R/A:B/A),e.uniform2f(h("cell"),v.width,v.height),e.uniform1i(h("columns"),v.columns),e.uniform1i(h("vertical"),Number(s)),e.uniform1i(h("count"),M.length);const l=te/(a.reach*a.depth);e.uniform1f(h("depth"),te),e.uniform1f(h("endAt"),R),e.uniform1f(h("fade"),q),e.uniform1f(h("reach"),Math.max(.01,a.reach*l)),e.uniform1f(h("swellReach"),Math.max(.01,a.swellReach*l)),e.uniform1f(h("push"),a.push*l),e.uniform1f(h("swell"),a.swell),e.uniform1f(h("bow"),a.bow),e.uniform1f(h("split"),a.split),i.configured=m}return e.uniform4fv(h("boxes[0]"),g),e.uniform1fv(h("opacity[0]"),f),e.drawArrays(e.TRIANGLES,0,3),e.isContextLost()?(y(!1),!1):(!s&&D*F<=262144?(c??(c=re().getContext("2d")),c&&(c.canvas.width!==D&&(c.canvas.width=D),c.canvas.height!==F&&(c.canvas.height=F),c.globalCompositeOperation="copy",c.drawImage(P,0,0))):se(),o.forEach((l,O)=>{var W;l.width!==_&&(l.width=_),l.height!==A&&(l.height=A);const X=E[O];X.globalCompositeOperation="copy";const T=s?0:O*_,G=s?O*A:0;c&&((W=ne.get(l))==null?void 0:W.x)!==T&&ne.set(l,{source:c.canvas,x:T,y:G}),X.drawImage((c==null?void 0:c.canvas)??P,T,G,_,A,0,0,_,A)}),L=!1,y(!0),performance.now()<J)}function ce(){try{return _e()}catch{return y(!1),!1}}function S(){var t;!V||j||z||(z=(t=ze())==null?void 0:t.drive(()=>{const w=ce();return w||(z=void 0),w}))}function b(){p=!0,S()}function de(t){V=t,clearTimeout(K),t?b():i&&(K=window.setTimeout(le,2e3))}const I=typeof IntersectionObserver<"u"?new IntersectionObserver(t=>de(t[t.length-1].isIntersecting)):null;I==null||I.observe(r),I||de(!0);const ue=new ResizeObserver(b);ue.observe(u);const H=new ResizeObserver(S);H.observe(x);const Q=r.closest(".glass-carousel"),Z=new MutationObserver(t=>{t.some(w=>w.type!=="attributes"||w.target!==Q&&w.target!==n&&w.target.parentElement!==n)&&(p=!0),!p&&t.some(w=>w.target===Q||w.target===n)?ce()&&S():S()});Z.observe(Q,{attributes:!0,attributeFilter:["style"]}),Z.observe(n,{subtree:!0,attributes:!0,attributeFilter:["style","class","src","srcset","data-active"],characterData:!0,childList:!0});const fe=new MutationObserver(b);fe.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","lang","style"]});const he=t=>{t.target.classList.contains("glass-carousel-face")&&(J=performance.now()+400,S())};n.addEventListener("transitionrun",he),n.addEventListener("load",b,!0),u.addEventListener("scroll",S,{passive:!0}),window.addEventListener("resize",b),(ge=document.fonts)==null||ge.addEventListener("loadingdone",b);function Ae(){var t;j=!0,clearTimeout(K),I==null||I.disconnect(),ue.disconnect(),H.disconnect(),Z.disconnect(),fe.disconnect(),n.removeEventListener("transitionrun",he),n.removeEventListener("load",b,!0),u.removeEventListener("scroll",S),window.removeEventListener("resize",b),(t=document.fonts)==null||t.removeEventListener("loadingdone",b),le(),r.style.removeProperty("--bend-end"),r.style.removeProperty("--bend-depth")}return{dispose:Ae,update(t){a=Te(t),L=!0,S()}}}export{Ge as bindCarouselEdges};
