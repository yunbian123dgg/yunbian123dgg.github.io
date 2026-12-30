import{P as $e,Q as Ie,L as Oe,k as X,a as je,m as He,i as Je}from"./index-ftsa_adK.js";const Ze=1e3,et=2.27;function he(l,t){return l.kind===t.kind&&l.x===t.x&&l.y===t.y&&l.width===t.width&&l.height===t.height&&l.radius===t.radius&&l.end===t.end&&l.base===t.base&&l.accent===t.accent}function tt(l,t,x){for(let u=0;u<l.length;u++)if(l[u]!==t[u]&&(x===void 0||u!==x&&u!==x+1))return!1;return!0}const Xe=/^#[\da-f]{6}$/i;function me(l,t,x,u,M,U=3){return{left:Math.max(0,Math.floor(t)-U),top:Math.max(0,Math.floor(x)-U),right:Math.min(l.devW,Math.ceil(u)+U),bottom:Math.min(l.devH,Math.ceil(M)+U)}}function at(l,t,x){if(!l.backdrop)return;const u=l.u,M=l.backdrop.kind==="slider";if(u.shSoft<0||u.shOff<0||!Number.isFinite(u.shSoft+u.shOff+u.half[1])){l.previousLens=void 0;return}const U=u.center[0]*u.unit,q=u.center[1]*u.unit,K=u.stretch[0]*u.unit,D=u.stretch[1]*u.unit,P=u.half[0]*K,I=u.half[1]*D,_=l.previousLens;if(x&&_&&t!==void 0){const R=me(l,U-P,q-I,U+P,q+I);return t&&(R.left=Math.min(R.left,t.left),R.top=Math.min(R.top,t.top),R.right=Math.max(R.right,t.right),R.bottom=Math.max(R.bottom,t.bottom)),R}const z=u.shOp>0?u.shSoft*1.5:0,ee=u.shOp>0?u.shOff*1.6:0,C=u.shOp>0?Math.max(0,u.shSoft-u.shOff,z-ee):0,V=3,A=P+Math.max(V,z*K),L=l.previousLens=me(l,U-A,q-I-Math.max(V,C*D),U+A,q+I+Math.max(V,(z+ee)*D),0);if(!_||t===void 0)return;const h=Math.min(_.left,L.left,(t==null?void 0:t.left)??l.devW),f=Math.min(_.top,L.top,(t==null?void 0:t.top)??l.devH),k=Math.max(_.right,L.right,(t==null?void 0:t.right)??0),W=Math.max(_.bottom,L.bottom,(t==null?void 0:t.bottom)??0);if((k-h)*(W-f)>=l.devW*l.devH*.9)return;const O=l.backdrop,Q=!M&&h<=O.x*l.dpr-3&&f<=O.y*l.dpr-3&&k>=(O.x+O.width)*l.dpr+3&&W>=(O.y+O.height)*l.dpr+3;return{left:h,top:f,right:k,bottom:W,coversContent:Q}}function qe(l,t,x){if(!x||!t||!he(t,x))return;if(t.fill===x.fill)return null;let u=x.x,M=u+x.width;return x.kind==="slider"&&(u=Math.max(u,Math.min(t.fill,x.fill)-x.height),M=Math.max(t.fill,x.fill)),me(l,u*l.dpr,x.y*l.dpr,M*l.dpr,(x.y+x.height)*l.dpr)}function it(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0]}}const rt=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),Ne=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
vUv = aUv;
gl_Position = vec4(aPos, 0.0, 1.0);
}
`,nt=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

layout( std140 ) uniform Lens {
vec2 uSize;
float uUnit;
vec2 uCenter;
vec2 uStretch;
vec2 uHalf;
float uRadius;
float uBevel;
float uRefract;
vec2 uShift;
float uMag;
float uDisp;
float uBlurC;
float uBlurE;
float uBlurShift;
vec3 uSurface;
float uTopRefl;
vec3 uFrostCenter;
vec3 uFrostEdge;
float uFrost;
float uInner;
vec2 uLightDir;
float uLightMix;
float uDevicePx;
float uRim;
float uCaustic;
vec4 uLight;
float uLensOn;
float uFgHide;
float uShSoft;
float uShOff;
float uShOp;
};
uniform sampler2D uBack;
uniform sampler2D uFront;

uniform highp usampler2D uGrid;
uniform ivec2 uOrigin;
in vec2 vUv;
out vec4 outColor;

vec2 px;
vec2 p;
vec2 st;
vec2 stBack;
vec4 baseTexel;
vec4 base;
vec2 local;
vec2 q;
float dist;
vec2 qH;
float h;
vec2 qHx;
vec2 qHy;
vec3 normal;
float depth;
float edge;
vec2 qDx;
vec2 qDy;
vec2 sdfSlope;
vec2 sdfDir;
vec2 refr;
vec2 origin;
vec2 magnified;
vec2 atG;
vec2 uvG;
float disp;
vec2 atR;
vec2 uvR;
vec2 stR;
float lod;
vec4 texelR;
vec2 uvGreen;
vec2 stG;
vec4 texelG;
vec2 atB;
vec2 uvB;
vec2 stB;
vec4 texelB;
vec3 glass;
float nx;
float up;
float left;
float right;
float down;
float lightCos;
float facing;
vec3 rimCol;
float away;
float lean;
float rimW;
float aa;
float mask;
vec2 stFg;
vec2 stFront;
vec4 fgTexel;
vec4 fg;
vec2 qNear;
vec2 qFar;
float keep;
vec4 col;

void main() {
vec2 uv = uOrigin == ivec2(0) ? vUv : uintBitsToFloat(texelFetch(uGrid, ivec2(gl_FragCoord.xy) - uOrigin, 0).xy);
px = ( vec2( uv.x, ( 1.0 - uv.y ) ) * uSize );
p = ( px / vec2( uUnit ) );
st = uv;
stBack = st;
baseTexel = texture( uBack, stBack );
base = baseTexel;


local = ( ( p - uCenter ) / uStretch );
q = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
dist = ( ( length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) ) - uRadius );


qH = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
h = sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qH, 0.0 ) ) + min( max( qH.x, qH.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) );
qHx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
qHy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
normal = normalize( vec3( ( - ( ( vec2( ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHx, 0.0 ) ) + min( max( qHx.x, qHx.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ), ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHy, 0.0 ) ) + min( max( qHy.x, qHy.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ) ) / vec2( 1.25 ) ) * vec2( 42.0 ) ) ), 1.0 ) );
depth = clamp( ( 1.0 - h ), 0.0, 1.0 );
edge = smoothstep( ( uBevel * 0.35 ), 0.0, ( - dist ) );
qDx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
qDy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );



sdfSlope = vec2( ( ( ( length( max( qDx, 0.0 ) ) + min( max( qDx.x, qDx.y ), 0.0 ) ) - uRadius ) - dist ), ( ( ( length( max( qDy, 0.0 ) ) + min( max( qDy.x, qDy.y ), 0.0 ) ) - uRadius ) - dist ) );
sdfDir = ( dot( sdfSlope, sdfSlope ) > 0.0 ) ? normalize( sdfSlope ) : vec2( 0.0 );



refr = ( - ( ( sdfDir * vec2( uRefract ) ) * vec2( pow( edge, 1.6 ) ) ) );
origin = ( uCenter + uShift );
magnified = ( local * vec2( ( 1.0 / ( ( uMag * h ) + 1.0 ) ) ) );
atG = ( ( ( origin + magnified ) + refr ) * vec2( uUnit ) );
uvG = clamp( vec2( ( atG.x / uSize.x ), ( 1.0 - ( atG.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
disp = ( uDisp * 0.35 );
atR = ( ( ( origin + magnified ) + ( refr * vec2( ( disp + 1.0 ) ) ) ) * vec2( uUnit ) );
uvR = clamp( vec2( ( atR.x / uSize.x ), ( 1.0 - ( atR.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
stR = uvR;
lod = max( ( mix( uBlurC, uBlurE, pow( edge, 1.3 ) ) + uBlurShift ), 0.0 );
texelR = textureLod( uBack, stR, lod );
uvGreen = uvG;
stG = uvGreen;
texelG = textureLod( uBack, stG, lod );
atB = ( ( ( origin + magnified ) + ( refr * vec2( ( 1.0 - disp ) ) ) ) * vec2( uUnit ) );
uvB = clamp( vec2( ( atB.x / uSize.x ), ( 1.0 - ( atB.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
stB = uvB;
texelB = textureLod( uBack, stB, lod );
glass = vec3( ( texelR.xyz + ( vec3( ( 1.0 - texelR.w ) ) * uSurface ) ).x, ( texelG.xyz + ( vec3( ( 1.0 - texelG.w ) ) * uSurface ) ).y, ( texelB.xyz + ( vec3( ( 1.0 - texelB.w ) ) * uSurface ) ).z );


nx = ( local.x / uHalf.x );
glass = ( glass * pow( clamp( ( vec3( 1.0 ) - ( vec3( 1.0, 1.0, 0.72 ) * vec3( ( ( ( ( smoothstep( 0.75, -0.05, ( local.y / uHalf.y ) ) * ( ( nx * -0.12 ) + 1.0 ) ) * uTopRefl ) * 0.6 ) + 0.02 ) ) ) ), vec3( 0.0 ), vec3( 1.0 ) ), vec3( 0.45454545454545453 ) ) );


glass = mix( glass, mix( uFrostCenter, uFrostEdge, pow( depth, 1.6 ) ), uFrost );


up = clamp( ( - sdfDir.y ), 0.0, 1.0 );
left = clamp( ( - sdfDir.x ), 0.0, 1.0 );
right = clamp( sdfDir.x, 0.0, 1.0 );
down = clamp( sdfDir.y, 0.0, 1.0 );
glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.19 ), ( uBevel * -0.024 ), dist ) * ( ( ( up + ( left * 0.6 ) ) + ( right * 0.3 ) ) + ( down * 0.15 ) ) ) * uInner ) * 2.2 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.73 ), ( uBevel * -0.13 ), dist ) * left ) * uInner ) * 2.0 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( exp( ( - pow( abs( ( ( dist + ( uBevel * 0.45 ) ) / ( uBevel * 0.26 ) ) ), 2.0 ) ) ) * ( ( ( ( right * 0.9 ) + ( up * 0.5 ) ) + ( left * 0.4 ) ) + ( down * 0.3 ) ) ) * uInner ) * 1.5 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );





lightCos = dot( sdfDir, uLightDir );
facing = clamp( lightCos, 0.0, 1.0 );
rimCol = mix( vec3( 1.0, 1.0, 1.0 ), mix( vec3( 0.82, 0.9, 1.08 ), vec3( 1.2, 0.95, 0.78 ), smoothstep( 0.1, -0.5, nx ) ), ( down * 0.6 ) );
away = clamp( ( - lightCos ), 0.0, 1.0 );
lean = ( uLightMix * 0.4 );
rimCol = mix( rimCol, vec3( 0.12, 0.6, 1.2 ), ( mix( left, away, lean ) * 0.85 ) );
rimW = max( ( uDevicePx * 1.1 ), 1.0 );
glass = ( glass + ( rimCol * vec3( ( ( ( smoothstep( ( rimW * 1.6 ), 0.0, abs( ( dist + ( rimW * 1.8 ) ) ) ) * mix( ( ( ( ( pow( right, 2.0 ) * exp( ( - pow( abs( ( local.y / 30.0 ) ), 2.0 ) ) ) ) * 0.9 ) + ( pow( down, 2.0 ) * 0.2 ) ) + ( pow( left, 2.0 ) * 0.55 ) ), ( ( pow( facing, 2.0 ) * 0.9 ) + ( pow( away, 2.0 ) * 0.55 ) ), lean ) ) * uRim ) + ( ( pow( clamp( ( 1.0 - normal.z ), 0.0, 1.0 ), 6.0 ) * mix( right, facing, lean ) ) * 0.02 ) ) ) ) );


glass = ( glass + ( vec3( 1.0, 0.92, 0.86 ) * vec3( ( ( smoothstep( 0.72, 0.98, depth ) * down ) * uCaustic ) ) ) );



glass = mix( glass, vec3( 1.0, 1.0, 1.0 ), ( uLight.w * max( ( 1.0 - ( length( ( ( p - uCenter ) - uLight.xy ) ) / max( uLight.z, 0.001 ) ) ), 0.0 ) ) );


aa = max( fwidth( dist ), 0.0001 );
mask = ( smoothstep( aa, ( - aa ), dist ) * uLensOn );


stFg = uv;
stFront = stFg;
fgTexel = texture( uFront, stFront );
fg = ( fgTexel * vec4( ( 1.0 - ( ( mask * ( 1.0 - uFrost ) ) * uFgHide ) ) ) );


qNear = ( ( abs( ( local - vec2( 0.0, uShOff ) ) ) - uHalf ) + vec2( uRadius ) );
qFar = ( ( abs( ( local - vec2( 0.0, ( uShOff * 1.6 ) ) ) ) - uHalf ) + vec2( uRadius ) );
keep = pow( clamp( ( 1.0 - ( ( clamp( ( ( ( ( ( 1.0 - smoothstep( -6.0, uShSoft, ( ( length( max( qNear, 0.0 ) ) + min( max( qNear.x, qNear.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) + ( ( 1.0 - smoothstep( -10.0, ( uShSoft * 1.5 ), ( ( length( max( qFar, 0.0 ) ) + min( max( qFar.x, qFar.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) ) * ( ( smoothstep( -0.1, 0.9, ( local.y / uHalf.y ) ) * 0.92 ) + 0.08 ) ) * smoothstep( -4.0, 14.0, dist ) ), 0.0, 0.85 ) * smoothstep( 0.0, 14.0, min( min( px.x, px.y ), min( ( uSize.x - px.x ), ( uSize.y - px.y ) ) ) ) ) * uLensOn ) ), 0.0, 1.0 ), 0.45454545454545453 );


col = ( fg + ( mix( vec4( ( base.xyz * vec3( keep ) ), ( base.w + ( ( 1.0 - base.w ) * ( 1.0 - keep ) ) ) ), vec4( clamp( glass, vec3( 0.0 ), vec3( 1.0 ) ), 1.0 ), mask ) * vec4( ( 1.0 - fg.w ) ) ) );
outColor = max( vec4( col.xyz, col.w ), 0.0 );
}
`,Ge=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function ot(l,t){const x=document.createElement("canvas");return x.width=l,x.height=t,x}function de(l){var x;const t=(x=l.closest("[data-theme]"))==null?void 0:x.getAttribute("data-theme");return t?t==="dark"?"dark":"light":document.documentElement.classList.contains("dark")?"dark":"light"}function ve(l,t){if(l.hex===t)return;l.hex=t;const[x,u,M]=Je(t);l[0]=x,l[1]=u,l[2]=M}function st(){const l={alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1};if(typeof OffscreenCanvas<"u"&&typeof OffscreenCanvas.prototype.transferToImageBitmap=="function"&&typeof ImageBitmap<"u"&&typeof ImageBitmap.prototype.close=="function")try{const u=new OffscreenCanvas(1,1),M=u.getContext("webgl2",l);if(M)return{canvas:u,gl:M}}catch{}const t=document.createElement("canvas"),x=t.getContext("webgl2",l);if(!x)throw new Error("WebGL2 is not available");return{canvas:t,gl:x}}async function lt(){const{canvas:l,gl:t}=st();let x="transferToImageBitmap"in l;const u=512*1024;let M=u;const U=2;let q=0,K=!1,D=null,P,I=!1,_=!1,z=!1,ee,C,V,A=0,L=0,h,f=new Float32Array(0);const k=[],W=[],O=[],Q=[];let R=!1;function ie(e,i){const a=t.createShader(e);return a&&(t.shaderSource(a,i),t.compileShader(a)),a}function pe(){const e=ie(t.VERTEX_SHADER,Ne),i=ie(t.FRAGMENT_SHADER,nt),a=t.createProgram();if(!e||!i||!a)return t.deleteShader(e),t.deleteShader(i),t.deleteProgram(a),()=>null;t.attachShader(a,e),t.attachShader(a,i),t.bindAttribLocation(a,0,"aPos"),t.bindAttribLocation(a,1,"aUv");const r=Oe(t,a);return t.flush(),t.deleteShader(e),t.deleteShader(i),()=>r()?We(a):!1}function We(e){if(!t.getProgramParameter(e,t.LINK_STATUS))return t.isContextLost()||console.warn("[liquid-glass] control shader failed to link",t.getProgramInfoLog(e)),t.deleteProgram(e),null;t.useProgram(e),ee=e,t.uniform1i(t.getUniformLocation(e,"uGrid"),2),V=t.getUniformLocation(e,"uOrigin"),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,rt,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,16,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,2,t.FLOAT,!1,16,8);const i=t.getUniformBlockIndex(e,"Lens");t.uniformBlockBinding(e,i,0);const a=t.getActiveUniforms(e,t.getUniformIndices(e,[...Ge]),t.UNIFORM_OFFSET);return h=Object.fromEntries(Ge.map((r,o)=>[r,a[o]/4])),f=new Float32Array(t.getActiveUniformBlockParameter(e,i,t.UNIFORM_BLOCK_DATA_SIZE)/4),t.bindBufferBase(t.UNIFORM_BUFFER,0,t.createBuffer()),t.bufferData(t.UNIFORM_BUFFER,f.byteLength,t.DYNAMIC_DRAW),t.uniform1i(t.getUniformLocation(e,"uBack"),0),t.uniform1i(t.getUniformLocation(e,"uFront"),1),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,t.createTexture()),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.activeTexture(t.TEXTURE0),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),!0}let te=pe();function xe(e,i,a,r,o){if(e?t.bindTexture(t.TEXTURE_2D,e):(a=void 0,e=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR)),r!==o&&t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,r),a){const{left:n,top:v,right:p,bottom:m}=a;t.pixelStorei(t.UNPACK_SKIP_PIXELS,n),t.pixelStorei(t.UNPACK_SKIP_ROWS,i.height-m),t.texSubImage2D(t.TEXTURE_2D,0,n,i.height-m,p-n,m-v,t.RGBA,t.UNSIGNED_BYTE,i),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0)}else a===void 0&&t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,i);return r>0&&t.generateMipmap(t.TEXTURE_2D),e}const y=new Set,$=window.matchMedia("(prefers-reduced-motion: reduce)");let Y=0;const B=()=>{Y||(Y=requestAnimationFrame(ae))};let oe=0;const ge=()=>{for(const e of y)e.painted=!1,e.onGone(!0)};l.addEventListener("webglcontextlost",e=>{e.preventDefault(),g=void 0,te=null,C=void 0,_=z=I=!1,P=void 0,D=null,re.clear(),G.length=j=J=Z=0,R=!1,clearTimeout(oe),oe=window.setTimeout(ge,Ze)}),l.addEventListener("webglcontextrestored",()=>{for(const e of y)e.bgTex=null,e.pressPainted=!1,e.backdrop=e.privateBackdrop=e.previousLens=void 0,e.dirty=!0;A=l.width,L=l.height,clearTimeout(oe),te=pe(),B()});function Ee(e){R&&e.bgTex&&t.deleteTexture(e.bgTex),e.bgTex=null,e.bgCanvas&&(e.bgCanvas.width=0),e.bgCanvas=void 0,e.backdrop=e.privateBackdrop=e.previousLens=void 0}const se=Ie(Ee),be=new IntersectionObserver(e=>{for(const i of e)for(const a of y)a.canvas===i.target&&a.visible!==i.isIntersecting&&(a.visible=i.isIntersecting,a.visible?(se.cancel(a),a.dirty=!0):a.bgCanvas&&se.defer(a));B()}),le=()=>{y.forEach(e=>e.dirty=!0),B()};new MutationObserver(le).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),new MutationObserver(le).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});let Re=window.devicePixelRatio;const Te=()=>{g=void 0,Re!==window.devicePixelRatio&&(Re=window.devicePixelRatio,le())};window.addEventListener("resize",Te);function we(){matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener("change",()=>{we(),Te()},{once:!0})}we();function ye(e,i){const a=Math.min(window.devicePixelRatio||1,2);i.fitWidth&&e.canvas.style.width!==i.width+"px"&&(e.canvas.style.width=i.width+"px");const r=Math.max(2,Math.round(i.width*a)),o=Math.max(2,Math.round(i.height*a));r===e.devW&&o===e.devH&&a===e.dpr||((g==null?void 0:g.canvas)===e.canvas&&(g=void 0),e.devW=r,e.backdrop=e.privateBackdrop=e.previousLens=void 0,e.devH=o,e.dpr=a,e.canvas.width=r,e.canvas.height=o,e.bgCanvas&&(e.bgCanvas.width=r,e.bgCanvas.height=o))}const b={x:0,y:0,active:!1,moved:!1,mix:0};let g;const Se=e=>(g==null?void 0:g.canvas)===e.canvas?g.rect:e.canvas.getBoundingClientRect();window.addEventListener("pointermove",e=>{b.x=e.clientX,b.y=e.clientY,b.active=!0,b.moved=!0,B()},{passive:!0}),window.addEventListener("scroll",()=>{g=void 0,b.moved=!0,B()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{g=void 0,b.active=!1,b.moved=!0,B()});for(const e of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(e,B,{passive:!0,capture:!0});const T={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",e=>{g&&g.canvas.parentElement!==e.target&&(g=void 0),e.pointerId===T.id&&(T.x=e.clientX,T.y=e.clientY,T.over=e.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{e.button!==0||$e.has(e)||(T.x=e.clientX,T.y=e.clientY,T.over=e.target,T.id=e.pointerId)},{passive:!0,capture:!0});const Me=e=>{if(g=void 0,e.pointerId===T.id){T.id=-1,T.over=null;for(const i of y)i.light.press=!1}};window.addEventListener("pointerup",Me,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Me,{passive:!0,capture:!0});const Le=e=>{if(e.key!==" "&&e.key!=="Enter")return;const i=e.type==="keydown";if(i&&e.repeat)return;const a=document.activeElement;for(const r of y){const o=r.canvas.parentElement,n=i&&!!a&&!!o&&(o.contains(a)||a.contains(o));n&&!r.light.key&&!r.light.press&&(r.light.x=r.light.y=0),r.light.key=n}B()};window.addEventListener("keydown",Le,!0),window.addEventListener("keyup",Le,!0),window.addEventListener("focusout",()=>{for(const e of y)e.light.key=!1;B()},!0);function Be(e,i,a,r){const o=e.light,n=e.u.light,v=e.lensHx>0&&T.id!==-1&&!o.press?e.canvas.parentElement:null;if(v&&T.over instanceof Node&&v.contains(T.over)){const F=Se(e),N=F.left+e.lensX*i.unit,Pe=F.top+e.lensY*i.unit;Math.abs(T.x-N)<=e.lensHx*i.unit&&Math.abs(T.y-Pe)<=e.lensHy*i.unit&&!v.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(o.press=!0,o.x=T.x-N,o.y=T.y-Pe)}const p=o.press||o.key,m=p?X.press:0;if(!p&&o.glow.x===0&&o.glow.v===0&&n[0]===0&&n[1]===0&&n[2]===1&&n[3]===0)return{changed:!1,moving:!1};let c=!1;r?(o.glow.x=m,o.glow.v=0):c=je(o.glow,m,p?{omega:2*Math.PI/Math.max(X.rise,.01),zeta:Math.min(1,Math.max(.05,1-X.riseBounce))}:{omega:2*Math.PI/Math.max(X.fade,.01),zeta:1},a);const s=Math.min(1,Math.max(0,o.glow.x)),E=de(e.canvas)==="dark"?X.strengthDark:X.strength,d=Math.min(Math.max(X.sizeMin,X.sizeMax),Math.max(X.sizeMin,X.size*2*Math.max(e.lensHx,e.lensHy)*i.unit)),w=s>0?[o.x/i.unit,o.y/i.unit,d/i.unit,s*Math.min(1,Math.max(0,E))]:[0,0,1,0],S=w[0]!==n[0]||w[1]!==n[1]||w[2]!==n[2]||w[3]!==n[3];if(S)for(let F=0;F<4;F++)n[F]=w[F];return{changed:S,moving:c}}function ce(e,i){const a=i.cursorLight?b.mix:0;if(a===0&&e.u.lightMix===0)return!1;const r=Se(e),o=b.x-(r.left+e.lensX*i.unit),n=b.y-(r.top+e.lensY*i.unit),v=Math.hypot(o,n)>.5?Math.round(Math.atan2(n,o)*(360/Math.PI)):e.aim,p=a===e.u.lightMix&&v===e.aim;return v!==e.aim&&(e.aim=v,e.u.lightDir[0]=Math.cos(v*Math.PI/360),e.u.lightDir[1]=Math.sin(v*Math.PI/360)),e.u.lightMix=a,!p}function Fe(e,i,a,r){return i.dpr===e.dpr&&i.devW===e.devW&&i.devH===e.devH&&r.fill===a.fill&&he(r,a)}function Ue(e,i,a){if(!(y.size<2||!i||!Xe.test(i.accent)||(i.kind==="checkbox"?i.base!==He[a??de(e.canvas)].well:!Xe.test(i.base)))){for(const r of k)if(Fe(e,r.view,i,r.track))return r;if(e.backdrop!==e.privateBackdrop&&e.backdrop&&e.backdrop.fill===i.fill&&he(e.backdrop,i)){let r=0;for(const o of y){if(++r>8)break;if(o!==e&&o.visible&&o.bgTex&&o.privateBackdrop&&Fe(e,o,i,o.privateBackdrop))return o}}return null}}function Ce(e,i,a,r,o=!1){var E;if(!R)return;const n=e.u;f.set(n.size,h.uSize),f[h.uUnit]=n.unit,f[h.uDevicePx]=n.devicePx,f[h.uBlurShift]=n.blurShift,f.set(n.center,h.uCenter),f.set(n.half,h.uHalf),f[h.uRadius]=n.radius,f[h.uBevel]=n.bevel,f[h.uRefract]=n.refract,f[h.uMag]=n.mag,f[h.uDisp]=n.disp,f[h.uBlurC]=n.blurC,f[h.uBlurE]=n.blurE,f[h.uFrost]=n.frost,f[h.uRim]=n.rim,f[h.uCaustic]=n.caustic,f[h.uInner]=n.inner,f[h.uTopRefl]=n.topRefl,f[h.uShOp]=n.shOp,f[h.uShSoft]=n.shSoft,f[h.uShOff]=n.shOff,f.set(n.stretch,h.uStretch),f.set(n.shift,h.uShift),f.set(n.frostCenter,h.uFrostCenter),f.set(n.frostEdge,h.uFrostEdge),f.set(n.surface,h.uSurface),f[h.uLensOn]=n.lensOn,f.set(n.lightDir,h.uLightDir),f[h.uLightMix]=n.lightMix,f.set(n.light,h.uLight),f[h.uFgHide]=0;const v=at(e,i,o),p=e.backdrop;let m=1e3;if((p==null?void 0:p.kind)==="slider"||(p==null?void 0:p.kind)==="checkbox"){const d=Math.max(n.blurC,n.blurE)+n.blurShift;Number.isFinite(d)&&(m=Math.min(1e3,Math.max(0,Math.ceil(d+.001))))}const c=e.sharedMipLimit;if(e.sharedMipLimit=void 0,r){const d="view"in r?r.view:r;if(!d.bgTex||!d.bgCanvas)return;m!==1e3&&(d.sharedMipLimit=Math.max(d.sharedMipLimit??0,m)),(d.mipLimit??1e3)<m&&(xe(d.bgTex,d.bgCanvas,null,m,d.mipLimit??1e3),d.mipLimit=m),"view"in r&&tt(r.uniforms,f,n.lightMix===0?h.uLightDir:void 0)?(G.length&&G.some(w=>w.view.canvas===r.output)&&ne(),ue(e,r.output,v)):(_e(e,d.bgTex,v,(p==null?void 0:p.kind)==="slider"),"view"in r&&n.lightMix===0&&n.light[3]===0&&(r.output=e.canvas,r.uniforms.set(f)));return}if(!e.bgCanvas)return;const s=e.bgTex?e.mipLimit??1e3:1e3;if(e.bgTex&&c!==void 0&&r===null&&(m=Math.max(m,c)),e.bgTex&&a===null&&(m=Math.max(s,m)),(!e.bgTex||a!==null||m!==s)&&(e.bgTex=xe(e.bgTex,e.bgCanvas,a,m,s),e.mipLimit=m),!!e.bgTex&&(_e(e,e.bgTex,v),r===null&&p&&k.length<8)){const d=k.length;((E=Q[d])==null?void 0:E.length)!==f.length&&(Q[d]=new Float32Array(f.length)),Q[d].set(f),k.push({view:e,track:p,output:e.canvas,uniforms:Q[d]})}}function ue(e,i,a,r,o){const n=(a==null?void 0:a.left)??0,v=(a==null?void 0:a.top)??0,p=((a==null?void 0:a.right)??e.devW)-n,m=((a==null?void 0:a.bottom)??e.devH)-v;a!=null&&a.coversContent?e.ctx.clearRect(0,0,e.devW,e.devH):e.ctx.clearRect(n,v,p,m),e.ctx.drawImage(i,r??n,o??v,p,m,n,v,p,m)}const G=[];let j=0,J=0,Z=0;function Ye(){const e=ie(t.VERTEX_SHADER,Ne),i=ie(t.FRAGMENT_SHADER,`#version 300 es
precision highp float;
in vec2 vUv;
layout(location = 0) out highp uvec2 coords;
void main() { coords = floatBitsToUint(vUv); }
`),a=t.createProgram();e&&i&&a?(t.attachShader(a,e),t.attachShader(a,i),t.bindAttribLocation(a,0,"aPos"),t.bindAttribLocation(a,1,"aUv"),P=Oe(t,a),D=a):(t.deleteProgram(a),I=!0),t.deleteShader(e),t.deleteShader(i)}function De(){C&&t.deleteTexture(C.texture),C=void 0}const re=Ie(De);function Ke(e){const{devW:i,devH:a}=e;if(I||i*a>u/2)return!1;if(C)return C.w===i&&C.h===a;if(!D)return Ye(),!1;if(P&&!P())return!1;if(P&&(P=void 0,!t.getProgramParameter(D,t.LINK_STATUS)))return t.deleteProgram(D),D=null,I=!0,!1;const r=t.createTexture(),o=t.createFramebuffer();return o&&r&&(t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,r),t.texStorage2D(t.TEXTURE_2D,1,t.RG32UI,i,a),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,o),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0),t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE&&(t.viewport(0,0,i,a),t.useProgram(D),t.drawArrays(t.TRIANGLES,0,6),t.useProgram(ee),C={texture:r,w:i,h:a}),t.bindFramebuffer(t.FRAMEBUFFER,null)),t.deleteFramebuffer(o),C?!0:(t.deleteTexture(r),I=!0,!1)}function ne(){for(const e of G)ue(e.view,l,e.area,e.x,L-e.y-(e.area.bottom-e.area.top));G.length=j=J=Z=0}function _e(e,i,a,r=!1){const o=r&&a&&K&&y.size>=3&&(g==null?void 0:g.canvas)!==e.canvas&&e.devW<=A&&e.devH<=L&&Ke(e);!o&&G.length&&ne(),(A<e.devW||L<e.devH)&&(A<e.devW&&(A=l.width=e.devW),L<e.devH&&(L=l.height=e.devH));let n=0,v=0;if(o&&a){const m=a.left,c=e.devH-a.bottom,s=a.right-m,E=a.bottom-a.top,d=(F,N)=>F+(N-F&1);d(j,m)+s>A&&(J+=Z,j=Z=0),d(J,c)+E>L&&ne();const w=d(j,m),S=d(J,c);n=w-m,v=S-c,_=!0,G.push({view:e,area:a,x:w,y:S}),j=w+s,Z=Math.max(Z,S-J+E)}(o||z)&&(t.uniform2i(V,n,v),z=n!==0||v!==0),t.viewport(n,v,e.devW,e.devH),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,i),o?t.bufferData(t.UNIFORM_BUFFER,f,t.STREAM_DRAW):t.bufferSubData(t.UNIFORM_BUFFER,0,f),a&&(t.enable(t.SCISSOR_TEST),t.scissor(n+a.left,v+e.devH-a.bottom,a.right-a.left,a.bottom-a.top)),t.drawArrays(t.TRIANGLES,0,6),a&&t.disable(t.SCISSOR_TEST);let p;if(q++,!o){if(x&&!K&&q<=U&&A*L<=M&&"transferToImageBitmap"in l)try{p=l.transferToImageBitmap(),M-=A*L}catch{x=!1}try{ue(e,p??l,a,void 0,L-e.devH+((a==null?void 0:a.top)??0))}finally{p==null||p.close()}}}function fe(e,i,a){var w;const r=performance.now();ye(e,i);const o=de(e.canvas),n=He[o];let v,p,m;const c=i.draw(S=>{m=Ue(e,S,o),v=qe(e,e.backdrop,S);const F=e.backdrop;if(e.backdrop=S,m||(p=F===e.privateBackdrop?v:qe(e,e.privateBackdrop,S),e.privateBackdrop=S,p===null))return null;const N=(e.bgCanvas??(e.bgCanvas=ot(e.devW,e.devH))).getContext("2d");return N.setTransform(1,0,0,1,0,0),N.clearRect(0,0,e.devW,e.devH),N.setTransform(e.dpr,0,0,e.dpr,0,0),N},n,o),s=e.u,E=Math.max(0,Math.min(c.radius,Math.min(c.hx,c.hy)-.5)),d=((w=e.backdrop)==null?void 0:w.kind)==="checkbox"&&s.unit===i.unit*e.dpr&&s.center[0]===c.x&&s.center[1]===c.y&&s.radius===E&&s.half[0]===c.hx&&s.half[1]===c.hy&&s.stretch[0]===c.stretchX&&s.stretch[1]===c.stretchY&&s.shOp===c.shadowOpacity&&s.shSoft===c.shadowSoftness&&s.shOff===c.shadowOffset&&s.lensOn===(c.visible===!1?0:1);s.size[0]=e.devW,s.size[1]=e.devH,s.unit=i.unit*e.dpr,s.devicePx=1/(i.unit*e.dpr),s.blurShift=Math.log2(Math.max(i.unit*e.dpr/et,.001)),s.center[0]=c.x,s.center[1]=c.y,s.half[0]=Math.max(c.hx,.5),s.half[1]=Math.max(c.hy,.5),s.radius=E,s.bevel=Math.max(c.bevel,1),s.refract=c.refract,s.mag=c.mag,s.disp=c.disp,s.blurC=c.blurCenter,s.blurE=c.blurEdge,s.frost=c.frost,s.rim=c.rim,s.caustic=c.caustic,s.inner=c.inner,s.topRefl=c.topRefl,s.shOp=c.shadowOpacity,s.shSoft=c.shadowSoftness,s.shOff=c.shadowOffset,s.stretch[0]=c.stretchX,s.stretch[1]=c.stretchY,s.shift[0]=c.shiftX,s.shift[1]=0,ve(s.frostCenter,c.frostCenter??n.frostCenter),ve(s.frostEdge,c.frostEdge??n.frostEdge),(a||!e.surface)&&(e.surface=getComputedStyle(e.canvas).getPropertyValue("--glass-surface").trim()||n.surface),ve(s.surface,e.surface.startsWith("#")?e.surface:n.surface),s.lensOn=c.visible===!1?0:1,e.lensX=c.x,e.lensY=c.y,e.lensHx=c.visible===!1?0:c.hx*c.stretchX,e.lensHy=c.visible===!1?0:c.hy*c.stretchY,ce(e,i),Ce(e,v,p,m,d),e.painted||(e.painted=!0,W.push(e)),e.renders++,e.renderMs+=performance.now()-r}function Ae(e,i){const a=Ue(e,e.backdrop);!a&&e.backdrop!==e.privateBackdrop?fe(e,i,!1):Ce(e,null,null,a,!0)}let H=0;function ke(e){for(const i of y)if(i!==e&&i.visible)return!1;return!0}function Ve(e){var a,r;if(H||e.dirty||e.pressPainted||b.moved||$.matches||((a=e.backdrop)==null?void 0:a.kind)!=="slider"||!e.canvas.isConnected||!ke(e))return!1;const i=e.spec();return(r=i.step)==null||r.call(i,1/60,!1),Be(e,i,1/60,!1),fe(e,i,!0),k.length=0,e.pressPainted=!0,!0}function Qe(e){e-H<8?Y=requestAnimationFrame(ae):ae(e)}function ae(e,i=!1){var c;if(Y=0,te&&y.size){const s=te();if(s===!1)return B();te=null,R=!!s,R||ge()}if(!R)return;if(H&&e<=H)return B();const a=H?Math.min((e-H)/1e3,1/30):1/60;H=e;const r=b.active?1:0,o=b.mix;b.mix=$.matches?r:b.mix+(r-b.mix)*Math.min(1,a*6),Math.abs(b.mix-r)<.002&&(b.mix=r);const n=b.moved||b.mix!==o;b.moved=!1;let v=b.mix!==r;k.length=0;const p=Math.min(window.devicePixelRatio||1,2),m=g==null?void 0:g.view;for(let s=m?0:1;s<2;s++)for(const E of y){if(s===0?E!==m:E===m)continue;if(E.pressPainted&&(E.pressPainted=!1,!E.dirty&&!n&&E.dpr===p&&!$.matches)){v=!0;continue}const d=E.spec(),w=((c=d.step)==null?void 0:c.call(d,a,$.matches))??!1;if(w&&(v=!0),!E.visible)continue;const S=Be(E,d,a,$.matches);if(S.moving&&(v=!0),w||E.dirty||d.alwaysRender||E.dpr!==p){const F=E.dirty;E.dirty=!1,fe(E,d,F),d.alwaysRender&&(v=!0)}else E.devW>0&&(g&&n&&d.cursorLight&&!S.changed?O.push(E):(n&&d.cursorLight&&ce(E,d)||S.changed)&&Ae(E,d))}for(const s of O){const E=s.spec();ce(s,E)&&Ae(s,E)}G.length&&ne(),C&&(v&&_?re.cancel(null):re.defer(null),_=!1),O.length=0,g=void 0,k.length=0;for(const s of W)s.onGone(!1);W.length=0,M=u,K=v&&q>U,q=0,v?Y=requestAnimationFrame(i?Qe:ae):H=0}return B(),{createView(e,i,a){const r={canvas:e,ctx:e.getContext("2d",{willReadFrequently:!1}),spec:i,onGone:a,painted:!1,bgTex:null,u:it(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return y.add(r),a(!0),be.observe(e),ye(r,i()),B(),{invalidate:o=>{if(o&&R&&r.visible&&r.painted&&o.target===e.parentElement){if(o.type==="pointerdown"&&Ve(r)){B();return}(o.type==="pointerrawupdate"||o.type==="pointermove")&&(g={view:r,canvas:e,rect:e.getBoundingClientRect()})}r.dirty=!0,B()},flushDrag:o=>{if((g==null?void 0:g.view)!==r||!r.visible||!R||!Y||!H||$.matches)return;const n=performance.now();n-H<4||!ke(r)||(b.x=o.clientX,b.y=o.clientY,b.active=b.moved=!0,cancelAnimationFrame(Y),ae(n,!0))},stats:()=>({renders:r.renders,ms:r.renderMs}),dispose:()=>{(g==null?void 0:g.canvas)===e&&(g=void 0),y.delete(r),y.size||(re.clear(),De()),be.unobserve(e),se.cancel(r),Ee(r)}}}}}let ze=null;function ut(){return ze??(ze=lt()),ze}export{ut as getGlassRuntime};
