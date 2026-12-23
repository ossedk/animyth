var KalyraStage=(()=>{var wo=Object.defineProperty;var Bp=Object.getOwnPropertyDescriptor;var Rp=Object.getOwnPropertyNames;var Np=Object.prototype.hasOwnProperty;var kp=(i,e)=>{for(var t in e)wo(i,t,{get:e[t],enumerable:!0})},Dp=(i,e,t,a)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of Rp(e))!Np.call(i,n)&&n!==t&&wo(i,n,{get:()=>e[n],enumerable:!(a=Bp(e,n))||a.enumerable});return i};var Lp=i=>Dp(wo({},"__esModule",{value:!0}),i);var Cm={};kp(Cm,{mount:()=>wm});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var iu=2;var Bl=0,Up=1,Rl=2;var Nl=2;var xn=100,Fp=101,Op=102;var Pp=200,Qp=201,Gp=202,zp=203,hc=204,dc=205,Hp=206,jp=207,Vp=208,Kp=209,Wp=210,qp=211,Xp=212,Jp=213,Yp=214,Zp=0,$p=1,eA=2,tA=3,aA=4,nA=5,iA=6,rA=7;var ru=4;var zh="attached",sA="detached",su=300,Mn=301,Ai=302,uc=303,pc=304,eo=306,In=1e3,an=1001,sr=1002,Ot=1003,kl=1004;var ii=1005;var Nt=1006,tr=1007;var Aa=1008;var Mt=1009,ou=1010,cu=1011,or=1012,Dl=1013,wn=1014,Ct=1015,ta=1016,Ll=1017,Ul=1018,fi=1020,lu=35902,hu=1021,du=1022,Et=1023,uu=1024,pu=1025,cr=1026,gi=1027,Fa=1028,Fl=1029,on=1030,Ol=1031;var Pl=1033,bs=33776,ci=33777,ys=33778,li=33779,lr=35840,Ac=35841,hr=35842,fc=35843,dr=36196,ur=37492,pr=37496,mi=37808,gc=37809,mc=37810,bc=37811,bi=37812,yc=37813,vc=37814,_c=37815,xc=37816,Ec=37817,Mc=37818,Ic=37819,wc=37820,Cc=37821,hi=36492,Sc=36494,Ar=36495,Au=36283,Tc=36284,Bc=36285,Rc=36286;var yi=2300,vi=2301,Co=2302,ri=2400,si=2401,vs=2402,oA=2500,to=2501,fu=0,ao=1,Rr=2;var Ra="",ht="srgb",It="srgb-linear",Nr="linear",Xe="srgb";var jn=7680;var cA=512,lA=513,hA=514,dA=515,uA=516,pA=517,AA=518,fA=519,Nc=35044;var Hh="300 es",_i=2e3,_s=2001,ka=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(t)===-1&&a[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let a=this._listeners;return a[e]!==void 0&&a[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let a=this._listeners[e];if(a!==void 0){let n=a.indexOf(t);n!==-1&&a.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let a=t.slice(0);for(let n=0,r=a.length;n<r;n++)a[n].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jh=1234567,di=Math.PI/180,xi=180/Math.PI;function Jt(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,a=4294967295*Math.random()|0;return(Bt[255&i]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[255&e]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[63&t|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[255&a]+Bt[a>>8&255]+Bt[a>>16&255]+Bt[a>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function kc(i,e){return(i%e+e)%e}function ar(i,e,t){return(1-t)*i+t*e}function pa(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Je(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var Fn={DEG2RAD:di,RAD2DEG:xi,generateUUID:Jt,clamp:mt,euclideanModulo:kc,mapLinear:function(i,e,t,a,n){return a+(i-e)*(n-a)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:ar,damp:function(i,e,t,a){return ar(i,e,1-Math.exp(-t*a))},pingpong:function(i,e=1){return e-Math.abs(kc(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(jh=i);let e=jh+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*di},radToDeg:function(i){return i*xi},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,a,n){let r=Math.cos,s=Math.sin,o=r(t/2),c=s(t/2),l=r((e+a)/2),h=s((e+a)/2),d=r((e-a)/2),u=s((e-a)/2),p=r((a-e)/2),A=s((a-e)/2);switch(n){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*A,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*A,o*l);break;case"ZYZ":i.set(c*A,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:Je,denormalize:pa},le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,a=this.y,n=e.elements;return this.x=n[0]*t+n[3]*a+n[6],this.y=n[1]*t+n[4]*a+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(e,Math.min(t,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let a=this.dot(e)/t;return Math.acos(mt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,a=this.y-e.y;return t*t+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let a=Math.cos(t),n=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*a-s*n+e.x,this.y=r*n+s*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Se=class i{constructor(e,t,a,n,r,s,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,a,n,r,s,o,c,l)}set(e,t,a,n,r,s,o,c,l){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=a,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],this}extractBasis(e,t,a){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let a=e.elements,n=t.elements,r=this.elements,s=a[0],o=a[3],c=a[6],l=a[1],h=a[4],d=a[7],u=a[2],p=a[5],A=a[8],v=n[0],f=n[3],b=n[6],g=n[1],y=n[4],m=n[7],_=n[2],x=n[5],E=n[8];return r[0]=s*v+o*g+c*_,r[3]=s*f+o*y+c*x,r[6]=s*b+o*m+c*E,r[1]=l*v+h*g+d*_,r[4]=l*f+h*y+d*x,r[7]=l*b+h*m+d*E,r[2]=u*v+p*g+A*_,r[5]=u*f+p*y+A*x,r[8]=u*b+p*m+A*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],a=e[1],n=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*o*l-a*r*h+a*o*c+n*r*l-n*s*c}invert(){let e=this.elements,t=e[0],a=e[1],n=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*s-o*l,u=o*c-h*r,p=l*r-s*c,A=t*d+a*u+n*p;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/A;return e[0]=d*v,e[1]=(n*l-h*a)*v,e[2]=(o*a-n*s)*v,e[3]=u*v,e[4]=(h*t-n*c)*v,e[5]=(n*r-o*t)*v,e[6]=p*v,e[7]=(a*c-l*t)*v,e[8]=(s*t-a*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,a,n,r,s,o){let c=Math.cos(r),l=Math.sin(r);return this.set(a*c,a*l,-a*(c*s+l*o)+s+e,-n*l,n*c,-n*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(So.makeScale(e,t)),this}rotate(e){return this.premultiply(So.makeRotation(-e)),this}translate(e,t){return this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,a,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,a=e.elements;for(let n=0;n<9;n++)if(t[n]!==a[n])return!1;return!0}fromArray(e,t=0){for(let a=0;a<9;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){let a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}},So=new Se;function gu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gA(){let i=fr("canvas");return i.style.display="block",i}var Vh={};function er(i){i in Vh||(Vh[i]=!0,console.warn(i))}var Qe={enabled:!0,workingColorSpace:It,spaces:{},convert:function(i,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Xe&&(i.r=Na(i.r),i.g=Na(i.g),i.b=Na(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Xe&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ra?Nr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Na(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function ui(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Kh=[.64,.33,.3,.6,.15,.06],Wh=[.2126,.7152,.0722],qh=[.3127,.329],Xh=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Vn;Qe.define({[It]:{primaries:Kh,whitePoint:qh,transfer:Nr,toXYZ:Xh,fromXYZ:Jh,luminanceCoefficients:Wh,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:Kh,whitePoint:qh,transfer:Xe,toXYZ:Xh,fromXYZ:Jh,luminanceCoefficients:Wh,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}});var Dc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vn===void 0&&(Vn=fr("canvas")),Vn.width=e.width,Vn.height=e.height;let a=Vn.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),t=Vn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let a=t.getContext("2d");a.drawImage(e,0,0,e.width,e.height);let n=a.getImageData(0,0,e.width,e.height),r=n.data;for(let s=0;s<r.length;s++)r[s]=255*Na(r[s]/255);return a.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let a=0;a<t.length;a++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[a]=Math.floor(255*Na(t[a]/255)):t[a]=Na(t[a]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mA=0,xs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mA++}),this.uuid=Jt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let a={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let s=0,o=n.length;s<o;s++)n[s].isDataTexture?r.push(To(n[s].image)):r.push(To(n[s]))}else r=To(n);a.url=r}return t||(e.images[this.uuid]=a),a}};function To(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bA=0,yt=class i extends ka{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,a=1001,n=1001,r=1006,s=1008,o=1023,c=1009,l=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bA++}),this.uuid=Jt(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=a,this.wrapT=n,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let a={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),t||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yt.DEFAULT_IMAGE=null,yt.DEFAULT_MAPPING=su,yt.DEFAULT_ANISOTROPY=1;var Ve=class i{constructor(e=0,t=0,a=0,n=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=a,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,a,n){return this.x=e,this.y=t,this.z=a,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,a=this.y,n=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*a+s[8]*n+s[12]*r,this.y=s[1]*t+s[5]*a+s[9]*n+s[13]*r,this.z=s[2]*t+s[6]*a+s[10]*n+s[14]*r,this.w=s[3]*t+s[7]*a+s[11]*n+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,a,n,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],A=c[9],v=c[2],f=c[6],b=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(A-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(A+f)<.1&&Math.abs(l+p+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,m=(p+1)/2,_=(b+1)/2,x=(h+u)/4,E=(d+v)/4,M=(A+f)/4;return y>m&&y>_?y<.01?(a=0,n=.707106781,r=.707106781):(a=Math.sqrt(y),n=x/a,r=E/a):m>_?m<.01?(a=.707106781,n=0,r=.707106781):(n=Math.sqrt(m),a=x/n,r=M/n):_<.01?(a=.707106781,n=.707106781,r=0):(r=Math.sqrt(_),a=E/r,n=M/r),this.set(a,n,r,t),this}let g=Math.sqrt((f-A)*(f-A)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(f-A)/g,this.y=(d-v)/g,this.z=(u-h)/g,this.w=Math.acos((l+p+b-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(e,Math.min(t,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this.w=e.w+(t.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lc=class extends ka{constructor(e=1,t=1,a={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ve(0,0,e,t),this.scissorTest=!1,this.viewport=new Ve(0,0,e,t);let n={width:e,height:t,depth:1};a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},a);let r=new yt(n,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace);r.flipY=!1,r.generateMipmaps=a.generateMipmaps,r.internalFormat=a.internalFormat,this.textures=[];let s=a.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.depthTexture=a.depthTexture,this.samples=a.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,a=1){if(this.width!==e||this.height!==t||this.depth!==a){this.width=e,this.height=t,this.depth=a;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=a;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++)this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new xs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Da=class extends Lc{constructor(e=1,t=1,a={}){super(e,t,a),this.isWebGLRenderTarget=!0}},Es=class extends yt{constructor(e=null,t=1,a=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:a,depth:n},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gr=class extends yt{constructor(e=null,t=1,a=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:a,depth:n},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var it=class{constructor(e=0,t=0,a=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=a,this._w=n}static slerpFlat(e,t,a,n,r,s,o){let c=a[n+0],l=a[n+1],h=a[n+2],d=a[n+3],u=r[s+0],p=r[s+1],A=r[s+2],v=r[s+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=A,void(e[t+3]=v);if(d!==v||c!==u||l!==p||h!==A){let f=1-o,b=c*u+l*p+h*A+d*v,g=b>=0?1:-1,y=1-b*b;if(y>Number.EPSILON){let _=Math.sqrt(y),x=Math.atan2(_,b*g);f=Math.sin(f*x)/_,o=Math.sin(o*x)/_}let m=o*g;if(c=c*f+u*m,l=l*f+p*m,h=h*f+A*m,d=d*f+v*m,f===1-o){let _=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=_,l*=_,h*=_,d*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,a,n,r,s){let o=a[n],c=a[n+1],l=a[n+2],h=a[n+3],d=r[s],u=r[s+1],p=r[s+2],A=r[s+3];return e[t]=o*A+h*d+c*p-l*u,e[t+1]=c*A+h*u+l*d-o*p,e[t+2]=l*A+h*p+o*u-c*d,e[t+3]=h*A-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,a,n){return this._x=e,this._y=t,this._z=a,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let a=e._x,n=e._y,r=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(a/2),h=o(n/2),d=o(r/2),u=c(a/2),p=c(n/2),A=c(r/2);switch(s){case"XYZ":this._x=u*h*d+l*p*A,this._y=l*p*d-u*h*A,this._z=l*h*A+u*p*d,this._w=l*h*d-u*p*A;break;case"YXZ":this._x=u*h*d+l*p*A,this._y=l*p*d-u*h*A,this._z=l*h*A-u*p*d,this._w=l*h*d+u*p*A;break;case"ZXY":this._x=u*h*d-l*p*A,this._y=l*p*d+u*h*A,this._z=l*h*A+u*p*d,this._w=l*h*d-u*p*A;break;case"ZYX":this._x=u*h*d-l*p*A,this._y=l*p*d+u*h*A,this._z=l*h*A-u*p*d,this._w=l*h*d+u*p*A;break;case"YZX":this._x=u*h*d+l*p*A,this._y=l*p*d+u*h*A,this._z=l*h*A-u*p*d,this._w=l*h*d-u*p*A;break;case"XZY":this._x=u*h*d-l*p*A,this._y=l*p*d-u*h*A,this._z=l*h*A+u*p*d,this._w=l*h*d+u*p*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let a=t/2,n=Math.sin(a);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,a=t[0],n=t[4],r=t[8],s=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=a+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(s-n)*p}else if(a>o&&a>d){let p=2*Math.sqrt(1+a-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(n+s)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-a-d);this._w=(r-l)/p,this._x=(n+s)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-a-o);this._w=(s-n)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let a=e.dot(t)+1;return a<Number.EPSILON?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let a=this.angleTo(e);if(a===0)return this;let n=Math.min(1,t/a);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let a=e._x,n=e._y,r=e._z,s=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=a*h+s*o+n*l-r*c,this._y=n*h+s*c+r*o-a*l,this._z=r*h+s*l+a*c-n*o,this._w=s*h-a*o-n*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let a=this._x,n=this._y,r=this._z,s=this._w,o=s*e._w+a*e._x+n*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=a,this._y=n,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*a+t*this._x,this._y=p*n+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=s*d+this._w*u,this._x=a*d+this._x*u,this._y=n*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,a){return this.copy(e).slerp(t,a)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),a=Math.random(),n=Math.sqrt(1-a),r=Math.sqrt(a);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class i{constructor(e=0,t=0,a=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=a}set(e,t,a){return a===void 0&&(a=this.z),this.x=e,this.y=t,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,a=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*a+r[6]*n,this.y=r[1]*t+r[4]*a+r[7]*n,this.z=r[2]*t+r[5]*a+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,a=this.y,n=this.z,r=e.elements,s=1/(r[3]*t+r[7]*a+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*a+r[8]*n+r[12])*s,this.y=(r[1]*t+r[5]*a+r[9]*n+r[13])*s,this.z=(r[2]*t+r[6]*a+r[10]*n+r[14])*s,this}applyQuaternion(e){let t=this.x,a=this.y,n=this.z,r=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*n-o*a),h=2*(o*t-r*n),d=2*(r*a-s*t);return this.x=t+c*l+s*d-o*h,this.y=a+c*h+o*l-r*d,this.z=n+c*d+r*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,a=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*a+r[8]*n,this.y=r[1]*t+r[5]*a+r[9]*n,this.z=r[2]*t+r[6]*a+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(e,Math.min(t,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let a=e.x,n=e.y,r=e.z,s=t.x,o=t.y,c=t.z;return this.x=n*c-r*o,this.y=r*s-a*c,this.z=a*o-n*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let a=e.dot(this)/t;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return Bo.copy(this).projectOnVector(e),this.sub(Bo)}reflect(e){return this.sub(Bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let a=this.dot(e)/t;return Math.acos(mt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,a=this.y-e.y,n=this.z-e.z;return t*t+a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,a){let n=Math.sin(t)*e;return this.x=n*Math.sin(a),this.y=Math.cos(t)*e,this.z=n*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,a){return this.x=e*Math.sin(t),this.y=a,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=a,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,a=Math.sqrt(1-t*t);return this.x=a*Math.cos(e),this.y=t,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new T,Yh=new it,pt=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t+=3)this.expandByPoint(la.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,a=e.count;t<a;t++)this.expandByPoint(la.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let a=la.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let a=e.geometry;if(a!==void 0){let r=a.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,la):la.fromBufferAttribute(r,s),la.applyMatrix4(e.matrixWorld),this.expandByPoint(la);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Qr.copy(a.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}let n=e.children;for(let r=0,s=n.length;r<s;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,la),la.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,a;return e.normal.x>0?(t=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),t<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ji),Gr.subVectors(this.max,ji),Kn.subVectors(e.a,ji),Wn.subVectors(e.b,ji),qn.subVectors(e.c,ji),Va.subVectors(Wn,Kn),Ka.subVectors(qn,Wn),fn.subVectors(Kn,qn);let t=[0,-Va.z,Va.y,0,-Ka.z,Ka.y,0,-fn.z,fn.y,Va.z,0,-Va.x,Ka.z,0,-Ka.x,fn.z,0,-fn.x,-Va.y,Va.x,0,-Ka.y,Ka.x,0,-fn.y,fn.x,0];return!!Ro(t,Kn,Wn,qn,Gr)&&(t=[1,0,0,0,1,0,0,0,1],!!Ro(t,Kn,Wn,qn,Gr)&&(zr.crossVectors(Va,Ka),t=[zr.x,zr.y,zr.z],Ro(t,Kn,Wn,qn,Gr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,la).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(la).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ia[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ia[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ia[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ia[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ia[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ia[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ia[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ia[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ia)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ia=[new T,new T,new T,new T,new T,new T,new T,new T],la=new T,Qr=new pt,Kn=new T,Wn=new T,qn=new T,Va=new T,Ka=new T,fn=new T,ji=new T,Gr=new T,zr=new T,gn=new T;function Ro(i,e,t,a,n){for(let r=0,s=i.length-3;r<=s;r+=3){gn.fromArray(i,r);let o=n.x*Math.abs(gn.x)+n.y*Math.abs(gn.y)+n.z*Math.abs(gn.z),c=e.dot(gn),l=t.dot(gn),h=a.dot(gn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var yA=new pt,Vi=new T,No=new T,Pt=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let a=this.center;t!==void 0?a.copy(t):yA.setFromPoints(e).getCenter(a);let n=0;for(let r=0,s=e.length;r<s;r++)n=Math.max(n,a.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let a=this.center.distanceToSquared(e);return t.copy(e),a>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vi.subVectors(e,this.center);let t=Vi.lengthSq();if(t>this.radius*this.radius){let a=Math.sqrt(t),n=.5*(a-this.radius);this.center.addScaledVector(Vi,n/a),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(No.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vi.copy(e.center).add(No)),this.expandByPoint(Vi.copy(e.center).sub(No))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},wa=new T,ko=new T,Hr=new T,Wa=new T,Do=new T,jr=new T,Lo=new T,Ei=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wa)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let a=t.dot(this.direction);return a<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wa.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wa.copy(this.origin).addScaledVector(this.direction,t),wa.distanceToSquared(e))}distanceSqToSegment(e,t,a,n){ko.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Wa.copy(this.origin).sub(ko);let r=.5*e.distanceTo(t),s=-this.direction.dot(Hr),o=Wa.dot(this.direction),c=-Wa.dot(Hr),l=Wa.lengthSq(),h=Math.abs(1-s*s),d,u,p,A;if(h>0)if(d=s*c-o,u=s*o-c,A=r*h,d>=0)if(u>=-A)if(u<=A){let v=1/h;d*=v,u*=v,p=d*(d+s*u+2*o)+u*(s*d+u+2*c)+l}else u=r,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-A?(d=Math.max(0,-(-s*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=A?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(s*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=s>0?-r:r,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*c)+l;return a&&a.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(ko).addScaledVector(Hr,u),p}intersectSphere(e,t){wa.subVectors(e.center,this.origin);let a=wa.dot(this.direction),n=wa.dot(wa)-a*a,r=e.radius*e.radius;if(n>r)return null;let s=Math.sqrt(r-n),o=a-s,c=a+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let a=-(this.origin.dot(e.normal)+e.constant)/t;return a>=0?a:null}intersectPlane(e,t){let a=this.distanceToPlane(e);return a===null?null:this.at(a,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let a,n,r,s,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(a=(e.min.x-u.x)*l,n=(e.max.x-u.x)*l):(a=(e.max.x-u.x)*l,n=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),a>s||r>n?null:((r>a||isNaN(a))&&(a=r),(s<n||isNaN(n))&&(n=s),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),a>c||o>n?null:((o>a||a!=a)&&(a=o),(c<n||n!=n)&&(n=c),n<0?null:this.at(a>=0?a:n,t)))}intersectsBox(e){return this.intersectBox(e,wa)!==null}intersectTriangle(e,t,a,n,r){Do.subVectors(t,e),jr.subVectors(a,e),Lo.crossVectors(Do,jr);let s,o=this.direction.dot(Lo);if(o>0){if(n)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Wa.subVectors(this.origin,e);let c=s*this.direction.dot(jr.crossVectors(Wa,jr));if(c<0)return null;let l=s*this.direction.dot(Do.cross(Wa));if(l<0||c+l>o)return null;let h=-s*Wa.dot(Lo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class i{constructor(e,t,a,n,r,s,o,c,l,h,d,u,p,A,v,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,a,n,r,s,o,c,l,h,d,u,p,A,v,f)}set(e,t,a,n,r,s,o,c,l,h,d,u,p,A,v,f){let b=this.elements;return b[0]=e,b[4]=t,b[8]=a,b[12]=n,b[1]=r,b[5]=s,b[9]=o,b[13]=c,b[2]=l,b[6]=h,b[10]=d,b[14]=u,b[3]=p,b[7]=A,b[11]=v,b[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],t[9]=a[9],t[10]=a[10],t[11]=a[11],t[12]=a[12],t[13]=a[13],t[14]=a[14],t[15]=a[15],this}copyPosition(e){let t=this.elements,a=e.elements;return t[12]=a[12],t[13]=a[13],t[14]=a[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,a){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(e,t,a){return this.set(e.x,t.x,a.x,0,e.y,t.y,a.y,0,e.z,t.z,a.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,a=e.elements,n=1/Xn.setFromMatrixColumn(e,0).length(),r=1/Xn.setFromMatrixColumn(e,1).length(),s=1/Xn.setFromMatrixColumn(e,2).length();return t[0]=a[0]*n,t[1]=a[1]*n,t[2]=a[2]*n,t[3]=0,t[4]=a[4]*r,t[5]=a[5]*r,t[6]=a[6]*r,t[7]=0,t[8]=a[8]*s,t[9]=a[9]*s,t[10]=a[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,a=e.x,n=e.y,r=e.z,s=Math.cos(a),o=Math.sin(a),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=s*h,p=s*d,A=o*h,v=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+A*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=A+p*l,t[10]=s*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,A=l*h,v=l*d;t[0]=u+v*o,t[4]=A*o-p,t[8]=s*l,t[1]=s*d,t[5]=s*h,t[9]=-o,t[2]=p*o-A,t[6]=v+u*o,t[10]=s*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,A=l*h,v=l*d;t[0]=u-v*o,t[4]=-s*d,t[8]=A+p*o,t[1]=p+A*o,t[5]=s*h,t[9]=v-u*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let u=s*h,p=s*d,A=o*h,v=o*d;t[0]=c*h,t[4]=A*l-p,t[8]=u*l+v,t[1]=c*d,t[5]=v*l+u,t[9]=p*l-A,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let u=s*c,p=s*l,A=o*c,v=o*l;t[0]=c*h,t[4]=v-u*d,t[8]=A*d+p,t[1]=d,t[5]=s*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+A,t[10]=u-v*d}else if(e.order==="XZY"){let u=s*c,p=s*l,A=o*c,v=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+v,t[5]=s*h,t[9]=p*d-A,t[2]=A*d-p,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vA,e,_A)}lookAt(e,t,a){let n=this.elements;return zt.subVectors(e,t),zt.lengthSq()===0&&(zt.z=1),zt.normalize(),qa.crossVectors(a,zt),qa.lengthSq()===0&&(Math.abs(a.z)===1?zt.x+=1e-4:zt.z+=1e-4,zt.normalize(),qa.crossVectors(a,zt)),qa.normalize(),Vr.crossVectors(zt,qa),n[0]=qa.x,n[4]=Vr.x,n[8]=zt.x,n[1]=qa.y,n[5]=Vr.y,n[9]=zt.y,n[2]=qa.z,n[6]=Vr.z,n[10]=zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let a=e.elements,n=t.elements,r=this.elements,s=a[0],o=a[4],c=a[8],l=a[12],h=a[1],d=a[5],u=a[9],p=a[13],A=a[2],v=a[6],f=a[10],b=a[14],g=a[3],y=a[7],m=a[11],_=a[15],x=n[0],E=n[4],M=n[8],I=n[12],R=n[1],N=n[5],k=n[9],F=n[13],L=n[2],K=n[6],V=n[10],W=n[14],q=n[3],re=n[7],ne=n[11],Z=n[15];return r[0]=s*x+o*R+c*L+l*q,r[4]=s*E+o*N+c*K+l*re,r[8]=s*M+o*k+c*V+l*ne,r[12]=s*I+o*F+c*W+l*Z,r[1]=h*x+d*R+u*L+p*q,r[5]=h*E+d*N+u*K+p*re,r[9]=h*M+d*k+u*V+p*ne,r[13]=h*I+d*F+u*W+p*Z,r[2]=A*x+v*R+f*L+b*q,r[6]=A*E+v*N+f*K+b*re,r[10]=A*M+v*k+f*V+b*ne,r[14]=A*I+v*F+f*W+b*Z,r[3]=g*x+y*R+m*L+_*q,r[7]=g*E+y*N+m*K+_*re,r[11]=g*M+y*k+m*V+_*ne,r[15]=g*I+y*F+m*W+_*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],a=e[4],n=e[8],r=e[12],s=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+r*c*d-n*l*d-r*o*u+a*l*u+n*o*p-a*c*p)+e[7]*(+t*c*p-t*l*u+r*s*u-n*s*p+n*l*h-r*c*h)+e[11]*(+t*l*d-t*o*p-r*s*d+a*s*p+r*o*h-a*l*h)+e[15]*(-n*o*h-t*c*d+t*o*u+n*s*d-a*s*u+a*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,a){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=a),this}invert(){let e=this.elements,t=e[0],a=e[1],n=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],A=e[12],v=e[13],f=e[14],b=e[15],g=d*f*l-v*u*l+v*c*p-o*f*p-d*c*b+o*u*b,y=A*u*l-h*f*l-A*c*p+s*f*p+h*c*b-s*u*b,m=h*v*l-A*d*l+A*o*p-s*v*p-h*o*b+s*d*b,_=A*d*c-h*v*c-A*o*u+s*v*u+h*o*f-s*d*f,x=t*g+a*y+n*m+r*_;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/x;return e[0]=g*E,e[1]=(v*u*r-d*f*r-v*n*p+a*f*p+d*n*b-a*u*b)*E,e[2]=(o*f*r-v*c*r+v*n*l-a*f*l-o*n*b+a*c*b)*E,e[3]=(d*c*r-o*u*r-d*n*l+a*u*l+o*n*p-a*c*p)*E,e[4]=y*E,e[5]=(h*f*r-A*u*r+A*n*p-t*f*p-h*n*b+t*u*b)*E,e[6]=(A*c*r-s*f*r-A*n*l+t*f*l+s*n*b-t*c*b)*E,e[7]=(s*u*r-h*c*r+h*n*l-t*u*l-s*n*p+t*c*p)*E,e[8]=m*E,e[9]=(A*d*r-h*v*r-A*a*p+t*v*p+h*a*b-t*d*b)*E,e[10]=(s*v*r-A*o*r+A*a*l-t*v*l-s*a*b+t*o*b)*E,e[11]=(h*o*r-s*d*r-h*a*l+t*d*l+s*a*p-t*o*p)*E,e[12]=_*E,e[13]=(h*v*n-A*d*n+A*a*u-t*v*u-h*a*f+t*d*f)*E,e[14]=(A*o*n-s*v*n-A*a*c+t*v*c+s*a*f-t*o*f)*E,e[15]=(s*d*n-h*o*n+h*a*c-t*d*c-s*a*u+t*o*u)*E,this}scale(e){let t=this.elements,a=e.x,n=e.y,r=e.z;return t[0]*=a,t[4]*=n,t[8]*=r,t[1]*=a,t[5]*=n,t[9]*=r,t[2]*=a,t[6]*=n,t[10]*=r,t[3]*=a,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,a,n))}makeTranslation(e,t,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,a,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,t,-a,0,0,a,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,0,a,0,0,1,0,0,-a,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,0,a,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let a=Math.cos(t),n=Math.sin(t),r=1-a,s=e.x,o=e.y,c=e.z,l=r*s,h=r*o;return this.set(l*s+a,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+a,h*c-n*s,0,l*c-n*o,h*c+n*s,r*c*c+a,0,0,0,0,1),this}makeScale(e,t,a){return this.set(e,0,0,0,0,t,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,t,a,n,r,s){return this.set(1,a,r,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,a){let n=this.elements,r=t._x,s=t._y,o=t._z,c=t._w,l=r+r,h=s+s,d=o+o,u=r*l,p=r*h,A=r*d,v=s*h,f=s*d,b=o*d,g=c*l,y=c*h,m=c*d,_=a.x,x=a.y,E=a.z;return n[0]=(1-(v+b))*_,n[1]=(p+m)*_,n[2]=(A-y)*_,n[3]=0,n[4]=(p-m)*x,n[5]=(1-(u+b))*x,n[6]=(f+g)*x,n[7]=0,n[8]=(A+y)*E,n[9]=(f-g)*E,n[10]=(1-(u+v))*E,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,a){let n=this.elements,r=Xn.set(n[0],n[1],n[2]).length(),s=Xn.set(n[4],n[5],n[6]).length(),o=Xn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],ha.copy(this);let c=1/r,l=1/s,h=1/o;return ha.elements[0]*=c,ha.elements[1]*=c,ha.elements[2]*=c,ha.elements[4]*=l,ha.elements[5]*=l,ha.elements[6]*=l,ha.elements[8]*=h,ha.elements[9]*=h,ha.elements[10]*=h,t.setFromRotationMatrix(ha),a.x=r,a.y=s,a.z=o,this}makePerspective(e,t,a,n,r,s,o=2e3){let c=this.elements,l=2*r/(t-e),h=2*r/(a-n),d=(t+e)/(t-e),u=(a+n)/(a-n),p,A;if(o===_i)p=-(s+r)/(s-r),A=-2*s*r/(s-r);else{if(o!==_s)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-r),A=-s*r/(s-r)}return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,a,n,r,s,o=2e3){let c=this.elements,l=1/(t-e),h=1/(a-n),d=1/(s-r),u=(t+e)*l,p=(a+n)*h,A,v;if(o===_i)A=(s+r)*d,v=-2*d;else{if(o!==_s)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);A=r*d,v=-1*d}return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,a=e.elements;for(let n=0;n<16;n++)if(t[n]!==a[n])return!1;return!0}fromArray(e,t=0){for(let a=0;a<16;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){let a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e[t+9]=a[9],e[t+10]=a[10],e[t+11]=a[11],e[t+12]=a[12],e[t+13]=a[13],e[t+14]=a[14],e[t+15]=a[15],e}},Xn=new T,ha=new _e,vA=new T(0,0,0),_A=new T(1,1,1),qa=new T,Vr=new T,zt=new T,Zh=new _e,$h=new it,Zt=class i{constructor(e=0,t=0,a=0,n=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=a,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,a,n=this._order){return this._x=e,this._y=t,this._z=a,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,a=!0){let n=e.elements,r=n[0],s=n[4],o=n[8],c=n[1],l=n[5],h=n[9],d=n[2],u=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-mt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,a){return Zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zh,t,a)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $h.setFromEuler(this),this.setFromQuaternion($h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zt.DEFAULT_ORDER="XYZ";var Ms=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},xA=0,ed=new T,Jn=new it,Ca=new _e,Kr=new T,Ki=new T,EA=new T,MA=new it,td=new T(1,0,0),ad=new T(0,1,0),nd=new T(0,0,1),id={type:"added"},IA={type:"removed"},Yn={type:"childadded",child:null},Uo={type:"childremoved",child:null},ct=class i extends ka{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xA++}),this.uuid=Jt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new T,t=new Zt,a=new it,n=new T(1,1,1);t._onChange((function(){a.setFromEuler(t,!1)})),a._onChange((function(){t.setFromQuaternion(a,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new _e},normalMatrix:{value:new Se}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jn.setFromAxisAngle(e,t),this.quaternion.multiply(Jn),this}rotateOnWorldAxis(e,t){return Jn.setFromAxisAngle(e,t),this.quaternion.premultiply(Jn),this}rotateX(e){return this.rotateOnAxis(td,e)}rotateY(e){return this.rotateOnAxis(ad,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return ed.copy(e).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(td,e)}translateY(e){return this.translateOnAxis(ad,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ca.copy(this.matrixWorld).invert())}lookAt(e,t,a){e.isVector3?Kr.copy(e):Kr.set(e,t,a);let n=this.parent;this.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ca.lookAt(Ki,Kr,this.up):Ca.lookAt(Kr,Ki,this.up),this.quaternion.setFromRotationMatrix(Ca),n&&(Ca.extractRotation(n.matrixWorld),Jn.setFromRotationMatrix(Ca),this.quaternion.premultiply(Jn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),Yn.child=e,this.dispatchEvent(Yn),Yn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(IA),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ca.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ca.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ca),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),Yn.child=e,this.dispatchEvent(Yn),Yn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let a=0,n=this.children.length;a<n;a++){let r=this.children[a].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,a=[]){this[e]===t&&a.push(this);let n=this.children;for(let r=0,s=n.length;r<s;r++)n[r].getObjectsByProperty(e,t,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,e,EA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,MA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let a=0,n=t.length;a<n;a++)t[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let a=0,n=t.length;a<n;a++)t[a].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let a=0,n=t.length;a<n;a++)t[a].updateMatrixWorld(e)}updateWorldMatrix(e,t){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let r=0,s=n.length;r<s;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",a={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),d=s(e.shapes),u=s(e.skeletons),p=s(e.animations),A=s(e.nodes);o.length>0&&(a.geometries=o),c.length>0&&(a.materials=c),l.length>0&&(a.textures=l),h.length>0&&(a.images=h),d.length>0&&(a.shapes=d),u.length>0&&(a.skeletons=u),p.length>0&&(a.animations=p),A.length>0&&(a.nodes=A)}return a.object=n,a;function s(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let a=0;a<e.children.length;a++){let n=e.children[a];this.add(n.clone())}return this}};ct.DEFAULT_UP=new T(0,1,0),ct.DEFAULT_MATRIX_AUTO_UPDATE=!0,ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var da=new T,Sa=new T,Fo=new T,Ta=new T,Zn=new T,$n=new T,rd=new T,Oo=new T,Po=new T,Qo=new T,Go=new Ve,zo=new Ve,Ho=new Ve,Ya=class i{constructor(e=new T,t=new T,a=new T){this.a=e,this.b=t,this.c=a}static getNormal(e,t,a,n){n.subVectors(a,t),da.subVectors(e,t),n.cross(da);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,a,n,r){da.subVectors(n,t),Sa.subVectors(a,t),Fo.subVectors(e,t);let s=da.dot(da),o=da.dot(Sa),c=da.dot(Fo),l=Sa.dot(Sa),h=Sa.dot(Fo),d=s*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,A=(s*h-o*c)*u;return r.set(1-p-A,A,p)}static containsPoint(e,t,a,n){return this.getBarycoord(e,t,a,n,Ta)!==null&&Ta.x>=0&&Ta.y>=0&&Ta.x+Ta.y<=1}static getInterpolation(e,t,a,n,r,s,o,c){return this.getBarycoord(e,t,a,n,Ta)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ta.x),c.addScaledVector(s,Ta.y),c.addScaledVector(o,Ta.z),c)}static getInterpolatedAttribute(e,t,a,n,r,s){return Go.setScalar(0),zo.setScalar(0),Ho.setScalar(0),Go.fromBufferAttribute(e,t),zo.fromBufferAttribute(e,a),Ho.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(Go,r.x),s.addScaledVector(zo,r.y),s.addScaledVector(Ho,r.z),s}static isFrontFacing(e,t,a,n){return da.subVectors(a,t),Sa.subVectors(e,t),da.cross(Sa).dot(n)<0}set(e,t,a){return this.a.copy(e),this.b.copy(t),this.c.copy(a),this}setFromPointsAndIndices(e,t,a,n){return this.a.copy(e[t]),this.b.copy(e[a]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,a,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return da.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),.5*da.cross(Sa).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,a,n,r){return i.getInterpolation(e,this.a,this.b,this.c,t,a,n,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let a=this.a,n=this.b,r=this.c,s,o;Zn.subVectors(n,a),$n.subVectors(r,a),Oo.subVectors(e,a);let c=Zn.dot(Oo),l=$n.dot(Oo);if(c<=0&&l<=0)return t.copy(a);Po.subVectors(e,n);let h=Zn.dot(Po),d=$n.dot(Po);if(h>=0&&d<=h)return t.copy(n);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(a).addScaledVector(Zn,s);Qo.subVectors(e,r);let p=Zn.dot(Qo),A=$n.dot(Qo);if(A>=0&&p<=A)return t.copy(r);let v=p*l-c*A;if(v<=0&&l>=0&&A<=0)return o=l/(l-A),t.copy(a).addScaledVector($n,o);let f=h*A-p*d;if(f<=0&&d-h>=0&&p-A>=0)return rd.subVectors(r,n),o=(d-h)/(d-h+(p-A)),t.copy(n).addScaledVector(rd,o);let b=1/(f+v+u);return s=v*b,o=u*b,t.copy(a).addScaledVector(Zn,s).addScaledVector($n,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xa={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function jo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var ye=class{constructor(e,t,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,a)}set(e,t,a){if(t===void 0&&a===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,a,n=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=a,Qe.toWorkingColorSpace(this,n),this}setHSL(e,t,a,n=Qe.workingColorSpace){if(e=kc(e,1),t=mt(t,0,1),a=mt(a,0,1),t===0)this.r=this.g=this.b=a;else{let r=a<=.5?a*(1+t):a+t-a*t,s=2*a-r;this.r=jo(s,r,e+1/3),this.g=jo(s,r,e),this.b=jo(s,r,e-1/3)}return Qe.toWorkingColorSpace(this,n),this}setStyle(e,t=ht){function a(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return a(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return a(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return a(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let a=mu[e.toLowerCase()];return a!==void 0?this.setHex(a,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}copyLinearToSRGB(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return Qe.fromWorkingColorSpace(Rt.copy(this),e),65536*Math.round(mt(255*Rt.r,0,255))+256*Math.round(mt(255*Rt.g,0,255))+Math.round(mt(255*Rt.b,0,255))}getHexString(e=ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Rt.copy(this),t);let a=Rt.r,n=Rt.g,r=Rt.b,s=Math.max(a,n,r),o=Math.min(a,n,r),c,l,h=(o+s)/2;if(o===s)c=0,l=0;else{let d=s-o;switch(l=h<=.5?d/(s+o):d/(2-s-o),s){case a:c=(n-r)/d+(n<r?6:0);break;case n:c=(r-a)/d+2;break;case r:c=(a-n)/d+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=ht){Qe.fromWorkingColorSpace(Rt.copy(this),e);let t=Rt.r,a=Rt.g,n=Rt.b;return e!==ht?`color(${e} ${t.toFixed(3)} ${a.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*a)},${Math.round(255*n)})`}offsetHSL(e,t,a){return this.getHSL(Xa),this.setHSL(Xa.h+e,Xa.s+t,Xa.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,a){return this.r=e.r+(t.r-e.r)*a,this.g=e.g+(t.g-e.g)*a,this.b=e.b+(t.b-e.b)*a,this}lerpHSL(e,t){this.getHSL(Xa),e.getHSL(Wr);let a=ar(Xa.h,Wr.h,t),n=ar(Xa.s,Wr.s,t),r=ar(Xa.l,Wr.l,t);return this.setHSL(a,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,a=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*a+r[6]*n,this.g=r[1]*t+r[4]*a+r[7]*n,this.b=r[2]*t+r[5]*a+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new ye;ye.NAMES=mu;var wA=0,jt=class extends ka{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wA++}),this.uuid=Jt(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=dc,this.blendEquation=xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jn,this.stencilZFail=jn,this.stencilZPass=jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let a=e[t];if(a===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(a):n&&n.isVector3&&a&&a.isVector3?n.copy(a):this[t]=a:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let a={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(r){let s=[];for(let o in r){let c=r[o];delete c.metadata,s.push(c)}return s}if(a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(a.blending=this.blending),this.side!==0&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==hc&&(a.blendSrc=this.blendSrc),this.blendDst!==dc&&(a.blendDst=this.blendDst),this.blendEquation!==xn&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jn&&(a.stencilFail=this.stencilFail),this.stencilZFail!==jn&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==jn&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData),t){let r=n(e.textures),s=n(e.images);r.length>0&&(a.textures=r),s.length>0&&(a.images=s)}return a}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,a=null;if(t!==null){let n=t.length;a=new Array(n);for(let r=0;r!==n;++r)a[r]=t[r].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$t=class extends jt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tm=CA();function CA(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),a=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(a[c]=0,a[256|c]=32768,n[c]=24,n[256|c]=24):l<-14?(a[c]=1024>>-l-14,a[256|c]=1024>>-l-14|32768,n[c]=-l-1,n[256|c]=-l-1):l<=15?(a[c]=l+15<<10,a[256|c]=l+15<<10|32768,n[c]=13,n[256|c]=13):l<128?(a[c]=31744,a[256|c]=64512,n[c]=24,n[256|c]=24):(a[c]=31744,a[256|c]=64512,n[c]=13,n[256|c]=13)}let r=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:a,shiftTable:n,mantissaTable:r,exponentTable:s,offsetTable:o}}var At=new T,qr=new le,We=class{constructor(e,t,a=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=a,this.usage=Nc,this.updateRanges=[],this.gpuType=Ct,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,a){e*=this.itemSize,a*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[a+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,a=this.count;t<a;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,a=this.count;t<a;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,a=this.count;t<a;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,a=this.count;t<a;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,a=this.count;t<a;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let a=this.array[e*this.itemSize+t];return this.normalized&&(a=pa(a,this.array)),a}setComponent(e,t,a){return this.normalized&&(a=Je(a,this.array)),this.array[e*this.itemSize+t]=a,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pa(t,this.array)),t}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pa(t,this.array)),t}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pa(t,this.array)),t}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,a){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),a=Je(a,this.array)),this.array[e+0]=t,this.array[e+1]=a,this}setXYZ(e,t,a,n){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),a=Je(a,this.array),n=Je(n,this.array)),this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=n,this}setXYZW(e,t,a,n,r){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),a=Je(a,this.array),n=Je(n,this.array),r=Je(r,this.array)),this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nc&&(e.usage=this.usage),e}};var Is=class extends We{constructor(e,t,a){super(new Uint16Array(e),t,a)}};var ws=class extends We{constructor(e,t,a){super(new Uint32Array(e),t,a)}};var we=class extends We{constructor(e,t,a){super(new Float32Array(e),t,a)}},SA=0,Xt=new _e,Vo=new ct,ei=new T,Ht=new pt,Wi=new pt,xt=new T,qe=class i extends ka{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:SA++}),this.uuid=Jt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gu(e)?ws:Is)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,a=0){this.groups.push({start:e,count:t,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let r=new Se().getNormalMatrix(e);a.applyNormalMatrix(r),a.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xt.makeRotationFromQuaternion(e),this.applyMatrix4(Xt),this}rotateX(e){return Xt.makeRotationX(e),this.applyMatrix4(Xt),this}rotateY(e){return Xt.makeRotationY(e),this.applyMatrix4(Xt),this}rotateZ(e){return Xt.makeRotationZ(e),this.applyMatrix4(Xt),this}translate(e,t,a){return Xt.makeTranslation(e,t,a),this.applyMatrix4(Xt),this}scale(e,t,a){return Xt.makeScale(e,t,a),this.applyMatrix4(Xt),this}lookAt(e){return Vo.lookAt(e),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ei).negate(),this.translate(ei.x,ei.y,ei.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let a=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];a.push(s.x,s.y,s.z||0)}this.setAttribute("position",new we(a,3))}else{for(let a=0,n=t.count;a<n;a++){let r=e[a];t.setXYZ(a,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let a=0,n=t.length;a<n;a++){let r=t[a];Ht.setFromBufferAttribute(r),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Ht.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new T,1/0);if(e){let a=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let o=t[r];Wi.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Ht.min,Wi.min),Ht.expandByPoint(xt),xt.addVectors(Ht.max,Wi.max),Ht.expandByPoint(xt)):(Ht.expandByPoint(Wi.min),Ht.expandByPoint(Wi.max))}Ht.getCenter(a);let n=0;for(let r=0,s=e.count;r<s;r++)xt.fromBufferAttribute(e,r),n=Math.max(n,a.distanceToSquared(xt));if(t)for(let r=0,s=t.length;r<s;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)xt.fromBufferAttribute(o,l),c&&(ei.fromBufferAttribute(e,l),xt.add(ei)),n=Math.max(n,a.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let a=t.position,n=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*a.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let M=0;M<a.count;M++)o[M]=new T,c[M]=new T;let l=new T,h=new T,d=new T,u=new le,p=new le,A=new le,v=new T,f=new T;function b(M,I,R){l.fromBufferAttribute(a,M),h.fromBufferAttribute(a,I),d.fromBufferAttribute(a,R),u.fromBufferAttribute(r,M),p.fromBufferAttribute(r,I),A.fromBufferAttribute(r,R),h.sub(l),d.sub(l),p.sub(u),A.sub(u);let N=1/(p.x*A.y-A.x*p.y);isFinite(N)&&(v.copy(h).multiplyScalar(A.y).addScaledVector(d,-p.y).multiplyScalar(N),f.copy(d).multiplyScalar(p.x).addScaledVector(h,-A.x).multiplyScalar(N),o[M].add(v),o[I].add(v),o[R].add(v),c[M].add(f),c[I].add(f),c[R].add(f))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let M=0,I=g.length;M<I;++M){let R=g[M],N=R.start;for(let k=N,F=N+R.count;k<F;k+=3)b(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new T,m=new T,_=new T,x=new T;function E(M){_.fromBufferAttribute(n,M),x.copy(_);let I=o[M];y.copy(I),y.sub(_.multiplyScalar(_.dot(I))).normalize(),m.crossVectors(x,I);let R=m.dot(c[M])<0?-1:1;s.setXYZW(M,y.x,y.y,y.z,R)}for(let M=0,I=g.length;M<I;++M){let R=g[M],N=R.start;for(let k=N,F=N+R.count;k<F;k+=3)E(e.getX(k+0)),E(e.getX(k+1)),E(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new We(new Float32Array(3*t.count),3),this.setAttribute("normal",a);else for(let u=0,p=a.count;u<p;u++)a.setXYZ(u,0,0,0);let n=new T,r=new T,s=new T,o=new T,c=new T,l=new T,h=new T,d=new T;if(e)for(let u=0,p=e.count;u<p;u+=3){let A=e.getX(u+0),v=e.getX(u+1),f=e.getX(u+2);n.fromBufferAttribute(t,A),r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,f),h.subVectors(s,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(a,A),c.fromBufferAttribute(a,v),l.fromBufferAttribute(a,f),o.add(h),c.add(h),l.add(h),a.setXYZ(A,o.x,o.y,o.z),a.setXYZ(v,c.x,c.y,c.z),a.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)n.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,r),d.subVectors(n,r),h.cross(d),a.setXYZ(u+0,h.x,h.y,h.z),a.setXYZ(u+1,h.x,h.y,h.z),a.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,a=e.count;t<a;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,A=0;for(let v=0,f=c.length;v<f;v++){p=o.isInterleavedBufferAttribute?c[v]*o.data.stride+o.offset:c[v]*h;for(let b=0;b<h;b++)u[A++]=l[p++]}return new We(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,a=this.index.array,n=this.attributes;for(let o in n){let c=e(n[o],a);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=e(l[h],a);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let a=this.attributes;for(let c in a){let l=a[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(n[c]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let a=e.index;a!==null&&this.setIndex(a.clone(t));let n=e.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,h=s.length;l<h;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sd=new _e,mn=new Ei,Xr=new Pt,od=new T,Jr=new T,Yr=new T,Zr=new T,Ko=new T,$r=new T,cd=new T,es=new T,ut=class extends ct{constructor(e=new qe,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let a=e[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=a.length;n<r;n++){let s=a[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}getVertexPosition(e,t){let a=this.geometry,n=a.attributes.position,r=a.morphAttributes.position,s=a.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){$r.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Ko.fromBufferAttribute(d,e),s?$r.addScaledVector(Ko,h):$r.addScaledVector(Ko.sub(t),h))}t.add($r)}return t}raycast(e,t){let a=this.geometry,n=this.material,r=this.matrixWorld;if(n!==void 0){if(a.boundingSphere===null&&a.computeBoundingSphere(),Xr.copy(a.boundingSphere),Xr.applyMatrix4(r),mn.copy(e.ray).recast(e.near),Xr.containsPoint(mn.origin)===!1&&(mn.intersectSphere(Xr,od)===null||mn.origin.distanceToSquared(od)>(e.far-e.near)**2))return;sd.copy(r).invert(),mn.copy(e.ray).applyMatrix4(sd),a.boundingBox!==null&&mn.intersectsBox(a.boundingBox)===!1||this._computeIntersections(e,t,mn)}}_computeIntersections(e,t,a){let n,r=this.geometry,s=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(s))for(let A=0,v=u.length;A<v;A++){let f=u[A],b=s[f.materialIndex];for(let g=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));g<y;g+=3)n=ts(this,b,e,a,l,h,d,o.getX(g),o.getX(g+1),o.getX(g+2)),n&&(n.faceIndex=Math.floor(g/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let A=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);A<v;A+=3)n=ts(this,s,e,a,l,h,d,o.getX(A),o.getX(A+1),o.getX(A+2)),n&&(n.faceIndex=Math.floor(A/3),t.push(n));else if(c!==void 0)if(Array.isArray(s))for(let A=0,v=u.length;A<v;A++){let f=u[A],b=s[f.materialIndex];for(let g=Math.max(f.start,p.start),y=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));g<y;g+=3)n=ts(this,b,e,a,l,h,d,g,g+1,g+2),n&&(n.faceIndex=Math.floor(g/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let A=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);A<v;A+=3)n=ts(this,s,e,a,l,h,d,A,A+1,A+2),n&&(n.faceIndex=Math.floor(A/3),t.push(n))}};function ts(i,e,t,a,n,r,s,o,c,l){i.getVertexPosition(o,Jr),i.getVertexPosition(c,Yr),i.getVertexPosition(l,Zr);let h=(function(d,u,p,A,v,f,b,g){let y;if(y=u.side===1?A.intersectTriangle(b,f,v,!0,g):A.intersectTriangle(v,f,b,u.side===0,g),y===null)return null;es.copy(g),es.applyMatrix4(d.matrixWorld);let m=p.ray.origin.distanceTo(es);return m<p.near||m>p.far?null:{distance:m,point:es.clone(),object:d}})(i,e,t,a,Jr,Yr,Zr,cd);if(h){let d=new T;Ya.getBarycoord(cd,Jr,Yr,Zr,d),n&&(h.uv=Ya.getInterpolatedAttribute(n,o,c,l,d,new le)),r&&(h.uv1=Ya.getInterpolatedAttribute(r,o,c,l,d,new le)),s&&(h.normal=Ya.getInterpolatedAttribute(s,o,c,l,d,new T),h.normal.dot(a.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new T,materialIndex:0};Ya.getNormal(Jr,Yr,Zr,u.normal),h.face=u,h.barycoord=d}return h}var Mi=class i extends qe{constructor(e=1,t=1,a=1,n=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:a,widthSegments:n,heightSegments:r,depthSegments:s};let o=this;n=Math.floor(n),r=Math.floor(r),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=0,p=0;function A(v,f,b,g,y,m,_,x,E,M,I){let R=m/E,N=_/M,k=m/2,F=_/2,L=x/2,K=E+1,V=M+1,W=0,q=0,re=new T;for(let ne=0;ne<V;ne++){let Z=ne*N-F;for(let $=0;$<K;$++){let ie=$*R-k;re[v]=ie*g,re[f]=Z*y,re[b]=L,l.push(re.x,re.y,re.z),re[v]=0,re[f]=0,re[b]=x>0?1:-1,h.push(re.x,re.y,re.z),d.push($/E),d.push(1-ne/M),W+=1}}for(let ne=0;ne<M;ne++)for(let Z=0;Z<E;Z++){let $=u+Z+K*ne,ie=u+Z+K*(ne+1),se=u+(Z+1)+K*(ne+1),ce=u+(Z+1)+K*ne;c.push($,ie,ce),c.push(ie,se,ce),q+=6}o.addGroup(p,q,I),p+=q,u+=W}A("z","y","x",-1,-1,a,t,e,s,r,0),A("z","y","x",1,-1,a,t,-e,s,r,1),A("x","z","y",1,1,e,a,t,n,s,2),A("x","z","y",1,-1,e,a,-t,n,s,3),A("x","y","z",1,-1,e,t,a,n,r,4),A("x","y","z",-1,-1,e,t,-a,n,r,5),this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ii(i){let e={};for(let t in i){e[t]={};for(let a in i[t]){let n=i[t][a];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][a]=null):e[t][a]=n.clone():Array.isArray(n)?e[t][a]=n.slice():e[t][a]=n}}return e}function Ut(i){let e={};for(let t=0;t<i.length;t++){let a=Ii(i[t]);for(let n in a)e[n]=a[n]}return e}function bu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var TA={clone:Ii,merge:Ut},Vt=class extends jt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=(function(t){let a=[];for(let n=0;n<t.length;n++)a.push(t[n].clone());return a})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let a={};for(let n in this.extensions)this.extensions[n]===!0&&(a[n]=!0);return Object.keys(a).length>0&&(t.extensions=a),t}},mr=class extends ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=_i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ja=new T,ld=new le,hd=new le,bt=class extends mr{constructor(e=50,t=1,a=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*xi*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*di*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*xi*Math.atan(Math.tan(.5*di*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,a){Ja.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ja.x,Ja.y).multiplyScalar(-e/Ja.z),Ja.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Ja.x,Ja.y).multiplyScalar(-e/Ja.z)}getViewSize(e,t){return this.getViewBounds(e,ld,hd),t.subVectors(hd,ld)}setViewOffset(e,t,a,n,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=n,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*di*this.fov)/this.zoom,a=2*t,n=this.aspect*a,r=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;r+=s.offsetX*n/c,t-=s.offsetY*a/l,n*=s.width/c,a*=s.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-a,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ti=-90,Uc=class extends ct{constructor(e,t,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new bt(ti,1,e,t);n.layers=this.layers,this.add(n);let r=new bt(ti,1,e,t);r.layers=this.layers,this.add(r);let s=new bt(ti,1,e,t);s.layers=this.layers,this.add(s);let o=new bt(ti,1,e,t);o.layers=this.layers,this.add(o);let c=new bt(ti,1,e,t);c.layers=this.layers,this.add(c);let l=new bt(ti,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[a,n,r,s,o,c]=t;for(let l of t)this.remove(l);if(e===_i)a.up.set(0,1,0),a.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==_s)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);a.up.set(0,-1,0),a.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:a,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;let v=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,e.setRenderTarget(a,0,n),e.render(t,r),e.setRenderTarget(a,1,n),e.render(t,s),e.setRenderTarget(a,2,n),e.render(t,o),e.setRenderTarget(a,3,n),e.render(t,c),e.setRenderTarget(a,4,n),e.render(t,l),a.texture.generateMipmaps=v,e.setRenderTarget(a,5,n),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=A,a.texture.needsPMREMUpdate=!0}},Cs=class extends yt{constructor(e,t,a,n,r,s,o,c,l,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Mn,a,n,r,s,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fc=class extends Da{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let a={width:e,height:e,depth:1},n=[a,a,a,a,a,a];this.texture=new Cs(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Mi(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:Ii(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let s=new ut(n,r),o=t.minFilter;return t.minFilter===Aa&&(t.minFilter=Nt),new Uc(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,a,n){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,a,n);e.setRenderTarget(r)}},Wo=new T,BA=new T,RA=new Se,ua=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,a,n){return this.normal.set(e,t,a),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,a){let n=Wo.subVectors(a,t).cross(BA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let a=e.delta(Wo),n=this.normal.dot(a);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return t<0&&a>0||a<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let a=t||RA.getNormalMatrix(e),n=this.coplanarPoint(Wo).applyMatrix4(e),r=this.normal.applyMatrix3(a).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bn=new Pt,as=new T,wi=class{constructor(e=new ua,t=new ua,a=new ua,n=new ua,r=new ua,s=new ua){this.planes=[e,t,a,n,r,s]}set(e,t,a,n,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(a),o[3].copy(n),o[4].copy(r),o[5].copy(s),this}copy(e){let t=this.planes;for(let a=0;a<6;a++)t[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,t=2e3){let a=this.planes,n=e.elements,r=n[0],s=n[1],o=n[2],c=n[3],l=n[4],h=n[5],d=n[6],u=n[7],p=n[8],A=n[9],v=n[10],f=n[11],b=n[12],g=n[13],y=n[14],m=n[15];if(a[0].setComponents(c-r,u-l,f-p,m-b).normalize(),a[1].setComponents(c+r,u+l,f+p,m+b).normalize(),a[2].setComponents(c+s,u+h,f+A,m+g).normalize(),a[3].setComponents(c-s,u-h,f-A,m-g).normalize(),a[4].setComponents(c-o,u-d,f-v,m-y).normalize(),t===_i)a[5].setComponents(c+o,u+d,f+v,m+y).normalize();else{if(t!==_s)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);a[5].setComponents(o,d,v,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bn)}intersectsSprite(e){return bn.center.set(0,0,0),bn.radius=.7071067811865476,bn.applyMatrix4(e.matrixWorld),this.intersectsSphere(bn)}intersectsSphere(e){let t=this.planes,a=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(a)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let a=0;a<6;a++){let n=t[a];if(as.x=n.normal.x>0?e.max.x:e.min.x,as.y=n.normal.y>0?e.max.y:e.min.y,as.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(as)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let a=0;a<6;a++)if(t[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yu(){let i=null,e=!1,t=null,a=null;function n(r,s){t(r,s),a=i.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(a=i.requestAnimationFrame(n),e=!0)},stop:function(){i.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function NA(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let a=e.get(t);a&&(i.deleteBuffer(a.buffer),e.delete(t))},update:function(t,a){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(r,s){let o=r.array,c=r.usage,l=o.byteLength,h=i.createBuffer(),d;if(i.bindBuffer(s,h),i.bufferData(s,o,c),r.onUploadCallback(),o instanceof Float32Array)d=i.FLOAT;else if(o instanceof Uint16Array)d=r.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=i.SHORT;else if(o instanceof Uint32Array)d=i.UNSIGNED_INT;else if(o instanceof Int32Array)d=i.INT;else if(o instanceof Int8Array)d=i.BYTE;else if(o instanceof Uint8Array)d=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=i.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:l}})(t,a));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,s,o){let c=s.array,l=s.updateRanges;if(i.bindBuffer(o,r),l.length===0)i.bufferSubData(o,0,c);else{l.sort(((d,u)=>d.start-u.start));let h=0;for(let d=1;d<l.length;d++){let u=l[h],p=l[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,l[h]=p)}l.length=h+1;for(let d=0,u=l.length;d<u;d++){let p=l[d];i.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(n.buffer,t,a),n.version=t.version}}}}var br=class i extends qe{constructor(e=1,t=1,a=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:a,heightSegments:n};let r=e/2,s=t/2,o=Math.floor(a),c=Math.floor(n),l=o+1,h=c+1,d=e/o,u=t/c,p=[],A=[],v=[],f=[];for(let b=0;b<h;b++){let g=b*u-s;for(let y=0;y<l;y++){let m=y*d-r;A.push(m,-g,0),v.push(0,0,1),f.push(y/o),f.push(1-b/c)}}for(let b=0;b<c;b++)for(let g=0;g<o;g++){let y=g+l*b,m=g+l*(b+1),_=g+1+l*(b+1),x=g+1+l*b;p.push(y,m,x),p.push(m,_,x)}this.setIndex(p),this.setAttribute("position",new we(A,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Re={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,lights_fragment_begin:`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
	#include <morphinstance_vertex>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,distanceRGBA_frag:`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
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
	#include <morphinstance_vertex>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,meshlambert_vert:`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,meshlambert_frag:`#define LAMBERT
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,meshmatcap_frag:`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,meshnormal_vert:`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,meshnormal_frag:`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,meshphong_frag:`#define PHONG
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,meshtoon_vert:`#define TOON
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
	#include <morphinstance_vertex>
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
}`,meshtoon_frag:`#define TOON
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,points_vert:`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,points_frag:`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,sprite_frag:`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`},ue={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},ba={basic:{uniforms:Ut([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:Ut([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ye(0)}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:Ut([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:Ut([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:Ut([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ye(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:Ut([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:Ut([ue.points,ue.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:Ut([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:Ut([ue.common,ue.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:Ut([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:Ut([ue.sprite,ue.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distanceRGBA:{uniforms:Ut([ue.common,ue.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distanceRGBA_vert,fragmentShader:Re.distanceRGBA_frag},shadow:{uniforms:Ut([ue.lights,ue.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};ba.physical={uniforms:Ut([ba.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var ns={r:0,b:0,g:0},yn=new Zt,kA=new _e;function DA(i,e,t,a,n,r,s){let o=new ye(0),c,l,h=r===!0?0:1,d=null,u=0,p=null;function A(f){let b=f.isScene===!0?f.background:null;return b&&b.isTexture&&(b=(f.backgroundBlurriness>0?t:e).get(b)),b}function v(f,b){f.getRGB(ns,bu(i)),a.buffers.color.setClear(ns.r,ns.g,ns.b,b,s)}return{getClearColor:function(){return o},setClearColor:function(f,b=1){o.set(f),h=b,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){let b=!1,g=A(f);g===null?v(o,h):g&&g.isColor&&(v(g,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?a.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,s),(i.autoClear||b)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(f,b){let g=A(b);g&&(g.isCubeTexture||g.mapping===eo)?(l===void 0&&(l=new ut(new Mi(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:Ii(ba.backgroundCube.uniforms),vertexShader:ba.backgroundCube.vertexShader,fragmentShader:ba.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,m,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),yn.copy(b.backgroundRotation),yn.x*=-1,yn.y*=-1,yn.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(yn.y*=-1,yn.z*=-1),l.material.uniforms.envMap.value=g,l.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(kA.makeRotationFromEuler(yn)),l.material.toneMapped=Qe.getTransfer(g.colorSpace)!==Xe,d===g&&u===g.version&&p===i.toneMapping||(l.material.needsUpdate=!0,d=g,u=g.version,p=i.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new ut(new br(2,2),new Vt({name:"BackgroundMaterial",uniforms:Ii(ba.background.uniforms),vertexShader:ba.background.vertexShader,fragmentShader:ba.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(g.colorSpace)!==Xe,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),d===g&&u===g.version&&p===i.toneMapping||(c.material.needsUpdate=!0,d=g,u=g.version,p=i.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))}}}function LA(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),a={},n=l(null),r=n,s=!1;function o(b){return i.bindVertexArray(b)}function c(b){return i.deleteVertexArray(b)}function l(b){let g=[],y=[],m=[];for(let _=0;_<t;_++)g[_]=0,y[_]=0,m[_]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:y,attributeDivisors:m,object:b,attributes:{},index:null}}function h(){let b=r.newAttributes;for(let g=0,y=b.length;g<y;g++)b[g]=0}function d(b){u(b,0)}function u(b,g){let y=r.newAttributes,m=r.enabledAttributes,_=r.attributeDivisors;y[b]=1,m[b]===0&&(i.enableVertexAttribArray(b),m[b]=1),_[b]!==g&&(i.vertexAttribDivisor(b,g),_[b]=g)}function p(){let b=r.newAttributes,g=r.enabledAttributes;for(let y=0,m=g.length;y<m;y++)g[y]!==b[y]&&(i.disableVertexAttribArray(y),g[y]=0)}function A(b,g,y,m,_,x,E){E===!0?i.vertexAttribIPointer(b,g,y,_,x):i.vertexAttribPointer(b,g,y,m,_,x)}function v(){f(),s=!0,r!==n&&(r=n,o(r.object))}function f(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(b,g,y,m,_){let x=!1,E=(function(M,I,R){let N=R.wireframe===!0,k=a[M.id];k===void 0&&(k={},a[M.id]=k);let F=k[I.id];F===void 0&&(F={},k[I.id]=F);let L=F[N];return L===void 0&&(L=l(i.createVertexArray()),F[N]=L),L})(m,y,g);r!==E&&(r=E,o(r.object)),x=(function(M,I,R,N){let k=r.attributes,F=I.attributes,L=0,K=R.getAttributes();for(let V in K)if(K[V].location>=0){let W=k[V],q=F[V];if(q===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),W===void 0||W.attribute!==q||q&&W.data!==q.data)return!0;L++}return r.attributesNum!==L||r.index!==N})(b,m,y,_),x&&(function(M,I,R,N){let k={},F=I.attributes,L=0,K=R.getAttributes();for(let V in K)if(K[V].location>=0){let W=F[V];W===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(W=M.instanceColor));let q={};q.attribute=W,W&&W.data&&(q.data=W.data),k[V]=q,L++}r.attributes=k,r.attributesNum=L,r.index=N})(b,m,y,_),_!==null&&e.update(_,i.ELEMENT_ARRAY_BUFFER),(x||s)&&(s=!1,(function(M,I,R,N){h();let k=N.attributes,F=R.getAttributes(),L=I.defaultAttributeValues;for(let K in F){let V=F[K];if(V.location>=0){let W=k[K];if(W===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){let q=W.normalized,re=W.itemSize,ne=e.get(W);if(ne===void 0)continue;let Z=ne.buffer,$=ne.type,ie=ne.bytesPerElement,se=$===i.INT||$===i.UNSIGNED_INT||W.gpuType===Dl;if(W.isInterleavedBufferAttribute){let ce=W.data,S=ce.stride,w=W.offset;if(ce.isInstancedInterleavedBuffer){for(let G=0;G<V.locationSize;G++)u(V.location+G,ce.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let G=0;G<V.locationSize;G++)d(V.location+G);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let G=0;G<V.locationSize;G++)A(V.location+G,re/V.locationSize,$,q,S*ie,(w+re/V.locationSize*G)*ie,se)}else{if(W.isInstancedBufferAttribute){for(let ce=0;ce<V.locationSize;ce++)u(V.location+ce,W.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ce=0;ce<V.locationSize;ce++)d(V.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ce=0;ce<V.locationSize;ce++)A(V.location+ce,re/V.locationSize,$,q,re*ie,re/V.locationSize*ce*ie,se)}}else if(L!==void 0){let q=L[K];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(V.location,q);break;case 3:i.vertexAttrib3fv(V.location,q);break;case 4:i.vertexAttrib4fv(V.location,q);break;default:i.vertexAttrib1fv(V.location,q)}}}}p()})(b,g,y,m),_!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(_).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let b in a){let g=a[b];for(let y in g){let m=g[y];for(let _ in m)c(m[_].object),delete m[_];delete g[y]}delete a[b]}},releaseStatesOfGeometry:function(b){if(a[b.id]===void 0)return;let g=a[b.id];for(let y in g){let m=g[y];for(let _ in m)c(m[_].object),delete m[_];delete g[y]}delete a[b.id]},releaseStatesOfProgram:function(b){for(let g in a){let y=a[g];if(y[b.id]===void 0)continue;let m=y[b.id];for(let _ in m)c(m[_].object),delete m[_];delete y[b.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function UA(i,e,t){let a;function n(r,s,o){o!==0&&(i.drawArraysInstanced(a,r,s,o),t.update(s,a,o))}this.setMode=function(r){a=r},this.render=function(r,s){i.drawArrays(a,r,s),t.update(s,a,1)},this.renderInstances=n,this.renderMultiDraw=function(r,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,r,0,s,0,o);let c=0;for(let l=0;l<o;l++)c+=s[l];t.update(c,a,1)},this.renderMultiDrawInstances=function(r,s,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<r.length;h++)n(r[h],s[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(a,r,0,s,0,c,0,o);let h=0;for(let d=0;d<o;d++)h+=s[d]*c[d];t.update(h,a,1)}}}function FA(i,e,t,a){let n;function r(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=r(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let c=t.logarithmicDepthBuffer===!0,l=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:r,textureFormatReadable:function(u){return u===Et||a.convert(u)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===ta&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Mt&&a.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==Ct&&!p)},precision:s,logarithmicDepthBuffer:c,reverseDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function OA(i){let e=this,t=null,a=0,n=!1,r=!1,s=new ua,o=new Se,c={value:null,needsUpdate:!1};function l(h,d,u,p){let A=h!==null?h.length:0,v=null;if(A!==0){if(v=c.value,p!==!0||v===null){let f=u+4*A,b=d.matrixWorldInverse;o.getNormalMatrix(b),(v===null||v.length<f)&&(v=new Float32Array(f));for(let g=0,y=u;g!==A;++g,y+=4)s.copy(h[g]).applyMatrix4(b,o),s.normal.toArray(v,y),v[y+3]=s.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||a!==0||n;return n=d,a=h.length,u},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=l(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,A=h.clipIntersection,v=h.clipShadows,f=i.get(h);if(!n||p===null||p.length===0||r&&!v)r?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0})();else{let b=r?0:a,g=4*b,y=f.clippingState||null;c.value=y,y=l(p,d,g,u);for(let m=0;m!==g;++m)y[m]=t[m];f.clippingState=y,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=b}}}function PA(i){let e=new WeakMap;function t(n,r){return r===uc?n.mapping=Mn:r===pc&&(n.mapping=Ai),n}function a(n){let r=n.target;r.removeEventListener("dispose",a);let s=e.get(r);s!==void 0&&(e.delete(r),s.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping;if(r===uc||r===pc){if(e.has(n))return t(e.get(n).texture,n.mapping);{let s=n.image;if(s&&s.height>0){let o=new Fc(s.height);return o.fromEquirectangularTexture(i,n),e.set(n,o),n.addEventListener("dispose",a),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var Ci=class extends mr{constructor(e=-1,t=1,a=1,n=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=a,this.bottom=n,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,a,n,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=n,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=a-e,s=a+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dd=[.125,.215,.35,.446,.526,.582],qi=20,qo=new Ci,ud=new ye,Xo=null,Jo=0,Yo=0,Zo=!1,_n=(1+Math.sqrt(5))/2,ai=1/_n,pd=[new T(-_n,ai,0),new T(_n,ai,0),new T(-ai,0,_n),new T(ai,0,_n),new T(0,_n,-ai),new T(0,_n,ai),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],Ss=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,a=.1,n=100){Xo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Yo=this._renderer.getActiveMipmapLevel(),Zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,a,n,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xo,Jo,Yo),this._renderer.xr.enabled=Zo,e.scissorTest=!1,is(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mn||e.mapping===Ai?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Yo=this._renderer.getActiveMipmapLevel(),Zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let a=t||this._allocateTargets();return this._textureToCubeUV(e,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,a={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:ta,format:Et,colorSpace:It,depthBuffer:!1},n=Ad(e,t,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ad(e,t,a);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],c=[],l=[],h=s,d=s-4+1+dd.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);c.push(p);let A=1/p;u>s-4?A=dd[u-s+4-1]:u===0&&(A=0),l.push(A);let v=1/(p-2),f=-v,b=1+v,g=[f,f,b,f,b,b,f,f,b,b,f,b],y=6,m=6,_=3,x=2,E=1,M=new Float32Array(_*m*y),I=new Float32Array(x*m*y),R=new Float32Array(E*m*y);for(let k=0;k<y;k++){let F=k%3*2/3-1,L=k>2?0:-1,K=[F,L,0,F+2/3,L,0,F+2/3,L+1,0,F,L,0,F+2/3,L+1,0,F,L+1,0];M.set(K,_*m*k),I.set(g,x*m*k);let V=[k,k,k,k,k,k];R.set(V,E*m*k)}let N=new qe;N.setAttribute("position",new We(M,_)),N.setAttribute("uv",new We(I,x)),N.setAttribute("faceIndex",new We(R,E)),o.push(N),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(r)),this._blurMaterial=(function(s,o,c){let l=new Float32Array(qi),h=new T(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return n}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,qo)}_sceneToCubeUV(e,t,a,n){let r=new bt(90,1,t,a),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,h=c.toneMapping;c.getClearColor(ud),c.toneMapping=0,c.autoClear=!1;let d=new $t({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new ut(new Mi,d),p=!1,A=e.background;A?A.isColor&&(d.color.copy(A),e.background=null,p=!0):(d.color.copy(ud),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(r.up.set(0,s[v],0),r.lookAt(o[v],0,0)):f===1?(r.up.set(0,0,s[v]),r.lookAt(0,o[v],0)):(r.up.set(0,s[v],0),r.lookAt(0,0,o[v]));let b=this._cubeSize;is(n,f*b,v>2?b:0,b,b),c.setRenderTarget(n),p&&c.render(u,r),c.render(e,r)}u.geometry.dispose(),u.material.dispose(),c.toneMapping=h,c.autoClear=l,e.background=A}_textureToCubeUV(e,t){let a=this._renderer,n=e.mapping===Mn||e.mapping===Ai;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fd());let r=n?this._cubemapMaterial:this._equirectMaterial,s=new ut(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;is(t,0,0,3*o,2*o),a.setRenderTarget(t),a.render(s,qo)}_applyPMREM(e){let t=this._renderer,a=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=pd[(n-r-1)%pd.length];this._blur(e,r-1,r,s,o)}t.autoClear=a}_blur(e,t,a,n,r){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,a,n,"latitudinal",r),this._halfBlur(s,e,a,a,n,"longitudinal",r)}_halfBlur(e,t,a,n,r,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new ut(this._lodPlanes[n],l),d=l.uniforms,u=this._sizeLods[a]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/39,A=r/p,v=isFinite(r)?1+Math.floor(3*A):qi;v>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],b=0;for(let m=0;m<qi;++m){let _=m/A,x=Math.exp(-_*_/2);f.push(x),m===0?b+=x:m<v&&(b+=2*x)}for(let m=0;m<f.length;m++)f[m]=f[m]/b;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=f,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:g}=this;d.dTheta.value=p,d.mipInt.value=g-a;let y=this._sizeLods[n];is(t,3*y*(n>g-4?n-g+4:0),4*(this._cubeSize-y),3*y,2*y),c.setRenderTarget(t),c.render(h,qo)}};function Ad(i,e,t){let a=new Da(i,e,t);return a.texture.mapping=eo,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function is(i,e,t,a,n){i.viewport.set(e,t,a,n),i.scissor.set(e,t,a,n)}function fd(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function gd(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ql(){return`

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
	`}function QA(i){let e=new WeakMap,t=null;function a(n){let r=n.target;r.removeEventListener("dispose",a);let s=e.get(r);s!==void 0&&(e.delete(r),s.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping,s=r===uc||r===pc,o=r===Mn||r===Ai;if(s||o){let c=e.get(n),l=c!==void 0?c.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==l)return t===null&&(t=new Ss(i)),c=s?t.fromEquirectangular(n,c):t.fromCubemap(n,c),c.texture.pmremVersion=n.pmremVersion,e.set(n,c),c.texture;if(c!==void 0)return c.texture;{let h=n.image;return s&&h&&h.height>0||o&&h&&(function(d){let u=0,p=6;for(let A=0;A<p;A++)d[A]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new Ss(i)),c=s?t.fromEquirectangular(n):t.fromCubemap(n),c.texture.pmremVersion=n.pmremVersion,e.set(n,c),n.addEventListener("dispose",a),c.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function GA(i){let e={};function t(a){if(e[a]!==void 0)return e[a];let n;switch(a){case"WEBGL_depth_texture":n=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=i.getExtension(a)}return e[a]=n,n}return{has:function(a){return t(a)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(a){let n=t(a);return n===null&&er("THREE.WebGLRenderer: "+a+" extension not supported."),n}}}function zA(i,e,t,a){let n={},r=new WeakMap;function s(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let d in l.attributes)e.remove(l.attributes[d]);for(let d in l.morphAttributes){let u=l.morphAttributes[d];for(let p=0,A=u.length;p<A;p++)e.remove(u[p])}l.removeEventListener("dispose",s),delete n[l.id];let h=r.get(l);h&&(e.remove(h),r.delete(l)),a.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,d=c.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let f=0,b=v.length;f<b;f+=3){let g=v[f+0],y=v[f+1],m=v[f+2];l.push(g,y,y,m,m,g)}}else{if(d===void 0)return;{let v=d.array;u=d.version;for(let f=0,b=v.length/3-1;f<b;f+=3){let g=f+0,y=f+1,m=f+2;l.push(g,y,y,m,m,g)}}}let p=new(gu(l)?ws:Is)(l,1);p.version=u;let A=r.get(c);A&&e.remove(A),r.set(c,p)}return{get:function(c,l){return n[l.id]===!0||(l.addEventListener("dispose",s),n[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let d in l)e.update(l[d],i.ARRAY_BUFFER);let h=c.morphAttributes;for(let d in h){let u=h[d];for(let p=0,A=u.length;p<A;p++)e.update(u[p],i.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let l=r.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return r.get(c)}}}function HA(i,e,t){let a,n,r;function s(o,c,l){l!==0&&(i.drawElementsInstanced(a,c,n,o*r,l),t.update(c,a,l))}this.setMode=function(o){a=o},this.setIndex=function(o){n=o.type,r=o.bytesPerElement},this.render=function(o,c){i.drawElements(a,c,n,o*r),t.update(c,a,1)},this.renderInstances=s,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,c,0,n,o,0,l);let h=0;for(let d=0;d<l;d++)h+=c[d];t.update(h,a,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)s(o[u]/r,c[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(a,c,0,n,o,0,h,0,l);let u=0;for(let p=0;p<l;p++)u+=c[p]*h[p];t.update(u,a,1)}}}function jA(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,a,n){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=n*(t/3);break;case i.LINES:e.lines+=n*(t/2);break;case i.LINE_STRIP:e.lines+=n*(t-1);break;case i.LINE_LOOP:e.lines+=n*t;break;case i.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a)}}}}function VA(i,e,t){let a=new WeakMap,n=new Ve;return{update:function(r,s,o){let c=r.morphTargetInfluences,l=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=l!==void 0?l.length:0,d=a.get(s);if(d===void 0||d.count!==h){let M=function(){x.dispose(),a.delete(s),s.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let u=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,A=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],b=s.morphAttributes.color||[],g=0;u===!0&&(g=1),p===!0&&(g=2),A===!0&&(g=3);let y=s.attributes.position.count*g,m=1;y>e.maxTextureSize&&(m=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let _=new Float32Array(y*m*4*h),x=new Es(_,y,m,h);x.type=Ct,x.needsUpdate=!0;let E=4*g;for(let I=0;I<h;I++){let R=v[I],N=f[I],k=b[I],F=y*m*4*I;for(let L=0;L<R.count;L++){let K=L*E;u===!0&&(n.fromBufferAttribute(R,L),_[F+K+0]=n.x,_[F+K+1]=n.y,_[F+K+2]=n.z,_[F+K+3]=0),p===!0&&(n.fromBufferAttribute(N,L),_[F+K+4]=n.x,_[F+K+5]=n.y,_[F+K+6]=n.z,_[F+K+7]=0),A===!0&&(n.fromBufferAttribute(k,L),_[F+K+8]=n.x,_[F+K+9]=n.y,_[F+K+10]=n.z,_[F+K+11]=k.itemSize===4?n.w:1)}}d={count:h,texture:x,size:new le(y,m)},a.set(s,d),s.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let u=0;for(let A=0;A<c.length;A++)u+=c[A];let p=s.morphTargetsRelative?1:1-u;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}}}function KA(i,e,t,a){let n=new WeakMap;function r(s){let o=s.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=a.render.frame,c=s.geometry,l=e.get(s,c);if(n.get(l)!==o&&(e.update(l),n.set(l,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",r)===!1&&s.addEventListener("dispose",r),n.get(s)!==o&&(t.update(s.instanceMatrix,i.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,i.ARRAY_BUFFER),n.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return l},dispose:function(){n=new WeakMap}}}var Ts=class extends yt{constructor(e,t,a,n,r,s,o,c,l,h=1026){if(h!==cr&&h!==gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");a===void 0&&h===cr&&(a=wn),a===void 0&&h===gi&&(a=fi),super(null,n,r,s,o,c,h,a,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ot,this.minFilter=c!==void 0?c:Ot,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vu=new yt,md=new Ts(1,1),_u=new Es,xu=new gr,Eu=new Cs,bd=[],yd=[],vd=new Float32Array(16),_d=new Float32Array(9),xd=new Float32Array(4);function Di(i,e,t){let a=i[0];if(a<=0||a>0)return i;let n=e*t,r=bd[n];if(r===void 0&&(r=new Float32Array(n),bd[n]=r),e!==0){a.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(r,o)}return r}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,a=i.length;t<a;t++)if(i[t]!==e[t])return!1;return!0}function _t(i,e){for(let t=0,a=e.length;t<a;t++)i[t]=e[t]}function no(i,e){let t=yd[e];t===void 0&&(t=new Int32Array(e),yd[e]=t);for(let a=0;a!==e;++a)t[a]=i.allocateTextureUnit();return t}function WA(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qA(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),_t(t,e)}}function XA(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),_t(t,e)}}function JA(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),_t(t,e)}}function YA(i,e){let t=this.cache,a=e.elements;if(a===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_t(t,e)}else{if(vt(t,a))return;xd.set(a),i.uniformMatrix2fv(this.addr,!1,xd),_t(t,a)}}function ZA(i,e){let t=this.cache,a=e.elements;if(a===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_t(t,e)}else{if(vt(t,a))return;_d.set(a),i.uniformMatrix3fv(this.addr,!1,_d),_t(t,a)}}function $A(i,e){let t=this.cache,a=e.elements;if(a===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_t(t,e)}else{if(vt(t,a))return;vd.set(a),i.uniformMatrix4fv(this.addr,!1,vd),_t(t,a)}}function ef(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),_t(t,e)}}function af(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),_t(t,e)}}function nf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),_t(t,e)}}function rf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),_t(t,e)}}function of(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),_t(t,e)}}function cf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),_t(t,e)}}function lf(i,e,t){let a=this.cache,n=t.allocateTextureUnit(),r;a[0]!==n&&(i.uniform1i(this.addr,n),a[0]=n),this.type===i.SAMPLER_2D_SHADOW?(md.compareFunction=515,r=md):r=vu,t.setTexture2D(e||r,n)}function hf(i,e,t){let a=this.cache,n=t.allocateTextureUnit();a[0]!==n&&(i.uniform1i(this.addr,n),a[0]=n),t.setTexture3D(e||xu,n)}function df(i,e,t){let a=this.cache,n=t.allocateTextureUnit();a[0]!==n&&(i.uniform1i(this.addr,n),a[0]=n),t.setTextureCube(e||Eu,n)}function uf(i,e,t){let a=this.cache,n=t.allocateTextureUnit();a[0]!==n&&(i.uniform1i(this.addr,n),a[0]=n),t.setTexture2DArray(e||_u,n)}function pf(i,e){i.uniform1fv(this.addr,e)}function Af(i,e){let t=Di(e,this.size,2);i.uniform2fv(this.addr,t)}function ff(i,e){let t=Di(e,this.size,3);i.uniform3fv(this.addr,t)}function gf(i,e){let t=Di(e,this.size,4);i.uniform4fv(this.addr,t)}function mf(i,e){let t=Di(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bf(i,e){let t=Di(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yf(i,e){let t=Di(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vf(i,e){i.uniform1iv(this.addr,e)}function _f(i,e){i.uniform2iv(this.addr,e)}function xf(i,e){i.uniform3iv(this.addr,e)}function Ef(i,e){i.uniform4iv(this.addr,e)}function Mf(i,e){i.uniform1uiv(this.addr,e)}function If(i,e){i.uniform2uiv(this.addr,e)}function wf(i,e){i.uniform3uiv(this.addr,e)}function Cf(i,e){i.uniform4uiv(this.addr,e)}function Sf(i,e,t){let a=this.cache,n=e.length,r=no(t,n);vt(a,r)||(i.uniform1iv(this.addr,r),_t(a,r));for(let s=0;s!==n;++s)t.setTexture2D(e[s]||vu,r[s])}function Tf(i,e,t){let a=this.cache,n=e.length,r=no(t,n);vt(a,r)||(i.uniform1iv(this.addr,r),_t(a,r));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||xu,r[s])}function Bf(i,e,t){let a=this.cache,n=e.length,r=no(t,n);vt(a,r)||(i.uniform1iv(this.addr,r),_t(a,r));for(let s=0;s!==n;++s)t.setTextureCube(e[s]||Eu,r[s])}function Rf(i,e,t){let a=this.cache,n=e.length,r=no(t,n);vt(a,r)||(i.uniform1iv(this.addr,r),_t(a,r));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||_u,r[s])}var Oc=class{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return WA;case 35664:return qA;case 35665:return XA;case 35666:return JA;case 35674:return YA;case 35675:return ZA;case 35676:return $A;case 5124:case 35670:return ef;case 35667:case 35671:return tf;case 35668:case 35672:return af;case 35669:case 35673:return nf;case 5125:return rf;case 36294:return sf;case 36295:return of;case 36296:return cf;case 35678:case 36198:case 36298:case 36306:case 35682:return lf;case 35679:case 36299:case 36307:return hf;case 35680:case 36300:case 36308:case 36293:return df;case 36289:case 36303:case 36311:case 36292:return uf}})(t.type)}},Pc=class{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return pf;case 35664:return Af;case 35665:return ff;case 35666:return gf;case 35674:return mf;case 35675:return bf;case 35676:return yf;case 5124:case 35670:return vf;case 35667:case 35671:return _f;case 35668:case 35672:return xf;case 35669:case 35673:return Ef;case 5125:return Mf;case 36294:return If;case 36295:return wf;case 36296:return Cf;case 35678:case 36198:case 36298:case 36306:case 35682:return Sf;case 35679:case 36299:case 36307:return Tf;case 35680:case 36300:case 36308:case 36293:return Bf;case 36289:case 36303:case 36311:case 36292:return Rf}})(t.type)}},Qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,a){let n=this.seq;for(let r=0,s=n.length;r!==s;++r){let o=n[r];o.setValue(e,t[o.id],a)}}},$o=/(\w+)(\])?(\[|\.)?/g;function Ed(i,e){i.seq.push(e),i.map[e.id]=e}function Nf(i,e,t){let a=i.name,n=a.length;for($o.lastIndex=0;;){let r=$o.exec(a),s=$o.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o|=0),l===void 0||l==="["&&s+2===n){Ed(t,l===void 0?new Oc(o,i,e):new Pc(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new Qc(o),Ed(t,h)),t=h}}}var pi=class{constructor(e,t){this.seq=[],this.map={};let a=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<a;++n){let r=e.getActiveUniform(t,n);Nf(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,a,n){let r=this.map[t];r!==void 0&&r.setValue(e,a,n)}setOptional(e,t,a){let n=t[a];n!==void 0&&this.setValue(e,a,n)}static upload(e,t,a,n){for(let r=0,s=t.length;r!==s;++r){let o=t[r],c=a[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){let a=[];for(let n=0,r=e.length;n!==r;++n){let s=e[n];s.id in t&&a.push(s)}return a}};function Md(i,e,t){let a=i.createShader(e);return i.shaderSource(a,t),i.compileShader(a),a}var kf=0,Id=new Se;function wd(i,e,t){let a=i.getShaderParameter(e,i.COMPILE_STATUS),n=i.getShaderInfoLog(e).trim();if(a&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let s=parseInt(r[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,c){let l=o.split(`
`),h=[],d=Math.max(c-6,0),u=Math.min(c+6,l.length);for(let p=d;p<u;p++){let A=p+1;h.push(`${A===c?">":" "} ${A}: ${l[p]}`)}return h.join(`
`)})(i.getShaderSource(e),s)}return n}function Df(i,e){let t=(function(a){Qe._getMatrix(Id,Qe.workingColorSpace,a);let n=`mat3( ${Id.elements.map((r=>r.toFixed(4)))} )`;switch(Qe.getTransfer(a)){case Nr:return[n,"LinearTransferOETF"];case Xe:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[n,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lf(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rs=new T;function Uf(){return Qe.getLuminanceCoefficients(rs),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${rs.x.toFixed(4)}, ${rs.y.toFixed(4)}, ${rs.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xi(i){return i!==""}function Cd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ff=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(i){return i.replace(Ff,Pf)}var Of=new Map;function Pf(i,e){let t=Re[e];if(t===void 0){let a=Of.get(e);if(a===void 0)throw new Error("Can not resolve #include <"+e+">");t=Re[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,a)}return Gc(t)}var Qf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Td(i){return i.replace(Qf,Gf)}function Gf(i,e,t,a){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=a.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Bd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function zf(i,e,t,a){let n=i.getContext(),r=t.defines,s=t.vertexShader,o=t.fragmentShader,c=(function(N){let k="SHADOWMAP_TYPE_BASIC";return N.shadowMapType===1?k="SHADOWMAP_TYPE_PCF":N.shadowMapType===2?k="SHADOWMAP_TYPE_PCF_SOFT":N.shadowMapType===3&&(k="SHADOWMAP_TYPE_VSM"),k})(t),l=(function(N){let k="ENVMAP_TYPE_CUBE";if(N.envMap)switch(N.envMapMode){case Mn:case Ai:k="ENVMAP_TYPE_CUBE";break;case eo:k="ENVMAP_TYPE_CUBE_UV"}return k})(t),h=(function(N){let k="ENVMAP_MODE_REFLECTION";return N.envMap&&N.envMapMode===Ai&&(k="ENVMAP_MODE_REFRACTION"),k})(t),d=(function(N){let k="ENVMAP_BLENDING_NONE";if(N.envMap)switch(N.combine){case 0:k="ENVMAP_BLENDING_MULTIPLY";break;case 1:k="ENVMAP_BLENDING_MIX";break;case 2:k="ENVMAP_BLENDING_ADD"}return k})(t),u=(function(N){let k=N.envMapCubeUVHeight;if(k===null)return null;let F=Math.log2(k)-2,L=1/k;return{texelWidth:1/(3*Math.max(Math.pow(2,F),112)),texelHeight:L,maxMip:F}})(t),p=(function(N){return[N.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",N.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xi).join(`
`)})(t),A=(function(N){let k=[];for(let F in N){let L=N[F];L!==!1&&k.push("#define "+F+" "+L)}return k.join(`
`)})(r),v=n.createProgram(),f,b,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Xi).join(`
`),f.length>0&&(f+=`
`),b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Xi).join(`
`),b.length>0&&(b+=`
`)):(f=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xi).join(`
`),b=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Re.tonemapping_pars_fragment:"",t.toneMapping!==0?Lf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,Df("linearToOutputTexel",t.outputColorSpace),Uf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xi).join(`
`)),s=Gc(s),s=Cd(s,t),s=Sd(s,t),o=Gc(o),o=Cd(o,t),o=Sd(o,t),s=Td(s),o=Td(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,b=["#define varying in",t.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let y=g+f+s,m=g+b+o,_=Md(n,n.VERTEX_SHADER,y),x=Md(n,n.FRAGMENT_SHADER,m);function E(N){if(i.debug.checkShaderErrors){let k=n.getProgramInfoLog(v).trim(),F=n.getShaderInfoLog(_).trim(),L=n.getShaderInfoLog(x).trim(),K=!0,V=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(n,v,_,x);else{let W=wd(n,_,"vertex"),q=wd(n,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+k+`
`+W+`
`+q)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):F!==""&&L!==""||(V=!1);V&&(N.diagnostics={runnable:K,programLog:k,vertexShader:{log:F,prefix:f},fragmentShader:{log:L,prefix:b}})}n.deleteShader(_),n.deleteShader(x),M=new pi(n,v),I=(function(k,F){let L={},K=k.getProgramParameter(F,k.ACTIVE_ATTRIBUTES);for(let V=0;V<K;V++){let W=k.getActiveAttrib(F,V),q=W.name,re=1;W.type===k.FLOAT_MAT2&&(re=2),W.type===k.FLOAT_MAT3&&(re=3),W.type===k.FLOAT_MAT4&&(re=4),L[q]={type:W.type,location:k.getAttribLocation(F,q),locationSize:re}}return L})(n,v)}let M,I;n.attachShader(v,_),n.attachShader(v,x),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v),this.getUniforms=function(){return M===void 0&&E(this),M},this.getAttributes=function(){return I===void 0&&E(this),I};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(v,37297)),R},this.destroy=function(){a.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kf++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=x,this}var Hf=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,a=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(a),s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let a of t)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,a=t.get(e);return a===void 0&&(a=new Set,t.set(e,a)),a}_getShaderStage(e){let t=this.shaderCache,a=t.get(e);return a===void 0&&(a=new Hc(e),t.set(e,a)),a}},Hc=class{constructor(e){this.id=Hf++,this.code=e,this.usedTimes=0}};function jf(i,e,t,a,n,r,s){let o=new Ms,c=new zc,l=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures,p=n.precision,A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,b,g,y,m){let _=y.fog,x=m.geometry,E=f.isMeshStandardMaterial?y.environment:null,M=(f.isMeshStandardMaterial?t:e).get(f.envMap||E),I=M&&M.mapping===eo?M.image.height:null,R=A[f.type];f.precision!==null&&(p=n.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let N=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,k=N!==void 0?N.length:0,F,L,K,V,W=0;if(x.morphAttributes.position!==void 0&&(W=1),x.morphAttributes.normal!==void 0&&(W=2),x.morphAttributes.color!==void 0&&(W=3),R){let Qt=ba[R];F=Qt.vertexShader,L=Qt.fragmentShader}else F=f.vertexShader,L=f.fragmentShader,c.update(f),K=c.getVertexShaderID(f),V=c.getFragmentShaderID(f);let q=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,Z=m.isBatchedMesh===!0,$=!!f.map,ie=!!f.matcap,se=!!M,ce=!!f.aoMap,S=!!f.lightMap,w=!!f.bumpMap,G=!!f.normalMap,z=!!f.displacementMap,D=!!f.emissiveMap,Q=!!f.metalnessMap,C=!!f.roughnessMap,O=f.anisotropy>0,j=f.clearcoat>0,P=f.dispersion>0,U=f.iridescence>0,H=f.sheen>0,ee=f.transmission>0,ae=O&&!!f.anisotropyMap,de=j&&!!f.clearcoatMap,pe=j&&!!f.clearcoatNormalMap,be=j&&!!f.clearcoatRoughnessMap,ve=U&&!!f.iridescenceMap,Oe=U&&!!f.iridescenceThicknessMap,Ne=H&&!!f.sheenColorMap,me=H&&!!f.sheenRoughnessMap,ze=!!f.specularMap,Me=!!f.specularColorMap,Ke=!!f.specularIntensityMap,fe=ee&&!!f.transmissionMap,ke=ee&&!!f.thicknessMap,Ie=!!f.gradientMap,za=!!f.alphaMap,st=f.alphaTest>0,Ye=!!f.alphaHash,St=!!f.extensions,ia=0;f.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(ia=i.toneMapping));let X={shaderID:R,shaderType:f.type,shaderName:f.name,vertexShader:F,fragmentShader:L,defines:f.defines,customVertexShaderID:K,customFragmentShaderID:V,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:Z,batchingColor:Z&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:It,alphaToCoverage:!!f.alphaToCoverage,map:$,matcap:ie,envMap:se,envMapMode:se&&M.mapping,envMapCubeUVHeight:I,aoMap:ce,lightMap:S,bumpMap:w,normalMap:G,displacementMap:u&&z,emissiveMap:D,normalMapObjectSpace:G&&f.normalMapType===1,normalMapTangentSpace:G&&f.normalMapType===0,metalnessMap:Q,roughnessMap:C,anisotropy:O,anisotropyMap:ae,clearcoat:j,clearcoatMap:de,clearcoatNormalMap:pe,clearcoatRoughnessMap:be,dispersion:P,iridescence:U,iridescenceMap:ve,iridescenceThicknessMap:Oe,sheen:H,sheenColorMap:Ne,sheenRoughnessMap:me,specularMap:ze,specularColorMap:Me,specularIntensityMap:Ke,transmission:ee,transmissionMap:fe,thicknessMap:ke,gradientMap:Ie,opaque:f.transparent===!1&&f.blending===1&&f.alphaToCoverage===!1,alphaMap:za,alphaTest:st,alphaHash:Ye,combine:f.combine,mapUv:$&&v(f.map.channel),aoMapUv:ce&&v(f.aoMap.channel),lightMapUv:S&&v(f.lightMap.channel),bumpMapUv:w&&v(f.bumpMap.channel),normalMapUv:G&&v(f.normalMap.channel),displacementMapUv:z&&v(f.displacementMap.channel),emissiveMapUv:D&&v(f.emissiveMap.channel),metalnessMapUv:Q&&v(f.metalnessMap.channel),roughnessMapUv:C&&v(f.roughnessMap.channel),anisotropyMapUv:ae&&v(f.anisotropyMap.channel),clearcoatMapUv:de&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:pe&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(f.sheenRoughnessMap.channel),specularMapUv:ze&&v(f.specularMap.channel),specularColorMapUv:Me&&v(f.specularColorMap.channel),specularIntensityMapUv:Ke&&v(f.specularIntensityMap.channel),transmissionMapUv:fe&&v(f.transmissionMap.channel),thicknessMapUv:ke&&v(f.thicknessMap.channel),alphaMapUv:za&&v(f.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(G||O),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!x.attributes.uv&&($||za),fog:!!_,useFog:f.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:re,skinning:m.isSkinnedMesh===!0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:W,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:ia,decodeVideoTexture:$&&f.map.isVideoTexture===!0&&Qe.getTransfer(f.map.colorSpace)===Xe,decodeVideoTextureEmissive:D&&f.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(f.emissiveMap.colorSpace)===Xe,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===1,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:St&&f.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&f.extensions.multiDraw===!0||Z)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return X.vertexUv1s=l.has(1),X.vertexUv2s=l.has(2),X.vertexUv3s=l.has(3),l.clear(),X},getProgramCacheKey:function(f){let b=[];if(f.shaderID?b.push(f.shaderID):(b.push(f.customVertexShaderID),b.push(f.customFragmentShaderID)),f.defines!==void 0)for(let g in f.defines)b.push(g),b.push(f.defines[g]);return f.isRawShaderMaterial===!1&&((function(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapCubeUVHeight),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.morphAttributeCount),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)})(b,f),(function(g,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),g.push(o.mask)})(b,f),b.push(i.outputColorSpace)),b.push(f.customProgramCacheKey),b.join()},getUniforms:function(f){let b=A[f.type],g;if(b){let y=ba[b];g=TA.clone(y.uniforms)}else g=f.uniforms;return g},acquireProgram:function(f,b){let g;for(let y=0,m=h.length;y<m;y++){let _=h[y];if(_.cacheKey===b){g=_,++g.usedTimes;break}}return g===void 0&&(g=new zf(i,b,f,r),h.push(g)),g},releaseProgram:function(f){if(--f.usedTimes==0){let b=h.indexOf(f);h[b]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function Vf(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,a){i.get(e)[t]=a},dispose:function(){i=new WeakMap}}}function Kf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Rd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nd(){let i=[],e=0,t=[],a=[],n=[];function r(s,o,c,l,h,d){let u=i[e];return u===void 0?(u={id:s.id,object:s,geometry:o,material:c,groupOrder:l,renderOrder:s.renderOrder,z:h,group:d},i[e]=u):(u.id=s.id,u.object=s,u.geometry=o,u.material=c,u.groupOrder=l,u.renderOrder=s.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:a,transparent:n,init:function(){e=0,t.length=0,a.length=0,n.length=0},push:function(s,o,c,l,h,d){let u=r(s,o,c,l,h,d);c.transmission>0?a.push(u):c.transparent===!0?n.push(u):t.push(u)},unshift:function(s,o,c,l,h,d){let u=r(s,o,c,l,h,d);c.transmission>0?a.unshift(u):c.transparent===!0?n.unshift(u):t.unshift(u)},finish:function(){for(let s=e,o=i.length;s<o;s++){let c=i[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,o){t.length>1&&t.sort(s||Kf),a.length>1&&a.sort(o||Rd),n.length>1&&n.sort(o||Rd)}}}function Wf(){let i=new WeakMap;return{get:function(e,t){let a=i.get(e),n;return a===void 0?(n=new Nd,i.set(e,[n])):t>=a.length?(n=new Nd,a.push(n)):n=a[t],n},dispose:function(){i=new WeakMap}}}function qf(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new ye};break;case"SpotLight":t={position:new T,direction:new T,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new T,halfWidth:new T,halfHeight:new T}}return i[e.id]=t,t}}}var Xf=0;function Jf(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yf(i){let e=new qf,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)a.probe.push(new T);let n=new T,r=new _e,s=new _e;return{setup:function(o){let c=0,l=0,h=0;for(let E=0;E<9;E++)a.probe[E].set(0,0,0);let d=0,u=0,p=0,A=0,v=0,f=0,b=0,g=0,y=0,m=0,_=0;o.sort(Jf);for(let E=0,M=o.length;E<M;E++){let I=o[E],R=I.color,N=I.intensity,k=I.distance,F=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=R.r*N,l+=R.g*N,h+=R.b*N;else if(I.isLightProbe){for(let L=0;L<9;L++)a.probe[L].addScaledVector(I.sh.coefficients[L],N);_++}else if(I.isDirectionalLight){let L=e.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,V=t.get(I);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,a.directionalShadow[d]=V,a.directionalShadowMap[d]=F,a.directionalShadowMatrix[d]=I.shadow.matrix,f++}a.directional[d]=L,d++}else if(I.isSpotLight){let L=e.get(I);L.position.setFromMatrixPosition(I.matrixWorld),L.color.copy(R).multiplyScalar(N),L.distance=k,L.coneCos=Math.cos(I.angle),L.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),L.decay=I.decay,a.spot[p]=L;let K=I.shadow;if(I.map&&(a.spotLightMap[y]=I.map,y++,K.updateMatrices(I),I.castShadow&&m++),a.spotLightMatrix[p]=K.matrix,I.castShadow){let V=t.get(I);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,a.spotShadow[p]=V,a.spotShadowMap[p]=F,g++}p++}else if(I.isRectAreaLight){let L=e.get(I);L.color.copy(R).multiplyScalar(N),L.halfWidth.set(.5*I.width,0,0),L.halfHeight.set(0,.5*I.height,0),a.rectArea[A]=L,A++}else if(I.isPointLight){let L=e.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),L.distance=I.distance,L.decay=I.decay,I.castShadow){let K=I.shadow,V=t.get(I);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,a.pointShadow[u]=V,a.pointShadowMap[u]=F,a.pointShadowMatrix[u]=I.shadow.matrix,b++}a.point[u]=L,u++}else if(I.isHemisphereLight){let L=e.get(I);L.skyColor.copy(I.color).multiplyScalar(N),L.groundColor.copy(I.groundColor).multiplyScalar(N),a.hemi[v]=L,v++}}A>0&&(i.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=ue.LTC_FLOAT_1,a.rectAreaLTC2=ue.LTC_FLOAT_2):(a.rectAreaLTC1=ue.LTC_HALF_1,a.rectAreaLTC2=ue.LTC_HALF_2)),a.ambient[0]=c,a.ambient[1]=l,a.ambient[2]=h;let x=a.hash;x.directionalLength===d&&x.pointLength===u&&x.spotLength===p&&x.rectAreaLength===A&&x.hemiLength===v&&x.numDirectionalShadows===f&&x.numPointShadows===b&&x.numSpotShadows===g&&x.numSpotMaps===y&&x.numLightProbes===_||(a.directional.length=d,a.spot.length=p,a.rectArea.length=A,a.point.length=u,a.hemi.length=v,a.directionalShadow.length=f,a.directionalShadowMap.length=f,a.pointShadow.length=b,a.pointShadowMap.length=b,a.spotShadow.length=g,a.spotShadowMap.length=g,a.directionalShadowMatrix.length=f,a.pointShadowMatrix.length=b,a.spotLightMatrix.length=g+y-m,a.spotLightMap.length=y,a.numSpotLightShadowsWithMaps=m,a.numLightProbes=_,x.directionalLength=d,x.pointLength=u,x.spotLength=p,x.rectAreaLength=A,x.hemiLength=v,x.numDirectionalShadows=f,x.numPointShadows=b,x.numSpotShadows=g,x.numSpotMaps=y,x.numLightProbes=_,a.version=Xf++)},setupView:function(o,c){let l=0,h=0,d=0,u=0,p=0,A=c.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let b=o[v];if(b.isDirectionalLight){let g=a.directional[l];g.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),g.direction.sub(n),g.direction.transformDirection(A),l++}else if(b.isSpotLight){let g=a.spot[d];g.position.setFromMatrixPosition(b.matrixWorld),g.position.applyMatrix4(A),g.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),g.direction.sub(n),g.direction.transformDirection(A),d++}else if(b.isRectAreaLight){let g=a.rectArea[u];g.position.setFromMatrixPosition(b.matrixWorld),g.position.applyMatrix4(A),s.identity(),r.copy(b.matrixWorld),r.premultiply(A),s.extractRotation(r),g.halfWidth.set(.5*b.width,0,0),g.halfHeight.set(0,.5*b.height,0),g.halfWidth.applyMatrix4(s),g.halfHeight.applyMatrix4(s),u++}else if(b.isPointLight){let g=a.point[h];g.position.setFromMatrixPosition(b.matrixWorld),g.position.applyMatrix4(A),h++}else if(b.isHemisphereLight){let g=a.hemi[p];g.direction.setFromMatrixPosition(b.matrixWorld),g.direction.transformDirection(A),p++}}},state:a}}function kd(i){let e=new Yf(i),t=[],a=[],n={lightsArray:t,shadowsArray:a,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(r){n.camera=r,t.length=0,a.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(r){e.setupView(t,r)},pushLight:function(r){t.push(r)},pushShadow:function(r){a.push(r)}}}function Zf(i){let e=new WeakMap;return{get:function(t,a=0){let n=e.get(t),r;return n===void 0?(r=new kd(i),e.set(t,[r])):a>=n.length?(r=new kd(i),n.push(r)):r=n[a],r},dispose:function(){e=new WeakMap}}}var jc=class extends jt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vc=class extends jt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $f(i,e,t){let a=new wi,n=new le,r=new le,s=new Ve,o=new jc({depthPacking:3201}),c=new Vc,l={},h=t.maxTextureSize,d={[Bl]:1,[Up]:0,[Rl]:2},u=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let A=new qe;A.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ut(A,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;function g(x,E){let M=e.update(v);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,p.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new Da(n.x,n.y)),u.uniforms.shadow_pass.value=x.map.texture,u.uniforms.resolution.value=x.mapSize,u.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(E,null,M,u,v,null),p.uniforms.shadow_pass.value=x.mapPass.texture,p.uniforms.resolution.value=x.mapSize,p.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(E,null,M,p,v,null)}function y(x,E,M,I){let R=null,N=M.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(N!==void 0)R=N;else if(R=M.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let k=R.uuid,F=E.uuid,L=l[k];L===void 0&&(L={},l[k]=L);let K=L[F];K===void 0&&(K=R.clone(),L[F]=K,E.addEventListener("dispose",_)),R=K}return R.visible=E.visible,R.wireframe=E.wireframe,R.side=I===3?E.shadowSide!==null?E.shadowSide:E.side:E.shadowSide!==null?E.shadowSide:d[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(i.properties.get(R).light=M),R}function m(x,E,M,I,R){if(x.visible===!1)return;if(x.layers.test(E.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&R===3)&&(!x.frustumCulled||a.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,x.matrixWorld);let k=e.update(x),F=x.material;if(Array.isArray(F)){let L=k.groups;for(let K=0,V=L.length;K<V;K++){let W=L[K],q=F[W.materialIndex];if(q&&q.visible){let re=y(x,q,I,R);x.onBeforeShadow(i,x,E,M,k,re,W),i.renderBufferDirect(M,null,k,re,x,W),x.onAfterShadow(i,x,E,M,k,re,W)}}}else if(F.visible){let L=y(x,F,I,R);x.onBeforeShadow(i,x,E,M,k,L,null),i.renderBufferDirect(M,null,k,L,x,null),x.onAfterShadow(i,x,E,M,k,L,null)}}let N=x.children;for(let k=0,F=N.length;k<F;k++)m(N[k],E,M,I,R)}function _(x){x.target.removeEventListener("dispose",_);for(let E in l){let M=l[E],I=x.target.uuid;I in M&&(M[I].dispose(),delete M[I])}}this.render=function(x,E,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||x.length===0)return;let I=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(0),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=b!==3&&this.type===3,L=b===3&&this.type!==3;for(let K=0,V=x.length;K<V;K++){let W=x[K],q=W.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;n.copy(q.mapSize);let re=q.getFrameExtents();if(n.multiply(re),r.copy(q.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/re.x),n.x=r.x*re.x,q.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/re.y),n.y=r.y*re.y,q.mapSize.y=r.y)),q.map===null||F===!0||L===!0){let Z=this.type!==3?{minFilter:Ot,magFilter:Ot}:{};q.map!==null&&q.map.dispose(),q.map=new Da(n.x,n.y,Z),q.map.texture.name=W.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let ne=q.getViewportCount();for(let Z=0;Z<ne;Z++){let $=q.getViewport(Z);s.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),k.viewport(s),q.updateMatrices(W,Z),a=q.getFrustum(),m(E,M,q.camera,W,this.type)}q.isPointLightShadow!==!0&&this.type===3&&g(q,M),q.needsUpdate=!1}b=this.type,f.needsUpdate=!1,i.setRenderTarget(I,R,N)}}var eg={[Zp]:1,[eA]:6,[aA]:7,[tA]:5,[$p]:0,[iA]:2,[rA]:4,[nA]:3};function tg(i,e){let t=new function(){let C=!1,O=new Ve,j=null,P=new Ve(0,0,0,0);return{setMask:function(U){j===U||C||(i.colorMask(U,U,U,U),j=U)},setLocked:function(U){C=U},setClear:function(U,H,ee,ae,de){de===!0&&(U*=ae,H*=ae,ee*=ae),O.set(U,H,ee,ae),P.equals(O)===!1&&(i.clearColor(U,H,ee,ae),P.copy(O))},reset:function(){C=!1,j=null,P.set(-1,0,0,0)}}},a=new function(){let C=!1,O=!1,j=null,P=null,U=null;return{setReversed:function(H){if(O!==H){let ee=e.get("EXT_clip_control");O?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let ae=U;U=null,this.setClear(ae)}O=H},getReversed:function(){return O},setTest:function(H){H?se(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(H){j===H||C||(i.depthMask(H),j=H)},setFunc:function(H){if(O&&(H=eg[H]),P!==H){switch(H){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}P=H}},setLocked:function(H){C=H},setClear:function(H){U!==H&&(O&&(H=1-H),i.clearDepth(H),U=H)},reset:function(){C=!1,j=null,P=null,U=null,O=!1}}},n=new function(){let C=!1,O=null,j=null,P=null,U=null,H=null,ee=null,ae=null,de=null;return{setTest:function(pe){C||(pe?se(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(pe){O===pe||C||(i.stencilMask(pe),O=pe)},setFunc:function(pe,be,ve){j===pe&&P===be&&U===ve||(i.stencilFunc(pe,be,ve),j=pe,P=be,U=ve)},setOp:function(pe,be,ve){H===pe&&ee===be&&ae===ve||(i.stencilOp(pe,be,ve),H=pe,ee=be,ae=ve)},setLocked:function(pe){C=pe},setClear:function(pe){de!==pe&&(i.clearStencil(pe),de=pe)},reset:function(){C=!1,O=null,j=null,P=null,U=null,H=null,ee=null,ae=null,de=null}}},r=new WeakMap,s=new WeakMap,o={},c={},l=new WeakMap,h=[],d=null,u=!1,p=null,A=null,v=null,f=null,b=null,g=null,y=null,m=new ye(0,0,0),_=0,x=!1,E=null,M=null,I=null,R=null,N=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,L=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(K)[1]),F=L>=1):K.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),F=L>=2);let V=null,W={},q=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),ne=new Ve().fromArray(q),Z=new Ve().fromArray(re);function $(C,O,j,P){let U=new Uint8Array(4),H=i.createTexture();i.bindTexture(C,H),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<j;ee++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(O,0,i.RGBA,1,1,P,0,i.RGBA,i.UNSIGNED_BYTE,U):i.texImage2D(O+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,U);return H}let ie={};function se(C){o[C]!==!0&&(i.enable(C),o[C]=!0)}function ce(C){o[C]!==!1&&(i.disable(C),o[C]=!1)}ie[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),a.setClear(1),n.setClear(0),se(i.DEPTH_TEST),a.setFunc(3),z(!1),D(1),se(i.CULL_FACE),G(0);let S={[xn]:i.FUNC_ADD,[Fp]:i.FUNC_SUBTRACT,[Op]:i.FUNC_REVERSE_SUBTRACT};S[103]=i.MIN,S[104]=i.MAX;let w={[Pp]:i.ZERO,[Qp]:i.ONE,[Gp]:i.SRC_COLOR,[hc]:i.SRC_ALPHA,[Wp]:i.SRC_ALPHA_SATURATE,[Vp]:i.DST_COLOR,[Hp]:i.DST_ALPHA,[zp]:i.ONE_MINUS_SRC_COLOR,[dc]:i.ONE_MINUS_SRC_ALPHA,[Kp]:i.ONE_MINUS_DST_COLOR,[jp]:i.ONE_MINUS_DST_ALPHA,[qp]:i.CONSTANT_COLOR,[Xp]:i.ONE_MINUS_CONSTANT_COLOR,[Jp]:i.CONSTANT_ALPHA,[Yp]:i.ONE_MINUS_CONSTANT_ALPHA};function G(C,O,j,P,U,H,ee,ae,de,pe){if(C!==0){if(u===!1&&(se(i.BLEND),u=!0),C===5)U=U||O,H=H||j,ee=ee||P,O===A&&U===b||(i.blendEquationSeparate(S[O],S[U]),A=O,b=U),j===v&&P===f&&H===g&&ee===y||(i.blendFuncSeparate(w[j],w[P],w[H],w[ee]),v=j,f=P,g=H,y=ee),ae.equals(m)!==!1&&de===_||(i.blendColor(ae.r,ae.g,ae.b,de),m.copy(ae),_=de),p=C,x=!1;else if(C!==p||pe!==x){if(A===xn&&b===xn||(i.blendEquation(i.FUNC_ADD),A=xn,b=xn),pe)switch(C){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C)}else switch(C){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C)}v=null,f=null,g=null,y=null,m.set(0,0,0),_=0,p=C,x=pe}}else u===!0&&(ce(i.BLEND),u=!1)}function z(C){E!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),E=C)}function D(C){C!==0?(se(i.CULL_FACE),C!==M&&(C===1?i.cullFace(i.BACK):C===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),M=C}function Q(C,O,j){C?(se(i.POLYGON_OFFSET_FILL),R===O&&N===j||(i.polygonOffset(O,j),R=O,N=j)):ce(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:a,stencil:n},enable:se,disable:ce,bindFramebuffer:function(C,O){return c[C]!==O&&(i.bindFramebuffer(C,O),c[C]=O,C===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=O),C===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=O),!0)},drawBuffers:function(C,O){let j=h,P=!1;if(C){j=l.get(O),j===void 0&&(j=[],l.set(O,j));let U=C.textures;if(j.length!==U.length||j[0]!==i.COLOR_ATTACHMENT0){for(let H=0,ee=U.length;H<ee;H++)j[H]=i.COLOR_ATTACHMENT0+H;j.length=U.length,P=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,P=!0);P&&i.drawBuffers(j)},useProgram:function(C){return d!==C&&(i.useProgram(C),d=C,!0)},setBlending:G,setMaterial:function(C,O){C.side===2?ce(i.CULL_FACE):se(i.CULL_FACE);let j=C.side===1;O&&(j=!j),z(j),C.blending===1&&C.transparent===!1?G(0):G(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),t.setMask(C.colorWrite);let P=C.stencilWrite;n.setTest(P),P&&(n.setMask(C.stencilWriteMask),n.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),n.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Q(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:z,setCullFace:D,setLineWidth:function(C){C!==I&&(F&&i.lineWidth(C),I=C)},setPolygonOffset:Q,setScissorTest:function(C){C?se(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)},activeTexture:function(C){C===void 0&&(C=i.TEXTURE0+k-1),V!==C&&(i.activeTexture(C),V=C)},bindTexture:function(C,O,j){j===void 0&&(j=V===null?i.TEXTURE0+k-1:V);let P=W[j];P===void 0&&(P={type:void 0,texture:void 0},W[j]=P),P.type===C&&P.texture===O||(V!==j&&(i.activeTexture(j),V=j),i.bindTexture(C,O||ie[C]),P.type=C,P.texture=O)},unbindTexture:function(){let C=W[V];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},updateUBOMapping:function(C,O){let j=s.get(O);j===void 0&&(j=new WeakMap,s.set(O,j));let P=j.get(C);P===void 0&&(P=i.getUniformBlockIndex(O,C.name),j.set(C,P))},uniformBlockBinding:function(C,O){let j=s.get(O).get(C);r.get(O)!==j&&(i.uniformBlockBinding(O,j,C.__bindingPointIndex),r.set(O,j))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},scissor:function(C){ne.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),ne.copy(C))},viewport:function(C){Z.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Z.copy(C))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},V=null,W={},c={},l=new WeakMap,h=[],d=null,u=!1,p=null,A=null,v=null,f=null,b=null,g=null,y=null,m=new ye(0,0,0),_=0,x=!1,E=null,M=null,I=null,R=null,N=null,ne.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),t.reset(),a.reset(),n.reset()}}}function Dd(i,e,t,a){let n=(function(r){switch(r){case Mt:case ou:return{byteLength:1,components:1};case or:case cu:case ta:return{byteLength:2,components:1};case Ll:case Ul:return{byteLength:2,components:4};case wn:case Dl:case Ct:return{byteLength:4,components:1};case lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)})(a);switch(t){case hu:case uu:return i*e;case pu:return i*e*2;case Fa:case Fl:return i*e/n.components*n.byteLength;case on:case Ol:return i*e*2/n.components*n.byteLength;case du:return i*e*3/n.components*n.byteLength;case Et:case Pl:return i*e*4/n.components*n.byteLength;case bs:case ci:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ys:case li:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:case fc:return Math.max(i,16)*Math.max(e,8)/4;case lr:case hr:return Math.max(i,8)*Math.max(e,8)/2;case dr:case ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pr:case mi:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bi:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hi:case Sc:case Ar:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Au:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bc:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ag(i,e,t,a,n,r,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(S,w){return p?new OffscreenCanvas(S,w):fr("canvas")}function v(S,w,G){let z=1,D=ce(S);if((D.width>G||D.height>G)&&(z=G/Math.max(D.width,D.height)),z<1){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let Q=Math.floor(z*D.width),C=Math.floor(z*D.height);d===void 0&&(d=A(Q,C));let O=w?A(Q,C):d;return O.width=Q,O.height=C,O.getContext("2d").drawImage(S,0,0,Q,C),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+Q+"x"+C+")."),O}return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),S}return S}function f(S){return S.generateMipmaps}function b(S){i.generateMipmap(S)}function g(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(S,w,G,z,D=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let Q=w;if(w===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),w===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),w===i.RGBA){let C=D?Nr:Qe.getTransfer(z);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=C===Xe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return Q!==i.R16F&&Q!==i.R32F&&Q!==i.RG16F&&Q!==i.RG32F&&Q!==i.RGBA16F&&Q!==i.RGBA32F||e.get("EXT_color_buffer_float"),Q}function m(S,w){let G;return S?w===null||w===wn||w===fi?G=i.DEPTH24_STENCIL8:w===Ct?G=i.DEPTH32F_STENCIL8:w===or&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===wn||w===fi?G=i.DEPTH_COMPONENT24:w===Ct?G=i.DEPTH_COMPONENT32F:w===or&&(G=i.DEPTH_COMPONENT16),G}function _(S,w){return f(S)===!0||S.isFramebufferTexture&&S.minFilter!==Ot&&S.minFilter!==Nt?Math.log2(Math.max(w.width,w.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?w.mipmaps.length:1}function x(S){let w=S.target;w.removeEventListener("dispose",x),(function(G){let z=a.get(G);if(z.__webglInit===void 0)return;let D=G.source,Q=u.get(D);if(Q){let C=Q[z.__cacheKey];C.usedTimes--,C.usedTimes===0&&M(G),Object.keys(Q).length===0&&u.delete(D)}a.remove(G)})(w),w.isVideoTexture&&h.delete(w)}function E(S){let w=S.target;w.removeEventListener("dispose",E),(function(G){let z=a.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),a.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(z.__webglFramebuffer[Q]))for(let C=0;C<z.__webglFramebuffer[Q].length;C++)i.deleteFramebuffer(z.__webglFramebuffer[Q][C]);else i.deleteFramebuffer(z.__webglFramebuffer[Q]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[Q])}else{if(Array.isArray(z.__webglFramebuffer))for(let Q=0;Q<z.__webglFramebuffer.length;Q++)i.deleteFramebuffer(z.__webglFramebuffer[Q]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let Q=0;Q<z.__webglColorRenderbuffer.length;Q++)z.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[Q]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let D=G.textures;for(let Q=0,C=D.length;Q<C;Q++){let O=a.get(D[Q]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),s.memory.textures--),a.remove(D[Q])}a.remove(G)})(w)}function M(S){let w=a.get(S);i.deleteTexture(w.__webglTexture);let G=S.source;delete u.get(G)[w.__cacheKey],s.memory.textures--}let I=0;function R(S,w){let G=a.get(S);if(S.isVideoTexture&&(function(z){let D=s.render.frame;h.get(z)!==D&&(h.set(z,D),z.update())})(S),S.isRenderTargetTexture===!1&&S.version>0&&G.__version!==S.version){let z=S.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(z.complete!==!1)return void V(G,S,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}let N={[In]:i.REPEAT,[an]:i.CLAMP_TO_EDGE,[sr]:i.MIRRORED_REPEAT},k={[Ot]:i.NEAREST,[kl]:i.NEAREST_MIPMAP_NEAREST,[ii]:i.NEAREST_MIPMAP_LINEAR,[Nt]:i.LINEAR,[tr]:i.LINEAR_MIPMAP_NEAREST,[Aa]:i.LINEAR_MIPMAP_LINEAR},F={[cA]:i.NEVER,[fA]:i.ALWAYS,[lA]:i.LESS,[dA]:i.LEQUAL,[hA]:i.EQUAL,[AA]:i.GEQUAL,[uA]:i.GREATER,[pA]:i.NOTEQUAL};function L(S,w){if(w.type!==Ct||e.has("OES_texture_float_linear")!==!1||w.magFilter!==Nt&&w.magFilter!==tr&&w.magFilter!==ii&&w.magFilter!==Aa&&w.minFilter!==Nt&&w.minFilter!==tr&&w.minFilter!==ii&&w.minFilter!==Aa||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,N[w.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,N[w.wrapT]),S!==i.TEXTURE_3D&&S!==i.TEXTURE_2D_ARRAY||i.texParameteri(S,i.TEXTURE_WRAP_R,N[w.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,k[w.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,k[w.minFilter]),w.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,F[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ot||w.minFilter!==ii&&w.minFilter!==Aa||w.type===Ct&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||a.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),a.get(w).__currentAnisotropy=w.anisotropy}}}function K(S,w){let G=!1;S.__webglInit===void 0&&(S.__webglInit=!0,w.addEventListener("dispose",x));let z=w.source,D=u.get(z);D===void 0&&(D={},u.set(z,D));let Q=(function(C){let O=[];return O.push(C.wrapS),O.push(C.wrapT),O.push(C.wrapR||0),O.push(C.magFilter),O.push(C.minFilter),O.push(C.anisotropy),O.push(C.internalFormat),O.push(C.format),O.push(C.type),O.push(C.generateMipmaps),O.push(C.premultiplyAlpha),O.push(C.flipY),O.push(C.unpackAlignment),O.push(C.colorSpace),O.join()})(w);if(Q!==S.__cacheKey){D[Q]===void 0&&(D[Q]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,G=!0),D[Q].usedTimes++;let C=D[S.__cacheKey];C!==void 0&&(D[S.__cacheKey].usedTimes--,C.usedTimes===0&&M(w)),S.__cacheKey=Q,S.__webglTexture=D[Q].texture}return G}function V(S,w,G){let z=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(z=i.TEXTURE_3D);let D=K(S,w),Q=w.source;t.bindTexture(z,S.__webglTexture,i.TEXTURE0+G);let C=a.get(Q);if(Q.version!==C.__version||D===!0){t.activeTexture(i.TEXTURE0+G);let O=Qe.getPrimaries(Qe.workingColorSpace),j=w.colorSpace===Ra?null:Qe.getPrimaries(w.colorSpace),P=w.colorSpace===Ra||O===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,P);let U=v(w.image,!1,n.maxTextureSize);U=se(w,U);let H=r.convert(w.format,w.colorSpace),ee=r.convert(w.type),ae,de=y(w.internalFormat,H,ee,w.colorSpace,w.isVideoTexture);L(z,w);let pe=w.mipmaps,be=w.isVideoTexture!==!0,ve=C.__version===void 0||D===!0,Oe=Q.dataReady,Ne=_(w,U);if(w.isDepthTexture)de=m(w.format===gi,w.type),ve&&(be?t.texStorage2D(i.TEXTURE_2D,1,de,U.width,U.height):t.texImage2D(i.TEXTURE_2D,0,de,U.width,U.height,0,H,ee,null));else if(w.isDataTexture)if(pe.length>0){be&&ve&&t.texStorage2D(i.TEXTURE_2D,Ne,de,pe[0].width,pe[0].height);for(let me=0,ze=pe.length;me<ze;me++)ae=pe[me],be?Oe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ae.width,ae.height,H,ee,ae.data):t.texImage2D(i.TEXTURE_2D,me,de,ae.width,ae.height,0,H,ee,ae.data);w.generateMipmaps=!1}else be?(ve&&t.texStorage2D(i.TEXTURE_2D,Ne,de,U.width,U.height),Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,U.width,U.height,H,ee,U.data)):t.texImage2D(i.TEXTURE_2D,0,de,U.width,U.height,0,H,ee,U.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){be&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,de,pe[0].width,pe[0].height,U.depth);for(let me=0,ze=pe.length;me<ze;me++)if(ae=pe[me],w.format!==Et)if(H!==null)if(be){if(Oe)if(w.layerUpdates.size>0){let Me=Dd(ae.width,ae.height,w.format,w.type);for(let Ke of w.layerUpdates){let fe=ae.data.subarray(Ke*Me/ae.data.BYTES_PER_ELEMENT,(Ke+1)*Me/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ke,ae.width,ae.height,1,H,fe)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ae.width,ae.height,U.depth,H,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,de,ae.width,ae.height,U.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ae.width,ae.height,U.depth,H,ee,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,de,ae.width,ae.height,U.depth,0,H,ee,ae.data)}else{be&&ve&&t.texStorage2D(i.TEXTURE_2D,Ne,de,pe[0].width,pe[0].height);for(let me=0,ze=pe.length;me<ze;me++)ae=pe[me],w.format!==Et?H!==null?be?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,ae.width,ae.height,H,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,me,de,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Oe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ae.width,ae.height,H,ee,ae.data):t.texImage2D(i.TEXTURE_2D,me,de,ae.width,ae.height,0,H,ee,ae.data)}else if(w.isDataArrayTexture)if(be){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,de,U.width,U.height,U.depth),Oe)if(w.layerUpdates.size>0){let me=Dd(U.width,U.height,w.format,w.type);for(let ze of w.layerUpdates){let Me=U.data.subarray(ze*me/U.data.BYTES_PER_ELEMENT,(ze+1)*me/U.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,U.width,U.height,1,H,ee,Me)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,H,ee,U.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,U.width,U.height,U.depth,0,H,ee,U.data);else if(w.isData3DTexture)be?(ve&&t.texStorage3D(i.TEXTURE_3D,Ne,de,U.width,U.height,U.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,H,ee,U.data)):t.texImage3D(i.TEXTURE_3D,0,de,U.width,U.height,U.depth,0,H,ee,U.data);else if(w.isFramebufferTexture){if(ve)if(be)t.texStorage2D(i.TEXTURE_2D,Ne,de,U.width,U.height);else{let me=U.width,ze=U.height;for(let Me=0;Me<Ne;Me++)t.texImage2D(i.TEXTURE_2D,Me,de,me,ze,0,H,ee,null),me>>=1,ze>>=1}}else if(pe.length>0){if(be&&ve){let me=ce(pe[0]);t.texStorage2D(i.TEXTURE_2D,Ne,de,me.width,me.height)}for(let me=0,ze=pe.length;me<ze;me++)ae=pe[me],be?Oe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,H,ee,ae):t.texImage2D(i.TEXTURE_2D,me,de,H,ee,ae);w.generateMipmaps=!1}else if(be){if(ve){let me=ce(U);t.texStorage2D(i.TEXTURE_2D,Ne,de,me.width,me.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,H,ee,U)}else t.texImage2D(i.TEXTURE_2D,0,de,H,ee,U);f(w)&&b(z),C.__version=Q.version,w.onUpdate&&w.onUpdate(w)}S.__version=w.version}function W(S,w,G,z,D,Q){let C=r.convert(G.format,G.colorSpace),O=r.convert(G.type),j=y(G.internalFormat,C,O,G.colorSpace),P=a.get(w),U=a.get(G);if(U.__renderTarget=w,!P.__hasExternalTextures){let H=Math.max(1,w.width>>Q),ee=Math.max(1,w.height>>Q);D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?t.texImage3D(D,Q,j,H,ee,w.depth,0,C,O,null):t.texImage2D(D,Q,j,H,ee,0,C,O,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),ie(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,D,U.__webglTexture,0,$(w)):(D===i.TEXTURE_2D||D>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,D,U.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function q(S,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,S),w.depthBuffer){let z=w.depthTexture,D=z&&z.isDepthTexture?z.type:null,Q=m(w.stencilBuffer,D),C=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=$(w);ie(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,Q,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,O,Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,C,i.RENDERBUFFER,S)}else{let z=w.textures;for(let D=0;D<z.length;D++){let Q=z[D],C=r.convert(Q.format,Q.colorSpace),O=r.convert(Q.type),j=y(Q.internalFormat,C,O,Q.colorSpace),P=$(w);G&&ie(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,P,j,w.width,w.height):ie(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P,j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(S){let w=a.get(S),G=S.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==S.depthTexture){let z=S.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),z){let D=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,z.removeEventListener("dispose",D)};z.addEventListener("dispose",D),w.__depthDisposeCallback=D}w.__boundDepthTexture=z}if(S.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");(function(z,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,z),!D.depthTexture||!D.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=a.get(D.depthTexture);Q.__renderTarget=D,Q.__webglTexture&&D.depthTexture.image.width===D.width&&D.depthTexture.image.height===D.height||(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),R(D.depthTexture,0);let C=Q.__webglTexture,O=$(D);if(D.depthTexture.format===cr)ie(D)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,C,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,C,0);else{if(D.depthTexture.format!==gi)throw new Error("Unknown depthTexture format");ie(D)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,C,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,C,0)}})(w.__webglFramebuffer,S)}else if(G){w.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[z]),w.__webglDepthbuffer[z]===void 0)w.__webglDepthbuffer[z]=i.createRenderbuffer(),q(w.__webglDepthbuffer[z],S,!1);else{let D=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),q(w.__webglDepthbuffer,S,!1);else{let z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,D)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let ne=[],Z=[];function $(S){return Math.min(n.maxSamples,S.samples)}function ie(S){let w=a.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function se(S,w){let G=S.colorSpace,z=S.format,D=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||G!==It&&G!==Ra&&(Qe.getTransfer(G)===Xe?z===Et&&D===Mt||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function ce(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=function(){let S=I;return S>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+n.maxTextures),I+=1,S},this.resetTextureUnits=function(){I=0},this.setTexture2D=R,this.setTexture2DArray=function(S,w){let G=a.get(S);S.version>0&&G.__version!==S.version?V(G,S,w):t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)},this.setTexture3D=function(S,w){let G=a.get(S);S.version>0&&G.__version!==S.version?V(G,S,w):t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)},this.setTextureCube=function(S,w){let G=a.get(S);S.version>0&&G.__version!==S.version?(function(z,D,Q){if(D.image.length!==6)return;let C=K(z,D),O=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+Q);let j=a.get(O);if(O.version!==j.__version||C===!0){t.activeTexture(i.TEXTURE0+Q);let P=Qe.getPrimaries(Qe.workingColorSpace),U=D.colorSpace===Ra?null:Qe.getPrimaries(D.colorSpace),H=D.colorSpace===Ra||P===U?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let ee=D.isCompressedTexture||D.image[0].isCompressedTexture,ae=D.image[0]&&D.image[0].isDataTexture,de=[];for(let fe=0;fe<6;fe++)de[fe]=ee||ae?ae?D.image[fe].image:D.image[fe]:v(D.image[fe],!0,n.maxCubemapSize),de[fe]=se(D,de[fe]);let pe=de[0],be=r.convert(D.format,D.colorSpace),ve=r.convert(D.type),Oe=y(D.internalFormat,be,ve,D.colorSpace),Ne=D.isVideoTexture!==!0,me=j.__version===void 0||C===!0,ze=O.dataReady,Me,Ke=_(D,pe);if(L(i.TEXTURE_CUBE_MAP,D),ee){Ne&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Oe,pe.width,pe.height);for(let fe=0;fe<6;fe++){Me=de[fe].mipmaps;for(let ke=0;ke<Me.length;ke++){let Ie=Me[ke];D.format!==Et?be!==null?Ne?ze&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,0,0,Ie.width,Ie.height,be,Ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,Oe,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,0,0,Ie.width,Ie.height,be,ve,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,Oe,Ie.width,Ie.height,0,be,ve,Ie.data)}}}else{if(Me=D.mipmaps,Ne&&me){Me.length>0&&Ke++;let fe=ce(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Oe,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ae){Ne?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,de[fe].width,de[fe].height,be,ve,de[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Oe,de[fe].width,de[fe].height,0,be,ve,de[fe].data);for(let ke=0;ke<Me.length;ke++){let Ie=Me[ke].image[fe].image;Ne?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,0,0,Ie.width,Ie.height,be,ve,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,Oe,Ie.width,Ie.height,0,be,ve,Ie.data)}}else{Ne?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,be,ve,de[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Oe,be,ve,de[fe]);for(let ke=0;ke<Me.length;ke++){let Ie=Me[ke];Ne?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,0,0,be,ve,Ie.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,Oe,be,ve,Ie.image[fe])}}}f(D)&&b(i.TEXTURE_CUBE_MAP),j.__version=O.version,D.onUpdate&&D.onUpdate(D)}z.__version=D.version})(G,S,w):t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)},this.rebindTextures=function(S,w,G){let z=a.get(S);w!==void 0&&W(z.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&re(S)},this.setupRenderTarget=function(S){let w=S.texture,G=a.get(S),z=a.get(w);S.addEventListener("dispose",E);let D=S.textures,Q=S.isWebGLCubeRenderTarget===!0,C=D.length>1;if(C||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=w.version,s.memory.textures++),Q){G.__webglFramebuffer=[];for(let O=0;O<6;O++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[O]=[];for(let j=0;j<w.mipmaps.length;j++)G.__webglFramebuffer[O][j]=i.createFramebuffer()}else G.__webglFramebuffer[O]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let O=0;O<w.mipmaps.length;O++)G.__webglFramebuffer[O]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(C)for(let O=0,j=D.length;O<j;O++){let P=a.get(D[O]);P.__webglTexture===void 0&&(P.__webglTexture=i.createTexture(),s.memory.textures++)}if(S.samples>0&&ie(S)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let O=0;O<D.length;O++){let j=D[O];G.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[O]);let P=r.convert(j.format,j.colorSpace),U=r.convert(j.type),H=y(j.internalFormat,P,U,j.colorSpace,S.isXRRenderTarget===!0),ee=$(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,H,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,G.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),q(G.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),L(i.TEXTURE_CUBE_MAP,w);for(let O=0;O<6;O++)if(w.mipmaps&&w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)W(G.__webglFramebuffer[O][j],S,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,j);else W(G.__webglFramebuffer[O],S,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);f(w)&&b(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(C){for(let O=0,j=D.length;O<j;O++){let P=D[O],U=a.get(P);t.bindTexture(i.TEXTURE_2D,U.__webglTexture),L(i.TEXTURE_2D,P),W(G.__webglFramebuffer,S,P,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,0),f(P)&&b(i.TEXTURE_2D)}t.unbindTexture()}else{let O=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(O=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,z.__webglTexture),L(O,w),w.mipmaps&&w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)W(G.__webglFramebuffer[j],S,w,i.COLOR_ATTACHMENT0,O,j);else W(G.__webglFramebuffer,S,w,i.COLOR_ATTACHMENT0,O,0);f(w)&&b(O),t.unbindTexture()}S.depthBuffer&&re(S)},this.updateRenderTargetMipmap=function(S){let w=S.textures;for(let G=0,z=w.length;G<z;G++){let D=w[G];if(f(D)){let Q=g(S),C=a.get(D).__webglTexture;t.bindTexture(Q,C),b(Q),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(S){if(S.samples>0){if(ie(S)===!1){let w=S.textures,G=S.width,z=S.height,D=i.COLOR_BUFFER_BIT,Q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,C=a.get(S),O=w.length>1;if(O)for(let j=0;j<w.length;j++)t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,C.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,C.__webglFramebuffer);for(let j=0;j<w.length;j++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(D|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(D|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,C.__webglColorRenderbuffer[j]);let P=a.get(w[j]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,G,z,0,0,G,z,D,i.NEAREST),c===!0&&(ne.length=0,Z.length=0,ne.push(i.COLOR_ATTACHMENT0+j),S.depthBuffer&&S.resolveDepthBuffer===!1&&(ne.push(Q),Z.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let j=0;j<w.length;j++){t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,C.__webglColorRenderbuffer[j]);let P=a.get(w[j]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,C.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let w=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=W,this.useMultisampledRTT=ie}function ng(i,e){return{convert:function(t,a=""){let n,r=Qe.getTransfer(a);if(t===Mt)return i.UNSIGNED_BYTE;if(t===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(t===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===ou)return i.BYTE;if(t===cu)return i.SHORT;if(t===or)return i.UNSIGNED_SHORT;if(t===Dl)return i.INT;if(t===wn)return i.UNSIGNED_INT;if(t===Ct)return i.FLOAT;if(t===ta)return i.HALF_FLOAT;if(t===hu)return i.ALPHA;if(t===du)return i.RGB;if(t===Et)return i.RGBA;if(t===uu)return i.LUMINANCE;if(t===pu)return i.LUMINANCE_ALPHA;if(t===cr)return i.DEPTH_COMPONENT;if(t===gi)return i.DEPTH_STENCIL;if(t===Fa)return i.RED;if(t===Fl)return i.RED_INTEGER;if(t===on)return i.RG;if(t===Ol)return i.RG_INTEGER;if(t===Pl)return i.RGBA_INTEGER;if(t===bs||t===ci||t===ys||t===li)if(r===Xe){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===bs)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===ci)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===ys)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===li)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===bs)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===ci)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===ys)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===li)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===lr||t===Ac||t===hr||t===fc){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===lr)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Ac)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===hr)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===fc)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===dr||t===ur||t===pr){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===dr||t===ur)return r===Xe?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===pr)return r===Xe?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===mi||t===gc||t===mc||t===bc||t===bi||t===yc||t===vc||t===_c||t===xc||t===Ec||t===Mc||t===Ic||t===wc||t===Cc){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===mi)return r===Xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===gc)return r===Xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===mc)return r===Xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===bc)return r===Xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===bi)return r===Xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===yc)return r===Xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===vc)return r===Xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===_c)return r===Xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===xc)return r===Xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Ec)return r===Xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Mc)return r===Xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Ic)return r===Xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===wc)return r===Xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Cc)return r===Xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===hi||t===Sc||t===Ar){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===hi)return r===Xe?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Sc)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ar)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Au||t===Tc||t===Bc||t===Rc){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===hi)return n.COMPRESSED_RED_RGTC1_EXT;if(t===Tc)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Bc)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Rc)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===fi?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var Kc=class extends bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},je=class extends ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},ig={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let a of e.hand.values())this._getHandJoint(t,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,a){let n=null,r=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,a),b=this._getHandJoint(l,v);f!==null&&(b.matrix.fromArray(f.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=f.radius),b.visible=f!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,A=.005;l.inputState.pinching&&u>p+A?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-A&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,a),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,a),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ig)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let a=new je;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[t.jointName]=a,e.add(a)}return e.joints[t.jointName]}},Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,a){if(this.texture===null){let n=new yt;e.properties.get(n).__webglTexture=t.texture,t.depthNear==a.depthNear&&t.depthFar==a.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,a=new Vt({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new br(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends ka{constructor(e,t){super();let a=this,n=null,r=1,s=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,A=null,v=new Wc,f=t.getContextAttributes(),b=null,g=null,y=[],m=[],_=new le,x=null,E=new bt;E.viewport=new Ve;let M=new bt;M.viewport=new Ve;let I=[E,M],R=new Kc,N=null,k=null;function F(Z){let $=m.indexOf(Z.inputSource);if($===-1)return;let ie=y[$];ie!==void 0&&(ie.update(Z.inputSource,Z.frame,l||s),ie.dispatchEvent({type:Z.type,data:Z.inputSource}))}function L(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",L),n.removeEventListener("inputsourceschange",K);for(let Z=0;Z<y.length;Z++){let $=m[Z];$!==null&&(m[Z]=null,y[Z].disconnect($))}N=null,k=null,v.reset(),e.setRenderTarget(b),p=null,u=null,d=null,n=null,g=null,ne.stop(),a.isPresenting=!1,e.setPixelRatio(x),e.setSize(_.width,_.height,!1),a.dispatchEvent({type:"sessionend"})}function K(Z){for(let $=0;$<Z.removed.length;$++){let ie=Z.removed[$],se=m.indexOf(ie);se>=0&&(m[se]=null,y[se].disconnect(ie))}for(let $=0;$<Z.added.length;$++){let ie=Z.added[$],se=m.indexOf(ie);if(se===-1){for(let S=0;S<y.length;S++){if(S>=m.length){m.push(ie),se=S;break}if(m[S]===null){m[S]=ie,se=S;break}}if(se===-1)break}let ce=y[se];ce&&ce.connect(ie)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let $=y[Z];return $===void 0&&($=new nr,y[Z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Z){let $=y[Z];return $===void 0&&($=new nr,y[Z]=$),$.getGripSpace()},this.getHand=function(Z){let $=y[Z];return $===void 0&&($=new nr,y[Z]=$),$.getHandSpace()},this.setFramebufferScaleFactor=function(Z){r=Z,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return A},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(b=e.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",L),n.addEventListener("inputsourceschange",K),f.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(_),n.renderState.layers===void 0){let $={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,t,$),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),g=new Da(p.framebufferWidth,p.framebufferHeight,{format:Et,type:Mt,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let $=null,ie=null,se=null;f.depth&&(se=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=f.stencil?gi:cr,ie=f.stencil?fi:wn);let ce={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};d=new XRWebGLBinding(n,t),u=d.createProjectionLayer(ce),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),g=new Da(u.textureWidth,u.textureHeight,{format:Et,type:Mt,depthTexture:new Ts(u.textureWidth,u.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await n.requestReferenceSpace(o),ne.setContext(n),ne.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let V=new T,W=new T;function q(Z,$){$===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices($.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let $=Z.near,ie=Z.far;v.texture!==null&&(v.depthNear>0&&($=v.depthNear),v.depthFar>0&&(ie=v.depthFar)),R.near=M.near=E.near=$,R.far=M.far=E.far=ie,N===R.near&&k===R.far||(n.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,k=R.far),E.layers.mask=2|Z.layers.mask,M.layers.mask=4|Z.layers.mask,R.layers.mask=E.layers.mask|M.layers.mask;let se=Z.parent,ce=R.cameras;q(R,se);for(let S=0;S<ce.length;S++)q(ce[S],se);ce.length===2?(function(S,w,G){V.setFromMatrixPosition(w.matrixWorld),W.setFromMatrixPosition(G.matrixWorld);let z=V.distanceTo(W),D=w.projectionMatrix.elements,Q=G.projectionMatrix.elements,C=D[14]/(D[10]-1),O=D[14]/(D[10]+1),j=(D[9]+1)/D[5],P=(D[9]-1)/D[5],U=(D[8]-1)/D[0],H=(Q[8]+1)/Q[0],ee=C*U,ae=C*H,de=z/(-U+H),pe=de*-U;if(w.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(pe),S.translateZ(de),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),D[10]===-1)S.projectionMatrix.copy(w.projectionMatrix),S.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let be=C+de,ve=O+de,Oe=ee-pe,Ne=ae+(z-pe),me=j*O/ve*be,ze=P*O/ve*be;S.projectionMatrix.makePerspective(Oe,Ne,me,ze,be,ve),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}})(R,E,M):R.projectionMatrix.copy(E.projectionMatrix),(function(S,w,G){G===null?S.matrix.copy(w.matrixWorld):(S.matrix.copy(G.matrixWorld),S.matrix.invert(),S.matrix.multiply(w.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(w.projectionMatrix),S.projectionMatrixInverse.copy(w.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=2*xi*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)})(Z,R,se)},this.getCamera=function(){return R},this.getFoveation=function(){if(u!==null||p!==null)return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(R)};let re=null,ne=new yu;ne.setAnimationLoop((function(Z,$){if(h=$.getViewerPose(l||s),A=$,h!==null){let ie=h.views;p!==null&&(e.setRenderTargetFramebuffer(g,p.framebuffer),e.setRenderTarget(g));let se=!1;ie.length!==R.cameras.length&&(R.cameras.length=0,se=!0);for(let S=0;S<ie.length;S++){let w=ie[S],G=null;if(p!==null)G=p.getViewport(w);else{let D=d.getViewSubImage(u,w);G=D.viewport,S===0&&(e.setRenderTargetTextures(g,D.colorTexture,u.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(g))}let z=I[S];z===void 0&&(z=new bt,z.layers.enable(S),z.viewport=new Ve,I[S]=z),z.matrix.fromArray(w.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(w.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(G.x,G.y,G.width,G.height),S===0&&(R.matrix.copy(z.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),se===!0&&R.cameras.push(z)}let ce=n.enabledFeatures;if(ce&&ce.includes("depth-sensing")){let S=d.getDepthInformation(ie[0]);S&&S.isValid&&S.texture&&v.init(e,S,n.renderState)}}for(let ie=0;ie<y.length;ie++){let se=m[ie],ce=y[ie];se!==null&&ce!==void 0&&ce.update(se,$,l||s)}re&&re(Z,$),$.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:$}),A=null})),this.setAnimationLoop=function(Z){re=Z},this.dispose=function(){}}},vn=new Zt,rg=new _e;function sg(i,e){function t(n,r){n.matrixAutoUpdate===!0&&n.updateMatrix(),r.value.copy(n.matrix)}function a(n,r){n.opacity.value=r.opacity,r.color&&n.diffuse.value.copy(r.color),r.emissive&&n.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(n.map.value=r.map,t(r.map,n.mapTransform)),r.alphaMap&&(n.alphaMap.value=r.alphaMap,t(r.alphaMap,n.alphaMapTransform)),r.bumpMap&&(n.bumpMap.value=r.bumpMap,t(r.bumpMap,n.bumpMapTransform),n.bumpScale.value=r.bumpScale,r.side===1&&(n.bumpScale.value*=-1)),r.normalMap&&(n.normalMap.value=r.normalMap,t(r.normalMap,n.normalMapTransform),n.normalScale.value.copy(r.normalScale),r.side===1&&n.normalScale.value.negate()),r.displacementMap&&(n.displacementMap.value=r.displacementMap,t(r.displacementMap,n.displacementMapTransform),n.displacementScale.value=r.displacementScale,n.displacementBias.value=r.displacementBias),r.emissiveMap&&(n.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,n.emissiveMapTransform)),r.specularMap&&(n.specularMap.value=r.specularMap,t(r.specularMap,n.specularMapTransform)),r.alphaTest>0&&(n.alphaTest.value=r.alphaTest);let s=e.get(r),o=s.envMap,c=s.envMapRotation;o&&(n.envMap.value=o,vn.copy(c),vn.x*=-1,vn.y*=-1,vn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(vn.y*=-1,vn.z*=-1),n.envMapRotation.value.setFromMatrix4(rg.makeRotationFromEuler(vn)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=r.reflectivity,n.ior.value=r.ior,n.refractionRatio.value=r.refractionRatio),r.lightMap&&(n.lightMap.value=r.lightMap,n.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,n.lightMapTransform)),r.aoMap&&(n.aoMap.value=r.aoMap,n.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,r){r.color.getRGB(n.fogColor.value,bu(i)),r.isFog?(n.fogNear.value=r.near,n.fogFar.value=r.far):r.isFogExp2&&(n.fogDensity.value=r.density)},refreshMaterialUniforms:function(n,r,s,o,c){r.isMeshBasicMaterial||r.isMeshLambertMaterial?a(n,r):r.isMeshToonMaterial?(a(n,r),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(n,r)):r.isMeshPhongMaterial?(a(n,r),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(n,r)):r.isMeshStandardMaterial?(a(n,r),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(n,r),r.isMeshPhysicalMaterial&&(function(l,h,d){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=d.texture,l.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(n,r,c)):r.isMeshMatcapMaterial?(a(n,r),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(n,r)):r.isMeshDepthMaterial?a(n,r):r.isMeshDistanceMaterial?(a(n,r),(function(l,h){let d=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(d.matrixWorld),l.nearDistance.value=d.shadow.camera.near,l.farDistance.value=d.shadow.camera.far})(n,r)):r.isMeshNormalMaterial?a(n,r):r.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(n,r),r.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(n,r)):r.isPointsMaterial?(function(l,h,d,u){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*d,l.scale.value=.5*u,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,r,s,o):r.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,r):r.isShadowMaterial?(n.color.value.copy(r.color),n.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function og(i,e,t,a){let n={},r={},s=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(d,u,p,A){let v=d.value,f=u+"_"+p;if(A[f]===void 0)return A[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let b=A[f];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return A[f]=v,!0}else if(b.equals(v)===!1)return b.copy(v),!0}return!1}function l(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=s.indexOf(u.__bindingPointIndex);s.splice(p,1),i.deleteBuffer(n[u.id]),delete n[u.id],delete r[u.id]}return{bind:function(d,u){let p=u.program;a.uniformBlockBinding(d,p)},update:function(d,u){let p=n[d.id];p===void 0&&((function(f){let b=f.uniforms,g=0,y=16;for(let _=0,x=b.length;_<x;_++){let E=Array.isArray(b[_])?b[_]:[b[_]];for(let M=0,I=E.length;M<I;M++){let R=E[M],N=Array.isArray(R.value)?R.value:[R.value];for(let k=0,F=N.length;k<F;k++){let L=l(N[k]),K=g%y,V=K%L.boundary,W=K+V;g+=V,W!==0&&y-W<L.storage&&(g+=y-W),R.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=g,g+=L.storage}}}let m=g%y;m>0&&(g+=y-m),f.__size=g,f.__cache={}})(d),p=(function(f){let b=(function(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=b;let g=i.createBuffer(),y=f.__size,m=f.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,y,m),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,g),g})(d),n[d.id]=p,d.addEventListener("dispose",h));let A=u.program;a.updateUBOMapping(d,A);let v=e.render.frame;r[d.id]!==v&&((function(f){let b=n[f.id],g=f.uniforms,y=f.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let m=0,_=g.length;m<_;m++){let x=Array.isArray(g[m])?g[m]:[g[m]];for(let E=0,M=x.length;E<M;E++){let I=x[E];if(c(I,m,E,y)===!0){let R=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],k=0;for(let F=0;F<N.length;F++){let L=N[F],K=l(L);typeof L=="number"||typeof L=="boolean"?(I.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,R+k,I.__data)):L.isMatrix3?(I.__data[0]=L.elements[0],I.__data[1]=L.elements[1],I.__data[2]=L.elements[2],I.__data[3]=0,I.__data[4]=L.elements[3],I.__data[5]=L.elements[4],I.__data[6]=L.elements[5],I.__data[7]=0,I.__data[8]=L.elements[6],I.__data[9]=L.elements[7],I.__data[10]=L.elements[8],I.__data[11]=0):(L.toArray(I.__data,k),k+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(d),r[d.id]=v)},dispose:function(){for(let d in n)i.deleteBuffer(n[d]);s=[],n={},r={}}}}var Bs=class{constructor(e={}){let{canvas:t=gA(),context:a=null,depth:n=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=a.getContextAttributes().alpha}else p=s;let A=new Uint32Array(4),v=new Int32Array(4),f=null,b=null,g=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ht,this.toneMapping=0,this.toneMappingExposure=1;let m=this,_=!1,x=0,E=0,M=null,I=-1,R=null,N=new Ve,k=new Ve,F=null,L=new ye(0),K=0,V=t.width,W=t.height,q=1,re=null,ne=null,Z=new Ve(0,0,V,W),$=new Ve(0,0,V,W),ie=!1,se=new wi,ce=!1,S=!1,w=new _e,G=new _e,z=new T,D=new Ve,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},C=!1;function O(){return M===null?q:1}let j,P,U,H,ee,ae,de,pe,be,ve,Oe,Ne,me,ze,Me,Ke,fe,ke,Ie,za,st,Ye,St,ia,X=a;function Qt(B,J){return t.getContext(B,J)}try{let B={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ra,!1),t.addEventListener("webglcontextrestored",un,!1),t.addEventListener("webglcontextcreationerror",yo,!1),X===null){let J="webgl2";if(X=Qt(J,B),X===null)throw Qt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}function dn(){j=new GA(X),j.init(),Ye=new ng(X,j),P=new FA(X,j,e,Ye),U=new tg(X,j),P.reverseDepthBuffer&&u&&U.buffers.depth.setReversed(!0),H=new jA(X),ee=new Vf,ae=new ag(X,j,U,ee,P,Ye,H),de=new PA(m),pe=new QA(m),be=new NA(X),St=new LA(X,be),ve=new zA(X,be,H,St),Oe=new KA(X,ve,be,H),Ie=new VA(X,P,ae),Ke=new OA(ee),Ne=new jf(m,de,pe,j,P,St,Ke),me=new sg(m,ee),ze=new Wf,Me=new Zf(j),ke=new DA(m,de,pe,U,Oe,p,c),fe=new $f(m,Oe,P),ia=new og(X,H,P,U),za=new UA(X,j,H),st=new HA(X,j,H),H.programs=Ne.programs,m.capabilities=P,m.extensions=j,m.properties=ee,m.renderLists=ze,m.shadowMap=fe,m.state=U,m.info=H}dn();let et=new qc(m,X);function ra(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function un(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let B=H.autoReset,J=fe.enabled,te=fe.autoUpdate,oe=fe.needsUpdate,Y=fe.type;dn(),H.autoReset=B,fe.enabled=J,fe.autoUpdate=te,fe.needsUpdate=oe,fe.type=Y}function yo(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Gi(B){let J=B.target;J.removeEventListener("dispose",Gi),(function(te){(function(oe){let Y=ee.get(oe).programs;Y!==void 0&&(Y.forEach((function(he){Ne.releaseProgram(he)})),oe.isShaderMaterial&&Ne.releaseShaderCache(oe))})(te),ee.remove(te)})(J)}function Or(B,J,te){B.transparent===!0&&B.side===2&&B.forceSinglePass===!1?(B.side=1,B.needsUpdate=!0,Gt(B,J,te),B.side=0,B.needsUpdate=!0,Gt(B,J,te),B.side=2):Gt(B,J,te)}this.xr=et,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let B=j.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=j.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(B){B!==void 0&&(q=B,this.setSize(V,W,!1))},this.getSize=function(B){return B.set(V,W)},this.setSize=function(B,J,te=!0){et.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(V=B,W=J,t.width=Math.floor(B*q),t.height=Math.floor(J*q),te===!0&&(t.style.width=B+"px",t.style.height=J+"px"),this.setViewport(0,0,B,J))},this.getDrawingBufferSize=function(B){return B.set(V*q,W*q).floor()},this.setDrawingBufferSize=function(B,J,te){V=B,W=J,q=te,t.width=Math.floor(B*te),t.height=Math.floor(J*te),this.setViewport(0,0,B,J)},this.getCurrentViewport=function(B){return B.copy(N)},this.getViewport=function(B){return B.copy(Z)},this.setViewport=function(B,J,te,oe){B.isVector4?Z.set(B.x,B.y,B.z,B.w):Z.set(B,J,te,oe),U.viewport(N.copy(Z).multiplyScalar(q).round())},this.getScissor=function(B){return B.copy($)},this.setScissor=function(B,J,te,oe){B.isVector4?$.set(B.x,B.y,B.z,B.w):$.set(B,J,te,oe),U.scissor(k.copy($).multiplyScalar(q).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(B){U.setScissorTest(ie=B)},this.setOpaqueSort=function(B){re=B},this.setTransparentSort=function(B){ne=B},this.getClearColor=function(B){return B.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(B=!0,J=!0,te=!0){let oe=0;if(B){let Y=!1;if(M!==null){let he=M.texture.format;Y=he===Pl||he===Ol||he===Fl}if(Y){let he=M.texture.type,Ae=he===Mt||he===wn||he===or||he===fi||he===Ll||he===Ul,ge=ke.getClearColor(),xe=ke.getClearAlpha(),Te=ge.r,Be=ge.g,Ee=ge.b;Ae?(A[0]=Te,A[1]=Be,A[2]=Ee,A[3]=xe,X.clearBufferuiv(X.COLOR,0,A)):(v[0]=Te,v[1]=Be,v[2]=Ee,v[3]=xe,X.clearBufferiv(X.COLOR,0,v))}else oe|=X.COLOR_BUFFER_BIT}J&&(oe|=X.DEPTH_BUFFER_BIT),te&&(oe|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ra,!1),t.removeEventListener("webglcontextrestored",un,!1),t.removeEventListener("webglcontextcreationerror",yo,!1),ze.dispose(),Me.dispose(),ee.dispose(),de.dispose(),pe.dispose(),Oe.dispose(),St.dispose(),ia.dispose(),Ne.dispose(),et.dispose(),et.removeEventListener("sessionstart",zn),et.removeEventListener("sessionend",Pr),Ea.stop()},this.renderBufferDirect=function(B,J,te,oe,Y,he){J===null&&(J=Q);let Ae=Y.isMesh&&Y.matrixWorld.determinant()<0,ge=(function(Ge,Dt,wt,Le,Ce){Dt.isScene!==!0&&(Dt=Q),ae.resetTextureUnits();let sa=Dt.fog,vo=Le.isMeshStandardMaterial?Dt.environment:null,zi=M===null?m.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:It,Hn=(Le.isMeshStandardMaterial?pe:de).get(Le.envMap||vo),_o=Le.vertexColors===!0&&!!wt.attributes.color&&wt.attributes.color.itemSize===4,xo=!!wt.attributes.tangent&&(!!Le.normalMap||Le.anisotropy>0),Eo=!!wt.morphAttributes.position,Ha=!!wt.morphAttributes.normal,Cp=!!wt.morphAttributes.color,Oh=0;Le.toneMapped&&(M!==null&&M.isXRRenderTarget!==!0||(Oh=m.toneMapping));let Ph=wt.morphAttributes.position||wt.morphAttributes.normal||wt.morphAttributes.color,Sp=Ph!==void 0?Ph.length:0,Pe=ee.get(Le),Tp=b.state.lights;if(ce===!0&&(S===!0||Ge!==R)){let qt=Ge===R&&Le.id===I;Ke.setState(Le,Ge,qt)}let oa=!1;Le.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==Tp.state.version||Pe.outputColorSpace!==zi||Ce.isBatchedMesh&&Pe.batching===!1?oa=!0:Ce.isBatchedMesh||Pe.batching!==!0?Ce.isBatchedMesh&&Pe.batchingColor===!0&&Ce.colorTexture===null||Ce.isBatchedMesh&&Pe.batchingColor===!1&&Ce.colorTexture!==null||Ce.isInstancedMesh&&Pe.instancing===!1?oa=!0:Ce.isInstancedMesh||Pe.instancing!==!0?Ce.isSkinnedMesh&&Pe.skinning===!1?oa=!0:Ce.isSkinnedMesh||Pe.skinning!==!0?Ce.isInstancedMesh&&Pe.instancingColor===!0&&Ce.instanceColor===null||Ce.isInstancedMesh&&Pe.instancingColor===!1&&Ce.instanceColor!==null||Ce.isInstancedMesh&&Pe.instancingMorph===!0&&Ce.morphTexture===null||Ce.isInstancedMesh&&Pe.instancingMorph===!1&&Ce.morphTexture!==null||Pe.envMap!==Hn||Le.fog===!0&&Pe.fog!==sa?oa=!0:Pe.numClippingPlanes===void 0||Pe.numClippingPlanes===Ke.numPlanes&&Pe.numIntersection===Ke.numIntersection?(Pe.vertexAlphas!==_o||Pe.vertexTangents!==xo||Pe.morphTargets!==Eo||Pe.morphNormals!==Ha||Pe.morphColors!==Cp||Pe.toneMapping!==Oh||Pe.morphTargetsCount!==Sp)&&(oa=!0):oa=!0:oa=!0:oa=!0:oa=!0:(oa=!0,Pe.__version=Le.version);let pn=Pe.currentProgram;oa===!0&&(pn=Gt(Le,Dt,Ce));let Qh=!1,Hi=!1,Mo=!1,dt=pn.getUniforms(),ja=Pe.uniforms;if(U.useProgram(pn.program)&&(Qh=!0,Hi=!0,Mo=!0),Le.id!==I&&(I=Le.id,Hi=!0),Qh||R!==Ge){U.buffers.depth.getReversed()?(w.copy(Ge.projectionMatrix),(function(An){let rt=An.elements;rt[2]=.5*rt[2]+.5*rt[3],rt[6]=.5*rt[6]+.5*rt[7],rt[10]=.5*rt[10]+.5*rt[11],rt[14]=.5*rt[14]+.5*rt[15]})(w),(function(An){let rt=An.elements;rt[11]===-1?(rt[10]=-rt[10]-1,rt[14]=-rt[14]):(rt[10]=-rt[10],rt[14]=1-rt[14])})(w),dt.setValue(X,"projectionMatrix",w)):dt.setValue(X,"projectionMatrix",Ge.projectionMatrix),dt.setValue(X,"viewMatrix",Ge.matrixWorldInverse);let qt=dt.map.cameraPosition;qt!==void 0&&qt.setValue(X,z.setFromMatrixPosition(Ge.matrixWorld)),P.logarithmicDepthBuffer&&dt.setValue(X,"logDepthBufFC",2/(Math.log(Ge.far+1)/Math.LN2)),(Le.isMeshPhongMaterial||Le.isMeshToonMaterial||Le.isMeshLambertMaterial||Le.isMeshBasicMaterial||Le.isMeshStandardMaterial||Le.isShaderMaterial)&&dt.setValue(X,"isOrthographic",Ge.isOrthographicCamera===!0),R!==Ge&&(R=Ge,Hi=!0,Mo=!0)}if(Ce.isSkinnedMesh){dt.setOptional(X,Ce,"bindMatrix"),dt.setOptional(X,Ce,"bindMatrixInverse");let qt=Ce.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),dt.setValue(X,"boneTexture",qt.boneTexture,ae))}Ce.isBatchedMesh&&(dt.setOptional(X,Ce,"batchingTexture"),dt.setValue(X,"batchingTexture",Ce._matricesTexture,ae),dt.setOptional(X,Ce,"batchingIdTexture"),dt.setValue(X,"batchingIdTexture",Ce._indirectTexture,ae),dt.setOptional(X,Ce,"batchingColorTexture"),Ce._colorsTexture!==null&&dt.setValue(X,"batchingColorTexture",Ce._colorsTexture,ae));let Io=wt.morphAttributes;Io.position===void 0&&Io.normal===void 0&&Io.color===void 0||Ie.update(Ce,wt,pn),(Hi||Pe.receiveShadow!==Ce.receiveShadow)&&(Pe.receiveShadow=Ce.receiveShadow,dt.setValue(X,"receiveShadow",Ce.receiveShadow)),Le.isMeshGouraudMaterial&&Le.envMap!==null&&(ja.envMap.value=Hn,ja.flipEnvMap.value=Hn.isCubeTexture&&Hn.isRenderTargetTexture===!1?-1:1),Le.isMeshStandardMaterial&&Le.envMap===null&&Dt.environment!==null&&(ja.envMapIntensity.value=Dt.environmentIntensity),Hi&&(dt.setValue(X,"toneMappingExposure",m.toneMappingExposure),Pe.needsLights&&(ca=Mo,(ma=ja).ambientLightColor.needsUpdate=ca,ma.lightProbe.needsUpdate=ca,ma.directionalLights.needsUpdate=ca,ma.directionalLightShadows.needsUpdate=ca,ma.pointLights.needsUpdate=ca,ma.pointLightShadows.needsUpdate=ca,ma.spotLights.needsUpdate=ca,ma.spotLightShadows.needsUpdate=ca,ma.rectAreaLights.needsUpdate=ca,ma.hemisphereLights.needsUpdate=ca),sa&&Le.fog===!0&&me.refreshFogUniforms(ja,sa),me.refreshMaterialUniforms(ja,Le,q,W,b.state.transmissionRenderTarget[Ge.id]),pi.upload(X,Tt(Pe),ja,ae));var ma,ca;if(Le.isShaderMaterial&&Le.uniformsNeedUpdate===!0&&(pi.upload(X,Tt(Pe),ja,ae),Le.uniformsNeedUpdate=!1),Le.isSpriteMaterial&&dt.setValue(X,"center",Ce.center),dt.setValue(X,"modelViewMatrix",Ce.modelViewMatrix),dt.setValue(X,"normalMatrix",Ce.normalMatrix),dt.setValue(X,"modelMatrix",Ce.matrixWorld),Le.isShaderMaterial||Le.isRawShaderMaterial){let qt=Le.uniformsGroups;for(let An=0,rt=qt.length;An<rt;An++){let Gh=qt[An];ia.update(Gh,pn),ia.bind(Gh,pn)}}return pn})(B,J,te,oe,Y);U.setMaterial(oe,Ae);let xe=te.index,Te=1;if(oe.wireframe===!0){if(xe=ve.getWireframeAttribute(te),xe===void 0)return;Te=2}let Be=te.drawRange,Ee=te.attributes.position,Ue=Be.start*Te,lt=(Be.start+Be.count)*Te;he!==null&&(Ue=Math.max(Ue,he.start*Te),lt=Math.min(lt,(he.start+he.count)*Te)),xe!==null?(Ue=Math.max(Ue,0),lt=Math.min(lt,xe.count)):Ee!=null&&(Ue=Math.max(Ue,0),lt=Math.min(lt,Ee.count));let tt=lt-Ue;if(tt<0||tt===1/0)return;let gt;St.setup(Y,oe,ge,te,xe);let nt=za;if(xe!==null&&(gt=be.get(xe),nt=st,nt.setIndex(gt)),Y.isMesh)oe.wireframe===!0?(U.setLineWidth(oe.wireframeLinewidth*O()),nt.setMode(X.LINES)):nt.setMode(X.TRIANGLES);else if(Y.isLine){let Ge=oe.linewidth;Ge===void 0&&(Ge=1),U.setLineWidth(Ge*O()),Y.isLineSegments?nt.setMode(X.LINES):Y.isLineLoop?nt.setMode(X.LINE_LOOP):nt.setMode(X.LINE_STRIP)}else Y.isPoints?nt.setMode(X.POINTS):Y.isSprite&&nt.setMode(X.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)nt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))nt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ge=Y._multiDrawStarts,Dt=Y._multiDrawCounts,wt=Y._multiDrawCount,Le=xe?be.get(xe).bytesPerElement:1,Ce=ee.get(oe).currentProgram.getUniforms();for(let sa=0;sa<wt;sa++)Ce.setValue(X,"_gl_DrawID",sa),nt.render(Ge[sa]/Le,Dt[sa])}else if(Y.isInstancedMesh)nt.renderInstances(Ue,tt,Y.count);else if(te.isInstancedBufferGeometry){let Ge=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Dt=Math.min(te.instanceCount,Ge);nt.renderInstances(Ue,tt,Dt)}else nt.render(Ue,tt)},this.compile=function(B,J,te=null){te===null&&(te=B),b=Me.get(te),b.init(J),y.push(b),te.traverseVisible((function(Y){Y.isLight&&Y.layers.test(J.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))})),B!==te&&B.traverseVisible((function(Y){Y.isLight&&Y.layers.test(J.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))})),b.setupLights();let oe=new Set;return B.traverse((function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let he=Y.material;if(he)if(Array.isArray(he))for(let Ae=0;Ae<he.length;Ae++){let ge=he[Ae];Or(ge,te,Y),oe.add(ge)}else Or(he,te,Y),oe.add(he)})),y.pop(),b=null,oe},this.compileAsync=function(B,J,te=null){let oe=this.compile(B,J,te);return new Promise((Y=>{function he(){oe.forEach((function(Ae){ee.get(Ae).currentProgram.isReady()&&oe.delete(Ae)})),oe.size!==0?setTimeout(he,10):Y(B)}j.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)}))};let xa=null;function zn(){Ea.stop()}function Pr(){Ea.start()}let Ea=new yu;function De(B,J,te,oe){if(B.visible===!1)return;if(B.layers.test(J.layers)){if(B.isGroup)te=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(J);else if(B.isLight)b.pushLight(B),B.castShadow&&b.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||se.intersectsSprite(B)){oe&&D.setFromMatrixPosition(B.matrixWorld).applyMatrix4(G);let he=Oe.update(B),Ae=B.material;Ae.visible&&f.push(B,he,Ae,te,D.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||se.intersectsObject(B))){let he=Oe.update(B),Ae=B.material;if(oe&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),D.copy(B.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),D.copy(he.boundingSphere.center)),D.applyMatrix4(B.matrixWorld).applyMatrix4(G)),Array.isArray(Ae)){let ge=he.groups;for(let xe=0,Te=ge.length;xe<Te;xe++){let Be=ge[xe],Ee=Ae[Be.materialIndex];Ee&&Ee.visible&&f.push(B,he,Ee,te,D.z,Be)}}else Ae.visible&&f.push(B,he,Ae,te,D.z,null)}}let Y=B.children;for(let he=0,Ae=Y.length;he<Ae;he++)De(Y[he],J,te,oe)}function He(B,J,te,oe){let Y=B.opaque,he=B.transmissive,Ae=B.transparent;b.setupLightsView(te),ce===!0&&Ke.setGlobalState(m.clippingPlanes,te),oe&&U.viewport(N.copy(oe)),Y.length>0&&at(Y,J,te),he.length>0&&at(he,J,te),Ae.length>0&&at(Ae,J,te),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Ze(B,J,te,oe){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;b.state.transmissionRenderTarget[oe.id]===void 0&&(b.state.transmissionRenderTarget[oe.id]=new Da(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?ta:Mt,minFilter:Aa,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let Y=b.state.transmissionRenderTarget[oe.id],he=oe.viewport||N;Y.setSize(he.z,he.w);let Ae=m.getRenderTarget();m.setRenderTarget(Y),m.getClearColor(L),K=m.getClearAlpha(),K<1&&m.setClearColor(16777215,.5),m.clear(),C&&ke.render(te);let ge=m.toneMapping;m.toneMapping=0;let xe=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),b.setupLightsView(oe),ce===!0&&Ke.setGlobalState(m.clippingPlanes,oe),at(B,te,oe),ae.updateMultisampleRenderTarget(Y),ae.updateRenderTargetMipmap(Y),j.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Be=0,Ee=J.length;Be<Ee;Be++){let Ue=J[Be],lt=Ue.object,tt=Ue.geometry,gt=Ue.material,nt=Ue.group;if(gt.side===2&&lt.layers.test(oe.layers)){let Ge=gt.side;gt.side=1,gt.needsUpdate=!0,Ma(lt,te,oe,tt,gt,nt),gt.side=Ge,gt.needsUpdate=!0,Te=!0}}Te===!0&&(ae.updateMultisampleRenderTarget(Y),ae.updateRenderTargetMipmap(Y))}m.setRenderTarget(Ae),m.setClearColor(L,K),xe!==void 0&&(oe.viewport=xe),m.toneMapping=ge}function at(B,J,te){let oe=J.isScene===!0?J.overrideMaterial:null;for(let Y=0,he=B.length;Y<he;Y++){let Ae=B[Y],ge=Ae.object,xe=Ae.geometry,Te=oe===null?Ae.material:oe,Be=Ae.group;ge.layers.test(te.layers)&&Ma(ge,J,te,xe,Te,Be)}}function Ma(B,J,te,oe,Y,he){B.onBeforeRender(m,J,te,oe,Y,he),B.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),Y.onBeforeRender(m,J,te,oe,B,he),Y.transparent===!0&&Y.side===2&&Y.forceSinglePass===!1?(Y.side=1,Y.needsUpdate=!0,m.renderBufferDirect(te,J,oe,Y,B,he),Y.side=0,Y.needsUpdate=!0,m.renderBufferDirect(te,J,oe,Y,B,he),Y.side=2):m.renderBufferDirect(te,J,oe,Y,B,he),B.onAfterRender(m,J,te,oe,Y,he)}function Gt(B,J,te){J.isScene!==!0&&(J=Q);let oe=ee.get(B),Y=b.state.lights,he=b.state.shadowsArray,Ae=Y.state.version,ge=Ne.getParameters(B,Y.state,he,J,te),xe=Ne.getProgramCacheKey(ge),Te=oe.programs;oe.environment=B.isMeshStandardMaterial?J.environment:null,oe.fog=J.fog,oe.envMap=(B.isMeshStandardMaterial?pe:de).get(B.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&B.envMap===null?J.environmentRotation:B.envMapRotation,Te===void 0&&(B.addEventListener("dispose",Gi),Te=new Map,oe.programs=Te);let Be=Te.get(xe);if(Be!==void 0){if(oe.currentProgram===Be&&oe.lightsStateVersion===Ae)return Wt(B,ge),Be}else ge.uniforms=Ne.getUniforms(B),B.onBeforeCompile(ge,m),Be=Ne.acquireProgram(ge,xe),Te.set(xe,Be),oe.uniforms=ge.uniforms;let Ee=oe.uniforms;return(B.isShaderMaterial||B.isRawShaderMaterial)&&B.clipping!==!0||(Ee.clippingPlanes=Ke.uniform),Wt(B,ge),oe.needsLights=(function(Ue){return Ue.isMeshLambertMaterial||Ue.isMeshToonMaterial||Ue.isMeshPhongMaterial||Ue.isMeshStandardMaterial||Ue.isShadowMaterial||Ue.isShaderMaterial&&Ue.lights===!0})(B),oe.lightsStateVersion=Ae,oe.needsLights&&(Ee.ambientLightColor.value=Y.state.ambient,Ee.lightProbe.value=Y.state.probe,Ee.directionalLights.value=Y.state.directional,Ee.directionalLightShadows.value=Y.state.directionalShadow,Ee.spotLights.value=Y.state.spot,Ee.spotLightShadows.value=Y.state.spotShadow,Ee.rectAreaLights.value=Y.state.rectArea,Ee.ltc_1.value=Y.state.rectAreaLTC1,Ee.ltc_2.value=Y.state.rectAreaLTC2,Ee.pointLights.value=Y.state.point,Ee.pointLightShadows.value=Y.state.pointShadow,Ee.hemisphereLights.value=Y.state.hemi,Ee.directionalShadowMap.value=Y.state.directionalShadowMap,Ee.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ee.spotShadowMap.value=Y.state.spotShadowMap,Ee.spotLightMatrix.value=Y.state.spotLightMatrix,Ee.spotLightMap.value=Y.state.spotLightMap,Ee.pointShadowMap.value=Y.state.pointShadowMap,Ee.pointShadowMatrix.value=Y.state.pointShadowMatrix),oe.currentProgram=Be,oe.uniformsList=null,Be}function Tt(B){if(B.uniformsList===null){let J=B.currentProgram.getUniforms();B.uniformsList=pi.seqWithValue(J.seq,B.uniforms)}return B.uniformsList}function Wt(B,J){let te=ee.get(B);te.outputColorSpace=J.outputColorSpace,te.batching=J.batching,te.batchingColor=J.batchingColor,te.instancing=J.instancing,te.instancingColor=J.instancingColor,te.instancingMorph=J.instancingMorph,te.skinning=J.skinning,te.morphTargets=J.morphTargets,te.morphNormals=J.morphNormals,te.morphColors=J.morphColors,te.morphTargetsCount=J.morphTargetsCount,te.numClippingPlanes=J.numClippingPlanes,te.numIntersection=J.numClipIntersection,te.vertexAlphas=J.vertexAlphas,te.vertexTangents=J.vertexTangents,te.toneMapping=J.toneMapping}Ea.setAnimationLoop((function(B){xa&&xa(B)})),typeof self<"u"&&Ea.setContext(self),this.setAnimationLoop=function(B){xa=B,et.setAnimationLoop(B),B===null?Ea.stop():Ea.start()},et.addEventListener("sessionstart",zn),et.addEventListener("sessionend",Pr),this.render=function(B,J){if(J!==void 0&&J.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(_===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(J),J=et.getCamera()),B.isScene===!0&&B.onBeforeRender(m,B,J,M),b=Me.get(B,y.length),b.init(J),y.push(b),G.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),se.setFromProjectionMatrix(G),S=this.localClippingEnabled,ce=Ke.init(this.clippingPlanes,S),f=ze.get(B,g.length),f.init(),g.push(f),et.enabled===!0&&et.isPresenting===!0){let he=m.xr.getDepthSensingMesh();he!==null&&De(he,J,-1/0,m.sortObjects)}De(B,J,0,m.sortObjects),f.finish(),m.sortObjects===!0&&f.sort(re,ne),C=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,C&&ke.addToRenderList(f,B),this.info.render.frame++,ce===!0&&Ke.beginShadows();let te=b.state.shadowsArray;fe.render(te,B,J),ce===!0&&Ke.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=f.opaque,Y=f.transmissive;if(b.setupLights(),J.isArrayCamera){let he=J.cameras;if(Y.length>0)for(let Ae=0,ge=he.length;Ae<ge;Ae++)Ze(oe,Y,B,he[Ae]);C&&ke.render(B);for(let Ae=0,ge=he.length;Ae<ge;Ae++){let xe=he[Ae];He(f,B,xe,xe.viewport)}}else Y.length>0&&Ze(oe,Y,B,J),C&&ke.render(B),He(f,B,J);M!==null&&(ae.updateMultisampleRenderTarget(M),ae.updateRenderTargetMipmap(M)),B.isScene===!0&&B.onAfterRender(m,B,J),St.resetDefaultState(),I=-1,R=null,y.pop(),y.length>0?(b=y[y.length-1],ce===!0&&Ke.setGlobalState(m.clippingPlanes,b.state.camera)):b=null,g.pop(),f=g.length>0?g[g.length-1]:null},this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(B,J,te){ee.get(B.texture).__webglTexture=J,ee.get(B.depthTexture).__webglTexture=te;let oe=ee.get(B);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=te===void 0,oe.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(B,J){let te=ee.get(B);te.__webglFramebuffer=J,te.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(B,J=0,te=0){M=B,x=J,E=te;let oe=!0,Y=null,he=!1,Ae=!1;if(B){let ge=ee.get(B);if(ge.__useDefaultFramebuffer!==void 0)U.bindFramebuffer(X.FRAMEBUFFER,null),oe=!1;else if(ge.__webglFramebuffer===void 0)ae.setupRenderTarget(B);else if(ge.__hasExternalTextures)ae.rebindTextures(B,ee.get(B.texture).__webglTexture,ee.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let Be=B.depthTexture;if(ge.__boundDepthTexture!==Be){if(Be!==null&&ee.has(Be)&&(B.width!==Be.image.width||B.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(B)}}let xe=B.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(Ae=!0);let Te=ee.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Y=Array.isArray(Te[J])?Te[J][te]:Te[J],he=!0):Y=B.samples>0&&ae.useMultisampledRTT(B)===!1?ee.get(B).__webglMultisampledFramebuffer:Array.isArray(Te)?Te[te]:Te,N.copy(B.viewport),k.copy(B.scissor),F=B.scissorTest}else N.copy(Z).multiplyScalar(q).floor(),k.copy($).multiplyScalar(q).floor(),F=ie;if(U.bindFramebuffer(X.FRAMEBUFFER,Y)&&oe&&U.drawBuffers(B,Y),U.viewport(N),U.scissor(k),U.setScissorTest(F),he){let ge=ee.get(B.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge.__webglTexture,te)}else if(Ae){let ge=ee.get(B.texture),xe=J||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,ge.__webglTexture,te||0,xe)}I=-1},this.readRenderTargetPixels=function(B,J,te,oe,Y,he,Ae){if(!B||!B.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=ee.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ae!==void 0&&(ge=ge[Ae]),ge){U.bindFramebuffer(X.FRAMEBUFFER,ge);try{let xe=B.texture,Te=xe.format,Be=xe.type;if(!P.textureFormatReadable(Te))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(Be))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");J>=0&&J<=B.width-oe&&te>=0&&te<=B.height-Y&&X.readPixels(J,te,oe,Y,Ye.convert(Te),Ye.convert(Be),he)}finally{let xe=M!==null?ee.get(M).__webglFramebuffer:null;U.bindFramebuffer(X.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(B,J,te,oe,Y,he,Ae){if(!B||!B.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=ee.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ae!==void 0&&(ge=ge[Ae]),ge){let xe=B.texture,Te=xe.format,Be=xe.type;if(!P.textureFormatReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=B.width-oe&&te>=0&&te<=B.height-Y){U.bindFramebuffer(X.FRAMEBUFFER,ge);let Ee=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ee),X.bufferData(X.PIXEL_PACK_BUFFER,he.byteLength,X.STREAM_READ),X.readPixels(J,te,oe,Y,Ye.convert(Te),Ye.convert(Be),0);let Ue=M!==null?ee.get(M).__webglFramebuffer:null;U.bindFramebuffer(X.FRAMEBUFFER,Ue);let lt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await(function(tt,gt,nt){return new Promise((function(Ge,Dt){setTimeout((function wt(){switch(tt.clientWaitSync(gt,tt.SYNC_FLUSH_COMMANDS_BIT,0)){case tt.WAIT_FAILED:Dt();break;case tt.TIMEOUT_EXPIRED:setTimeout(wt,nt);break;default:Ge()}}),nt)}))})(X,lt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ee),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,he),X.deleteBuffer(Ee),X.deleteSync(lt),he}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(B,J=null,te=0){B.isTexture!==!0&&(er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,B=arguments[1]);let oe=Math.pow(2,-te),Y=Math.floor(B.image.width*oe),he=Math.floor(B.image.height*oe),Ae=J!==null?J.x:0,ge=J!==null?J.y:0;ae.setTexture2D(B,0),X.copyTexSubImage2D(X.TEXTURE_2D,te,0,0,Ae,ge,Y,he),U.unbindTexture()},this.copyTextureToTexture=function(B,J,te=null,oe=null,Y=0){let he,Ae,ge,xe,Te,Be,Ee,Ue,lt;B.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,B=arguments[1],J=arguments[2],Y=arguments[3]||0,te=null);let tt=B.isCompressedTexture?B.mipmaps[Y]:B.image;te!==null?(he=te.max.x-te.min.x,Ae=te.max.y-te.min.y,ge=te.isBox3?te.max.z-te.min.z:1,xe=te.min.x,Te=te.min.y,Be=te.isBox3?te.min.z:0):(he=tt.width,Ae=tt.height,ge=tt.depth||1,xe=0,Te=0,Be=0),oe!==null?(Ee=oe.x,Ue=oe.y,lt=oe.z):(Ee=0,Ue=0,lt=0);let gt=Ye.convert(J.format),nt=Ye.convert(J.type),Ge;J.isData3DTexture?(ae.setTexture3D(J,0),Ge=X.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ae.setTexture2DArray(J,0),Ge=X.TEXTURE_2D_ARRAY):(ae.setTexture2D(J,0),Ge=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,J.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,J.unpackAlignment);let Dt=X.getParameter(X.UNPACK_ROW_LENGTH),wt=X.getParameter(X.UNPACK_IMAGE_HEIGHT),Le=X.getParameter(X.UNPACK_SKIP_PIXELS),Ce=X.getParameter(X.UNPACK_SKIP_ROWS),sa=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,tt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,tt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,xe),X.pixelStorei(X.UNPACK_SKIP_ROWS,Te),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Be);let vo=B.isDataArrayTexture||B.isData3DTexture,zi=J.isDataArrayTexture||J.isData3DTexture;if(B.isRenderTargetTexture||B.isDepthTexture){let Hn=ee.get(B),_o=ee.get(J),xo=ee.get(Hn.__renderTarget),Eo=ee.get(_o.__renderTarget);U.bindFramebuffer(X.READ_FRAMEBUFFER,xo.__webglFramebuffer),U.bindFramebuffer(X.DRAW_FRAMEBUFFER,Eo.__webglFramebuffer);for(let Ha=0;Ha<ge;Ha++)vo&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ee.get(B).__webglTexture,Y,Be+Ha),B.isDepthTexture?(zi&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ee.get(J).__webglTexture,Y,lt+Ha),X.blitFramebuffer(xe,Te,he,Ae,Ee,Ue,he,Ae,X.DEPTH_BUFFER_BIT,X.NEAREST)):zi?X.copyTexSubImage3D(Ge,Y,Ee,Ue,lt+Ha,xe,Te,he,Ae):X.copyTexSubImage2D(Ge,Y,Ee,Ue,lt+Ha,xe,Te,he,Ae);U.bindFramebuffer(X.READ_FRAMEBUFFER,null),U.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else zi?B.isDataTexture||B.isData3DTexture?X.texSubImage3D(Ge,Y,Ee,Ue,lt,he,Ae,ge,gt,nt,tt.data):J.isCompressedArrayTexture?X.compressedTexSubImage3D(Ge,Y,Ee,Ue,lt,he,Ae,ge,gt,tt.data):X.texSubImage3D(Ge,Y,Ee,Ue,lt,he,Ae,ge,gt,nt,tt):B.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Y,Ee,Ue,he,Ae,gt,nt,tt.data):B.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Y,Ee,Ue,tt.width,tt.height,gt,tt.data):X.texSubImage2D(X.TEXTURE_2D,Y,Ee,Ue,he,Ae,gt,nt,tt);X.pixelStorei(X.UNPACK_ROW_LENGTH,Dt),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,wt),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Le),X.pixelStorei(X.UNPACK_SKIP_ROWS,Ce),X.pixelStorei(X.UNPACK_SKIP_IMAGES,sa),Y===0&&J.generateMipmaps&&X.generateMipmap(Ge),U.unbindTexture()},this.copyTextureToTexture3D=function(B,J,te=null,oe=null,Y=0){return B.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,oe=arguments[1]||null,B=arguments[2],J=arguments[3],Y=arguments[4]||0),er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(B,J,te,oe,Y)},this.initRenderTarget=function(B){ee.get(B).__webglFramebuffer===void 0&&ae.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?ae.setTextureCube(B,0):B.isData3DTexture?ae.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?ae.setTexture2DArray(B,0):ae.setTexture2D(B,0),U.unbindTexture()},this.resetState=function(){x=0,E=0,M=null,U.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Rs=class extends ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zt,this.environmentIntensity=1,this.environmentRotation=new Zt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nc,this.updateRanges=[],this.version=0,this.uuid=Jt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,a){e*=this.stride,a*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[a+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),a=new this.constructor(t,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Lt=new T,vr=class i{constructor(e,t,a,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=a,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,a=this.data.count;t<a;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,a=this.count;t<a;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,a=this.count;t<a;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}getComponent(e,t){let a=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(a=pa(a,this.array)),a}setComponent(e,t,a){return this.normalized&&(a=Je(a,this.array)),this.data.array[e*this.data.stride+this.offset+t]=a,this}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pa(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pa(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pa(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pa(t,this.array)),t}setXY(e,t,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),a=Je(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=a,this}setXYZ(e,t,a,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),a=Je(a,this.array),n=Je(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=a,this.data.array[e+2]=n,this}setXYZW(e,t,a,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),a=Je(a,this.array),n=Je(n,this.array),r=Je(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=a,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let a=0;a<this.count;a++){let n=a*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new We(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let a=0;a<this.count;a++){let n=a*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Bm=new T,Rm=new T,Nm=new T,km=new le,Dm=new le,Lm=new _e,Um=new T,Fm=new T,Om=new T,Pm=new le,Qm=new le,Gm=new le;var zm=new T,Hm=new T;var Ld=new T,Ud=new Ve,Fd=new Ve,cg=new T,Od=new _e,ss=new T,ec=new Pt,Pd=new _e,tc=new Ei,Si=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zh,this.bindMatrix=new _e,this.bindMatrixInverse=new _e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let a=0;a<t.count;a++)this.getVertexPosition(a,ss),this.boundingBox.expandByPoint(ss)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let a=0;a<t.count;a++)this.getVertexPosition(a,ss),this.boundingSphere.expandByPoint(ss)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let a=this.material,n=this.matrixWorld;a!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ec.copy(this.boundingSphere),ec.applyMatrix4(n),e.ray.intersectsSphere(ec)!==!1&&(Pd.copy(n).invert(),tc.copy(e.ray).applyMatrix4(Pd),this.boundingBox!==null&&tc.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,tc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ve,t=this.geometry.attributes.skinWeight;for(let a=0,n=t.count;a<n;a++){e.fromBufferAttribute(t,a);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(a,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sA?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let a=this.skeleton,n=this.geometry;Ud.fromBufferAttribute(n.attributes.skinIndex,e),Fd.fromBufferAttribute(n.attributes.skinWeight,e),Ld.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let s=Fd.getComponent(r);if(s!==0){let o=Ud.getComponent(r);Od.multiplyMatrices(a.bones[o].matrixWorld,a.boneInverses[o]),t.addScaledVector(cg.copy(Ld).applyMatrix4(Od),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},Cn=class extends ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ti=class extends yt{constructor(e=null,t=1,a=1,n,r,s,o,c,l=1003,h=1003,d,u){super(null,s,o,c,l,h,n,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qd=new _e,lg=new _e,Bi=class i{constructor(e=[],t=[]){this.uuid=Jt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let a=0,n=this.bones.length;a<n;a++)this.boneInverses.push(new _e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let a=new _e;this.bones[e]&&a.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(a)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let a=this.bones[e];a&&a.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let a=this.bones[e];a&&(a.parent&&a.parent.isBone?(a.matrix.copy(a.parent.matrixWorld).invert(),a.matrix.multiply(a.matrixWorld)):a.matrix.copy(a.matrixWorld),a.matrix.decompose(a.position,a.quaternion,a.scale))}}update(){let e=this.bones,t=this.boneInverses,a=this.boneMatrices,n=this.boneTexture;for(let r=0,s=e.length;r<s;r++){let o=e[r]?e[r].matrixWorld:lg;Qd.multiplyMatrices(o,t[r]),Qd.toArray(a,16*r)}n!==null&&(n.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let a=new Ti(t,e,e,Et,Ct);return a.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=a,this}getBoneByName(e){for(let t=0,a=this.bones.length;t<a;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let a=0,n=e.bones.length;a<n;a++){let r=e.bones[a],s=t[r];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),s=new Cn),this.bones.push(s),this.boneInverses.push(new _e().fromArray(e.boneInverses[a]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,a=this.boneInverses;for(let n=0,r=t.length;n<r;n++){let s=t[n];e.bones.push(s.uuid);let o=a[n];e.boneInverses.push(o.toArray())}return e}},Sn=class extends We{constructor(e,t,a,n=1){super(e,t,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ni=new _e,Gd=new _e,os=[],zd=new pt,hg=new _e,Ji=new ut,Yi=new Pt,Ns=class extends ut{constructor(e,t,a){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sn(new Float32Array(16*a),16),this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<a;n++)this.setMatrixAt(n,hg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<t;a++)this.getMatrixAt(a,ni),zd.copy(e.boundingBox).applyMatrix4(ni),this.boundingBox.union(zd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<t;a++)this.getMatrixAt(a,ni),Yi.copy(e.boundingSphere).applyMatrix4(ni),this.boundingSphere.union(Yi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let a=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=e*(a.length+1)+1;for(let s=0;s<a.length;s++)a[s]=n[r+s]}raycast(e,t){let a=this.matrixWorld,n=this.count;if(Ji.geometry=this.geometry,Ji.material=this.material,Ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yi.copy(this.boundingSphere),Yi.applyMatrix4(a),e.ray.intersectsSphere(Yi)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,ni),Gd.multiplyMatrices(a,ni),Ji.matrixWorld=Gd,Ji.raycast(e,os);for(let s=0,o=os.length;s<o;s++){let c=os[s];c.instanceId=r,c.object=this,t.push(c)}os.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Sn(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let a=t.morphTargetInfluences,n=a.length+1;this.morphTexture===null&&(this.morphTexture=new Ti(new Float32Array(n*this.count),n,this.count,Fa,Ct));let r=this.morphTexture.source.data.data,s=0;for(let l=0;l<a.length;l++)s+=a[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=n*e;r[c]=o,r.set(a,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Xc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,a,n){let r=this.pool,s=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=a,o.index=n}reset(){this.list.length=0,this.index=0}},jm=new _e,Vm=new ye(1,1,1),Km=new wi,Wm=new pt,qm=new Pt,Xm=new T,Jm=new T,Ym=new T,Zm=new Xc,$m=new ut;var _r=class extends jt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ks=new T,Ds=new T,Hd=new _e,Zi=new Ei,cs=new Pt,ac=new T,jd=new T,Ri=class extends ct{constructor(e=new qe,t=new _r){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,a=[0];for(let n=1,r=t.count;n<r;n++)ks.fromBufferAttribute(t,n-1),Ds.fromBufferAttribute(t,n),a[n]=a[n-1],a[n]+=ks.distanceTo(Ds);e.setAttribute("lineDistance",new we(a,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let a=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,s=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),cs.copy(a.boundingSphere),cs.applyMatrix4(n),cs.radius+=r,e.ray.intersectsSphere(cs)===!1)return;Hd.copy(n).invert(),Zi.copy(e.ray).applyMatrix4(Hd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=a.index,d=a.attributes.position;if(h!==null){let u=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let A=u,v=p-1;A<v;A+=l){let f=h.getX(A),b=h.getX(A+1),g=ls(this,e,Zi,c,f,b);g&&t.push(g)}if(this.isLineLoop){let A=h.getX(p-1),v=h.getX(u),f=ls(this,e,Zi,c,A,v);f&&t.push(f)}}else{let u=Math.max(0,s.start),p=Math.min(d.count,s.start+s.count);for(let A=u,v=p-1;A<v;A+=l){let f=ls(this,e,Zi,c,A,A+1);f&&t.push(f)}if(this.isLineLoop){let A=ls(this,e,Zi,c,p-1,u);A&&t.push(A)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let a=e[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=a.length;n<r;n++){let s=a[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}};function ls(i,e,t,a,n,r){let s=i.geometry.attributes.position;if(ks.fromBufferAttribute(s,n),Ds.fromBufferAttribute(s,r),t.distanceSqToSegment(ks,Ds,ac,jd)>a)return;ac.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(ac);return o<e.near||o>e.far?void 0:{distance:o,point:jd.clone().applyMatrix4(i.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:i}}var Vd=new T,Kd=new T,Ls=class extends Ri{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,a=[];for(let n=0,r=t.count;n<r;n+=2)Vd.fromBufferAttribute(t,n),Kd.fromBufferAttribute(t,n+1),a[n]=n===0?0:a[n-1],a[n+1]=a[n]+Vd.distanceTo(Kd);e.setAttribute("lineDistance",new we(a,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Us=class extends Ri{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Tn=class extends jt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wd=new _e,Jc=new Ei,hs=new Pt,ds=new T,Bn=class extends ct{constructor(e=new qe,t=new Tn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let a=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,s=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),hs.copy(a.boundingSphere),hs.applyMatrix4(n),hs.radius+=r,e.ray.intersectsSphere(hs)===!1)return;Wd.copy(n).invert(),Jc.copy(e.ray).applyMatrix4(Wd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=a.index,h=a.attributes.position;if(l!==null)for(let d=Math.max(0,s.start),u=Math.min(l.count,s.start+s.count);d<u;d++){let p=l.getX(d);ds.fromBufferAttribute(h,p),qd(ds,p,c,n,e,t,this)}else for(let d=Math.max(0,s.start),u=Math.min(h.count,s.start+s.count);d<u;d++)ds.fromBufferAttribute(h,d),qd(ds,d,c,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let a=e[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=a.length;n<r;n++){let s=a[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}};function qd(i,e,t,a,n,r,s){let o=Jc.distanceSqToPoint(i);if(o<t){let c=new T;Jc.closestPointToPoint(i,c),c.applyMatrix4(a);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Rn=class extends yt{constructor(e,t,a,n,r,s,o,c,l,h,d,u){super(null,s,o,c,l,h,n,r,d,u),this.isCompressedTexture=!0,this.image={width:t,height:a},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Fs=class extends Rn{constructor(e,t,a,n,r,s){super(e,t,a,r,s),this.isCompressedArrayTexture=!0,this.image.depth=n,this.wrapR=an,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Os=class extends Rn{constructor(e,t,a){super(void 0,e[0].width,e[0].height,t,a,Mn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Ps=class extends yt{constructor(e,t,a,n,r,s,o,c,l){super(e,t,a,n,r,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ea=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let a=this.getUtoTmapping(e);return this.getPoint(a,t)}getPoints(e=5){let t=[];for(let a=0;a<=e;a++)t.push(this.getPoint(a/e));return t}getSpacedPoints(e=5){let t=[];for(let a=0;a<=e;a++)t.push(this.getPointAt(a/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],a,n=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)a=this.getPoint(s/e),r+=a.distanceTo(n),t.push(r),n=a;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let a=this.getLengths(),n=0,r=a.length,s;s=t||e*a[r-1];let o,c=0,l=r-1;for(;c<=l;)if(n=Math.floor(c+(l-c)/2),o=a[n]-s,o<0)c=n+1;else{if(!(o>0)){l=n;break}l=n-1}if(n=l,a[n]===s)return n/(r-1);let h=a[n];return(n+(s-h)/(a[n+1]-h))/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let s=this.getPoint(n),o=this.getPoint(r),c=t||(s.isVector2?new le:new T);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let a=this.getUtoTmapping(e);return this.getTangent(a,t)}computeFrenetFrames(e,t){let a=new T,n=[],r=[],s=[],o=new T,c=new _e;for(let p=0;p<=e;p++){let A=p/e;n[p]=this.getTangentAt(A,new T)}r[0]=new T,s[0]=new T;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=l&&(l=h,a.set(1,0,0)),d<=l&&(l=d,a.set(0,1,0)),u<=l&&a.set(0,0,1),o.crossVectors(n[0],a).normalize(),r[0].crossVectors(n[0],o),s[0].crossVectors(n[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let A=Math.acos(mt(n[p-1].dot(n[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,A))}s[p].crossVectors(n[p],r[p])}if(t===!0){let p=Math.acos(mt(r[0].dot(r[e]),-1,1));p/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let A=1;A<=e;A++)r[A].applyMatrix4(c.makeRotationAxis(n[A],p*A)),s[A].crossVectors(n[A],r[A])}return{tangents:n,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xr=class extends ea{constructor(e=0,t=0,a=1,n=1,r=0,s=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=a,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new le){let a=t,n=2*Math.PI,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(r=s?0:n),this.aClockwise!==!0||s||(r===n?r=-n:r-=n);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return a.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yc=class extends xr{constructor(e,t,a,n,r,s){super(e,t,a,a,n,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Gl(){let i=0,e=0,t=0,a=0;function n(r,s,o,c){i=r,e=o,t=-3*r+3*s-2*o-c,a=2*r-2*s+o+c}return{initCatmullRom:function(r,s,o,c,l){n(s,o,l*(o-r),l*(c-s))},initNonuniformCatmullRom:function(r,s,o,c,l,h,d){let u=(s-r)/l-(o-r)/(l+h)+(o-s)/h,p=(o-s)/h-(c-s)/(h+d)+(c-o)/d;u*=h,p*=h,n(s,o,u,p)},calc:function(r){let s=r*r;return i+e*r+t*s+a*(s*r)}}}var us=new T,nc=new Gl,ic=new Gl,rc=new Gl,Zc=class extends ea{constructor(e=[],t=!1,a="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=a,this.tension=n}getPoint(e,t=new T){let a=t,n=this.points,r=n.length,s=(r-(this.closed?0:1))*e,o,c,l=Math.floor(s),h=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1),this.closed||l>0?o=n[(l-1)%r]:(us.subVectors(n[0],n[1]).add(n[0]),o=us);let d=n[l%r],u=n[(l+1)%r];if(this.closed||l+2<r?c=n[(l+2)%r]:(us.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=us),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,A=Math.pow(o.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(c),p);v<1e-4&&(v=1),A<1e-4&&(A=v),f<1e-4&&(f=v),nc.initNonuniformCatmullRom(o.x,d.x,u.x,c.x,A,v,f),ic.initNonuniformCatmullRom(o.y,d.y,u.y,c.y,A,v,f),rc.initNonuniformCatmullRom(o.z,d.z,u.z,c.z,A,v,f)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(o.x,d.x,u.x,c.x,this.tension),ic.initCatmullRom(o.y,d.y,u.y,c.y,this.tension),rc.initCatmullRom(o.z,d.z,u.z,c.z,this.tension));return a.set(nc.calc(h),ic.calc(h),rc.calc(h)),a}copy(e){super.copy(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,a=this.points.length;t<a;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let n=e.points[t];this.points.push(new T().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xd(i,e,t,a,n){let r=.5*(a-e),s=.5*(n-t),o=i*i;return(2*t-2*a+r+s)*(i*o)+(-3*t+3*a-2*r-s)*o+r*i+t}function ir(i,e,t,a){return(function(n,r){let s=1-n;return s*s*r})(i,e)+(function(n,r){return 2*(1-n)*n*r})(i,t)+(function(n,r){return n*n*r})(i,a)}function rr(i,e,t,a,n){return(function(r,s){let o=1-r;return o*o*o*s})(i,e)+(function(r,s){let o=1-r;return 3*o*o*r*s})(i,t)+(function(r,s){return 3*(1-r)*r*r*s})(i,a)+(function(r,s){return r*r*r*s})(i,n)}var Qs=class extends ea{constructor(e=new le,t=new le,a=new le,n=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=a,this.v3=n}getPoint(e,t=new le){let a=t,n=this.v0,r=this.v1,s=this.v2,o=this.v3;return a.set(rr(e,n.x,r.x,s.x,o.x),rr(e,n.y,r.y,s.y,o.y)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$c=class extends ea{constructor(e=new T,t=new T,a=new T,n=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=a,this.v3=n}getPoint(e,t=new T){let a=t,n=this.v0,r=this.v1,s=this.v2,o=this.v3;return a.set(rr(e,n.x,r.x,s.x,o.x),rr(e,n.y,r.y,s.y,o.y),rr(e,n.z,r.z,s.z,o.z)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gs=class extends ea{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let a=t;return e===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(e).add(this.v1)),a}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends ea{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let a=t;return e===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(e).add(this.v1)),a}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zs=class extends ea{constructor(e=new le,t=new le,a=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=a}getPoint(e,t=new le){let a=t,n=this.v0,r=this.v1,s=this.v2;return a.set(ir(e,n.x,r.x,s.x),ir(e,n.y,r.y,s.y)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hs=class extends ea{constructor(e=new T,t=new T,a=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=a}getPoint(e,t=new T){let a=t,n=this.v0,r=this.v1,s=this.v2;return a.set(ir(e,n.x,r.x,s.x),ir(e,n.y,r.y,s.y),ir(e,n.z,r.z,s.z)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},js=class extends ea{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let a=t,n=this.points,r=(n.length-1)*e,s=Math.floor(r),o=r-s,c=n[s===0?s:s-1],l=n[s],h=n[s>n.length-2?n.length-1:s+1],d=n[s>n.length-3?n.length-1:s+2];return a.set(Xd(o,c.x,l.x,h.x,d.x),Xd(o,c.y,l.y,h.y,d.y)),a}copy(e){super.copy(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,a=this.points.length;t<a;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let n=e.points[t];this.points.push(new le().fromArray(n))}return this}},Vs=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:Zc,CubicBezierCurve:Qs,CubicBezierCurve3:$c,EllipseCurve:xr,LineCurve:Gs,LineCurve3:el,QuadraticBezierCurve:zs,QuadraticBezierCurve3:Hs,SplineCurve:js}),tl=class extends ea{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let a=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vs[a](t,e))}return this}getPoint(e,t){let a=e*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=a){let s=n[r]-a,o=this.curves[r],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let a=0,n=this.curves.length;a<n;a++)t+=this.curves[a].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let a=0;a<=e;a++)t.push(this.getPoint(a/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],a;for(let n=0,r=this.curves;n<r.length;n++){let s=r[n],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];a&&a.equals(h)||(t.push(h),a=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,a=e.curves.length;t<a;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,a=this.curves.length;t<a;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,a=e.curves.length;t<a;t++){let n=e.curves[t];this.curves.push(new Vs[n.type]().fromJSON(n))}return this}},Er=class extends tl{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,a=e.length;t<a;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let a=new Gs(this.currentPoint.clone(),new le(e,t));return this.curves.push(a),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,a,n){let r=new zs(this.currentPoint.clone(),new le(e,t),new le(a,n));return this.curves.push(r),this.currentPoint.set(a,n),this}bezierCurveTo(e,t,a,n,r,s){let o=new Qs(this.currentPoint.clone(),new le(e,t),new le(a,n),new le(r,s));return this.curves.push(o),this.currentPoint.set(r,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),a=new js(t);return this.curves.push(a),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,a,n,r,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,a,n,r,s),this}absarc(e,t,a,n,r,s){return this.absellipse(e,t,a,a,n,r,s),this}ellipse(e,t,a,n,r,s,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,a,n,r,s,o,c),this}absellipse(e,t,a,n,r,s,o,c){let l=new xr(e,t,a,n,r,s,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ks=class i extends qe{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,a=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:a,phiLength:n},t=Math.floor(t),n=mt(n,0,2*Math.PI);let r=[],s=[],o=[],c=[],l=[],h=1/t,d=new T,u=new le,p=new T,A=new T,v=new T,f=0,b=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:f=e[g+1].x-e[g].x,b=e[g+1].y-e[g].y,p.x=1*b,p.y=-f,p.z=0*b,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:f=e[g+1].x-e[g].x,b=e[g+1].y-e[g].y,p.x=1*b,p.y=-f,p.z=0*b,A.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(A)}for(let g=0;g<=t;g++){let y=a+g*h*n,m=Math.sin(y),_=Math.cos(y);for(let x=0;x<=e.length-1;x++){d.x=e[x].x*m,d.y=e[x].y,d.z=e[x].x*_,s.push(d.x,d.y,d.z),u.x=g/t,u.y=x/(e.length-1),o.push(u.x,u.y);let E=c[3*x+0]*m,M=c[3*x+1],I=c[3*x+0]*_;l.push(E,M,I)}}for(let g=0;g<t;g++)for(let y=0;y<e.length-1;y++){let m=y+g*e.length,_=m,x=m+e.length,E=m+e.length+1,M=m+1;r.push(_,x,M),r.push(E,M,x)}this.setIndex(r),this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(o,2)),this.setAttribute("normal",new we(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},al=class i extends Ks{constructor(e=1,t=1,a=4,n=8){let r=new Er;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(a),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:a,radialSegments:n}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Mr=class i extends qe{constructor(e=1,t=32,a=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:a,thetaLength:n},t=Math.max(3,t);let r=[],s=[],o=[],c=[],l=new T,h=new le;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=a+d/t*n;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ni=class i extends qe{constructor(e=1,t=1,a=1,n=32,r=1,s=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:a,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],p=[],A=0,v=[],f=a/2,b=0;function g(y){let m=A,_=new le,x=new T,E=0,M=y===!0?e:t,I=y===!0?1:-1;for(let N=1;N<=n;N++)d.push(0,f*I,0),u.push(0,I,0),p.push(.5,.5),A++;let R=A;for(let N=0;N<=n;N++){let k=N/n*c+o,F=Math.cos(k),L=Math.sin(k);x.x=M*L,x.y=f*I,x.z=M*F,d.push(x.x,x.y,x.z),u.push(0,I,0),_.x=.5*F+.5,_.y=.5*L*I+.5,p.push(_.x,_.y),A++}for(let N=0;N<n;N++){let k=m+N,F=R+N;y===!0?h.push(F,F+1,k):h.push(F+1,F,k),E+=3}l.addGroup(b,E,y===!0?1:2),b+=E}(function(){let y=new T,m=new T,_=0,x=(t-e)/a;for(let E=0;E<=r;E++){let M=[],I=E/r,R=I*(t-e)+e;for(let N=0;N<=n;N++){let k=N/n,F=k*c+o,L=Math.sin(F),K=Math.cos(F);m.x=R*L,m.y=-I*a+f,m.z=R*K,d.push(m.x,m.y,m.z),y.set(L,x,K).normalize(),u.push(y.x,y.y,y.z),p.push(k,1-I),M.push(A++)}v.push(M)}for(let E=0;E<n;E++)for(let M=0;M<r;M++){let I=v[M][E],R=v[M+1][E],N=v[M+1][E+1],k=v[M][E+1];(e>0||M!==0)&&(h.push(I,R,k),_+=3),(t>0||M!==r-1)&&(h.push(R,N,k),_+=3)}l.addGroup(b,_,0),b+=_})(),s===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new we(d,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nl=class i extends Ni{constructor(e=1,t=1,a=32,n=1,r=!1,s=0,o=2*Math.PI){super(0,e,t,a,n,r,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:a,heightSegments:n,openEnded:r,thetaStart:s,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Nn=class i extends qe{constructor(e=[],t=[],a=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:a,detail:n};let r=[],s=[];function o(u,p,A,v){let f=v+1,b=[];for(let g=0;g<=f;g++){b[g]=[];let y=u.clone().lerp(A,g/f),m=p.clone().lerp(A,g/f),_=f-g;for(let x=0;x<=_;x++)b[g][x]=x===0&&g===f?y:y.clone().lerp(m,x/_)}for(let g=0;g<f;g++)for(let y=0;y<2*(f-g)-1;y++){let m=Math.floor(y/2);y%2==0?(c(b[g][m+1]),c(b[g+1][m]),c(b[g][m])):(c(b[g][m+1]),c(b[g+1][m+1]),c(b[g+1][m]))}}function c(u){r.push(u.x,u.y,u.z)}function l(u,p){let A=3*u;p.x=e[A+0],p.y=e[A+1],p.z=e[A+2]}function h(u,p,A,v){v<0&&u.x===1&&(s[p]=u.x-1),A.x===0&&A.z===0&&(s[p]=v/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new T,A=new T,v=new T;for(let f=0;f<t.length;f+=3)l(t[f+0],p),l(t[f+1],A),l(t[f+2],v),o(p,A,v,u)})(n),(function(u){let p=new T;for(let A=0;A<r.length;A+=3)p.x=r[A+0],p.y=r[A+1],p.z=r[A+2],p.normalize().multiplyScalar(u),r[A+0]=p.x,r[A+1]=p.y,r[A+2]=p.z})(a),(function(){let u=new T;for(let A=0;A<r.length;A+=3){u.x=r[A+0],u.y=r[A+1],u.z=r[A+2];let v=d(u)/2/Math.PI+.5,f=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(v,1-f)}var p;(function(){let A=new T,v=new T,f=new T,b=new T,g=new le,y=new le,m=new le;for(let _=0,x=0;_<r.length;_+=9,x+=6){A.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),f.set(r[_+6],r[_+7],r[_+8]),g.set(s[x+0],s[x+1]),y.set(s[x+2],s[x+3]),m.set(s[x+4],s[x+5]),b.copy(A).add(v).add(f).divideScalar(3);let E=d(b);h(g,x+0,A,E),h(y,x+2,v,E),h(m,x+4,f,E)}})(),(function(){for(let A=0;A<s.length;A+=6){let v=s[A+0],f=s[A+2],b=s[A+4],g=Math.max(v,f,b),y=Math.min(v,f,b);g>.9&&y<.1&&(v<.2&&(s[A+0]+=1),f<.2&&(s[A+2]+=1),b<.2&&(s[A+4]+=1))}})()})(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},il=class i extends Nn{constructor(e=1,t=0){let a=(1+Math.sqrt(5))/2,n=1/a;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-a,0,-n,a,0,n,-a,0,n,a,-n,-a,0,-n,a,0,n,-a,0,n,a,0,-a,0,-n,a,0,-n,-a,0,n,a,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ps=new T,As=new T,sc=new T,fs=new Ya,rl=class extends qe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),r=Math.cos(di*t),s=e.getIndex(),o=e.getAttribute("position"),c=s?s.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let A=0;A<c;A+=3){s?(l[0]=s.getX(A),l[1]=s.getX(A+1),l[2]=s.getX(A+2)):(l[0]=A,l[1]=A+1,l[2]=A+2);let{a:v,b:f,c:b}=fs;if(v.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),b.fromBufferAttribute(o,l[2]),fs.getNormal(sc),d[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,d[1]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,d[2]=`${Math.round(b.x*n)},${Math.round(b.y*n)},${Math.round(b.z*n)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let g=0;g<3;g++){let y=(g+1)%3,m=d[g],_=d[y],x=fs[h[g]],E=fs[h[y]],M=`${m}_${_}`,I=`${_}_${m}`;I in u&&u[I]?(sc.dot(u[I].normal)<=r&&(p.push(x.x,x.y,x.z),p.push(E.x,E.y,E.z)),u[I]=null):M in u||(u[M]={index0:l[g],index1:l[y],normal:sc.clone()})}}for(let A in u)if(u[A]){let{index0:v,index1:f}=u[A];ps.fromBufferAttribute(o,v),As.fromBufferAttribute(o,f),p.push(ps.x,ps.y,ps.z),p.push(As.x,As.y,As.z)}this.setAttribute("position",new we(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ws=class extends Er{constructor(e){super(e),this.uuid=Jt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let a=0,n=this.holes.length;a<n;a++)t[a]=this.holes[a].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,a=e.holes.length;t<a;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,a=this.holes.length;t<a;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,a=e.holes.length;t<a;t++){let n=e.holes[t];this.holes.push(new Er().fromJSON(n))}return this}},dg=function(i,e,t=2){let a=e&&e.length,n=a?e[0]*t:i.length,r=Jd(i,0,n,t,!0),s=[];if(!r||r.next===r.prev)return s;let o,c,l,h,d,u,p;if(a&&(r=(function(A,v,f,b){let g=[],y,m,_,x,E;for(y=0,m=v.length;y<m;y++)_=v[y]*b,x=y<m-1?v[y+1]*b:A.length,E=Jd(A,_,x,b,!1),E===E.next&&(E.steiner=!0),g.push(yg(E));for(g.sort(gg),y=0;y<g.length;y++)f=mg(g[y],f);return f})(i,e,r,t)),i.length>80*t){o=l=i[0],c=h=i[1];for(let A=t;A<n;A+=t)d=i[A],u=i[A+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Ir(r,s,t,o,c,p,0),s};function Jd(i,e,t,a,n){let r,s;if(n===(function(o,c,l,h){let d=0;for(let u=c,p=l-h;u<l;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(i,e,t,a)>0)for(r=e;r<t;r+=a)s=Yd(r,i[r],i[r+1],s);else for(r=t-a;r>=e;r-=a)s=Yd(r,i[r],i[r+1],s);return s&&io(s,s.next)&&(Cr(s),s=s.next),s}function kn(i,e){if(!i)return i;e||(e=i);let t,a=i;do if(t=!1,a.steiner||!io(a,a.next)&&ot(a.prev,a,a.next)!==0)a=a.next;else{if(Cr(a),a=e=a.prev,a===a.next)break;t=!0}while(t||a!==e);return e}function Ir(i,e,t,a,n,r,s){if(!i)return;!s&&r&&(function(h,d,u,p){let A=h;do A.z===0&&(A.z=sl(A.x,A.y,d,u,p)),A.prevZ=A.prev,A.nextZ=A.next,A=A.next;while(A!==h);A.prevZ.nextZ=null,A.prevZ=null,(function(v){let f,b,g,y,m,_,x,E,M=1;do{for(b=v,v=null,m=null,_=0;b;){for(_++,g=b,x=0,f=0;f<M&&(x++,g=g.nextZ,g);f++);for(E=M;x>0||E>0&&g;)x!==0&&(E===0||!g||b.z<=g.z)?(y=b,b=b.nextZ,x--):(y=g,g=g.nextZ,E--),m?m.nextZ=y:v=y,y.prevZ=m,m=y;b=g}m.nextZ=null,M*=2}while(_>1)})(A)})(i,a,n,r);let o,c,l=i;for(;i.prev!==i.next;)if(o=i.prev,c=i.next,r?pg(i,a,n,r):ug(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Cr(i),i=c.next,l=c.next;else if((i=c)===l){s?s===1?Ir(i=Ag(kn(i),e,t),e,t,a,n,r,2):s===2&&fg(i,e,t,a,n,r):Ir(kn(i),e,t,a,n,r,1);break}}function ug(i){let e=i.prev,t=i,a=i.next;if(ot(e,t,a)>=0)return!1;let n=e.x,r=t.x,s=a.x,o=e.y,c=t.y,l=a.y,h=n<r?n<s?n:s:r<s?r:s,d=o<c?o<l?o:l:c<l?c:l,u=n>r?n>s?n:s:r>s?r:s,p=o>c?o>l?o:l:c>l?c:l,A=a.next;for(;A!==e;){if(A.x>=h&&A.x<=u&&A.y>=d&&A.y<=p&&oi(n,o,r,c,s,l,A.x,A.y)&&ot(A.prev,A,A.next)>=0)return!1;A=A.next}return!0}function pg(i,e,t,a){let n=i.prev,r=i,s=i.next;if(ot(n,r,s)>=0)return!1;let o=n.x,c=r.x,l=s.x,h=n.y,d=r.y,u=s.y,p=o<c?o<l?o:l:c<l?c:l,A=h<d?h<u?h:u:d<u?d:u,v=o>c?o>l?o:l:c>l?c:l,f=h>d?h>u?h:u:d>u?d:u,b=sl(p,A,e,t,a),g=sl(v,f,e,t,a),y=i.prevZ,m=i.nextZ;for(;y&&y.z>=b&&m&&m.z<=g;){if(y.x>=p&&y.x<=v&&y.y>=A&&y.y<=f&&y!==n&&y!==s&&oi(o,h,c,d,l,u,y.x,y.y)&&ot(y.prev,y,y.next)>=0||(y=y.prevZ,m.x>=p&&m.x<=v&&m.y>=A&&m.y<=f&&m!==n&&m!==s&&oi(o,h,c,d,l,u,m.x,m.y)&&ot(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;y&&y.z>=b;){if(y.x>=p&&y.x<=v&&y.y>=A&&y.y<=f&&y!==n&&y!==s&&oi(o,h,c,d,l,u,y.x,y.y)&&ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;m&&m.z<=g;){if(m.x>=p&&m.x<=v&&m.y>=A&&m.y<=f&&m!==n&&m!==s&&oi(o,h,c,d,l,u,m.x,m.y)&&ot(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function Ag(i,e,t){let a=i;do{let n=a.prev,r=a.next.next;!io(n,r)&&Mu(n,a,a.next,r)&&wr(n,r)&&wr(r,n)&&(e.push(n.i/t|0),e.push(a.i/t|0),e.push(r.i/t|0),Cr(a),Cr(a.next),a=i=r),a=a.next}while(a!==i);return kn(a)}function fg(i,e,t,a,n,r){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&vg(s,o)){let c=Iu(s,o);return s=kn(s,s.next),c=kn(c,c.next),Ir(s,e,t,a,n,r,0),void Ir(c,e,t,a,n,r,0)}o=o.next}s=s.next}while(s!==i)}function gg(i,e){return i.x-e.x}function mg(i,e){let t=(function(n,r){let s,o=r,c=-1/0,l=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=l&&f>c&&(c=f,s=o.x<o.next.x?o:o.next,f===l))return s}o=o.next}while(o!==r);if(!s)return null;let d=s,u=s.x,p=s.y,A,v=1/0;o=s;do l>=o.x&&o.x>=u&&l!==o.x&&oi(h<p?l:c,h,u,p,h<p?c:l,h,o.x,o.y)&&(A=Math.abs(h-o.y)/(l-o.x),wr(o,n)&&(A<v||A===v&&(o.x>s.x||o.x===s.x&&bg(s,o)))&&(s=o,v=A)),o=o.next;while(o!==d);return s})(i,e);if(!t)return e;let a=Iu(t,i);return kn(a,a.next),kn(t,t.next)}function bg(i,e){return ot(i.prev,i,e.prev)<0&&ot(e.next,i,i.next)<0}function sl(i,e,t,a,n){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*n|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-a)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function yg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function oi(i,e,t,a,n,r,s,o){return(n-s)*(e-o)>=(i-s)*(r-o)&&(i-s)*(a-o)>=(t-s)*(e-o)&&(t-s)*(r-o)>=(n-s)*(a-o)}function vg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,a){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==a.i&&n.next.i!==a.i&&Mu(n,n.next,t,a))return!0;n=n.next}while(n!==t);return!1})(i,e)&&(wr(i,e)&&wr(e,i)&&(function(t,a){let n=t,r=!1,s=(t.x+a.x)/2,o=(t.y+a.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&s<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==t);return r})(i,e)&&(ot(i.prev,i,e.prev)||ot(i,e.prev,e))||io(i,e)&&ot(i.prev,i,i.next)>0&&ot(e.prev,e,e.next)>0)}function ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function io(i,e){return i.x===e.x&&i.y===e.y}function Mu(i,e,t,a){let n=ms(ot(i,e,t)),r=ms(ot(i,e,a)),s=ms(ot(t,a,i)),o=ms(ot(t,a,e));return n!==r&&s!==o||!(n!==0||!gs(i,t,e))||!(r!==0||!gs(i,a,e))||!(s!==0||!gs(t,i,a))||!(o!==0||!gs(t,e,a))}function gs(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ms(i){return i>0?1:i<0?-1:0}function wr(i,e){return ot(i.prev,i,i.next)<0?ot(i,e,i.next)>=0&&ot(i,i.prev,e)>=0:ot(i,e,i.prev)<0||ot(i,i.next,e)<0}function Iu(i,e){let t=new ol(i.i,i.x,i.y),a=new ol(e.i,e.x,e.y),n=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=n,n.prev=t,a.next=t,t.prev=a,r.next=a,a.prev=r,a}function Yd(i,e,t,a){let n=new ol(i,e,t);return a?(n.next=a.next,n.prev=a,a.next.prev=n,a.next=n):(n.prev=n,n.next=n),n}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ol(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var tn=class i{static area(e){let t=e.length,a=0;for(let n=t-1,r=0;r<t;n=r++)a+=e[n].x*e[r].y-e[r].x*e[n].y;return .5*a}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let a=[],n=[],r=[];Zd(e),$d(a,e);let s=e.length;t.forEach(Zd);for(let c=0;c<t.length;c++)n.push(s),s+=t[c].length,$d(a,t[c]);let o=dg(a,n);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Zd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $d(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var cl=class i extends qe{constructor(e=new Ws([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let a=this,n=[],r=[];for(let o=0,c=e.length;o<c;o++)s(e[o]);function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,A=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,b=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:_g,y,m,_,x,E,M=!1;b&&(y=b.getSpacedPoints(h),M=!0,u=!1,m=b.computeFrenetFrames(h,!1),_=new T,x=new T,E=new T),u||(f=0,p=0,A=0,v=0);let I=o.extractPoints(l),R=I.shape,N=I.holes;if(!tn.isClockWise(R)){R=R.reverse();for(let z=0,D=N.length;z<D;z++){let Q=N[z];tn.isClockWise(Q)&&(N[z]=Q.reverse())}}let k=tn.triangulateShape(R,N),F=R;for(let z=0,D=N.length;z<D;z++){let Q=N[z];R=R.concat(Q)}function L(z,D,Q){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(D,Q)}let K=R.length,V=k.length;function W(z,D,Q){let C,O,j,P=z.x-D.x,U=z.y-D.y,H=Q.x-z.x,ee=Q.y-z.y,ae=P*P+U*U,de=P*ee-U*H;if(Math.abs(de)>Number.EPSILON){let pe=Math.sqrt(ae),be=Math.sqrt(H*H+ee*ee),ve=D.x-U/pe,Oe=D.y+P/pe,Ne=((Q.x-ee/be-ve)*ee-(Q.y+H/be-Oe)*H)/(P*ee-U*H);C=ve+P*Ne-z.x,O=Oe+U*Ne-z.y;let me=C*C+O*O;if(me<=2)return new le(C,O);j=Math.sqrt(me/2)}else{let pe=!1;P>Number.EPSILON?H>Number.EPSILON&&(pe=!0):P<-Number.EPSILON?H<-Number.EPSILON&&(pe=!0):Math.sign(U)===Math.sign(ee)&&(pe=!0),pe?(C=-U,O=P,j=Math.sqrt(ae)):(C=P,O=U,j=Math.sqrt(ae/2))}return new le(C/j,O/j)}let q=[];for(let z=0,D=F.length,Q=D-1,C=z+1;z<D;z++,Q++,C++)Q===D&&(Q=0),C===D&&(C=0),q[z]=W(F[z],F[Q],F[C]);let re=[],ne,Z=q.concat();for(let z=0,D=N.length;z<D;z++){let Q=N[z];ne=[];for(let C=0,O=Q.length,j=O-1,P=C+1;C<O;C++,j++,P++)j===O&&(j=0),P===O&&(P=0),ne[C]=W(Q[C],Q[j],Q[P]);re.push(ne),Z=Z.concat(ne)}for(let z=0;z<f;z++){let D=z/f,Q=p*Math.cos(D*Math.PI/2),C=A*Math.sin(D*Math.PI/2)+v;for(let O=0,j=F.length;O<j;O++){let P=L(F[O],q[O],C);se(P.x,P.y,-Q)}for(let O=0,j=N.length;O<j;O++){let P=N[O];ne=re[O];for(let U=0,H=P.length;U<H;U++){let ee=L(P[U],ne[U],C);se(ee.x,ee.y,-Q)}}}let $=A+v;for(let z=0;z<K;z++){let D=u?L(R[z],Z[z],$):R[z];M?(x.copy(m.normals[0]).multiplyScalar(D.x),_.copy(m.binormals[0]).multiplyScalar(D.y),E.copy(y[0]).add(x).add(_),se(E.x,E.y,E.z)):se(D.x,D.y,0)}for(let z=1;z<=h;z++)for(let D=0;D<K;D++){let Q=u?L(R[D],Z[D],$):R[D];M?(x.copy(m.normals[z]).multiplyScalar(Q.x),_.copy(m.binormals[z]).multiplyScalar(Q.y),E.copy(y[z]).add(x).add(_),se(E.x,E.y,E.z)):se(Q.x,Q.y,d/h*z)}for(let z=f-1;z>=0;z--){let D=z/f,Q=p*Math.cos(D*Math.PI/2),C=A*Math.sin(D*Math.PI/2)+v;for(let O=0,j=F.length;O<j;O++){let P=L(F[O],q[O],C);se(P.x,P.y,d+Q)}for(let O=0,j=N.length;O<j;O++){let P=N[O];ne=re[O];for(let U=0,H=P.length;U<H;U++){let ee=L(P[U],ne[U],C);M?se(ee.x,ee.y+y[h-1].y,y[h-1].x+Q):se(ee.x,ee.y,d+Q)}}}function ie(z,D){let Q=z.length;for(;--Q>=0;){let C=Q,O=Q-1;O<0&&(O=z.length-1);for(let j=0,P=h+2*f;j<P;j++){let U=K*j,H=K*(j+1);S(D+C+U,D+O+U,D+O+H,D+C+H)}}}function se(z,D,Q){c.push(z),c.push(D),c.push(Q)}function ce(z,D,Q){w(z),w(D),w(Q);let C=n.length/3,O=g.generateTopUV(a,n,C-3,C-2,C-1);G(O[0]),G(O[1]),G(O[2])}function S(z,D,Q,C){w(z),w(D),w(C),w(D),w(Q),w(C);let O=n.length/3,j=g.generateSideWallUV(a,n,O-6,O-3,O-2,O-1);G(j[0]),G(j[1]),G(j[3]),G(j[1]),G(j[2]),G(j[3])}function w(z){n.push(c[3*z+0]),n.push(c[3*z+1]),n.push(c[3*z+2])}function G(z){r.push(z.x),r.push(z.y)}(function(){let z=n.length/3;if(u){let D=0,Q=K*D;for(let C=0;C<V;C++){let O=k[C];ce(O[2]+Q,O[1]+Q,O[0]+Q)}D=h+2*f,Q=K*D;for(let C=0;C<V;C++){let O=k[C];ce(O[0]+Q,O[1]+Q,O[2]+Q)}}else{for(let D=0;D<V;D++){let Q=k[D];ce(Q[2],Q[1],Q[0])}for(let D=0;D<V;D++){let Q=k[D];ce(Q[0]+K*h,Q[1]+K*h,Q[2]+K*h)}}a.addGroup(z,n.length/3-z,0)})(),(function(){let z=n.length/3,D=0;ie(F,D),D+=F.length;for(let Q=0,C=N.length;Q<C;Q++){let O=N[Q];ie(O,D),D+=O.length}a.addGroup(z,n.length/3-z,1)})()}this.setAttribute("position",new we(n,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,a,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let o=t[r];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},a),a.extrudePath!==void 0&&(n.options.extrudePath=a.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let a=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];a.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Vs[n.type]().fromJSON(n)),new i(a,e.options)}},_g={generateTopUV:function(i,e,t,a,n){let r=e[3*t],s=e[3*t+1],o=e[3*a],c=e[3*a+1],l=e[3*n],h=e[3*n+1];return[new le(r,s),new le(o,c),new le(l,h)]},generateSideWallUV:function(i,e,t,a,n,r){let s=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*a],h=e[3*a+1],d=e[3*a+2],u=e[3*n],p=e[3*n+1],A=e[3*n+2],v=e[3*r],f=e[3*r+1],b=e[3*r+2];return Math.abs(o-h)<Math.abs(s-l)?[new le(s,1-c),new le(l,1-d),new le(u,1-A),new le(v,1-b)]:[new le(o,1-c),new le(h,1-d),new le(p,1-A),new le(f,1-b)]}},ll=class i extends Nn{constructor(e=1,t=0){let a=(1+Math.sqrt(5))/2;super([-1,a,0,1,a,0,-1,-a,0,1,-a,0,0,-1,a,0,1,a,0,-1,-a,0,1,-a,a,0,-1,a,0,1,-a,0,-1,-a,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},hl=class i extends Nn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},dl=class i extends qe{constructor(e=.5,t=1,a=32,n=1,r=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:a,phiSegments:n,thetaStart:r,thetaLength:s},a=Math.max(3,a);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/(n=Math.max(1,n)),p=new T,A=new le;for(let v=0;v<=n;v++){for(let f=0;f<=a;f++){let b=r+f/a*s;p.x=d*Math.cos(b),p.y=d*Math.sin(b),c.push(p.x,p.y,p.z),l.push(0,0,1),A.x=(p.x/t+1)/2,A.y=(p.y/t+1)/2,h.push(A.x,A.y)}d+=u}for(let v=0;v<n;v++){let f=v*(a+1);for(let b=0;b<a;b++){let g=b+f,y=g,m=g+a+1,_=g+a+2,x=g+1;o.push(y,m,x),o.push(m,_,x)}}this.setIndex(o),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ul=class i extends qe{constructor(e=new Ws([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let a=[],n=[],r=[],s=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let d=n.length/3,u=h.extractPoints(t),p=u.shape,A=u.holes;tn.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,b=A.length;f<b;f++){let g=A[f];tn.isClockWise(g)===!0&&(A[f]=g.reverse())}let v=tn.triangulateShape(p,A);for(let f=0,b=A.length;f<b;f++){let g=A[f];p=p.concat(g)}for(let f=0,b=p.length;f<b;f++){let g=p[f];n.push(g.x,g.y,0),r.push(0,0,1),s.push(g.x,g.y)}for(let f=0,b=v.length;f<b;f++){let g=v[f],y=g[0]+d,m=g[1]+d,_=g[2]+d;a.push(y,m,_),c+=3}}this.setIndex(a),this.setAttribute("position",new we(n,3)),this.setAttribute("normal",new we(r,3)),this.setAttribute("uv",new we(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,a){if(a.shapes=[],Array.isArray(t))for(let n=0,r=t.length;n<r;n++){let s=t[n];a.shapes.push(s.uuid)}else a.shapes.push(t.uuid);return a})(this.parameters.shapes,e)}static fromJSON(e,t){let a=[];for(let n=0,r=e.shapes.length;n<r;n++){let s=t[e.shapes[n]];a.push(s)}return new i(a,e.curveSegments)}},pl=class i extends qe{constructor(e=1,t=32,a=16,n=0,r=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:a,phiStart:n,phiLength:r,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),a=Math.max(2,Math.floor(a));let c=Math.min(s+o,Math.PI),l=0,h=[],d=new T,u=new T,p=[],A=[],v=[],f=[];for(let b=0;b<=a;b++){let g=[],y=b/a,m=0;b===0&&s===0?m=.5/t:b===a&&c===Math.PI&&(m=-.5/t);for(let _=0;_<=t;_++){let x=_/t;d.x=-e*Math.cos(n+x*r)*Math.sin(s+y*o),d.y=e*Math.cos(s+y*o),d.z=e*Math.sin(n+x*r)*Math.sin(s+y*o),A.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),f.push(x+m,1-y),g.push(l++)}h.push(g)}for(let b=0;b<a;b++)for(let g=0;g<t;g++){let y=h[b][g+1],m=h[b][g],_=h[b+1][g],x=h[b+1][g+1];(b!==0||s>0)&&p.push(y,m,x),(b!==a-1||c<Math.PI)&&p.push(m,_,x)}this.setIndex(p),this.setAttribute("position",new we(A,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Al=class i extends Nn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Sr=class i extends qe{constructor(e=1,t=.4,a=12,n=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:a,tubularSegments:n,arc:r},a=Math.floor(a),n=Math.floor(n);let s=[],o=[],c=[],l=[],h=new T,d=new T,u=new T;for(let p=0;p<=a;p++)for(let A=0;A<=n;A++){let v=A/n*r,f=p/a*Math.PI*2;d.x=(e+t*Math.cos(f))*Math.cos(v),d.y=(e+t*Math.cos(f))*Math.sin(v),d.z=t*Math.sin(f),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(A/n),l.push(p/a)}for(let p=1;p<=a;p++)for(let A=1;A<=n;A++){let v=(n+1)*p+A-1,f=(n+1)*(p-1)+A-1,b=(n+1)*(p-1)+A,g=(n+1)*p+A;s.push(v,f,g),s.push(f,b,g)}this.setIndex(s),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},fl=class i extends qe{constructor(e=1,t=.4,a=64,n=8,r=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:a,radialSegments:n,p:r,q:s},a=Math.floor(a),n=Math.floor(n);let o=[],c=[],l=[],h=[],d=new T,u=new T,p=new T,A=new T,v=new T,f=new T,b=new T;for(let y=0;y<=a;++y){let m=y/a*r*Math.PI*2;g(m,r,s,e,p),g(m+.01,r,s,e,A),f.subVectors(A,p),b.addVectors(A,p),v.crossVectors(f,b),b.crossVectors(v,f),v.normalize(),b.normalize();for(let _=0;_<=n;++_){let x=_/n*Math.PI*2,E=-t*Math.cos(x),M=t*Math.sin(x);d.x=p.x+(E*b.x+M*v.x),d.y=p.y+(E*b.y+M*v.y),d.z=p.z+(E*b.z+M*v.z),c.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),l.push(u.x,u.y,u.z),h.push(y/a),h.push(_/n)}}for(let y=1;y<=a;y++)for(let m=1;m<=n;m++){let _=(n+1)*(y-1)+(m-1),x=(n+1)*y+(m-1),E=(n+1)*y+m,M=(n+1)*(y-1)+m;o.push(_,x,M),o.push(x,E,M)}function g(y,m,_,x,E){let M=Math.cos(y),I=Math.sin(y),R=_/m*y,N=Math.cos(R);E.x=x*(2+N)*.5*M,E.y=x*(2+N)*I*.5,E.z=x*Math.sin(R)*.5}this.setIndex(o),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},gl=class i extends qe{constructor(e=new Hs(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,a=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:a,radialSegments:n,closed:r};let s=e.computeFrenetFrames(t,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new T,c=new T,l=new le,h=new T,d=[],u=[],p=[],A=[];function v(f){h=e.getPointAt(f/t,h);let b=s.normals[f],g=s.binormals[f];for(let y=0;y<=n;y++){let m=y/n*Math.PI*2,_=Math.sin(m),x=-Math.cos(m);c.x=x*b.x+_*g.x,c.y=x*b.y+_*g.y,c.z=x*b.z+_*g.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+a*c.x,o.y=h.y+a*c.y,o.z=h.z+a*c.z,d.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)v(f);v(r===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let b=0;b<=n;b++)l.x=f/t,l.y=b/n,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let b=1;b<=n;b++){let g=(n+1)*(f-1)+(b-1),y=(n+1)*f+(b-1),m=(n+1)*f+b,_=(n+1)*(f-1)+b;A.push(g,y,_),A.push(y,m,_)}})()})(),this.setIndex(A),this.setAttribute("position",new we(d,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Vs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ml=class extends qe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],a=new Set,n=new T,r=new T;if(e.index!==null){let s=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],u=d.start;for(let p=u,A=u+d.count;p<A;p+=3)for(let v=0;v<3;v++){let f=o.getX(p+v),b=o.getX(p+(v+1)%3);n.fromBufferAttribute(s,f),r.fromBufferAttribute(s,b),eu(n,r,a)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}}else{let s=e.attributes.position;for(let o=0,c=s.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;n.fromBufferAttribute(s,h),r.fromBufferAttribute(s,d),eu(n,r,a)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new we(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function eu(i,e,t){let a=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(a)!==!0&&t.has(n)!==!0&&(t.add(a),t.add(n),!0)}var eb=Object.freeze({__proto__:null,BoxGeometry:Mi,CapsuleGeometry:al,CircleGeometry:Mr,ConeGeometry:nl,CylinderGeometry:Ni,DodecahedronGeometry:il,EdgesGeometry:rl,ExtrudeGeometry:cl,IcosahedronGeometry:ll,LatheGeometry:Ks,OctahedronGeometry:hl,PlaneGeometry:br,PolyhedronGeometry:Nn,RingGeometry:dl,ShapeGeometry:ul,SphereGeometry:pl,TetrahedronGeometry:Al,TorusGeometry:Sr,TorusKnotGeometry:fl,TubeGeometry:gl,WireframeGeometry:ml});var nn=class extends jt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kt=class extends nn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function En(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cu(i){let e=i.length,t=new Array(e);for(let a=0;a!==e;++a)t[a]=a;return t.sort((function(a,n){return i[a]-i[n]})),t}function bl(i,e,t){let a=i.length,n=new i.constructor(a);for(let r=0,s=0;s!==a;++r){let o=t[r]*e;for(let c=0;c!==e;++c)n[s++]=i[o+c]}return n}function zl(i,e,t,a){let n=1,r=i[0];for(;r!==void 0&&r[a]===void 0;)r=i[n++];if(r===void 0)return;let s=r[a];if(s!==void 0)if(Array.isArray(s))do s=r[a],s!==void 0&&(e.push(r.time),t.push.apply(t,s)),r=i[n++];while(r!==void 0);else if(s.toArray!==void 0)do s=r[a],s!==void 0&&(e.push(r.time),s.toArray(t,t.length)),r=i[n++];while(r!==void 0);else do s=r[a],s!==void 0&&(e.push(r.time),t.push(s)),r=i[n++];while(r!==void 0)}var Su={convertArray:En,isTypedArray:wu,getKeyframeOrder:Cu,sortedArray:bl,flattenJSON:zl,subclip:function(i,e,t,a,n=30){let r=i.clone();r.name=e;let s=[];for(let c=0;c<r.tracks.length;++c){let l=r.tracks[c],h=l.getValueSize(),d=[],u=[];for(let p=0;p<l.times.length;++p){let A=l.times[p]*n;if(!(A<t||A>=a)){d.push(l.times[p]);for(let v=0;v<h;++v)u.push(l.values[p*h+v])}}d.length!==0&&(l.times=En(d,l.times.constructor),l.values=En(u,l.values.constructor),s.push(l))}r.tracks=s;let o=1/0;for(let c=0;c<r.tracks.length;++c)o>r.tracks[c].times[0]&&(o=r.tracks[c].times[0]);for(let c=0;c<r.tracks.length;++c)r.tracks[c].shift(-1*o);return r.resetDuration(),r},makeClipAdditive:function(i,e=0,t=i,a=30){a<=0&&(a=30);let n=t.tracks.length,r=e/a;for(let s=0;s<n;++s){let o=t.tracks[s],c=o.ValueTypeName;if(c==="bool"||c==="string")continue;let l=i.tracks.find((function(b){return b.name===o.name&&b.ValueTypeName===c}));if(l===void 0)continue;let h=0,d=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let u=0,p=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=p/3);let A=o.times.length-1,v;if(r<=o.times[0]){let b=h,g=d-h;v=o.values.slice(b,g)}else if(r>=o.times[A]){let b=A*d+h,g=b+d-h;v=o.values.slice(b,g)}else{let b=o.createInterpolant(),g=h,y=d-h;b.evaluate(r),v=b.resultBuffer.slice(g,y)}c==="quaternion"&&new it().fromArray(v).normalize().conjugate().toArray(v);let f=l.times.length;for(let b=0;b<f;++b){let g=b*p+u;if(c==="quaternion")it.multiplyQuaternionsFlat(l.values,g,v,0,l.values,g);else{let y=p-2*u;for(let m=0;m<y;++m)l.values[g+m]-=v[m]}}}return i.blendMode=to,i}},rn=class{constructor(e,t,a,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(a),this.sampleValues=t,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,a=this._cachedIndex,n=t[a],r=t[a-1];e:{t:{let s;a:{n:if(!(e<n)){for(let o=a+2;;){if(n===void 0){if(e<r)break n;return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===o)break;if(r=n,n=t[++a],e<n)break t}s=t.length;break a}if(e>=r)break e;{let o=t[1];e<o&&(a=2,r=o);for(let c=a-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===c)break;if(n=r,r=t[--a-1],e>=r)break t}s=a,a=0}}for(;a<s;){let o=a+s>>>1;e<t[o]?s=o:a=o+1}if(n=t[a],r=t[a-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,r,n)}return this.interpolate_(a,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,a=this.sampleValues,n=this.valueSize,r=e*n;for(let s=0;s!==n;++s)t[s]=a[r+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends rn{constructor(e,t,a,n){super(e,t,a,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ri,endingEnd:ri}}intervalChanged_(e,t,a){let n=this.parameterPositions,r=e-2,s=e+1,o=n[r],c=n[s];if(o===void 0)switch(this.getSettings_().endingStart){case si:r=e,o=2*t-a;break;case vs:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=a}if(c===void 0)switch(this.getSettings_().endingEnd){case si:s=e,c=2*a-t;break;case vs:s=1,c=a+n[1]-n[0];break;default:s=e-1,c=t}let l=.5*(a-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-a),this._offsetPrev=r*h,this._offsetNext=s*h}interpolate_(e,t,a,n){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,A=(a-t)/(n-t),v=A*A,f=v*A,b=-u*f+2*u*v-u*A,g=(1+u)*f+(-1.5-2*u)*v+(-.5+u)*A+1,y=(-1-p)*f+(1.5+p)*v+.5*A,m=p*f-p*v;for(let _=0;_!==o;++_)r[_]=b*s[h+_]+g*s[l+_]+y*s[c+_]+m*s[d+_];return r}},qs=class extends rn{constructor(e,t,a,n){super(e,t,a,n)}interpolate_(e,t,a,n){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(a-t)/(n-t),d=1-h;for(let u=0;u!==o;++u)r[u]=s[l+u]*d+s[c+u]*h;return r}},vl=class extends rn{constructor(e,t,a,n){super(e,t,a,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Yt=class{constructor(e,t,a,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=En(t,this.TimeBufferType),this.values=En(a,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,a;if(t.toJSON!==this.toJSON)a=t.toJSON(e);else{a={name:e.name,times:En(e.times,Array),values:En(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(a.interpolation=n)}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case yi:t=this.InterpolantFactoryMethodDiscrete;break;case vi:t=this.InterpolantFactoryMethodLinear;break;case Co:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(a);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",a),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yi;case this.InterpolantFactoryMethodLinear:return vi;case this.InterpolantFactoryMethodSmooth:return Co}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let a=0,n=t.length;a!==n;++a)t[a]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let a=0,n=t.length;a!==n;++a)t[a]*=e}return this}trim(e,t){let a=this.times,n=a.length,r=0,s=n-1;for(;r!==n&&a[r]<e;)++r;for(;s!==-1&&a[s]>t;)--s;if(++s,r!==0||s!==n){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=a.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let a=this.times,n=this.values,r=a.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){let c=a[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(n!==void 0&&wu(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),a=this.getValueSize(),n=this.getInterpolation()===Co,r=e.length-1,s=1;for(let o=1;o<r;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(n)c=!0;else{let h=o*a,d=h-a,u=h+a;for(let p=0;p!==a;++p){let A=t[h+p];if(A!==t[d+p]||A!==t[u+p]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let h=o*a,d=s*a;for(let u=0;u!==a;++u)t[d+u]=t[h+u]}++s}}if(r>0){e[s]=e[r];for(let o=r*a,c=s*a,l=0;l!==a;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*a)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),a=new this.constructor(this.name,e,t);return a.createInterpolant=this.createInterpolant,a}};Yt.prototype.TimeBufferType=Float32Array,Yt.prototype.ValueBufferType=Float32Array,Yt.prototype.DefaultInterpolation=vi;var Za=class extends Yt{constructor(e,t,a){super(e,t,a)}};Za.prototype.ValueTypeName="bool",Za.prototype.ValueBufferType=Array,Za.prototype.DefaultInterpolation=yi,Za.prototype.InterpolantFactoryMethodLinear=void 0,Za.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends Yt{};Xs.prototype.ValueTypeName="color";var La=class extends Yt{};La.prototype.ValueTypeName="number";var _l=class extends rn{constructor(e,t,a,n){super(e,t,a,n)}interpolate_(e,t,a,n){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(a-t)/(n-t),l=e*o;for(let h=l+o;l!==h;l+=4)it.slerpFlat(r,0,s,l-o,s,l,c);return r}},ya=class extends Yt{InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}};ya.prototype.ValueTypeName="quaternion",ya.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Yt{constructor(e,t,a){super(e,t,a)}};$a.prototype.ValueTypeName="string",$a.prototype.ValueBufferType=Array,$a.prototype.DefaultInterpolation=yi,$a.prototype.InterpolantFactoryMethodLinear=void 0,$a.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Yt{};va.prototype.ValueTypeName="vector";var Dn=class{constructor(e="",t=-1,a=[],n=2500){this.name=e,this.tracks=a,this.duration=t,this.blendMode=n,this.uuid=Jt(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],a=e.tracks,n=1/(e.fps||1);for(let s=0,o=a.length;s!==o;++s)t.push(xg(a[s]).scale(n));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],a=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,s=a.length;r!==s;++r)t.push(Yt.toJSON(a[r]));return n}static CreateFromMorphTargetSequence(e,t,a,n){let r=t.length,s=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Cu(c);c=bl(c,1,h),l=bl(l,1,h),n||c[0]!==0||(c.push(r),l.push(l[0])),s.push(new La(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/a))}return new this(e,-1,s)}static findByName(e,t){let a=e;if(!Array.isArray(e)){let n=e;a=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<a.length;n++)if(a[n].name===t)return a[n];return null}static CreateClipsFromMorphTargetSequences(e,t,a){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let d=h[1],u=n[d];u||(n[d]=u=[]),u.push(l)}}let s=[];for(let o in n)s.push(this.CreateFromMorphTargetSequence(o,n[o],t,a));return s}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let a=function(h,d,u,p,A){if(u.length!==0){let v=[],f=[];zl(u,v,f,p),v.length!==0&&A.push(new h(d,v,f))}},n=[],r=e.name||"default",s=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(d&&d.length!==0)if(d[0].morphTargets){let u={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let A=0;A<d[p].morphTargets.length;A++)u[d[p].morphTargets[A]]=-1;for(let A in u){let v=[],f=[];for(let b=0;b!==d[p].morphTargets.length;++b){let g=d[p];v.push(g.time),f.push(g.morphTarget===A?1:0)}n.push(new La(".morphTargetInfluence["+A+"]",v,f))}c=u.length*s}else{let u=".bones["+t[h].name+"]";a(va,u+".position",d,"pos",n),a(ya,u+".quaternion",d,"rot",n),a(va,u+".scale",d,"scl",n)}}return n.length===0?null:new this(r,c,n,o)}resetDuration(){let e=0;for(let t=0,a=this.tracks.length;t!==a;++t){let n=this.tracks[t];e=Math.max(e,n.times[n.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function xg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return La;case"vector":case"vector2":case"vector3":case"vector4":return va;case"color":return Xs;case"quaternion":return ya;case"bool":case"boolean":return Za;case"string":return $a}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(i.type);if(i.times===void 0){let t=[],a=[];zl(i.keys,t,a,"value"),i.times=t,i.values=a}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var en={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xl=class{constructor(e,t,a){let n=this,r,s=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=a,this.itemStart=function(h){c++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,c),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,c),o===c&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],A=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return A}return null}}},Hl=new xl,fa=class{constructor(e){this.manager=e!==void 0?e:Hl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let a=this;return new Promise((function(n,r){a.load(e,n,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ba={},El=class extends Error{constructor(e,t){super(e),this.response=t}},Ua=class extends fa{constructor(e){super(e)}load(e,t,a,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=en.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(r),this.manager.itemEnd(e)}),0),r;if(Ba[e]!==void 0)return void Ba[e].push({onLoad:t,onProgress:a,onError:n});Ba[e]=[],Ba[e].push({onLoad:t,onProgress:a,onError:n});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(s).then((l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ba[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=u?parseInt(u):0,A=p!==0,v=0,f=new ReadableStream({start(b){(function g(){d.read().then((({done:y,value:m})=>{if(y)b.close();else{v+=m.byteLength;let _=new ProgressEvent("progress",{lengthComputable:A,loaded:v,total:p});for(let x=0,E=h.length;x<E;x++){let M=h[x];M.onProgress&&M.onProgress(_)}b.enqueue(m),g()}}),(y=>{b.error(y)}))})()}});return new Response(f)}throw new El(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)})).then((l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then((h=>new DOMParser().parseFromString(h,o)));case"json":return l.json();default:if(o===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,u=new TextDecoder(d);return l.arrayBuffer().then((p=>u.decode(p)))}}})).then((l=>{en.add(e,l);let h=Ba[e];delete Ba[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onLoad&&p.onLoad(l)}})).catch((l=>{let h=Ba[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ba[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onError&&p.onError(l)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ml=class extends fa{constructor(e){super(e)}load(e,t,a,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,s=en.get(e);if(s!==void 0)return r.manager.itemStart(e),setTimeout((function(){t&&t(s),r.manager.itemEnd(e)}),0),s;let o=fr("img");function c(){h(),en.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(d){h(),n&&n(d),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Js=class extends fa{constructor(e){super(e)}load(e,t,a,n){let r=new yt,s=new Ml(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)}),a,n),r}},ki=class extends ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ys=class extends ki{constructor(e,t,a){super(e,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},oc=new _e,tu=new T,au=new T,Tr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,a=this.matrix;tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(tu),au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(au),t.updateMatrixWorld(),oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oc),a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Il=class extends Tr{constructor(){super(new bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,a=2*xi*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;a===t.fov&&n===t.aspect&&r===t.far||(t.fov=a,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Zs=class extends ki{constructor(e,t,a=0,n=Math.PI/3,r=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.distance=a,this.angle=n,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new Il}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},nu=new _e,$i=new T,cc=new T,wl=class extends Tr{constructor(){super(new bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let a=this.camera,n=this.matrix,r=e.distance||a.far;r!==a.far&&(a.far=r,a.updateProjectionMatrix()),$i.setFromMatrixPosition(e.matrixWorld),a.position.copy($i),cc.copy(a.position),cc.add(this._cubeDirections[t]),a.up.copy(this._cubeUps[t]),a.lookAt(cc),a.updateMatrixWorld(),n.makeTranslation(-$i.x,-$i.y,-$i.z),nu.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nu)}},Ln=class extends ki{constructor(e,t,a=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=n,this.shadow=new wl}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Cl=class extends Tr{constructor(){super(new Ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Un=class extends ki{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.shadow=new Cl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var sn=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let a=0,n=e.length;a<n;a++)t+=String.fromCharCode(e[a]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var $s=class extends fa{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,a,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,s=en.get(e);if(s!==void 0)return r.manager.itemStart(e),s.then?void s.then((l=>{t&&t(l),r.manager.itemEnd(e)})).catch((l=>{n&&n(l)})):(setTimeout((function(){t&&t(s),r.manager.itemEnd(e)}),0),s);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then((function(l){return l.blob()})).then((function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))})).then((function(l){return en.add(e,l),t&&t(l),r.manager.itemEnd(e),l})).catch((function(l){n&&n(l),en.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)}));en.add(e,c),r.manager.itemStart(e)}};var tb=new _e,ab=new _e,nb=new _e;var ib=new T,rb=new it,sb=new T,ob=new T;var cb=new T,lb=new it,hb=new T,db=new T;var Sl=class{constructor(e,t,a){let n,r,s;switch(this.binding=e,this.valueSize=a,t){case"quaternion":n=this._slerp,r=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*a),this._workIndex=5;break;case"string":case"bool":n=this._select,r=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(5*a);break;default:n=this._lerp,r=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*a)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=r,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let a=this.buffer,n=this.valueSize,r=e*n+n,s=this.cumulativeWeight;if(s===0){for(let o=0;o!==n;++o)a[r+o]=a[o];s=t}else{s+=t;let o=t/s;this._mixBufferRegion(a,r,0,o,n)}this.cumulativeWeight=s}accumulateAdditive(e){let t=this.buffer,a=this.valueSize,n=a*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,n,0,e,a),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,a=this.buffer,n=e*t+t,r=this.cumulativeWeight,s=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(a,n,c,1-r,t)}s>0&&this._mixBufferRegionAdditive(a,n,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(a[c]!==a[c+t]){o.setValue(a,n);break}}saveOriginalState(){let e=this.binding,t=this.buffer,a=this.valueSize,n=a*this._origIndex;e.getValue(t,n);for(let r=a,s=n;r!==s;++r)t[r]=t[n+r%a];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=3*this.valueSize;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let a=e;a<t;a++)this.buffer[a]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let a=0;a<this.valueSize;a++)this.buffer[t+a]=this.buffer[e+a]}_select(e,t,a,n,r){if(n>=.5)for(let s=0;s!==r;++s)e[t+s]=e[a+s]}_slerp(e,t,a,n){it.slerpFlat(e,t,e,t,e,a,n)}_slerpAdditive(e,t,a,n,r){let s=this._workIndex*r;it.multiplyQuaternionsFlat(e,s,e,t,e,a),it.slerpFlat(e,t,e,t,e,s,n)}_lerp(e,t,a,n,r){let s=1-n;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*s+e[a+o]*n}}_lerpAdditive(e,t,a,n,r){for(let s=0;s!==r;++s){let o=t+s;e[o]=e[o]+e[a+s]*n}}},jl="\\[\\]\\.:\\/",Eg=new RegExp("["+jl+"]","g"),lc="[^"+jl+"]",Mg="[^"+jl.replace("\\.","")+"]",Ig=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",lc)+/(WCOD+)?/.source.replace("WCOD",Mg)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc)+"$"),wg=["material","materials","bones","map"],$e=class i{constructor(e,t,a){this.path=t,this.parsedPath=a||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,a){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,a):new i(e,t,a)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eg,"")}static parseTrackName(e){let t=Ig.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let a={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=a.nodeName&&a.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=a.nodeName.substring(n+1);wg.indexOf(r)!==-1&&(a.nodeName=a.nodeName.substring(0,n),a.objectName=r)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return a}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let a=e.skeleton.getBoneByName(t);if(a!==void 0)return a}if(e.children){let a=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===t||o.uuid===t)return o;let c=a(o.children);if(c)return c}return null},n=a(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let a=this.resolvedProperty;for(let n=0,r=a.length;n!==r;++n)e[t++]=a[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let a=this.resolvedProperty;for(let n=0,r=a.length;n!==r;++n)a[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let a=this.resolvedProperty;for(let n=0,r=a.length;n!==r;++n)a[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let a=this.resolvedProperty;for(let n=0,r=a.length;n!==r;++n)a[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,a=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(a){let l=t.objectIndex;switch(a){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[a]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[a]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let s=e[n];if(s===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=class{constructor(i,e,t){let a=t||$e.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,a)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,a=this._bindings[t];a!==void 0&&a.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=t.length;a!==n;++a)t[a].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray],$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tl=class{constructor(e,t,a=null,n=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=a,this.blendMode=n;let r=t.tracks,s=r.length,o=new Array(s),c={endingStart:ri,endingEnd:ri};for(let l=0;l!==s;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,a){if(e.fadeOut(t),this.fadeIn(t),a){let n=this._clip.duration,r=e._clip.duration,s=r/n,o=n/r;e.warp(1,s,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,a){return e.crossFadeFrom(this,t,a)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,a){let n=this._mixer,r=n.time,s=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=n._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+a,l[0]=e/s,l[1]=t/s,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,a,n){if(!this.enabled)return void this._updateWeight(e);let r=this._startTime;if(r!==null){let c=(e-r)*a;c<0||a===0?t=0:(this._startTime=null,t=a*c)}t*=this._updateTimeScale(e);let s=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;if(this.blendMode===to)for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(s),l[h].accumulateAdditive(o);else for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(s),l[h].accumulate(n,o)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let a=this._weightInterpolant;if(a!==null){let n=a.evaluate(e)[0];t*=n,e>a.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let a=this._timeScaleInterpolant;a!==null&&(t*=a.evaluate(e)[0],e>a.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t))}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,a=this.loop,n=this.time+e,r=this._loopCount,s=a===2202;if(e===0)return r===-1||!s||1&~r?n:t-n;if(a===2200){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(n>=t)n=t;else{if(!(n<0)){this.time=n;break e}n=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,s)):this._setEndings(this.repetitions===0,!0,s)),n>=t||n<0){let o=Math.floor(n/t);n-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=e>0?t:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,s)}else this._setEndings(!1,!1,s);this._loopCount=r,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=n;if(s&&!(1&~r))return t-n}return n}_setEndings(e,t,a){let n=this._interpolantSettings;a?(n.endingStart=si,n.endingEnd=si):(n.endingStart=e?this.zeroSlopeAtStart?si:ri:vs,n.endingEnd=t?this.zeroSlopeAtEnd?si:ri:vs)}_scheduleFading(e,t,a){let n=this._mixer,r=n.time,s=this._weightInterpolant;s===null&&(s=n._lendControlInterpolant(),this._weightInterpolant=s);let o=s.parameterPositions,c=s.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=a,this}},Cg=new Float32Array(1),Br=class extends ka{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let a=e._localRoot||this._root,n=e._clip.tracks,r=n.length,s=e._propertyBindings,o=e._interpolants,c=a.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let d=0;d!==r;++d){let u=n[d],p=u.name,A=h[p];if(A!==void 0)++A.referenceCount,s[d]=A;else{if(A=s[d],A!==void 0){A._cacheIndex===null&&(++A.referenceCount,this._addInactiveBinding(A,c,p));continue}let v=t&&t._propertyBindings[d].binding.parsedPath;A=new Sl($e.create(a,p,v),u.ValueTypeName,u.getValueSize()),++A.referenceCount,this._addInactiveBinding(A,c,p),s[d]=A}o[d].resultBuffer=A.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let a=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,a)}let t=e._propertyBindings;for(let a=0,n=t.length;a!==n;++a){let r=t[a];r.useCount++==0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let a=0,n=t.length;a!==n;++a){let r=t[a];--r.useCount==0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,a){let n=this._actions,r=this._actionsByClip,s=r[t];if(s===void 0)s={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=s;else{let o=s.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=n.length,n.push(e),s.actionByRoot[a]=e}_removeInactiveAction(e){let t=this._actions,a=t[t.length-1],n=e._cacheIndex;a._cacheIndex=n,t[n]=a,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,s=this._actionsByClip,o=s[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null,delete o.actionByRoot[(e._localRoot||this._root).uuid],c.length===0&&delete s[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let a=0,n=t.length;a!==n;++a){let r=t[a];--r.referenceCount==0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,a=e._cacheIndex,n=this._nActiveActions++,r=t[n];e._cacheIndex=n,t[n]=e,r._cacheIndex=a,t[a]=r}_takeBackAction(e){let t=this._actions,a=e._cacheIndex,n=--this._nActiveActions,r=t[n];e._cacheIndex=n,t[n]=e,r._cacheIndex=a,t[a]=r}_addInactiveBinding(e,t,a){let n=this._bindingsByRootAndName,r=this._bindings,s=n[t];s===void 0&&(s={},n[t]=s),s[a]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,a=e.binding,n=a.rootNode.uuid,r=a.path,s=this._bindingsByRootAndName,o=s[n],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete s[n]}_lendBinding(e){let t=this._bindings,a=e._cacheIndex,n=this._nActiveBindings++,r=t[n];e._cacheIndex=n,t[n]=e,r._cacheIndex=a,t[a]=r}_takeBackBinding(e){let t=this._bindings,a=e._cacheIndex,n=--this._nActiveBindings,r=t[n];e._cacheIndex=n,t[n]=e,r._cacheIndex=a,t[a]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,a=e[t];return a===void 0&&(a=new qs(new Float32Array(2),new Float32Array(2),1,Cg),a.__cacheIndex=t,e[t]=a),a}_takeBackControlInterpolant(e){let t=this._controlInterpolants,a=e.__cacheIndex,n=--this._nActiveControlInterpolants,r=t[n];e.__cacheIndex=n,t[n]=e,r.__cacheIndex=a,t[a]=r}clipAction(e,t,a){let n=t||this._root,r=n.uuid,s=typeof e=="string"?Dn.findByName(n,e):e,o=s!==null?s.uuid:e,c=this._actionsByClip[o],l=null;if(a===void 0&&(a=s!==null?s.blendMode:oA),c!==void 0){let d=c.actionByRoot[r];if(d!==void 0&&d.blendMode===a)return d;l=c.knownActions[0],s===null&&(s=l._clip)}if(s===null)return null;let h=new Tl(this,s,t,a);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let a=t||this._root,n=a.uuid,r=typeof e=="string"?Dn.findByName(a,e):e,s=r?r.uuid:e,o=this._actionsByClip[s];return o!==void 0&&o.actionByRoot[n]||null}stopAllAction(){let e=this._actions;for(let t=this._nActiveActions-1;t>=0;--t)e[t].stop();return this}update(e){e*=this.timeScale;let t=this._actions,a=this._nActiveActions,n=this.time+=e,r=Math.sign(e),s=this._accuIndex^=1;for(let l=0;l!==a;++l)t[l]._update(n,e,r,s);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(s);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,a=e.uuid,n=this._actionsByClip,r=n[a];if(r!==void 0){let s=r.knownActions;for(let o=0,c=s.length;o!==c;++o){let l=s[o];this._deactivateAction(l);let h=l._cacheIndex,d=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(l)}delete n[a]}}uncacheRoot(e){let t=e.uuid,a=this._actionsByClip;for(let r in a){let s=a[r].actionByRoot[t];s!==void 0&&(this._deactivateAction(s),this._removeInactiveAction(s))}let n=this._bindingsByRootAndName[t];if(n!==void 0)for(let r in n){let s=n[r];s.restoreOriginalState(),this._removeInactiveBinding(s)}}uncacheAction(e,t){let a=this.existingAction(e,t);a!==null&&(this._deactivateAction(a),this._removeInactiveAction(a))}};var ub=new _e;var pb=new le;var Ab=new T,fb=new T;var gb=new T;var mb=new T,bb=new _e,yb=new _e;var vb=new T,_b=new ye,xb=new ye;var Eb=new T,Mb=new T,Ib=new T;var wb=new T,Cb=new mr;var Sb=new pt;var Tb=new T;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Kl(i,e){if(e===fu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Rr||e===ao){let t=i.getIndex();if(t===null){let s=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)s.push(c);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let a=t.count-2,n=[];if(e===Rr)for(let s=1;s<=a;s++)n.push(t.getX(0)),n.push(t.getX(s)),n.push(t.getX(s+1));else for(let s=0;s<a;s++)s%2===0?(n.push(t.getX(s)),n.push(t.getX(s+1)),n.push(t.getX(s+2))):(n.push(t.getX(s+2)),n.push(t.getX(s+1)),n.push(t.getX(s)));n.length/3!==a&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(n),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ro=class extends fa{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $l(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new ph(t)})}load(e,t,a,n){let r=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let l=sn.extractUrlBase(e);s=sn.resolveURL(l,this.path)}else s=sn.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){n?n(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ua(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,s,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},a,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,a,n){let r,s={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ku){try{s[Fe.KHR_BINARY_GLTF]=new Ah(e)}catch(d){n&&n(d);return}r=JSON.parse(s[Fe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new _h(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,s[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case Fe.KHR_MATERIALS_UNLIT:s[d]=new Yl;break;case Fe.KHR_DRACO_MESH_COMPRESSION:s[d]=new fh(r,this.dracoLoader);break;case Fe.KHR_TEXTURE_TRANSFORM:s[d]=new gh;break;case Fe.KHR_MESH_QUANTIZATION:s[d]=new mh;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(s),l.setPlugins(o),l.parse(a,n)}parseAsync(e,t){let a=this;return new Promise(function(n,r){a.parse(e,t,n,r)})}};function Sg(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Fe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Jl=class{constructor(e){this.parser=e,this.name=Fe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let a=0,n=t.length;a<n;a++){let r=t[a];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,a="light:"+e,n=t.cache.get(a);if(n)return n;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ye(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],It);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Un(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ln(h),l.distance=d;break;case"spot":l=new Zs(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Oa(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),n=Promise.resolve(l),t.cache.add(a,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,a=this.parser,r=a.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return a._getNodeRef(t.cache,o,c)})}},Yl=class{constructor(){this.name=Fe.KHR_MATERIALS_UNLIT}getMaterialType(){return $t}extendParams(e,t,a){let n=[];e.color=new ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let s=r.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],It),e.opacity=s[3]}r.baseColorTexture!==void 0&&n.push(a.assignTexture(e,"map",r.baseColorTexture,ht))}return Promise.all(n)}},Zl=class{constructor(e){this.parser=e,this.name=Fe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},$l=class{constructor(e){this.parser=e,this.name=Fe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let a=this.parser,n=a.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],s=n.extensions[this.name];if(s.clearcoatFactor!==void 0&&(t.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&r.push(a.assignTexture(t,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&r.push(a.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(r.push(a.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let o=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(o,o)}return Promise.all(r)}},eh=class{constructor(e){this.parser=e,this.name=Fe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},th=class{constructor(e){this.parser=e,this.name=Fe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let a=this.parser,n=a.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],s=n.extensions[this.name];return s.iridescenceFactor!==void 0&&(t.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&r.push(a.assignTexture(t,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(t.iridescenceIOR=s.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&r.push(a.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(r)}},ah=class{constructor(e){this.parser=e,this.name=Fe.KHR_MATERIALS_SHEEN}getMaterialType(e){let a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let a=this.parser,n=a.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1;let s=n.extensions[this.name];if(s.sheenColorFactor!==void 0){let o=s.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],It)}return s.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&r.push(a.assignTexture(t,"sheenColorMap",s.sheenColorTexture,ht)),s.sheenRoughnessTexture!==void 0&&r.push(a.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(r)}},nh=class{constructor(e){this.parser=e,this.name=Fe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let a=this.parser,n=a.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],s=n.extensions[this.name];return s.transmissionFactor!==void 0&&(t.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&r.push(a.assignTexture(t,"transmissionMap",s.transmissionTexture)),Promise.all(r)}},ih=class{constructor(e){this.parser=e,this.name=Fe.KHR_MATERIALS_VOLUME}getMaterialType(e){let a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let a=this.parser,n=a.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],s=n.extensions[this.name];t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&r.push(a.assignTexture(t,"thicknessMap",s.thicknessTexture)),t.attenuationDistance=s.attenuationDistance||1/0;let o=s.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(o[0],o[1],o[2],It),Promise.all(r)}},rh=class{constructor(e){this.parser=e,this.name=Fe.KHR_MATERIALS_IOR}getMaterialType(e){let a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},sh=class{constructor(e){this.parser=e,this.name=Fe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let a=this.parser,n=a.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],s=n.extensions[this.name];t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&r.push(a.assignTexture(t,"specularIntensityMap",s.specularTexture));let o=s.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(o[0],o[1],o[2],It),s.specularColorTexture!==void 0&&r.push(a.assignTexture(t,"specularColorMap",s.specularColorTexture,ht)),Promise.all(r)}},oh=class{constructor(e){this.parser=e,this.name=Fe.EXT_MATERIALS_BUMP}getMaterialType(e){let a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let a=this.parser,n=a.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],s=n.extensions[this.name];return t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&r.push(a.assignTexture(t,"bumpMap",s.bumpTexture)),Promise.all(r)}},ch=class{constructor(e){this.parser=e,this.name=Fe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let a=this.parser,n=a.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],s=n.extensions[this.name];return s.anisotropyStrength!==void 0&&(t.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(t.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&r.push(a.assignTexture(t,"anisotropyMap",s.anisotropyTexture)),Promise.all(r)}},lh=class{constructor(e){this.parser=e,this.name=Fe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,a=t.json,n=a.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let r=n.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(a.extensionsRequired&&a.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,s)}},hh=class{constructor(e){this.parser=e,this.name=Fe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,a=this.parser,n=a.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let s=r.extensions[t],o=n.images[s.source],c=a.textureLoader;if(o.uri){let l=a.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return a.loadTextureImage(e,s.source,c);if(n.extensionsRequired&&n.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return a.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},dh=class{constructor(e){this.parser=e,this.name=Fe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,a=this.parser,n=a.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let s=r.extensions[t],o=n.images[s.source],c=a.textureLoader;if(o.uri){let l=a.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return a.loadTextureImage(e,s.source,c);if(n.extensionsRequired&&n.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return a.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},uh=class{constructor(e){this.name=Fe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,a=t.bufferViews[e];if(a.extensions&&a.extensions[this.name]){let n=a.extensions[this.name],r=this.parser.getDependency("buffer",n.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=n.byteOffset||0,l=n.byteLength||0,h=n.count,d=n.byteStride,u=new Uint8Array(o,c,l);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,d,u,n.mode,n.filter).then(function(p){return p.buffer}):s.ready.then(function(){let p=new ArrayBuffer(h*d);return s.decodeGltfBuffer(new Uint8Array(p),h,d,u,n.mode,n.filter),p})})}else return null}},ph=class{constructor(e){this.name=Fe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,a=t.nodes[e];if(!a.extensions||!a.extensions[this.name]||a.mesh===void 0)return null;let n=t.meshes[a.mesh];for(let l of n.primitives)if(l.mode!==aa.TRIANGLES&&l.mode!==aa.TRIANGLE_STRIP&&l.mode!==aa.TRIANGLE_FAN&&l.mode!==void 0)return null;let s=a.extensions[this.name].attributes,o=[],c={};for(let l in s)o.push(this.parser.getDependency("accessor",s[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,p=[];for(let A of d){let v=new _e,f=new T,b=new it,g=new T(1,1,1),y=new Ns(A.geometry,A.material,u);for(let m=0;m<u;m++)c.TRANSLATION&&f.fromBufferAttribute(c.TRANSLATION,m),c.ROTATION&&b.fromBufferAttribute(c.ROTATION,m),c.SCALE&&g.fromBufferAttribute(c.SCALE,m),y.setMatrixAt(m,v.compose(f,b,g));for(let m in c)if(m==="_COLOR_0"){let _=c[m];y.instanceColor=new Sn(_.array,_.itemSize,_.normalized)}else m!=="TRANSLATION"&&m!=="ROTATION"&&m!=="SCALE"&&A.geometry.setAttribute(m,c[m]);ct.prototype.copy.call(y,A),this.parser.assignFinalMaterial(y),p.push(y)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},ku="glTF",kr=12,Tu={JSON:1313821514,BIN:5130562},Ah=class{constructor(e){this.name=Fe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,kr),a=new TextDecoder;if(this.header={magic:a.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ku)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-kr,r=new DataView(e,kr),s=0;for(;s<n;){let o=r.getUint32(s,!0);s+=4;let c=r.getUint32(s,!0);if(s+=4,c===Tu.JSON){let l=new Uint8Array(e,kr+s,o);this.content=a.decode(l)}else if(c===Tu.BIN){let l=kr+s;this.body=e.slice(l,l+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Fe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let a=this.json,n=this.dracoLoader,r=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},c={},l={};for(let h in s){let d=yh[h]||h.toLowerCase();o[d]=s[h]}for(let h in e.attributes){let d=yh[h]||h.toLowerCase();if(s[h]!==void 0){let u=a.accessors[e.attributes[h]],p=Li[u.componentType];l[d]=p.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){n.decodeDracoFile(h,function(p){for(let A in p.attributes){let v=p.attributes[A],f=c[A];f!==void 0&&(v.normalized=f)}d(p)},o,l,It,u)})})}},gh=class{constructor(){this.name=Fe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},mh=class{constructor(){this.name=Fe.KHR_MESH_QUANTIZATION}},so=class extends rn{constructor(e,t,a,n){super(e,t,a,n)}copySampleValue_(e){let t=this.resultBuffer,a=this.sampleValues,n=this.valueSize,r=e*n*3+n;for(let s=0;s!==n;s++)t[s]=a[r+s];return t}interpolate_(e,t,a,n){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=n-t,d=(a-t)/h,u=d*d,p=u*d,A=e*l,v=A-l,f=-2*p+3*u,b=p-u,g=1-f,y=b-u+d;for(let m=0;m!==o;m++){let _=s[v+m+o],x=s[v+m+c]*h,E=s[A+m+o],M=s[A+m]*h;r[m]=g*_+y*x+f*E+b*M}return r}},Tg=new it,bh=class extends so{interpolate_(e,t,a,n){let r=super.interpolate_(e,t,a,n);return Tg.fromArray(r).normalize().toArray(r),r}},aa={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Li={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bu={9728:Ot,9729:Nt,9984:kl,9985:tr,9986:ii,9987:Aa},Ru={33071:an,33648:sr,10497:In},Wl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Bg={CUBICSPLINE:void 0,LINEAR:vi,STEP:yi},ql={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Rg(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new nn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bl})),i.DefaultMaterial}function On(i,e,t){for(let a in t.extensions)i[a]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[a]=t.extensions[a])}function Oa(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ng(i,e,t){let a=!1,n=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(a=!0),d.NORMAL!==void 0&&(n=!0),d.COLOR_0!==void 0&&(r=!0),a&&n&&r)break}if(!a&&!n&&!r)return Promise.resolve(i);let s=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(a){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;s.push(u)}if(n){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];return a&&(i.morphAttributes.position=h),n&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function kg(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,a=e.weights.length;t<a;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let a=0,n=t.length;a<n;a++)i.morphTargetDictionary[t[a]]=a}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Dg(i){let e,t=i.extensions&&i.extensions[Fe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xl(t.attributes):e=i.indices+":"+Xl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let a=0,n=i.targets.length;a<n;a++)e+=":"+Xl(i.targets[a]);return e}function Xl(i){let e="",t=Object.keys(i).sort();for(let a=0,n=t.length;a<n;a++)e+=t[a]+":"+i[t[a]]+";";return e}function vh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Lg(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ug=new _e,_h=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Sg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let a=!1,n=-1,r=!1,s=-1;if(typeof navigator<"u"){let o=navigator.userAgent;a=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);n=a&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,s=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||a&&n<17||r&&s<98?this.textureLoader=new Js(this.options.manager):this.textureLoader=new $s(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ua(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let a=this,n=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([a.getDependencies("scene"),a.getDependencies("animation"),a.getDependencies("camera")])}).then(function(s){let o={scene:s[0][n.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:n.asset,parser:a,userData:{}};return On(r,o,n),Oa(o,n),Promise.all(a._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],a=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n].joints;for(let o=0,c=s.length;o<c;o++)e[s[o]].isBone=!0}for(let n=0,r=e.length;n<r;n++){let s=e[n];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(a[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,a){if(e.refs[t]<=1)return a;let n=a.clone(),r=(s,o)=>{let c=this.associations.get(s);c!=null&&this.associations.set(o,c);for(let[l,h]of s.children.entries())r(h,o.children[l])};return r(a,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let a=0;a<t.length;a++){let n=e(t[a]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let a=[];for(let n=0;n<t.length;n++){let r=e(t[n]);r&&a.push(r)}return a}getDependency(e,t){let a=e+":"+t,n=this.cache.get(a);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":n=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(a,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let a=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(r,s){return a.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],a=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Fe.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(r,s){a.load(sn.resolveURL(t.uri,n.path),r,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(a){let n=t.byteLength||0,r=t.byteOffset||0;return a.slice(r,r+n)})}loadAccessor(e){let t=this,a=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let s=Wl[n.type],o=Li[n.componentType],c=n.normalized===!0,l=new o(n.count*s);return Promise.resolve(new We(l,s,c))}let r=[];return n.bufferView!==void 0?r.push(this.getDependency("bufferView",n.bufferView)):r.push(null),n.sparse!==void 0&&(r.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(r).then(function(s){let o=s[0],c=Wl[n.type],l=Li[n.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=n.byteOffset||0,p=n.bufferView!==void 0?a.bufferViews[n.bufferView].byteStride:void 0,A=n.normalized===!0,v,f;if(p&&p!==d){let b=Math.floor(u/p),g="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+b+":"+n.count,y=t.cache.get(g);y||(v=new l(o,b*p,n.count*p/h),y=new yr(v,p/h),t.cache.add(g,y)),f=new vr(y,c,u%p/h,A)}else o===null?v=new l(n.count*c):v=new l(o,u,n.count*c),f=new We(v,c,A);if(n.sparse!==void 0){let b=Wl.SCALAR,g=Li[n.sparse.indices.componentType],y=n.sparse.indices.byteOffset||0,m=n.sparse.values.byteOffset||0,_=new g(s[1],y,n.sparse.count*b),x=new l(s[2],m,n.sparse.count*c);o!==null&&(f=new We(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let E=0,M=_.length;E<M;E++){let I=_[E];if(f.setX(I,x[E*c]),c>=2&&f.setY(I,x[E*c+1]),c>=3&&f.setZ(I,x[E*c+2]),c>=4&&f.setW(I,x[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=A}return f})}loadTexture(e){let t=this.json,a=this.options,r=t.textures[e].source,s=t.images[r],o=this.textureLoader;if(s.uri){let c=a.manager.getHandler(s.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,a){let n=this,r=this.json,s=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,a).then(function(h){h.flipY=!1,h.name=s.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[s.sampler]||{};return h.magFilter=Bu[u.magFilter]||Nt,h.minFilter=Bu[u.minFilter]||Aa,h.wrapS=Ru[u.wrapS]||In,h.wrapT=Ru[u.wrapT]||In,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ot&&h.minFilter!==Nt,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let a=this,n=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let s=n.images[e],o=self.URL||self.webkitURL,c=s.uri||"",l=!1;if(s.bufferView!==void 0)c=a.getDependency("bufferView",s.bufferView).then(function(d){l=!0;let u=new Blob([d],{type:s.mimeType});return c=o.createObjectURL(u),c});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(d){return new Promise(function(u,p){let A=u;t.isImageBitmapLoader===!0&&(A=function(v){let f=new yt(v);f.needsUpdate=!0,u(f)}),t.load(sn.resolveURL(d,r.path),A,void 0,p)})}).then(function(d){return l===!0&&o.revokeObjectURL(c),Oa(d,s),d.userData.mimeType=s.mimeType||Lg(s.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,a,n){let r=this;return this.getDependency("texture",a.index).then(function(s){if(!s)return null;if(a.texCoord!==void 0&&a.texCoord>0&&(s=s.clone(),s.channel=a.texCoord),r.extensions[Fe.KHR_TEXTURE_TRANSFORM]){let o=a.extensions!==void 0?a.extensions[Fe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(s);s=r.extensions[Fe.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),r.associations.set(s,c)}}return n!==void 0&&(s.colorSpace=n),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,a=e.material,n=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+a.uuid,c=this.cache.get(o);c||(c=new Tn,jt.prototype.copy.call(c,a),c.color.copy(a.color),c.map=a.map,c.sizeAttenuation=!1,this.cache.add(o,c)),a=c}else if(e.isLine){let o="LineBasicMaterial:"+a.uuid,c=this.cache.get(o);c||(c=new _r,jt.prototype.copy.call(c,a),c.color.copy(a.color),c.map=a.map,this.cache.add(o,c)),a=c}if(n||r||s){let o="ClonedMaterial:"+a.uuid+":";n&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=a.clone(),r&&(c.vertexColors=!0),s&&(c.flatShading=!0),n&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(a))),a=c}e.material=a}getMaterialType(){return nn}loadMaterial(e){let t=this,a=this.json,n=this.extensions,r=a.materials[e],s,o={},c=r.extensions||{},l=[];if(c[Fe.KHR_MATERIALS_UNLIT]){let d=n[Fe.KHR_MATERIALS_UNLIT];s=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new ye(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],It),o.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,ht)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),s=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Rl);let h=r.alphaMode||ql.OPAQUE;if(h===ql.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ql.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&s!==$t&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&s!==$t&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&s!==$t){let d=r.emissiveFactor;o.emissive=new ye().setRGB(d[0],d[1],d[2],It)}return r.emissiveTexture!==void 0&&s!==$t&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,ht)),Promise.all(l).then(function(){let d=new s(o);return r.name&&(d.name=r.name),Oa(d,r),t.associations.set(d,{materials:e}),r.extensions&&On(n,d,r),d})}createUniqueName(e){let t=$e.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,a=this.extensions,n=this.primitiveCache;function r(o){return a[Fe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Nu(c,o,t)})}let s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Dg(l),d=n[h];if(d)s.push(d.promise);else{let u;l.extensions&&l.extensions[Fe.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Nu(new qe,l,t),n[h]={primitive:l,promise:u},s.push(u)}}return Promise.all(s)}loadMesh(e){let t=this,a=this.json,n=this.extensions,r=a.meshes[e],s=r.primitives,o=[];for(let c=0,l=s.length;c<l;c++){let h=s[c].material===void 0?Rg(this.cache):this.getDependency("material",s[c].material);o.push(h)}return o.push(t.loadGeometries(s)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let p=0,A=h.length;p<A;p++){let v=h[p],f=s[p],b,g=l[p];if(f.mode===aa.TRIANGLES||f.mode===aa.TRIANGLE_STRIP||f.mode===aa.TRIANGLE_FAN||f.mode===void 0)b=r.isSkinnedMesh===!0?new Si(v,g):new ut(v,g),b.isSkinnedMesh===!0&&b.normalizeSkinWeights(),f.mode===aa.TRIANGLE_STRIP?b.geometry=Kl(b.geometry,ao):f.mode===aa.TRIANGLE_FAN&&(b.geometry=Kl(b.geometry,Rr));else if(f.mode===aa.LINES)b=new Ls(v,g);else if(f.mode===aa.LINE_STRIP)b=new Ri(v,g);else if(f.mode===aa.LINE_LOOP)b=new Us(v,g);else if(f.mode===aa.POINTS)b=new Bn(v,g);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(b.geometry.morphAttributes).length>0&&kg(b,r),b.name=t.createUniqueName(r.name||"mesh_"+e),Oa(b,r),f.extensions&&On(n,b,f),t.assignFinalMaterial(b),d.push(b)}for(let p=0,A=d.length;p<A;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return r.extensions&&On(n,d[0],r),d[0];let u=new je;r.extensions&&On(n,u,r),t.associations.set(u,{meshes:e});for(let p=0,A=d.length;p<A;p++)u.add(d[p]);return u})}loadCamera(e){let t,a=this.json.cameras[e],n=a[a.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return a.type==="perspective"?t=new bt(Fn.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):a.type==="orthographic"&&(t=new Ci(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),a.name&&(t.name=this.createUniqueName(a.name)),Oa(t,a),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],a=[];for(let n=0,r=t.joints.length;n<r;n++)a.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?a.push(this.getDependency("accessor",t.inverseBindMatrices)):a.push(null),Promise.all(a).then(function(n){let r=n.pop(),s=n,o=[],c=[];for(let l=0,h=s.length;l<h;l++){let d=s[l];if(d){o.push(d);let u=new _e;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Bi(o,c)})}loadAnimation(e){let t=this.json,a=this,n=t.animations[e],r=n.name?n.name:"animation_"+e,s=[],o=[],c=[],l=[],h=[];for(let d=0,u=n.channels.length;d<u;d++){let p=n.channels[d],A=n.samplers[p.sampler],v=p.target,f=v.node,b=n.parameters!==void 0?n.parameters[A.input]:A.input,g=n.parameters!==void 0?n.parameters[A.output]:A.output;v.node!==void 0&&(s.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",b)),c.push(this.getDependency("accessor",g)),l.push(A),h.push(v))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let u=d[0],p=d[1],A=d[2],v=d[3],f=d[4],b=[];for(let g=0,y=u.length;g<y;g++){let m=u[g],_=p[g],x=A[g],E=v[g],M=f[g];if(m===void 0)continue;m.updateMatrix&&m.updateMatrix();let I=a._createAnimationTracks(m,_,x,E,M);if(I)for(let R=0;R<I.length;R++)b.push(I[R])}return new Dn(r,void 0,b)})}createNodeMesh(e){let t=this.json,a=this,n=t.nodes[e];return n.mesh===void 0?null:a.getDependency("mesh",n.mesh).then(function(r){let s=a._getNodeRef(a.meshCache,n.mesh,r);return n.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let c=0,l=n.weights.length;c<l;c++)o.morphTargetInfluences[c]=n.weights[c]}),s})}loadNode(e){let t=this.json,a=this,n=t.nodes[e],r=a._loadNodeShallow(e),s=[],o=n.children||[];for(let l=0,h=o.length;l<h;l++)s.push(a.getDependency("node",o[l]));let c=n.skin===void 0?Promise.resolve(null):a.getDependency("skin",n.skin);return Promise.all([r,Promise.all(s),c]).then(function(l){let h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,Ug)});for(let p=0,A=d.length;p<A;p++)h.add(d[p]);return h})}_loadNodeShallow(e){let t=this.json,a=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],s=r.name?n.createUniqueName(r.name):"",o=[],c=n._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(n.getDependency("camera",r.camera).then(function(l){return n._getNodeRef(n.cameraCache,r.camera,l)})),n._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Cn:l.length>1?h=new je:l.length===1?h=l[0]:h=new ct,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=s),Oa(h,r),r.extensions&&On(a,h,r),r.matrix!==void 0){let d=new _e;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return n.associations.has(h)||n.associations.set(h,{}),n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,a=this.json.scenes[e],n=this,r=new je;a.name&&(r.name=n.createUniqueName(a.name)),Oa(r,a),a.extensions&&On(t,r,a);let s=a.nodes||[],o=[];for(let c=0,l=s.length;c<l;c++)o.push(n.getDependency("node",s[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++)r.add(c[h]);let l=h=>{let d=new Map;for(let[u,p]of n.associations)(u instanceof jt||u instanceof yt)&&d.set(u,p);return h.traverse(u=>{let p=n.associations.get(u);p!=null&&d.set(u,p)}),d};return n.associations=l(r),r})}_createAnimationTracks(e,t,a,n,r){let s=[],o=e.name?e.name:e.uuid,c=[];cn[r.path]===cn.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(cn[r.path]){case cn.weights:l=La;break;case cn.rotation:l=ya;break;case cn.position:case cn.scale:l=va;break;default:a.itemSize===1?l=La:l=va;break}let h=n.interpolation!==void 0?Bg[n.interpolation]:vi,d=this._getArrayFromAccessor(a);for(let u=0,p=c.length;u<p;u++){let A=new l(c[u]+"."+cn[r.path],t.array,d,h);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(A),s.push(A)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let a=vh(t.constructor),n=new Float32Array(t.length);for(let r=0,s=t.length;r<s;r++)n[r]=t[r]*a;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(a){let n=this instanceof ya?bh:so;return new n(this.times,this.values,this.getValueSize()/3,a)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Fg(i,e,t){let a=e.attributes,n=new pt;if(a.POSITION!==void 0){let o=t.json.accessors[a.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(n.set(new T(c[0],c[1],c[2]),new T(l[0],l[1],l[2])),o.normalized){let h=vh(Li[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new T,c=new T;for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],p=u.min,A=u.max;if(p!==void 0&&A!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(A[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(A[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(A[2]))),u.normalized){let v=vh(Li[u.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}i.boundingBox=n;let s=new Pt;n.getCenter(s.center),s.radius=n.min.distanceTo(n.max)/2,i.boundingSphere=s}function Nu(i,e,t){let a=e.attributes,n=[];function r(s,o){return t.getDependency("accessor",s).then(function(c){i.setAttribute(o,c)})}for(let s in a){let o=yh[s]||s.toLowerCase();o in i.attributes||n.push(r(a[s],o))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});n.push(s)}return Qe.workingColorSpace!==It&&"COLOR_0"in a&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),Oa(i,e),Fg(i,e,t),Promise.all(n).then(function(){return e.targets!==void 0?Ng(i,e.targets,t):i})}var Du=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),a=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(t)?o(e):o(i),r,s=WebAssembly.instantiate(n,{}).then(function(b){r=b.instance,r.exports.__wasm_call_ctors()});function o(b){for(var g=new Uint8Array(b.length),y=0;y<b.length;++y){var m=b.charCodeAt(y);g[y]=m>96?m-97:m>64?m-39:m+4}for(var _=0,y=0;y<b.length;++y)g[_++]=g[y]<60?a[g[y]]:(g[y]-60)*64+g[++y];return g.buffer.slice(0,_)}function c(b,g,y,m,_,x,E){var M=b.exports.sbrk,I=m+3&-4,R=M(I*_),N=M(x.length),k=new Uint8Array(b.exports.memory.buffer);k.set(x,N);var F=g(R,m,_,N,x.length);if(F==0&&E&&E(R,I,_),y.set(k.subarray(R,R+m*_)),M(R-M(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function p(b){var g={object:new Worker(b),pending:0,requests:{}};return g.object.onmessage=function(y){var m=y.data;g.pending-=m.count,g.requests[m.id][m.action](m.value),delete g.requests[m.id]},g}function A(b){for(var g="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+f.name+";"+c.toString()+f.toString(),y=new Blob([g],{type:"text/javascript"}),m=URL.createObjectURL(y),_=d.length;_<b;++_)d[_]=p(m);for(var _=b;_<d.length;++_)d[_].object.postMessage({});d.length=b,URL.revokeObjectURL(m)}function v(b,g,y,m,_){for(var x=d[0],E=1;E<d.length;++E)d[E].pending<x.pending&&(x=d[E]);return new Promise(function(M,I){var R=new Uint8Array(y),N=++u;x.pending+=b,x.requests[N]={resolve:M,reject:I},x.object.postMessage({id:N,count:b,size:g,source:R,mode:m,filter:_},[R.buffer])})}function f(b){var g=b.data;self.ready.then(function(y){if(!g.id)return self.close();try{var m=new Uint8Array(g.count*g.size);c(y,y.exports[g.mode],m,g.count,g.size,g.source,y.exports[g.filter]),self.postMessage({id:g.id,count:g.count,action:"resolve",value:m},[m.buffer])}catch(_){self.postMessage({id:g.id,count:g.count,action:"reject",value:_})}})}return{ready:s,supported:!0,useWorkers:function(b){A(b)},decodeVertexBuffer:function(b,g,y,m,_){c(r,r.exports.meshopt_decodeVertexBuffer,b,g,y,m,r.exports[l[_]])},decodeIndexBuffer:function(b,g,y,m){c(r,r.exports.meshopt_decodeIndexBuffer,b,g,y,m)},decodeIndexSequence:function(b,g,y,m){c(r,r.exports.meshopt_decodeIndexSequence,b,g,y,m)},decodeGltfBuffer:function(b,g,y,m,_,x){c(r,r.exports[h[_]],b,g,y,m,r.exports[l[x]])},decodeGltfBufferAsync:function(b,g,y,m,_){return d.length>0?v(b,g,y,h[m],l[_]):s.then(function(){var x=new Uint8Array(b*g);return c(r,r.exports[h[m]],x,b,g,y,r.exports[l[_]]),x})}}})();function xh(i){let e=new Map,t=new Map,a=i.clone();return Lu(i,a,function(n,r){e.set(r,n),t.set(n,r)}),a.traverse(function(n){if(!n.isSkinnedMesh)return;let r=n,s=e.get(n),o=s.skeleton.bones;r.skeleton=s.skeleton.clone(),r.bindMatrix.copy(s.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),a}function Lu(i,e,t){t(i,e);for(let a=0;a<i.children.length;a++)Lu(i.children[a],e.children[a],t)}var Og=`
tovo jab 53d6c6 .31 .08 .92 1.18 0 | hook bubbles skip 65 -5 | 17 42 79 4,-6,8 -9,17,-14 6,0,3 4,-13,10 | Boot scuff, two claw taps, soft lace pop
clapper ram d09d62 .35 .11 1 .96 0 | shove drum shake 49 7 | 19 43 84 2,-5,1 9,-11,4 -6,1,-1 -5,9,-3 | Hollow bronze shell struck twice
wicket roll deb987 .32 .06 .91 1.27 0 | brace cut bounce 75 -5 | 11 37 74 -1,8,7 11,16,-14 -4,0,3 -3,-12,9 | Cork wedge clicks into a seam
pennykin dash f5c563 .39 .25 .88 1.46 0 | bound drum skip 86 5 | 12 32 68 5,11,-7 -9,-16,11 4,-2,-4 2,12,-9 | Coin spins to a bright stop
mortice roll 9fc7ca .3 .05 1.05 .83 0 | coil drum salute 45 4 | 23 48 82 -2,14,-3 6,-30,10 4,1,-4 -5,17,-6 | Shell latch turns one quarter and clicks
plumbob dive ade5f4 .36 .31 1.02 1.07 .12 | plunge cut sway 66 -5 | 19 44 78 2,4,9 -14,-13,-19 15,0,-2 3,8,14 | Plumb line unwinds into a clear ping
rivetusk slam d99169 .28 .04 1.1 .78 0 | hammer fork rear 42 -5 | 24 48 86 4,-3,1 -9,-10,5 12,0,-1 5,7,-4 | Rivets chatter then scrape across stone
cairnox ram c7b899 .33 .05 1.09 .8 0 | shove quake sway 39 5 | 25 43 82 2,8,3 11,-12,-6 -6,0,3 -4,8,-2 | Balance pans creak under shifting weight
archonel slam f3cb86 .28 .02 1.16 .68 0 | brace quake crown 35 12 | 28 49 87 -2,5,-3 -8,-9,6 8,0,-1 4,7,-4 | Stone arch settles over a long exhale
snuffin dive ffaa54 .38 .32 .87 1.45 .16 | plunge fan flutter 83 -7 | 11 35 69 3,-12,12 -16,14,-21 9,0,4 -3,-9,15 | Coal snuffed under one small feather
kettlekit dash e5875d .37 .24 .96 1.31 0 | bound spray skip 78 4 | 12 41 72 6,-8,2 -7,19,-9 3,2,4 -5,-11,7 | Whistling tail and short steam hiss
scuttlejaw jab ff6638 .36 .11 .94 1.26 0 | bite fork shake 61 5 | 15 38 76 1,13,-6 -9,-16,11 6,-2,-3 2,8,-7 | Split jaw snaps two cinders apart
sparrax sweep f49b45 .32 .15 1 1.14 0 | hook fan wave 68 -5 | 17 43 75 -1,8,5 -8,-22,-9 5,1,3 4,13,7 | Iron tongs close on a live coal
flintail dash ffa947 .42 .28 .95 1.48 0 | flick fork skip 87 -7 | 10 34 68 3,-14,8 -5,25,-14 2,2,4 1,-18,9 | Flint tail cracks across the air
searloom cast f57f54 .29 .14 .93 1.19 .08 | flick cut salute 80 7 | 16 41 73 -4,11,-7 8,-19,15 -3,0,-5 3,14,-12 | Needle draws two warm threads
kilnbat breath ef7547 .34 .31 1.08 1.04 .2 | flare fan hover 57 -7 | 22 42 81 4,8,-9 -11,-15,21 7,1,-4 5,12,-17 | Rib bellows open with a low rush
orryx ram fba454 .38 .07 1.12 .85 0 | shove drum crown 37 -12 | 24 47 85 1,-4,3 14,10,-6 -8,-1,2 -5,-8,4 | Hollow anvil knock and a single ringing horn
dewlap jab 9cd88b .34 .28 .9 1.33 0 | spring bubbles shake 79 7 | 13 34 71 4,-8,6 12,13,-9 -8,0,4 -2,-11,8 | Leaf cup tips and releases a raindrop
burrby roll bbd871 .34 .1 .91 1.22 0 | coil petals bounce 73 -4 | 16 42 77 6,12,-8 11,-19,17 -5,1,4 -3,15,-11 | Soft fur scrape with hooks catching
loftling dive 87cd83 .38 .32 .9 1.39 .16 | glide petals skip 86 7 | 10 36 70 -4,11,13 5,-17,-22 -3,1,5 4,12,16 | One feather falls behind a clipped chirp
bramblet ram b3bb66 .31 .09 1.03 .97 0 | brace petals shake 54 -4 | 21 45 81 3,-8,2 9,12,-5 -5,0,1 -4,-9,4 | Bristles fold into a cushioned thump
fiddlefern erupt 93de74 .26 .02 .96 1.02 0 | coil fan wave 72 7 | 18 42 79 -5,-12,5 -10,22,-13 4,-2,3 2,-17,9 | Two violin strokes and a frond unfurling
mulberryn jab c6e58d .29 .13 .93 1.21 0 | scoop petals salute 70 4 | 14 44 76 4,12,-6 9,-16,9 -6,0,-1 -4,9,-5 | Hazelnut pod folds out with a wooden click
ringrove ram d3ca80 .37 .16 1.1 .9 0 | hook corona rear 53 5 | 22 45 84 3,-12,3 10,16,-8 -5,1,3 -3,-12,4 | Layered rings of wood and a warm cello note
canopaw slam 8dcc69 .28 .08 1.12 .76 0 | hammer petals wave 44 5 | 23 48 85 4,9,-2 -12,-17,7 9,1,-2 5,13,-5 | Broad leaves clap and unfurl in the rain
lenslet dive f9db71 .36 .29 .9 1.36 .14 | plunge corona flutter 85 -7 | 11 35 73 4,-7,11 -13,16,-18 12,0,2 1,-9,12 | A tiny lens clicks into focus
filament cast f9e58d .27 .05 .92 1.15 .04 | coil fork wave 77 5 | 16 43 79 -2,16,-5 6,-25,19 -4,0,-3 3,19,-14 | Rising hum of a single taut strand
sundial sweep e7b351 .34 .09 .94 1.09 0 | hook corona shake 64 -7 | 15 39 77 4,-14,3 -6,25,-9 3,2,2 1,-17,7 | Stone dial ticks backward
prismill cast b5ecff .31 .23 .96 1.27 .19 | flare cut flutter 83 12 | 13 41 74 1,9,13 -8,-12,-23 6,-1,5 -4,8,19 | Three thin panes of glass touch
sunspool dash ffe5aa .43 .24 .95 1.5 .18 | glide comet skip 88 4 | 10 32 67 2,-12,14 -5,22,-19 3,0,4 -2,-16,13 | Spinning spool with a bright tail snap
choriel volley f6cf68 .35 .28 .98 1.27 .11 | flare corona flutter 78 7 | 16 39 75 4,9,-8 -15,-17,12 8,0,-3 2,13,-9 | Three bird voices converge in a chord
talora dash ffbd5a .41 .27 1.06 1.28 0 | bound fork shake 62 -7 | 13 44 76 1,12,-3 8,-16,7 -5,1,-3 -3,13,-6 | Lynx growl and a disc singing in the sun
daybreak breath ffe68d .34 .27 1.12 .92 .1 | glide fork crown 69 12 | 21 45 84 -3,12,-11 -12,-20,17 8,1,-3 6,15,-13 | Long tuning fork tone resolves in two replies
sootveil blink cc9bf9 .35 .24 .92 1.33 .18 | glide cut flutter 81 -5 | 13 39 75 2,-11,12 -6,14,-22 4,2,5 -2,-9,18 | Moth wings whisper shut like a curtain
silkin dive a98bfa .38 .27 .94 1.31 .14 | plunge fan sway 76 -7 | 12 40 77 3,14,9 -11,-20,-16 8,0,3 3,17,13 | A split shadow follows a bat wing
mimble blink 9075dc .33 .11 .93 1.28 0 | scoop cut bounce 58 -5 | 15 43 72 6,-9,-3 13,16,6 -8,0,-3 -4,-12,1 | Soft digging snort and a cape flick
quillow volley b08df9 .3 .1 .98 1.08 0 | flick fan shake 71 -4 | 18 41 78 3,15,-4 -6,-21,9 4,2,-3 2,17,-5 | Quill scratches wet violet ink
hushkin sweep b499ef .34 .25 .97 1.22 .1 | glide fan wave 68 5 | 17 42 77 -4,12,-8 -9,-19,16 6,0,-4 2,11,-10 | Twin crescents brush past muffled bells
sablefin breath 938bee .33 .19 1.1 .87 .16 | glide spray hover 44 -7 | 21 46 84 -3,-11,14 7,18,-23 -4,1,6 4,-15,16 | Ink fins swallow a deep water note
veloura blink ddcdf5 .42 .32 .97 1.43 0 | spring drum skip 84 7 | 11 37 69 6,9,-4 -9,-14,11 4,-2,-4 -4,12,-6 | A silver button rolls under soft paws
moonstitch sweep b9a5ff .37 .27 1.11 .96 .14 | glide cut crown 65 12 | 23 44 83 -2,16,-11 -10,-22,19 5,0,-4 3,18,-15 | Two silk ribbons cross on a viola stroke
skifflet sweep 62daba .36 .16 .98 1.21 0 | hook spray bounce 67 5 | 14 39 75 5,-14,6 -8,22,-12 4,1,3 3,-15,9 | Oar tail pushes a low wave
reedpip jab 81dcd3 .32 .22 .89 1.4 0 | spring fan skip 82 -4 | 12 36 69 3,9,-6 -8,-15,9 6,0,-3 2,12,-5 | Two boot steps on dry reeds
brinebud cast 83e5ed .28 .08 .91 1.1 0 | flare bubbles bounce 74 7 | 19 38 76 4,-11,8 -9,13,-17 6,1,3 2,-10,14 | Sea foam puff and a ship whistle
dabbin dash 5dcde3 .41 .18 .94 1.38 0 | flick spray sway 77 -5 | 11 34 71 1,16,-9 8,-23,14 -5,2,-3 -4,12,-11 | Flat stone skips twice over mud
slipwake dash 8adfea .44 .2 1.04 1.32 0 | glide bubbles shake 71 5 | 13 38 75 3,-15,8 -6,21,-14 4,1,4 -3,-14,12 | Silver seal squeak in a turning wake
tollfin cast 88e6cd .31 .14 .97 1.12 .1 | coil bubbles wave 75 -4 | 17 43 78 -4,13,-8 8,-23,17 -5,1,-5 5,17,-12 | Ticket punch clips through water
moorla ram 7ccec9 .29 .05 1.11 .79 .04 | shove spray sway 43 5 | 24 46 83 4,7,-3 -8,-13,8 6,0,-2 2,9,-5 | Mooring line stretches and releases
deepchorus erupt 8fcbdc .26 .04 1.1 .84 0 | brace bubbles crown 40 12 | 22 47 86 -2,-9,4 -7,15,-8 5,1,3 3,-11,6 | Two conch notes meet over a low swell
marn jab efba63 .32 .07 1.02 .96 0 | hammer cut wave 55 7 | 19 44 82 4,-11,3 -12,18,-6 9,1,2 5,-14,4 | Three quiet cobbler taps draw a golden stitch
`,Dr=Object.fromEntries(Og.trim().split(`
`).map(i=>{let[e,t,a,n]=i.split(" | "),[r,s,o,...c]=e.split(" "),[l,h,d,u,p]=c.map(Number);return[r,{fighter:{profile:s,hue:parseInt(o,16),reach:l,leap:h,scale:d,pace:u,hover:p},score:r+" "+t,keys:r+" "+a+" | "+n}]})),Lr=globalThis.Animyth?.wayHomeEnabled===!0?Object.fromEntries(Object.entries(Dr).map(([i,e])=>[i,e.fighter])):{},oo=i=>Object.keys(Lr).map(e=>Dr[e][i]);var Pg=`
ombi 15 39 74   4,-6,2 -9,12,-5 6,1,1 -3,-7,4 | tiny cinder hop, double dry spark pop
askefroe 22 44 79   3,6,3 -5,19,6 5,-3,-3 1,-9,-5 | ash scamper and hot paw swipe
revling 11 31 71   -4,9,-12 6,-16,13 -7,0,-5 3,12,-11 | wet flick into ice fizz
mossum 18 42 76   3,-7,-5 -8,-15,3 4,2,-2 3,8,-5 | leafy owl wingbeat and seed knock
plumm 14 33 82   4,-5,-9 -11,9,16 5,0,7 -5,-11,-13 | soft rising plum bubble burst
skifer 23 47 73   -2,5,0 -6,8,2 9,-1,-1 4,-3,0 | slate shell grinding into a crack
bulo 16 37 84   -4,0,8 7,-8,-16 8,0,13 -6,12,23 | rubbery bubble roll and soft glug
tuffel 13 43 78   3,-4,-1 -12,-8,-5 10,0,2 6,4,3 | granite knuckle thud and dust
olumo 18 34 71   -3,7,-4 -12,17,-15 13,0,3 5,-8,12 | bright whistle dive into glass sparkle
agerly 24 45 76   0,-12,-4 -5,-25,-7 2,3,2 4,13,6 | acorn swirl and wooden tap
vexara 12 35 83   -5,11,7 1,-22,-9 -6,0,-5 3,17,14 | shadow ribbon slicing air
kazrith 20 46 81   -4,-6,5 -14,-12,8 11,0,1 9,6,-5 | deep volcanic blast and gravel
rillik 14 41 72   4,5,7 -8,-13,-18 5,2,4 -3,11,12 | tide pup squeak and spray
brontik 21 45 70   5,3,-2 8,-9,3 -4,1,-1 -6,4,-2 | heavy hoof scrape and shell ram
glintfin 17 36 78   -4,-10,11 6,17,-21 -4,0,6 7,-13,15 | crystal fin ring over water
cindervale 19 43 81   -7,11,9 -9,22,-12 4,-1,-4 -1,-16,11 | broad flame wing cut
cindrel 12 40 71   3,7,-4 -6,-8,2 5,1,3 -2,5,-4 | quick hot yip over fine sand
pyrrit 22 36 75   2,-9,9 -15,-17,13 12,0,-4 3,12,-12 | whistling ember dive
sootling 13 42 77   2,8,4 -4,-13,-6 5,0,4 -3,6,-6 | soot puff with bright coal snap
flarrow 15 32 79   3,-7,-10 -7,18,17 -1,0,5 5,-20,-12 | fletching hiss into red spark
brazik 19 39 82   -3,-10,1 -7,-21,-8 4,2,3 5,14,7 | brass paw rake
kindra 12 31 73   -3,10,-4 5,-15,6 -7,0,-3 -5,9,-7 | kindling sticks snapping twice
emberhorn 23 46 81   4,4,0 11,7,3 -6,-1,-2 -8,-3,-3 | low horn knock with ember hiss
scoriax 17 40 78   -3,17,-11 -8,-28,14 4,1,-4 6,24,-13 | rattling lava scales and whip
tindertusk 18 44 73   2,-8,5 9,-13,6 -8,0,-3 -5,8,-2 | tusk scrape into fire grunt
ashwing 21 39 82   4,6,-12 -10,15,-18 7,1,3 -6,-14,18 | silent owl rush and warm ash
forgepup 14 38 71   6,-6,3 -10,8,-6 7,1,2 -6,3,-5 | puppy bark followed by anvil clank
magmole 13 47 74   5,7,4 13,-11,-3 -9,0,0 -8,6,4 | digging scratches then molten pop
cairnflare 24 45 78   1,-7,-2 -8,-19,-8 7,1,2 4,10,5 | hot rocks knocking together
vulkit 10 34 72   -2,6,-7 3,-19,8 1,1,-3 -8,11,-8 | fox yip over a match flare
slagmaw 21 43 83   -4,8,-2 -13,14,5 11,-2,-2 7,-7,-5 | heavy jaw crunch and lava burp
pyrelisk 13 38 71   -6,-14,8 5,31,-16 -5,-2,3 3,-22,14 | fiery snake whip snap
furnax 17 46 80   3,7,-4 -10,22,-7 6,-2,4 6,-14,7 | furnace rush and metal clang
coalossus 25 48 82   2,4,1 -11,9,3 10,0,-2 7,-6,-2 | massive coal boulder lands
ignarok 18 40 76   7,-4,1 -5,-16,6 6,2,-4 -4,12,-6 | deep burning hound bark
embermane 16 42 79   -4,-8,5 -8,-20,8 3,1,-4 4,15,-8 | lion snarl and hot claw sweep
solfurn 11 37 76   -4,-3,9 -12,14,19 6,0,-6 -3,-15,-15 | sunbird trill with hot air
calderon 22 47 84   -3,-6,1 -12,-14,-4 8,1,2 7,10,3 | caldera rumble and low boom

dribble 11 33 69   -4,7,-6 8,-13,13 -7,2,6 3,9,-14 | two water drops and plop
pipple 13 37 75   4,6,-3 -6,-10,6 5,0,-2 -5,5,-5 | pip squeak splash
murl 17 43 81   3,12,-5 -8,20,-14 6,1,6 4,-16,15 | purring bubble burst
skimmit 10 36 68   -4,-9,10 5,14,-19 1,0,4 3,-15,18 | skipping stones rapid ticks
brinket 18 44 72   3,-9,-6 -8,16,8 7,0,-3 -3,-8,-6 | tiny shell clatter
lapwyn 14 32 82   4,11,-7 -14,-10,20 9,0,8 -8,12,-12 | playful chirp and foamy splash
ondeel 21 45 83   2,-19,8 -7,29,-17 4,1,1 6,-23,14 | eel through deep water
coralump 23 46 78   -2,-5,-1 -8,-9,-4 9,0,2 6,6,4 | hollow reef thump with bubbles
swashle 19 38 73   6,-8,-13 -11,14,23 6,-1,6 -5,-9,-18 | curling wave slap
mistrel 12 40 80   1,7,11 -9,10,18 7,0,-4 -2,-12,-14 | shrill peep into mist
tidewhisk 14 39 76   4,8,2 -6,21,6 3,1,-4 5,-14,-5 | cat chirp and wet whisker snap
pearlback 22 45 83   2,7,-1 7,13,5 -5,0,1 -4,-8,-6 | porcelain shell resonance
keluma 18 42 85   -2,-9,4 -6,17,-6 3,2,-1 4,-16,7 | underwater chime wobble
surgefin 11 43 70   4,-11,15 -5,-22,22 1,0,-5 7,15,-19 | fin slicing white water
nautilux 20 37 82   -4,12,-13 7,24,-21 4,-3,7 -5,-16,21 | spiralling glass shell hum
harbrook 19 44 74   6,5,3 -9,-15,-5 6,2,2 3,12,4 | harbour timber knock
glacielle 17 41 77   -6,16,-7 -12,-24,18 8,2,-1 -1,21,-12 | ice sheet singing then crack
marrowave 24 45 81   4,-7,-5 -7,-26,-9 3,1,2 3,18,9 | rushing surf through bone
abyssoth 21 43 86   5,3,10 -12,13,16 9,1,-5 5,-6,-12 | deep pressurised bubble boom
thalmora 19 44 79   3,-18,11 -9,27,-19 6,-1,5 3,-21,14 | ribbon of water thrumming
leviarch 24 45 84   3,4,-2 -6,-6,6 5,0,-2 -4,5,-5 | oceanic whale bellow and a single sunken bronze bell toll

spriggle 11 34 71   3,-7,4 -8,12,-7 5,0,2 -4,-9,4 | springy sapling flick and seed chirp
nubbin 13 38 74   6,5,-3 -5,-11,5 4,0,-1 -7,4,-3 | tiny paws tapping then squeak
mothlet 12 41 80   -4,11,-7 -7,-10,21 9,1,6 4,14,-16 | fluttering moth sneeze of pollen
budlow 23 43 84   2,-3,2 6,6,-5 -7,0,0 -2,-5,4 | dewy bud popping open
thornip 15 37 73   5,-8,2 8,14,-6 -4,-2,3 -5,-9,5 | spiky seed bouncing and rattling
loamy 18 42 79   3,9,-3 -5,-20,7 6,0,-3 5,12,-6 | sticky earth squelch double pat
fernwick 17 45 76   -2,-13,4 -8,-23,-5 3,1,2 5,16,6 | fern sweep with two tinkling notes
burrowl 21 41 80   3,12,10 -13,17,15 11,0,-2 -2,-14,-13 | wood owl hoot and wing slap
petalynx 14 43 72   4,-6,-2 7,-16,7 -5,1,-1 5,13,-5 | purring cat spring with petals
barkbit 10 39 69   4,6,2 -8,-9,-3 8,0,2 -4,4,1 | bark snapping and twig thump
hollo 24 48 86   1,-4,-1 -6,-12,-6 5,1,2 3,10,5 | hollow tree groan and woody creak
mulchin 18 44 81   -4,8,-2 7,19,7 4,-2,1 -4,-13,-5 | dry mulch crunch and snort
briarback 19 43 73   5,-8,-4 9,13,6 -7,0,-3 -5,-9,-5 | thorny boar grunt and branch snap
willowisp 20 34 82   -6,8,-11 4,-21,18 -5,0,5 4,16,-14 | winding airy woodland trill
verdantler 21 46 77   -2,-7,3 11,-12,6 -6,1,-2 -8,7,-4 | antlers sweeping through a canopy
grumroot 25 43 83   3,4,2 -6,15,4 7,-1,-1 4,-12,-4 | grumpy oak stump creaking thump
mosshorn 23 42 79   2,7,-3 8,-9,-4 -6,1,2 -7,5,4 | mellow low bellow and mossy push
thicketusk 17 46 72   4,8,2 10,17,-6 -8,-1,3 -6,-11,6 | elephant trumpet with splitting wood
oldbough 26 48 86   -2,-5,2 -7,-17,5 4,1,-1 6,12,-5 | ancient oak limb bending and crack
sylvara 17 40 77   4,-14,5 -7,25,-8 2,1,-1 4,-17,8 | leaves spiralling around quick palm slap
heartwood 21 47 84   -3,4,-1 -9,7,-3 5,0,1 3,-6,3 | deep wooden heartbeat with chime
yggrum 25 46 87   2,-7,-2 -12,-11,-5 10,0,3 6,9,4 | giant root impact with a wooden roar

wispin 13 33 79   -4,-12,13 5,18,-20 -6,1,-5 3,-14,19 | friendly ghost chirp with ethereal swoop
murkit 11 38 76   4,8,5 -5,-18,-6 4,1,3 -6,12,5 | kitten purr and midnight swish
noxlet 14 43 74   3,-7,13 -12,-17,17 8,0,-4 -4,11,-15 | soft bat squeak cutting the air
lullamoth 21 45 88   -6,9,-12 -9,-14,16 5,1,7 -6,13,-10 | velvety wingbeat into a dream chord
duskit 12 42 69   4,-8,3 -4,21,-5 2,0,3 6,-15,6 | double twilight fox yip speed pass
shadeling 17 39 76   1,13,-5 5,-25,7 -4,1,-3 2,18,-7 | ghost giggle into sudden hush
veilet 16 36 83   3,-12,-10 -9,17,20 7,0,4 4,-16,-15 | muffled pop and silky rush
hushwing 23 44 80   -2,5,-9 -11,17,-17 6,0,2 -5,-14,13 | low owl note cut by feathers
mirrow 19 47 74   2,-8,3 -5,18,-6 1,-2,2 -4,-17,6 | reflected mirror tick and crystal pulse
gloamer 15 44 78   6,5,-3 7,-9,5 -4,0,1 5,6,-5 | two muted footfalls and a snuffle
inkmaw 14 37 73   -3,16,-10 6,-22,14 5,1,-3 -4,19,-11 | wet ink splat with dark clicks
umbrette 16 41 76   3,-12,5 -10,16,-8 8,0,3 3,-10,6 | tapping claws into velvet puff
nyxie 13 35 81   -4,-12,10 4,24,-19 -5,-1,2 3,-22,17 | playful rising and falling faerie whistle
phantusk 20 45 81   3,9,-2 10,-15,6 -7,1,-4 -6,12,-4 | spectral tusk snort and deep fog
somnol 26 47 88   5,-3,2 -9,-10,-4 6,1,1 3,7,5 | sleepy growl and pillow thud
creptile 12 44 68   -4,15,-9 3,-25,13 5,-1,0 -2,17,-12 | quick reptile clicks with sharp snap
eclipsa 18 42 82   -7,10,-10 -12,21,-21 9,0,3 -5,-18,18 | eclipse bird caw with magical flare
moonmask 22 46 75   2,-8,-1 -7,-15,-3 6,0,2 2,8,3 | moonstone mask clonk and short ring
revenor 16 40 77   3,-18,12 -9,27,-14 3,0,-4 5,-19,10 | smoky hiss ending with metal chink
noctilus 23 44 83   4,9,-11 -11,20,-16 8,1,1 4,-14,14 | submerged midnight bass whoom
umbralisk 14 42 73   -3,-21,13 5,32,-14 -4,0,3 3,-23,14 | layered snake hiss and whip crack
lunessa 20 44 78   -2,9,-2 -5,-19,5 2,0,-1 3,15,-4 | two precise lunar chimes in succession
nihilune 26 47 86   -5,8,8 -9,16,13 5,0,-2 -2,-12,-11 | hollow void implosion into low hum

pebblo 16 39 76   4,-9,3 -8,-18,6 5,0,-1 4,12,-6 | pebble whirr and stone impact
cobbit 12 38 71   3,6,6 8,14,10 -5,1,-2 3,-8,-8 | rolling cobbles popping loose
rivvet 14 43 70   5,4,-3 -5,-14,4 6,1,-3 -2,7,-4 | two copper rivets and a click
tinkit 11 41 74   4,12,8 9,-11,-12 -10,0,4 6,6,10 | winding ticks and a spring snap
gravlet 19 39 81   -4,-11,3 5,16,-7 4,0,1 -3,-12,6 | gravel purr and rattling skid
latchkin 13 44 69   1,-8,-3 -5,23,5 3,0,-1 -2,-9,-5 | jingling keys click shut
bulwink 21 46 79   -2,4,0 9,7,3 -5,0,-1 -7,-5,-3 | low bellows huff heavy bump
slabbo 20 43 75   2,-6,-3 -9,-13,4 10,0,-2 3,8,-4 | flat stone slap and dust
keystone 15 45 71   4,7,1 -5,-9,-4 4,1,2 -2,6,3 | small masonry taps into lock
ironhide 24 46 78   3,6,-3 7,-8,3 -3,1,0 -5,4,-2 | armour plates driving together
mortarr 19 42 79   3,-7,4 -8,12,-6 8,0,2 5,-8,5 | wet clay landing on stone
gatelin 16 45 74   -3,8,2 -6,21,-4 6,-1,1 3,-8,4 | gear spins and gate slams
anvilon 24 47 81   2,-7,-3 -13,-12,-6 12,0,2 6,5,4 | resonating anvil with two metal ticks
gearling 15 40 77   1,-14,13 5,21,-18 3,1,8 -4,-17,16 | clockwork gear catching
turrum 21 45 80   5,8,3 8,17,-4 -5,-1,2 4,-9,5 | sliding blocks scraping into place
cragmaw 18 42 73   -2,-9,4 -10,13,-6 9,0,2 -4,-7,5 | gravelly bark and granite bite
buttress 24 48 85   1,-6,2 -4,-16,-7 5,1,4 4,9,5 | solid stone shove and low creak
wardstone 22 46 84   -2,5,2 -6,11,4 3,0,-1 1,-7,-3 | humming rune pulse in stone
colossum 23 48 87   4,3,2 -10,-9,4 9,0,-2 5,6,-3 | giant double footstep tremor
rampor 18 44 72   4,-4,-1 12,-7,3 -5,0,1 -6,5,-2 | rolling ram drum impact
bastior 25 46 83   -3,7,-1 -8,14,-4 7,1,1 4,-8,3 | shield boom and resonant stop
aegisaur 21 45 77   5,7,-2 9,-14,6 -4,0,-2 3,10,-4 | dinosaur rumble armoured snap
citadrel 27 49 87   2,-4,-2 -11,-7,-3 9,0,1 6,5,2 | fortress slam with bright aftertone

glimmo 11 32 69   -4,9,-14 6,-14,23 -5,1,4 4,12,-16 | electric insect buzz pop
twinkit 13 39 74   3,-11,-4 -7,13,5 6,1,-3 -6,-8,-4 | kitten sneeze of tiny stars
lumlet 15 37 71   4,9,-3 -8,-15,6 4,-1,-2 -4,9,-6 | light skipping and bright ping
zipzap 10 46 67   3,18,-15 -4,-28,24 2,0,-6 4,21,-17 | fast electric zip and sharp snap
dawnlet 14 35 81   -3,7,9 -14,17,18 6,1,-4 -6,-13,-13 | daybreak chirp ascending in thirds
beamish 12 41 72   6,-4,-3 -9,11,5 5,0,-2 -6,-6,-4 | double puppy woof and sparkle
prismew 16 43 77   4,11,-4 -6,-20,7 1,0,-2 4,14,-6 | cat trill and prism shimmer
halowl 22 40 80   2,-10,11 -10,-18,16 9,0,-3 -6,13,-12 | luminous owl hoot wing sweep
voltik 10 44 68   4,8,-3 6,-17,5 -3,0,1 5,10,-6 | tiny claw ticks into electric arc
solette 17 42 75   1,-12,2 -6,19,-6 4,-1,2 -3,-10,6 | hot solar hiss and silver ring
raylynx 20 46 73   2,-5,2 9,-14,6 -8,1,-2 6,11,-6 | low cat growl leaping light streak
glintor 13 41 71   4,-8,3 -8,-21,-7 5,1,3 2,14,6 | crystal gauntlet clink
stellit 12 34 79   -6,11,-13 5,-22,21 -4,1,7 6,17,-20 | tumbling star fizzy trail
auroram 21 45 81   -4,7,-3 11,12,5 -7,0,-2 -5,-9,-4 | ram bleat into aurora hum
lanternaut 23 45 78   4,-6,3 -8,14,-7 7,0,3 4,-11,6 | bronze lantern knock and glass bloop
thundrum 17 47 74   6,-4,1 -8,-11,4 10,0,-1 5,7,-3 | short thunder double hit
corusk 14 41 73   4,18,-9 -9,-29,16 3,1,-4 -2,20,-13 | lightning serpent hiss twin chime
prismane 20 44 78   3,8,-3 -12,14,6 6,-1,-1 -7,-10,-5 | bright whinny and glass hoofbeat
heliora 16 39 82   -4,-9,12 -11,-20,19 8,0,-5 -4,15,-16 | sun crane call broad wingbeat
zenithar 19 44 77   3,8,-11 -15,19,-23 13,1,4 4,-15,19 | high eagle cry into swift dive
astralon 24 46 83   -2,-9,4 -9,-21,6 3,0,-2 5,13,-6 | deep star pulse with silvery hush
solarch 21 44 80   5,-8,2 -10,17,-7 7,-1,2 3,-13,5 | regal sun lion roar with golden burst
novaryn 15 41 85   -5,9,12 -12,-18,-17 6,0,3 -6,15,14 | tiny star peep growing into a radiant chord
`,co=Object.fromEntries(Pg.trim().split(/\n+/).concat(oo("keys")).map(i=>{let[e,t]=i.split(" | "),[a,n,r,s,...o]=e.split(/\s+/),c=[0,0,0],l=[c,...o.map(h=>h.split(",").map(d=>Number(d)*Math.PI/180)),c];return[a,{times:[0,n/100,r/100,.59,s/100,1],frames:l,foley:t}]}));function lo(i,e,t){let a=0;for(;a<4&&t>=e.times[a+1];)a++;let{times:n,frames:r}=e,s=Math.max(0,Math.min(1,(t-n[a])/(n[a+1]-n[a]))),o=s*s*(3-2*s),c=r[a],l=r[a+1];i.set(c[0]+(l[0]-c[0])*o,c[1]+(l[1]-c[1])*o,c[2]+(l[2]-c[2])*o,"YXZ")}function Uu(i,e,t){let a=new je,n=new je;a.add(n),n.add(i),i.rotation.y=Math.PI,i.scale.setScalar(2.07),i.position.y=-.44,i.updateMatrixWorld(!0);let r=new T(1,0,0),s=new T(0,0,1);function o(u,p){let A=i.getObjectByName(u);if(!A?.isBone)throw Error("Missing Leviarch joint "+u);let v=A.quaternion.clone(),f=p.clone().applyQuaternion(A.getWorldQuaternion(new it).invert());return b=>A.quaternion.setFromAxisAngle(f,b).premultiply(v)}let c=["tripoSpine_3","tripoSpine_4","tripoSpine_5","tripoTail_0","tripoTail_1"].map(u=>o(u,r)),l=["bone_1","bone_4"].map(u=>o(u,s)),h=o("tripoHead_0",r);for(let u of e.values())u.roughness=.65,u.metalness=.13;let d=(u,p,A)=>Math.max(0,1-((u-p)/A)**2)**2;return{root:a,threshold:t,scale:1,full:!0,nose:.95,bulk:1.12,pose({action:u,t:p=0,progress:A=0,recoil:v=0,charged:f}){let b=u==="attack",g=b?d(A,.38,.31):0,y=b?d(A,.59,.14):0,m=u==="cheer"?Math.sin(Math.PI*A):0,_=u==="wake"?d(A,.56,.42):0,x=u==="hit"?Math.sin(Math.PI*A):v,E=u==="fall"?A:0,M=p*2.8;n.position.y=.69+.047*Math.sin(M)+.12*g+.24*_+.14*m-.22*E,n.rotation.set(-.045*Math.cos(M)-.13*g+.095*y-.14*x-.115*_-.19*m,.03*Math.sin(M*.4)+.09*(g-y),.04*Math.sin(M*.5)+.12*x+.09*m*Math.sin(10*A)+.74*E),c.forEach((R,N)=>{let k=b?d(A,.32+N*.052,.22)-d(A,.6+N*.047,.16):0,F=u==="wake"?d(A,.4+N*.06,.23)-d(A,.58+N*.06,.18):0;R(.093*Math.sin(M-N*.61)+.145*F+.15*k+.09*m*Math.sin(A*15-N*.6))});let I=.14*Math.sin(M-.8)+.22*g-.24*y+.51*_+.29*m*Math.sin(A*9);l[0](I),l[1](-I),h(-.026*Math.sin(M)-.07*g+.065*y-.06*m-.155*_);for(let R of e.values())R.emissiveIntensity=.018+.13*_+.06*y+(f?.03:0)}}}var Qg=`
ombi spring fork salute 67 7
askefroe scoop fan bounce 74 -5
kazrith coil corona crown 43 12
cindrel flare cut hover 79 4
pyrrit plunge comet flutter 71 -7
sootling flick spray skip 72 3
flarrow glide fork flutter 76 12
brazik brace drum salute 51 -7
kindra flick comet wave 69 7
emberhorn hook fork rear 52 5
scoriax hook corona salute 56 -4
tindertusk shove fan stamp 46 -7
ashwing glide fan hover 62 12
forgepup bound drum shake 60 7
magmole scoop quake shake 48 -5
cairnflare brace comet stamp 54 12
vulkit spring cut skip 75 -4
slagmaw bite drum rear 39 5
pyrelisk coil fork sway 59 -7
furnax shove corona crown 44 12
coalossus hammer quake stamp 33 -12
ignarok plunge quake crown 40 7
embermane bite fan shake 47 -5
solfurn flare corona salute 58 12
calderon hammer drum crown 35 -7
revling bound spray shake 73 -5
bulo scoop bubbles bounce 63 7
rillik glide spray flutter 78 7
glintfin glide cut sway 84 -7
dribble spring bubbles bounce 81 4
pipple flick bubbles skip 76 -5
murl bite bubbles shake 66 5
skimmit spring spray skip 80 7
brinket brace bubbles salute 62 -4
lapwyn bound fan bounce 72 12
ondeel coil spray sway 64 7
coralump brace quake stamp 41 5
swashle hook cut wave 69 -7
mistrel flare bubbles hover 75 12
tidewhisk bound cut shake 74 7
pearlback shove bubbles crown 48 7
keluma coil bubbles hover 68 -5
surgefin plunge spray sway 61 12
nautilux coil corona hover 70 -7
harbrook hammer spray stamp 42 5
glacielle flare fork wave 81 7
marrowave hook spray rear 57 -5
abyssoth bite spray crown 34 -7
thalmora scoop corona sway 55 12
leviarch plunge bubbles rear 38 -12
mossum glide petals flutter 72 7
agerly spring petals shake 67 -5
cindervale brace petals crown 50 12
spriggle flick petals bounce 82 7
nubbin scoop petals skip 78 4
mothlet flare petals flutter 84 -5
budlow spring fan bounce 70 3
thornip flick fork shake 71 -7
loamy scoop drum bounce 52 7
fernwick hook petals wave 65 -5
burrowl plunge petals shake 63 4
petalynx bound petals skip 74 12
barkbit bite petals shake 64 -4
hollo flare petals sway 57 -7
mulchin shove petals bounce 54 7
briarback brace fork stamp 45 -5
willowisp coil petals hover 81 12
verdantler hook petals rear 58 7
grumroot hammer petals salute 40 -7
mosshorn shove quake rear 49 12
thicketusk scoop fork stamp 44 -5
oldbough brace petals wave 43 7
sylvara glide petals crown 76 -7
heartwood flare quake crown 48 12
yggrum hammer petals stamp 36 -12
plumm flick corona bounce 66 -4
vexara coil cut crown 52 -7
wispin flare comet hover 79 12
murkit spring cut shake 73 -5
noxlet plunge cut flutter 71 3
lullamoth glide corona flutter 76 -7
duskit bound comet skip 77 7
shadeling flick cut sway 62 -5
veilet coil comet sway 74 4
hushwing plunge corona hover 69 -12
mirrow flare cut wave 72 -7
gloamer glide comet sway 64 -5
inkmaw bite cut shake 47 -4
umbrette flick fan wave 75 7
nyxie spring comet flutter 82 -7
phantusk shove cut rear 46 -5
somnol scoop comet sway 60 -12
creptile bite comet sway 53 7
eclipsa flare corona hover 70 -5
moonmask hook comet salute 61 4
revenor brace cut crown 43 -7
noctilus coil fan hover 56 12
umbralisk coil quake rear 42 -5
lunessa flare comet crown 68 7
nihilune plunge comet crown 37 -12
skifer shove drum stamp 46 -4
tuffel hammer quake salute 38 7
pebblo spring drum bounce 67 -7
cobbit bound quake skip 64 5
rivvet flick drum salute 72 4
tinkit flick fork wave 79 -5
gravlet coil drum hover 63 -7
latchkin bite drum wave 60 5
bulwink brace drum shake 54 -4
slabbo hammer drum stamp 45 7
keystone brace quake salute 50 -5
ironhide shove drum rear 40 5
mortarr scoop drum salute 48 -7
gatelin brace fan wave 58 7
anvilon hammer fork stamp 43 12
gearling hook drum bounce 69 -7
turrum flare drum salute 51 4
cragmaw bite quake rear 39 -5
buttress shove quake stamp 41 -7
wardstone brace corona crown 47 12
colossum hammer fan stamp 34 7
rampor shove fork rear 42 -7
bastior hook quake salute 37 5
aegisaur brace drum crown 36 -7
citadrel hammer corona crown 32 12
olumo flare fork flutter 76 7
brontik hammer fork salute 50 -5
glimmo spring corona bounce 81 12
twinkit bound fork skip 78 -7
lumlet flick corona hover 85 4
zipzap spring fork skip 88 7
dawnlet glide corona hover 79 7
beamish flick comet salute 74 12
prismew bound corona shake 80 -5
halowl glide fork hover 77 12
voltik flick fork bounce 83 -7
solette flare fan wave 75 4
raylynx bound fork rear 67 12
glintor hook fork wave 72 -5
stellit plunge fork flutter 82 7
auroram shove comet rear 59 -7
lanternaut scoop corona hover 69 12
thundrum hammer corona stamp 45 -7
corusk coil fork hover 73 4
prismane bite fork crown 57 7
heliora flare corona wave 80 12
zenithar plunge fan salute 66 -7
astralon glide comet crown 71 7
solarch brace fork crown 58 5
novaryn plunge corona crown 64 12`,Gg={spring:[.19,.25,.13,-.09,.17,.34,.15],scoop:[-.12,.13,-.14,-.27,-.23,.4,.32],coil:[.31,.04,.24,.13,-.17,.29,.04],flare:[0,.16,.03,-.21,.23,.38,-.16],plunge:[-.16,.29,-.19,.23,.09,.24,.1],flick:[.08,.04,.13,-.05,-.08,.43,.42],glide:[.32,.12,.32,-.1,.12,.25,-.17],brace:[-.035,0,.03,.19,.16,.39,.11],hook:[-.29,.03,-.23,.05,-.09,.32,.37],shove:[.055,0,.06,.24,.1,.36,.15],bound:[.13,.18,.1,-.16,.19,.32,.18],bite:[.12,.025,.11,.14,.29,.41,0],hammer:[-.07,.085,-.08,.31,.16,.33,.31]},zg={fork:[.53,1.06],fan:[1.02,1.2],corona:[.12,1.15],cut:[-.46,.91],comet:[-.75,1.22],spray:[.84,.93],drum:[.03,1],quake:[.17,1.25],bubbles:[.38,.88],petals:[-.36,.94]},na=Object.fromEntries(Qg.trim().split(`
`).concat(oo("score")).map(i=>{let[e,t,a,n,r,s]=i.split(" "),[o,c,l,h,d,u,p]=Gg[t],[A,v]=zg[a],f=Math.sign(s),b=440*2**((+r-69)/12),g=(+r-32)/56,y=u*.64+(.19+.26*g)*.36,m=.7+.12*(1-g);return[e,{id:e,gesture:t,mark:a,joy:n,step:o*f,lift:c,bank:l*f,drive:h,nod:d,peak:y,rebound:m,paw:p,side:f,angle:A*f,span:v,pitch:b,ratio:2**(+s/12)}]})),Ur=(i,e,t)=>Math.max(0,1-((i-e)/t)**2)**2;function Ui(i,e){let t=Ur(e,i.peak,Math.min(i.peak,.59-i.peak)),a=Ur(e,.59,.135),n=Ur(e,i.rebound,Math.min(.21,1-i.rebound)),r=i.side*(t*.18-a*.11+n*.05);return{bx:i.drive*(a-t*.72),hx:i.nod*(a-.55*t-.4*n),by:r*(i.gesture==="coil"||i.gesture==="hook"?2:1),hy:-r*.65,fa:i.paw*(t-a),fb:i.paw*(.35*a-.6*t)}}function ho(i,e){let t=Ur(e,.34,.31),a=Ur(e,.7,.28),n=Math.sin(Math.PI*e),r=0,s=0,o=0,c=0,l=0;switch(i.joy){case"stamp":c=-.22*t+.17*a,r=.085*t,l=t;break;case"salute":s=-.29*n,c=-.14*t,l=n;break;case"rear":c=-.37*t-.12*a,r=.1*t,l=t;break;case"shake":s=.32*Math.sin(e*5*Math.PI)*n,o=.1*(t-a);break;case"flutter":r=.32*n,o=.24*(t-a),l=t+a;break;case"bounce":r=.32*t+.17*a,c=.21*(a-t);break;case"skip":r=.18*t+.26*a,o=.22*(a-t),s=.28*n;break;case"crown":c=-.22*n,l=n,r=.055*n;break;case"wave":s=.2*n,l=t+a,o=.18*(t-a);break;case"sway":s=.34*(t-a),c=-.2*n;break;case"hover":r=.21*n,c=-.18*t,o=.14*n;break}return{jump:r,yaw:s*i.side,roll:o*i.side,pitch:c,arms:l}}var Fu={pyrrit:{hue:15832677,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},sootling:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},flarrow:{hue:15832677,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},kindra:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},emberhorn:{hue:15832677,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},scoriax:{hue:15832677,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:1.24},tindertusk:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},ashwing:{hue:15832677,reach:.32,leap:.3,profile:"sweep",scale:.92,pace:1.11,hover:.15},forgepup:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},magmole:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},cairnflare:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},vulkit:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},slagmaw:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:.92,pace:.98},pyrelisk:{hue:15832677,reach:.34,leap:.12,profile:"sweep",scale:1,pace:.98},furnax:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},coalossus:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.98},ignarok:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:.98,limb:.5},embermane:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1,pace:.85,limb:.5},solfurn:{hue:15832677,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.85,hover:.15},calderon:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},dribble:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.37,hover:.12},murl:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.37,hover:.12},skimmit:{hue:8506821,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},brinket:{hue:8506821,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},lapwyn:{hue:8506821,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},ondeel:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:1.24},coralump:{hue:8506821,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},swashle:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.11,hover:.12},mistrel:{hue:8506821,reach:.32,leap:.3,profile:"sweep",scale:.92,pace:1.11,hover:.15},tidewhisk:{hue:8506821,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},pearlback:{hue:8506821,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},keluma:{hue:8506821,reach:.31,leap:.06,profile:"ram",scale:.92,pace:.98},surgefin:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1,pace:.98,hover:.12},nautilux:{hue:8506821,reach:.32,leap:.3,profile:"sweep",scale:1,pace:.98,hover:.15},harbrook:{hue:8506821,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},glacielle:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:.98},marrowave:{hue:8506821,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.85},abyssoth:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1.06,pace:.85,hover:.12},thalmora:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.12,pace:.85},leviarch:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1.12,pace:.72,hover:.12},spriggle:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:1.37},mothlet:{hue:11586947,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},budlow:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1,pace:1.37},thornip:{hue:11586947,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},loamy:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},fernwick:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},burrowl:{hue:11586947,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},petalynx:{hue:11586947,reach:.4,leap:.26,profile:"dash",scale:1.06,pace:1.24,limb:.5},barkbit:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},hollo:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:1.11},mulchin:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},briarback:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},willowisp:{hue:11586947,reach:.32,leap:.3,profile:"sweep",scale:1,pace:1.11,hover:.15},grumroot:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:.98},mosshorn:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},thicketusk:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},oldbough:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1.06,pace:.85},sylvara:{hue:11586947,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.85},heartwood:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1.12,pace:.85},yggrum:{hue:11586947,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},wispin:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},noxlet:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},lullamoth:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},duskit:{hue:12886243,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},shadeling:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},veilet:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},hushwing:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},mirrow:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},gloamer:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},inkmaw:{hue:12886243,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.11,hover:.12},umbrette:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},phantusk:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},somnol:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},creptile:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:.92,pace:.98},eclipsa:{hue:12886243,reach:.32,leap:.3,profile:"sweep",scale:1,pace:.98,hover:.15},moonmask:{hue:12886243,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},revenor:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:.98},noctilus:{hue:12886243,reach:.36,leap:.22,profile:"dash",scale:1.06,pace:.85,hover:.12},umbralisk:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:1.12,pace:.85},nihilune:{hue:12886243,reach:.32,leap:.3,profile:"sweep",scale:1.12,pace:.72,hover:.15},cobbit:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.37,limb:.5},rivvet:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.37},tinkit:{hue:11586527,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},gravlet:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},latchkin:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},bulwink:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},slabbo:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},keystone:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},mortarr:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},gatelin:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},anvilon:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},gearling:{hue:11586527,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:1.11,hover:.15},turrum:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:.92,pace:.98,limb:.5},cragmaw:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},buttress:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},wardstone:{hue:11586527,reach:.31,leap:.06,profile:"ram",scale:1.06,pace:.98},colossum:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.98},rampor:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:.92,pace:.85,limb:.5},bastior:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.85},citadrel:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},twinkit:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.37,limb:.5},lumlet:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.37},zipzap:{hue:15455643,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},dawnlet:{hue:15455643,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},beamish:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},prismew:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},voltik:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},solette:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},raylynx:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},glintor:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},stellit:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1,pace:1.11,hover:.15},auroram:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},lanternaut:{hue:15455643,reach:.34,leap:.1,profile:"ram",scale:.92,pace:.98},thundrum:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},corusk:{hue:15455643,reach:.34,leap:.12,profile:"sweep",scale:1,pace:.98},heliora:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.98,hover:.15},zenithar:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.85,hover:.15},astralon:{hue:15455643,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.85},solarch:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1.12,pace:.85,limb:.5},novaryn:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.12,pace:.72,hover:.15}};var Pa={...Fu,...Lr,ombi:{hue:16741430,reach:.39,leap:.39,profile:"dash",scale:1.02,pace:1.3,limb:.5},tuffel:{hue:10213119,reach:.3,leap:0,profile:"slam",scale:1.1,pace:.75},skifer:{hue:9815800,reach:.32,leap:.054},mossum:{hue:10211674,reach:.33,leap:.12,profile:"sweep",scale:1,pace:1},askefroe:{hue:16746289,reach:.36,leap:.15,profile:"jab",scale:.94,pace:1.28},revling:{hue:6810872,reach:.43,leap:.23,profile:"dash",scale:1.03,pace:1.45},rillik:{hue:5433287,reach:.37,leap:.25,profile:"dash",scale:1.03,pace:1.31},brontik:{hue:11632895,reach:.33,leap:.17,profile:"ram",scale:1.05,pace:.92},glintfin:{hue:10479103,reach:.4,leap:.28,profile:"jab",scale:1,pace:1.42},cindervale:{hue:15707490,reach:.34,leap:.29,profile:"sweep",scale:1.02,pace:1.19,hover:.11},plumm:{hue:11830522,reach:.36,leap:.28,profile:"sweep",scale:.99,pace:1.08,hover:.17},bulo:{hue:3727089,reach:.29,leap:.19,profile:"roll",scale:1.09,pace:.72,hover:.2},olumo:{hue:16042359,reach:.3,leap:.37,profile:"dive",scale:1.06,pace:1.43,hover:.14},agerly:{hue:11460203,reach:.36,leap:.085,profile:"sweep",scale:1.03,pace:.88},vexara:{hue:8816637,reach:.28,leap:.17,profile:"sweep",scale:1.03,pace:.73,hover:.12},kazrith:{hue:16738106,reach:.29,leap:.2,profile:"slam",scale:1.12,pace:.77},cindrel:{hue:16747068,reach:.4,leap:.27,profile:"dash",scale:.92,pace:1.48},brazik:{hue:16742958,reach:.34,leap:.14,profile:"jab",scale:.98,pace:1.12},pipple:{hue:6284274,reach:.35,leap:.2,profile:"jab",scale:.98,pace:1.36},nubbin:{hue:11130983,reach:.33,leap:.16,profile:"jab",scale:.9,pace:1.3},verdantler:{hue:10474588,reach:.36,leap:.2,profile:"ram",scale:1.1,pace:.86},murkit:{hue:10517503,reach:.4,leap:.3,profile:"dash",scale:.92,pace:1.4},nyxie:{hue:11832575,reach:.33,leap:.3,profile:"dive",scale:.96,pace:1.22,hover:.16},lunessa:{hue:9403903,reach:.3,leap:.12,profile:"sweep",scale:1.08,pace:.78,hover:.06},pebblo:{hue:9422066,reach:.31,leap:.08,profile:"ram",scale:.94,pace:.9},ironhide:{hue:9288168,reach:.32,leap:.1,profile:"ram",scale:1.06,pace:.8},aegisaur:{hue:10276341,reach:.3,leap:.06,profile:"ram",scale:1.12,pace:.7},glimmo:{hue:16767370,reach:.33,leap:.32,profile:"dive",scale:.92,pace:1.38,hover:.15},halowl:{hue:16174972,reach:.32,leap:.22,profile:"sweep",scale:1,pace:1.02},prismane:{hue:16769704,reach:.36,leap:.24,profile:"ram",scale:1.1,pace:1.05}};var Ou=new Set(["plumbob","snuffin","kilnbat","loftling","lenslet","prismill","sunspool","choriel","daybreak","sootveil","silkin","hushkin","sablefin","moonstitch","reedpip"]),Hg=new Set(["canopaw","pennykin","wicket","mortice","burrby","mulberryn","dewlap","sparrax","brinebud","marn","fiddlefern","tollfin"]),Pu=new Set(["searloom","filament","dabbin","slipwake","moorla"]),jg={kettlekit:-2.42,flintail:-2.36,scuttlejaw:-1.92,mulberryn:0,talora:-2.36,daybreak:-.58,sablefin:-.27,moonstitch:-2.94,tollfin:-.46},Vg={tovo:.68,clapper:.58,scuttlejaw:.56,ringrove:.43,rivetusk:.45,orryx:.52,archonel:.43,deepchorus:.42,daybreak:.6},ft=(i,e,t)=>Fn.smoothstep(i,e,t);function Qu(i,e){let t=new je,a=new je,n=new je;n.rotation.y=jg[i]??-Math.PI/2,n.add(e),a.add(n),t.add(a);let r=new pt().setFromObject(t),s=r.getSize(new T),o=Math.min(1.47/s.y,2.1/s.x,2.13/s.z);if(!Number.isFinite(o)||Math.min(s.x,s.y,s.z)<=0)throw Error("Invalid Tripo dimensions for "+i);let c=r.getCenter(new T);a.position.set(-c.x,-r.min.y,-c.z).multiplyScalar(o),a.scale.setScalar(o);let{x:l,y:h,z:d}=s.multiplyScalar(o),u=Ou.has(i),p=Hg.has(i),A=Pu.has(i),v=i==="tovo",f=Vg[i]??(p?.62:.54),b=A||!u&&!p&&!v,g=[];function y(E,M,I,R,N){let k=new Cn;return k.name=E,k.position.set(I*l,R*h,N*d),M.add(k),g.push(k),k}let m=y("body",t,0,.4,0);y("head",m,0,f-.4,v?.12:b?.22:0);for(let E of[-1,1])y("fore_"+(E<0?"L":"R"),m,E*.18,v?.26:u||p?.14:0,v?.21:b?.2:0);for(let E of[-1,1])y("hind_"+(E<0?"L":"R"),m,E*.17,-.06,b?-.2:0);y("tail",m,0,0,-.25);for(let E of[-1,1])y("paw_"+(E<0?"L":"R"),g[E<0?2:3],E*(u?.23:.09),v?.01:u?0:-.19,v?.12:.08);y("plant",t,0,.4,0),t.updateMatrixWorld(!0);let _=new T,x=[];if(e.traverse(E=>{E.isMesh&&x.push(E)}),!x.length||x.some(E=>E.isSkinnedMesh))throw Error("Expected unbound Tripo mesh for "+i);for(let E of x){let M=E.geometry,I=M.attributes.position,R=new Float32Array(I.count*4),N=new Uint8Array(I.count*4);for(let F=0;F<I.count;F++){_.fromBufferAttribute(I,F).applyMatrix4(E.matrixWorld);let L=_.x/l,K=_.y/h,V=_.z/d,W=+(L>0),q=Math.abs(L),re=ft(K,f-.09,f+.15),ne=ft(V,.08,.32),Z=v?ft(q,.05,.22)*ft(V,.1,.26)*ft(K,.45,.67):u?ft(q,.17,.42)*ft(K,.12,.43):p?ft(q,.23,.42)*(1-ft(K,.56,.8)):A?ft(q,.22,.46)*ft(V,-.18,.08)*(1-ft(K,.34,.56)):(1-ft(K,.15,.46))*ft(V,-.11,.1)*ft(q,0,.13),$=re*(b?ne:v?ft(V,-.06,.12):1)*(1-Z),ie=v||A?0:(1-ft(K,.1,.41))*ft(q,.01,.14)*(1-$-Z),se=b?(1-ft(V,-.47,-.23))*(1-$-Z-ie):0,ce=Math.max(ie,se),S=F*4,w=u||A?0:1-ft(K,.045,.18);N[S+1]=w>0?9:1,N[S+2]=2+W,N[S+3]=se>ie?6:4+W,R[S]=(1-$-Z-ce)*(1-w),R[S+1]=w||$,R[S+2]=Z*(1-w),R[S+3]=ce*(1-w)}M.setAttribute("skinWeight",new We(R,4)),M.setAttribute("skinIndex",new We(N,4));let k=new Si(M,E.material);k.name=E.name,k.position.copy(E.position),k.rotation.copy(E.rotation),k.scale.copy(E.scale),E.parent.add(k),E.removeFromParent(),k.updateWorldMatrix(!0,!1),k.bind(new Bi(g)),k.frustumCulled=!1}return t.userData.home={h,d},t}function Gu(i,e,t,a){let{h:n,d:r}=e.userData.home,{scale:s,pace:o,hover:c}=Lr[i],l=e.getObjectByName("body"),h=e.getObjectByName("head"),d=e.getObjectByName("tail"),u=e.getObjectByName("plant"),p=new Zt,A=["L","R"].map(y=>({front:e.getObjectByName("fore_"+y),rear:e.getObjectByName("hind_"+y)})),v=Ou.has(i),f=Pu.has(i),b=i==="tovo",g=new je;return g.add(e),{root:g,scale:s,threshold:t,nose:r*s*.41,bones:!0,strikingPaws:v||f?[]:["L","R"].map(y=>e.getObjectByName("paw_"+y)),pose({action:y,t:m=0,progress:_=0,look:x=0,tilt:E=0,charged:M=!1,recoil:I=0,hand:R=1,calm:N=!1}){let k=y==="attack",F=k?Ui(na[i],_):null;k?lo(p,co[i],_):p.set(0,0,0);let L=y==="cheer"?ho(na[i],_):null,K=y==="wake"?Math.sin(Math.PI*_)**2:0,V=k?Math.max(0,1-((_-.59)/.145)**2)**2:0,W=y==="hit"?Math.sin(Math.PI*Math.sqrt(_))**2:I,q=y==="fall"?_:0,re=N?0:Math.sin(m*o*2.7),ne=f||v,Z=N?0:Math.sin(m*o*(v?8:3.3)),$=b?.36:ne?1:.65,ie=(F?.bx??0)+p.x*.54-W*.23-K*.18+(L?.pitch??0);l.position.y=n*.4+(ne?c+.025*re:0)*(1-q),l.scale.y=1+.016*re-.048*W+.055*K,u.rotation.z=q*.92,l.rotation.set(ie*$,((F?.by??0)+p.y*.45)*R+(L?.yaw??0)*.62,p.z*.44+q*.92+(L?.roll??0)*.58+W*.083),h.rotation.set((F?.hx??0)+V*.16-W*.31-K*.21+q*.33+(L?.pitch??0),(F?.hy??0)*R+x+re*.039,E+(L?.roll??0)*.44),d.rotation.set(Z*.13+W*.24-K*.11,-(F?.by??0)+Z*(f?.34:.105),q*.4),A.forEach(({front:se,rear:ce},S)=>{let w=S?1:-1,G=w===-R,z=(G?F?.fa:F?.fb)??0,D=K*.36+(L?.arms??0)*.42;se.rotation.set(z*.78-D-V*(G?.38:.12)+W*.14,w*(b?-.33*V:.11*z),w*((v?.26:.03)*Z+D+V*.12-q*.47)),ce.rotation.set(-ie*.65+V*.1,0,w*(K*.1+q*.15))}),a.value=.23+K*1.22+V*.53+(M?.28:0)}}}/*!
MIT License

Copyright (c) 2016-2026 Arseny Kapoulkine

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/function zu(){var i="b9H79Tebbbe;veC9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999GDuuuuuuuuueu9Gkuuuuuuuu99uub9Gluuuueu9Gluuuub9Giuuueui3EdilvorlwDiqkrxmPszdHObAAbeAlve9Weiiviebeoweuecj:Gdkr:Sdmo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbmQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bPX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbsP9TW79O9V9Wt9FVW9TW79Obza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbA59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9WbCl79IV9RbXDwebcekdKYq:p:1dElbzOk:Q:tekYue99iuQ99eui99Due99xue9:w998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkdnamcdGTmbalcrfci4cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd;y:L:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:xjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd;C:L:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhKasc:Cefasyd;8egecdtfaKBdbasaKBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd;y:L:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egOcdtfaHBdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhXasc:Cefasyd;8egOcdtfaXBdbasaOcefBd;8eaHaXaialavazasc:Cefz:djjjbalcbyd;y:L:cjbHjjjjbbh5asc:Cefasyd;8egOcdtfa5BdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhOasc:Cefasyd;8egAcdtfaOBdbasaAcefBd;8ea3cbyd;y:L:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaOcFeaez:xjjjbh8EaAcFeaez:xjjjbh8FdnalTmbindnaKa8AgAcefg8AcdtfydbgCaKaAcdtgefydbgOSmbaCaO9RhYaEaOcitfhaa8Faefhha8EaefhLcbhCindndnaaaCcitfydbgQaA9hmbaLaABdbahaABdbxekdnaKaQcdtggfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheinaeydbaASmdaecwfheaOcufgOmbkka8FagfgeaAaQaeydbcuSEBdbaLaQaAaLydbcuSEBdbkaCcefgCaY9hmbkka8Aal9hmbkaHhOaXhAa8EhQa8FhCcbheindndnaeaOydbgL9hmbdnaeaAydbgL9hmbaQydbhLdnaCydbgYcu9hmbaLcu9hmba5aefcb86bbxikdnaYcuSmbaLcuSmbaeaYSmbaHaYcdtfydbaHaLcdtfydb9hmba5aefcd86bbxika5aefhadnaeaYSmbaeaLSmbaace86bbxikaacv86bbxdkdnaeaXaLcdtgYfydb9hmbdnaCydbgacuSmbaeaaSmbaQydbggcuSmbaeagSmba8FaYfydbghcuSmbahaLSmba8EaYfydbgYcuSmbaYaLSmbaHaacdtfydbgLaHaYcdtfydb9hmbaLaHagcdtfydbgYSmbaYaHahcdtfydb9hmba5aefcd86bbxika5aefcv86bbxdka5aefcv86bbxeka5aefa5aLfRbb86bbkaOclfhOaAclfhAaQclfhQaCclfhCalaecefge9hmbkdnamcaGTmbcbh8Jindndna5a8Jfg8KRbbg8Lc9:fPlbeebekdndndnaHa8Jcdtfydbgea8J9hmbcbhYcbh8MaqTmednazTmbcbh8Ma8JheinaqazaecdtgefydbfRbbce4a8MVceGh8MaXaefydbgea8J9hmbxikkcbh8Ma8JheinaqaefRbbce4a8MVceGh8MaXaecdtfydbgea8J9hmbxdkka5aefRbbhexeka8JheindnaKaecdtg8AfgeclfydbgOaeydbgeSmbaOae9RhgaEaecitfhhaHa8AfhacbhLinahaLcitfydbgQhednindnaKaecdtgCfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheaaydbhAdninaHaeydbcdtfydbaASmeaecwfheaOcufgOTmdxbkkcbhexdkaXaCfydbgeaQ9hmbkcehekaYaeVhYaLcefgLag9hmbkkaXa8Afydbgea8J9hmbka8LclciaYceGEa8MEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaHhOalhAindnaqaeydbfRbbceGTmba5aOydbfcv86bbkaeclfheaOclfhOaAcufgAmbxdkkaqheaHhOalhAindnaeRbbceGTmba5aOydbfcv86bbkaecefheaOclfhOaAcufgAmbkkaHhealhAa5hOindna5aeydbfRbbcv9hmbaOcv86bbkaeclfheaOcefhOaAcufgAmbkkamceGTmba5healhOindndnaeRbbcufPlbeebekaecv86bbkaecefheaOcufgOmbkkcbh8Ncualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh8Kasc:Cefasyd;8egecdtfa8KBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Kaialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhaxekcbhaawhecbhOindnaeIdbJbbbb9ETmbasaacdtfaOBdbaacefhakaeclfheaDaOcefgO9hmbkcuaaal2gecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaambcbhaxekarcd4hgdnazTmbaacdthhcbhLa8PhYinaoazaLcdtfydbag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbxdkkaacdthhcbhLa8PhYinaoaLag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbkkcualc8S2gOalc;D;O;f8U0EgCcbyd;y:L:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaOz:xjjjbhIcbh8RcbhgdnaaTmbcbh8NaCcbyd;y:L:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaOz:xjjjb8Acuaaal2gecltgOaecFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaOz:xjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Nasc:Cefasyd;8egOcdtfa8NBdbasaOcefBd;8ea8Ncbaez:xjjjb8AkdnadTmbcbhQabhOina8KaOclfydbgLcx2fgeIdba8KaOydbgYcx2fgAIdbg8S:tgRa8KaOcwfydbghcx2fgCIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaCIdba8S:tg8XN:tg8Ya8YNa8WaCIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaHaYcdtfydbgCc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaHaLcdtfydbgLc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaHahcdtfydbgYc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8NTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8NaCcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8NaLcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8NaYcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaOcxfhOaQcifgQad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhOaHhCazhQaIhea8KhAindnaOaCydb9hmbaOhLdnazTmbaQydbhLka80hRdnaqTmbJbbjZa80aqaLfRbbclGEhRkaecxfgLaLIdbJbbbbMUdbaeczfgLaLIdbJbbbbMUdbaecCfgLaLIdbJbbbbMUdbaeaRaecyfgLIdbg8YNgRaeIdbMUdbaeclfgYaRaYIdbMUdbaecwfgYaRaYIdbMUdbaecKfgYaYIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgYaYIdbaRaAclfIdbg8XN:tUdbaecafgYaYIdbaRa8VN:tUdbaec8KfgYIdbh81aLa8YaRMUdbaYa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaCclfhCaQclfhQaec8SfheaAcxfhAalaOcefgO9hmbkkdnadTmbcbh8AabhLinaba8AcdtfhYcbheindna5aLaefydbgCfRbbgOTmba5aYaec:G:G:cjbfydbcdtfydbgQfRbbcFeGgATmbdnaOclSghmbaOci6mbaAclSmbaAcd0mekdnaOcd0mba8EaCcdtfydbaQ9hmekdnaAcd0mba8FaQcdtfydbaC9hmekdndnahmbaAcl9hmekaOciSmeaAciSmekJbbbZJbbbZJbbacaAcdSEaOcdSEhUdna8KaYaec:K:G:cjbfydbcdtfydbcx2fgOIdwa8KaCcx2fgAIdwg86:tg8Sa8KaQcx2fghIdwa86:tg8Xa8XNahIdbaAIdbg8U:tg80a80NahIdlaAIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaOIdba8U:tg83a80Na8VaOIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaHaCcdtfydbc8S2fgOaOIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaOa8Wa8XaRa8XNg8SNMg83aOIdlMUdlaOa8Ya81aRa81Ng8WNMg8YaOIdwMUdwaOaca8Va8SNMg8SaOIdxMUdxaOaZa8Wa8VNMgUaOIdzMUdzaOa8:a8Xa8WNMg8WaOIdCMUdCaOa87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaOIdKMUdKaOa89a8XaRNMg8XaOId3MUd3aOa85a81aRNMg81aOIdaMUdaaOa88a86aRN:tgRaOId8KMUd8KaOaBaOIdyMUdyaIaHaQcdtfydbc8S2fgOa80aOIdbMUdbaOa83aOIdlMUdlaOa8YaOIdwMUdwaOa8SaOIdxMUdxaOaUaOIdzMUdzaOa8WaOIdCMUdCaOa8VaOIdKMUdKaOa8XaOId3MUd3aOa81aOIdaMUdaaOaRaOId8KMUd8KaOaBaOIdyMUdykaeclfgecx9hmbkaLcxfhLa8Acifg8Aad6mbkkdnamcjeGTmbalTmbcbh9cindnaKa9cgecdtgOfydbghaKaecefg9ccdtfydbg8M9pmba8Kaecx2fhDaIaHaOfydbgCc8S2fh8AindnaHaEahcitfgeydbgLcdtfydbg8JaC0mbaeydlh8LcuhAaLheindnaKaecdtgYfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheindnaHaeydbcdtfydbaC9hmbaAcu9hhQaLhAaQmbaeclfydbhAkaecwfheaOcufgOmbkkaXaYfydbgeaL9hmbkaAaLSmbaAcuSmba8KaLcx2fgeIdbaDIdbg81:tgRa8Ka8Lcx2fgOIdlaDIdlg80:tg8XNaeIdla80:tg8VaOIdba81:tg8YN:tg86a8KaAcx2fgAIdba81:tg8Za8VNaAIdla80:tg83aRN:tg8SNa8VaOIdwaDIdwgB:tg8UNaeIdwaB:tg8Wa8XN:tg85a83a8WNaAIdwaB:tg87a8VN:tgUNa8Wa8YNaRa8UN:tg88a87aRNa8Za8WN:tg89NMMa86a86Na85a85Na88a88NMM:rJ:A:z9z:;Na8Sa8SNaUaUNa89a89NMM:rN9Gmbdna8Ua8Wa8WNaRaRNa8Va8VNMMg8SNa8Wa8Ua8WNa8YaRNa8Va8XNMMg86N:tg8Ua8UNa8Ya8SNaRa86N:tg8Ya8YNa8Xa8SNa8Va86N:tg86a86NMMg8XJbbbb9ETmba8Ua8X:rg8X:vh8Ua86a8X:vh86a8Ya8X:vh8Yka8S:rg8Xa8UaBNa8Ya81Na80a86NMM:mgUNg85aUNhUa8Ua85Nh88a86a85Nh89a8Ya85Nh8:a86a8Xa8UNg85NhZa85a8YNhna8Ya8Xa86NgcNhJa8Ua85Nh8Ua86acNh86a8Ya8Xa8YNNh85dna87a8SNa8Wa87a8WNa8ZaRNa8Va83NMMg8YN:tg8Wa8WNa8Za8SNaRa8YN:tgRaRNa83a8SNa8Va8YN:tg8Va8VNMMg8YJbbbb9ETmba8Wa8Y:rg8Y:vh8Wa8Va8Y:vh8VaRa8Y:vhRka8Aa8AIdba85aRa8XaRNNMg8SMUdba8Aa86a8Va8Xa8VNg8ZNMg86a8AIdlMUdla8Aa8Ua8Wa8Xa8WNg8YNMg8Ua8AIdwMUdwa8AaJaRa8ZNMg8Za8AIdxMUdxa8Aana8YaRNMg83a8AIdzMUdza8AaZa8Va8YNMg85a8AIdCMUdCa8Aa8:aRa8Xa8WaBNaRa81Na80a8VNMMg81:mNg8YNMgRa8AIdKMUdKa8Aa89a8Va8YNMg8Va8AId3MUd3a8Aa88a8Wa8YNMg8Wa8AIdaMUdaa8AaUa81a8YN:tg8Ya8AId8KMUd8Ka8Aa8Xa8XMg8Xa8AIdyMUdyaIa8Jc8S2fgea8SaeIdbMUdbaea86aeIdlMUdlaea8UaeIdwMUdwaea8ZaeIdxMUdxaea83aeIdzMUdzaea85aeIdCMUdCaeaRaeIdKMUdKaea8VaeId3MUd3aea8WaeIdaMUdaaea8YaeId8KMUd8Kaea8XaeIdyMUdykahcefgha8M9hmbkka9cal9hmbkkdnadTmbaaTmbcbhYinJbbbbh80a8KabaYcdtfgeclfydbgLcx2fgOIdwa8Kaeydbghcx2fgAIdwg8Z:tg8Va8VNaOIdbaAIdbg83:tg8Wa8WNaOIdlaAIdlg85:tg8Xa8XNMMg8Sa8Kaecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8Pahaa2g8JcdtfhOa8Pa8Aaa2g8McdtfhAa8PaLaa2gDcdtfhCa8Z:mhJa85:mh9ea83:mhTascjdfheaahQJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aCIdbaOIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRaJa8VNa9ea8WNa8YaTa8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aOclfhOaCclfhCaAclfhAaeczfheaQcufgQmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyagaLc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8JcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8RaDcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8Ra8McltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbkaYcifgYad6mbkkcbhAdndnamcwGgSmbJbbbbh86cbh9hcbh9icbh6xekcbh9ha3cbyd;y:L:cjbHjjjjbbh6asc:Cefasyd;8egecdtfa6BdbasaecefBd;8ecua6alabadaHz:fjjjbgCcltaCcjjjjiGEcbyd;y:L:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ea9iaCa6a8Kalz:gjjjbJFFuuh86aCTmba9iheaChOinaeIdbgRa86a86aR9EEh86aeclfheaOcufgOmbkaCh9hkdnalTmbaKclfheaKydbhCa5hOalhQcbhAincbaeydbgLaC9RaORbbcpeGEaAfhAaOcefhOaeclfheaLhCaQcufgQmbkaAce4hAkcuadaA9Rcifg9kcx2a9kc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ecua9kcdta9kcFFFFi0Ecbyd;y:L:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ea3cbyd;y:L:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8ealcbyd;y:L:cjbHjjjjbbh9oasc:Cefasyd;8egecdtfa9oBdbasaecefBd;8eaxaxNayJbbjZamclGEg9pa9pN:vh87JbbbbhUdnadak9nmbdna9kci6mbamcjdGh9qaaclth9ra0cwfh9sJbbbbh85JbbbbhUinascNefabadalaHz:cjjjbabh8Acbh3cbh9tinaba9tcdtfh8McbheindnaHa8AaefydbgAcdtghfydbgCaHa8Maec:W:G:cjbfydbcdtfydbgOcdtg8JfydbgQSmba5aOfRbbgYco2a5aAfRbbgLfRb;a:G:cjbg8LaLco2aYfgDRb;a:G:cjbg9cVcFeGTmbdnaQaC9nmbaDRb;W:G:cjbcFeGmekdnaLcufcFeGce0mbaYTmba8EahfydbaO9hmekdnaLTmbaYcufcFeGce0mba8Fa8JfydbaA9hmeka0a3cx2fgCaOaAa9ccFeGgQEBdlaCaAaOaQEBdbaCaQa8LGcb9hBdwa3cefh3kaeclfgecx9hmbkdna9tcifg9tad9pmba8Acxfh8Aa3cifa9k9nmekka3TmdcbhDinaIaHa0aDcx2fghydbgLcdtgCfydbg8Jc8S2fgeIdwa8KahydlgYcx2fgOIdwg8WNaeIdzaOIdbg8XNaeIdaMgRaRMMa8WNaeIdlaOIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8Vdndnahydwg8MmbJFFuuhBxekJbbbbJbbjZaIaHaYcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8KaLcx2fgOIdwg81NaeIdzaOIdbg80NaeIdaMgBaBMMa81NaeIdlaOIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNhBka8VaRNh80dnaaTmbagaLc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaYaa2gQcdtfhOa8RaLaa2g8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaYc8S2fgAIdwa8KaLcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8AcdtfhOa8RaQcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBdndndna5aLfRbbc9:fPibeedkdna8Fa8Ea8EaCfydbaYSEaXaCfydbgQcdtfydbgCcu9hmbaXaYcdtfydbhCkagaQc8S2fgAIdwa8KaCcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaCaa2g8AcdtfhOa8RaQaa2g8JcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaCc8S2fgAIdwa8KaQcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8JcdtfhOa8Ra8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBxdkaXaCfydbgCaLSmbaHaYcdtfydbh8Aindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8ASmekdna8FaQfydbgecuSmbaHaecdtfydba8ASmekaYhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbka80aR:lgRa81aRa819DEaRa9qEMh80aXaQfydbgCaL9hmbkkdna5aYfRbbgeciSmbaecl9hmeka8MTmbaXaYcdtfydbgCaYSmbindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8JSmekdna8FaQfydbgecuSmbaHaecdtfydba8JSmekaLhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaBaR:lgRa81aRa819DEaRa9qEMhBaXaQfydbgCaY9hmbkkahaBa80aBa809DgeEUdwahaLaYaea8Mcb9hGgeEBdlahaYaLaeEBdbaDcefgDa39hmbkascjdfcbcj;qbz:xjjjb8Aa9shea3hOinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaOcufgOmbkcbhecbhOinascjdfaefgAydbhCaAaOBdbaCaOfhOaeclfgecj;qb9hmbkcbhea9shOinascjdfaOydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba9maAcdtfaeBdbaOcxfhOa3aecefge9hmbkadak9RgAci9Uh9udnalTmbcbhea9nhOinaOaeBdbaOclfhOalaecefge9hmbkkcbh9va9ocbalz:xjjjbh9caAcO9Uh9wa9uce4h9tcbh8Lcbh8Mdnina0a9ma8Mcdtfydbcx2fg8JIdwgRa879Emea8La9u9pmeJFFuuh8Vdna9ta39pmba0a9ma9tcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9w0mdkdna9caHa8JydlgDcdtg9xfg8AydbgAfg9yRbba9caHa8Jydbghcdtg9zfydbgefg9ARbbVmba5ahfRbbh9BdndnaKaecdtfgOclfydbgCaOydbgOSmbaCaO9RhCa8KaAcx2fhLa8Kaecx2fhYaEaOcitfheindna9naeydbcdtfydbgOaASmba9naeclfydbcdtfydbgQaASmbaOaQSmba8KaQcx2fgQIdba8KaOcx2fgOIdbg8W:tgRaYIdlaOIdlg8X:tg80NaQIdla8X:tg8VaYIdba8W:tgBN:tg8YaRaLIdla8X:tg8SNa8VaLIdba8W:tg8UN:tg8XNa8VaYIdwaOIdwg81:tg8ZNaQIdwa81:tg8Wa80N:tg80a8VaLIdwa81:tg83Na8Wa8SN:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaCcufgCmbkkdndna9Bc99fcFeGce0mba9na9zfaDBdbaXa9zfydbgeahSmeina8AydbhAdndna8EaecdtgOfydbgecuSmbaHaecdtfydbaASmekdna8FaOfydbgecuSmbaHaecdtfydbaASmekaDheka9naOfaeBdbaXaOfydbgeah9hmbxdkkdndna9BcFeGcdSmbaDhexekdna8Fa8Ea8Ea9zfydbaDSEaXa9zfydbghcdtfydbgecu9hmbaXa9xfydbheka9na9zfaDBdbka9nahcdtfaeBdbka9Ace86bba9yce86bba8JIdwgRaUaUaR9DEhUa9vcefh9vcecda9BcFeGceSEa8Lfh8Lxeka9tcefh9tka8Mcefg8Ma39hmbkka9vTmddnalTmbcbhLcbhhindna9nahcdtgefydbgAahSmbaHaAcdtfydbh8AdnahaHaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya8NTmba8Na8Acltfgea8NahcltfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxkaaTmbagaAc8S2fgeagahc8S2g8MfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya9raA2hYa8RhOaahCinaOaYfgeaOaLfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8JmbJbbbbJbbjZaIa8MfgeIdygR:vaRJbbbb9BEaeIdwa8Ka8Acx2fgOIdwgRNaeIdzaOIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaOIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85kaLa9rfhLahcefghal9hmbkcbhOa8EheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8EaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkcbhOa8FheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8FaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkka85aUaaEh85cbhOabhecbhAindnaHa9naeydbcdtfydbgLcdtfydbgCaHa9naeclfydbcdtfydbgYcdtfydbgQSmbaCaHa9naecwfydbcdtfydbg8AcdtfydbghSmbaQahSmbabaOcdtfgCaLBdbaCcwfa8ABdbaCclfaYBdbaOcifhOkaecxfheaAcifgAad6mbkdndnaSmbaOhdxekdnaOak0mbaOhdxekdna86a859FmbaOhdxekJFFuuh86cbhdabhecbhAindna9ia6aeydbgCcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9CabadcdtfgQaCBdbaQclfa9C83dbaRa86a86aR9EEh86adcifhdkaecxfheaAcifgAaO6mbkkadak0mbxdkkascNefabadalaHz:cjjjbkdndnadak0mbadhYxekdnaSmbadhYxekdna86a879FmbadhYxekcehQina86Jbb;aZNgRa87aRa879DEh8WJbbbbhRdna9hTmba9ihea9hhOinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaOcufgOmbkkJFFuuh86cbhYabhecbhOindna9ia6aeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9CabaYcdtfgCaABdbaCclfa9C83dba8Va86a86a8V9EEh86aYcifhYkaecxfheaOcifgOad6mbkdnaQaYad9hVceGmbadhYxdkaRaUaUaR9DEhUaYak9nmecbhQaYhda86a879FmbkkdnamcjjjjdGTmba9ocbalz:xjjjbh8AdnaYTmbabheaYhOina8AaeydbgAfce86bba8AaHaAcdtfydbfce86bbaeclfheaOcufgOmbkkascNefabaYalaHz:cjjjbdndnalTmbcbhCindna8AaCfRbbTmbdna5aCfRbbPlbeebekdnaHaCcdtgLfydbgeaCSmba8KaCcx2fgOa8Kaecx2fgeydwBdwaOae8Pdb83dbxekaIaCc8S2fgQIdygnanJL:3;rUNgRMh87aQIdwgxaRMh8SaQIdlg9DaRMh8UaQIdbg9EaRMh81aQIdag9FaRa8KaCcx2fg8JIdwg88N:th8ZaQId3g9GaRa8JIdlg89N:th83aQIdKg9Ha8JIdbg8:aRN:th80JbbbbhZaQIdCg9IJbbbbMh85aQIdzg9JJbbbbMhBaQIdxg9KJbbbbMh86dndnaaTmbaChAinJbbbba87agaAc8S2fgOIdygR:vaRJbbbb9BEhRa8RaAaa2cltfheaOIdaa87Na8ZMh8ZaOId3a87Na83Mh83aOIdKa87Na80Mh80aOIdCa87Na85Mh85aOIdza87NaBMhBaOIdxa87Na86Mh86aOIdwa87Na8SMh8SaOIdla87Na8UMh8UaOIdba87Na81Mh81aahOina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaOcufgOmbkaXaAcdtfydbgAaC9hmbka8NTmba8NaCcltfgeIdxhTaeIdwhcaeIdlhJaeIdbhRxekJbbbbhTJbbbbhcJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83acaRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vgc:mhJdnJbbbbaRaRa81:vg9eN:ta86acN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80NaT:tMMa86:vhZka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:maZNa8W:ma8ZaZNa83aB:vMgBNa8V:maJaZNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aKaLfgeclfydbgOaeydbge9RhhaEaecitfhLJbbbbhRdnaOaeSg8MmbJbbbbhRaLheahhAina8Kaeclfydbcx2fgOIdwa88:tg8Va8VNaOIdba8::tg8Va8VNaOIdla89:tg8Va8VNMMg8Va8Kaeydbcx2fgOIdwa88:tg8Wa8WNaOIdba8::tg8Wa8WNaOIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaQId8KhZdna8Mmbina8KaLclfydbcx2fgeIdba8KaLydbcx2fgOIdbg8W:tgRa89aOIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aOIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmdaLcwfhLahcufghmbkkJbbbbJbbjZan:vanJbbbb9BEgRaxaBNa9Ja87Na9FMg8Va8VMMaBNa9Da85Na9IaBNa9GMg8Va8VMMa85Na9Ea87Na9Ka85Na9HMg8Va8VMMa87NaZMMM:lNaRaxa88Na9Ja8:Na9FMg8Va8VMMa88Na9Da89Na9Ia88Na9GMg8Va8VMMa89Na9Ea8:Na9Ka89Na9HMg8Va8VMMa8:NaZMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaCcefgCal9hmbkdnaambcbhaxdkcbhQindna8AaQfRbbTmbaHaQcdtgefydbaQ9hmba5aQfhhaXaefh8Ja8KaQcx2fhAa8PaQaa2cdtfh8McbhEincuhCdnahRbbc99fcFeGce0mbaQhCa8JydbgeaQSmba8PaEcdtgOfhLa8MaOfIdbhRaQhCinaChOcuhCdnaLaeaa2cdtfIdbaR9CmbaOcuSmbaOhCagaec8S2fIdyagaOc8S2fIdy9ETmbaehCkaXaecdtfydbgeaQ9hmbkka8PaEcdtfhLa8RaEcltfhKaQheinaLaeaa2cdtfJbbbbJbbjZagaeaCaCcuSEgOc8S2fIdygR:vaRJbbbb9BEaKaOaa2cltfgOIdwaAIdwNaOIdbaAIdbNaOIdlaAIdlNMMaOIdxMNUdbaXaecdtfydbgeaQ9hmbkaEcefgEaa9hmbkkaQcefgQal9hmbxdkkaambcbhakaiavaoarawaaala8Ka8Pazasayasc1efa5a8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaYTmbabhecbhLina5aeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna8EaAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8FaOcdtfydbaASEhCkaeaQaCVaAVBdba5aOfRbbc3thacjjjj94hCcjjjj94hQdna8EaOcdtfydbaHSmbcjjjj94cba8FaHcdtfydbaOSEhQkaKaaaQVaOVBdba5aHfRbbc3thOdna8EaHcdtfydbaASmbcjjjj94cba8FaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaY6mbkkdnazTmbaYTmbaYheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPa9paU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd;C:L:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8KjjjjbaYk;Yieouabydlhvabydbclfcbaicdtz:xjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd;y:L:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:xjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd;C:L:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:xjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbcvSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbcvSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbcvSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbcvSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:vgoque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:xjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd;y:L:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkaqcuavcdtavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgYBdCaqciBd2aqamcbyd;y:L:cjbHjjjjbbgzBdKaqclBd2dnalTmbaPcuf:YhwdnaoTmbcbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxdkkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaqcuaYavazaialz:mjjjbgXc8S2gvaXc;D;O;f8U0Ecbyd;y:L:cjbHjjjjbbgiBd3aqcvBd2aicbavz:xjjjbhOdnadTmbcbhraehiinaxaiclfydbgocx2fgvIdbaxaiydbgPcx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaPcdtfydbgvazaocdtfydbgASavazaYcdtfydbgoSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOaoc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiarcifgrad6mbkkcbhAaqcuaXcdtgvaXcFFFFi0Egicbyd;y:L:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd;y:L:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:xjjjbhPdnalTmbazhHinJbbbbJbbjZaOaHydbgrc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaParcdtgvfgrydbcuSmbaiavfIdbaw9ETmekaraABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaXmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaXcufgXmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgHBdyaHcFeaiz:xjjjbhXdnadTmbavcufhrcbhkcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaPavcdtfydbhAdndnaPaOcdtfydbgvaPaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabakcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavakBdbakcefhkkaxcifgxad6mbkakci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd;C:L:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:0iewuabcFeaecdtz:xjjjbhbdnalmbcbskaecufhvdndnaiTmbcbhocbhrindndndnabaiarcdtgwfydbgDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbceheinaiaxcdtgxfydbaDSmdaqaefhxaecefheabaxavGgqcdtfgkydbgxcu9hmbkkakarBdbaoheaocefhoxekadaxfydbhekadawfaeBdbarcefgral9hmbxdkkcbhocbhDindnabaDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbaxaDSmbceheinabaqaefavGgqcdtfgkydbgxcuSmeaecefheaxaD9hmbkkdndnaxcu9hmbakaDBdbaoheaocefhoxekadaxcdtfydbhekadaDcdtfaeBdbaDcefgDal9hmbkkaok:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkarcualcdtalcFFFFi0EgDcbyd;y:L:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd;y:L:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd;y:L:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd;C:L:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk;lOoDud99oue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:xjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd;y:L:cjbHjjjjbbgxBdzawcdBd2adcd4adfhecehiinaigmcethiamae6mbkcbhPawcuamcdtgsamcFFFFi0Ecbyd;y:L:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohixekcjjjj94hikamcufhAc:bwhCcbhXadhQcbhLinaiaCcufgeaiae9iEaPcefaiaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhKindndnaiIdbaONJbbbZMgY:lJbbb9p9DTmbaY:Oh8Axekcjjjj94h8Aka8AcCth8AdndnaiclfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaEcqta8AVh8AdndnaicwfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaea8AaEVBdbaicxfhiaeclfheaKcufgKmbkazcFeasz:xjjjbh3cbh5cbh8Eindna3axa8Ecdtfydbg8Acm4a8A7c:v;t;h;Ev2gics4ai7aAGgKcdtfgEydbgecuSmbaea8ASmbcehiina3aKaifaAGgKcdtfgEydbgecuSmeaicefhiaea8A9hmbkkaEa8ABdba5aecuSfh5a8Ecefg8Ead9hmbxdkkazcFeasz:xjjjb8Acbh5kdnaQ:ZgYaH:taD:YgOaC:Y:tg8FNaX:Zgaa5:Zgh:tNaaaH:taOaP:Y:tggNahaY:tNMg8JJbbbb9BmbaYaa:taga8FahaH:tNNNa8J:vaOMhOkaPaDa5ar0geEhPaXa5aeEhXdna5arSmbaDaCaeEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohixdkcjjjj94hixekaPaCfcd9Thika5aQaeEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekawakcbyd;y:L:cjbHjjjjbbg8ABdKawclBd2aPcuf:YhYdnadTmbaqhiaxheadhKindndnaiIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcCthEdndnaiclfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3ka3cqtaEVhEdndnaicwfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3kaeaEa3VBdbaicxfhiaeclfheaKcufgKmbkkawcuazama8Aaxadz:mjjjbgDc32giaDc;j:KM;jb0Ecbyd;y:L:cjbHjjjjbbgeBd3awcvBd2aecbaiz:xjjjbh3avcd4hxdnadTmbdnalTmbaxcdth8Ea8AhEaqhealhKadhAina3aEydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaKIdbaiIdxMUdxaiaKclfIdbaiIdzMUdzaiaKcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaEclfhEaecxfheaKa8EfhKaAcufgAmbxdkka8AhKaqheadhEina3aKydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKaKclfhKaecxfheaEcufgEmbkkdnaDTmba3hiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgKaOaKIdbNUdbaicwfgKaOaKIdbNUdbaicxfgKaOaKIdbNUdbaiczfgKaOaKIdbNUdbaicCfgKaOaKIdbNUdbaic3fhiaecufgembkkcbhEawcuaDcdtgCaDcFFFFi0Egicbyd;y:L:cjbHjjjjbbgeBdaawcoBd2awaicbyd;y:L:cjbHjjjjbbg8EBd8KaecFeaCz:xjjjbh5dnadTmbaoJbbjZJbbjZaY:vaPceSENgOaONhYaxcdthxalheinaYaecN:H:cjbalEgKIdwa3a8AydbgAc32fgiIdC:tgOaONaKIdbaiIdx:tgOaONaKIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna5aAcdtgifgKydbcuSmba8EaifIdbaO9ETmekaKaEBdba8EaifaOUdbka8Aclfh8AaqcxfhqaeaxfheadaEcefgE9hmbkkaba5aCz:wjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd;C:L:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk:H8Modui99lud99Aus998Jjjjjbcji9RgD8KjjjjbcbhqaDcxfcbc;Kbz:xjjjb8AaDcbBdwaD9cb83ibaDcbyd;i:L:cjbBd1eaDcb8Pd;a:L:cjb83ijeaDcbyd;u:L:cjbBd94aDcb8Pd;m:L:cjb83i9WdndnavmbJbbjFhkJbbjFhxJbbjFhmxekaocd4cdthPalhsincbhzinaDcjefazfgHasazfIdbgkaHIdbgxaxak9EEUdbaDc;WbfazfgHakaHIdbgxaxak9DEUdbazclfgzcx9hmbkasaPfhsaqcefgqav9hmbkaDId94aDId1e:thmaDIdtaDId:ee:thxaDId9WaDIdje:thkkJbbbbhOdnar:YgAJq;x8J88MaA:vJbbbbakakJbbbb9DEgkaxaxak9DEgkamamak9DENgxJbbbb9Bmbarc9:f:Yax:vhOkaDcCfhCaDcxfcxfhXcbhzinaDazfaDcjefazfIdbgkaxaDc;WbfazfIdbak:t:tJbbb:;NMUdbazclfgzcx9hmbkcbhQaDarar2gLar2gzcbyd;y:L:cjbHjjjjbbgHBdxaDceBd2aHcbazz:xjjjbgKcbcbadaialaoaraOaDawz:rjjjbcdhYaDcuaLcdtaLcFFFFi0Eg8Acbyd;y:L:cjbHjjjjbbgEBdzaDcdBd2aDcjefcbarz:xjjjb8Acbh3dnaLTmbdnarcb9kmbaKhzaEhHaLhsincbh3aHcbcuazaDcjefarz:AjjjbEBdbazarfhzaHclfhHascufgsmbxdkkaKhPcbh3cbhvindndnaKavar2faDcjefarz:AjjjbTmbcbhHaPhzarhsinazaHazRbbgqfgHcbaqE86bbazcefhzascufgsmbkaEavcdtfa3BdbaHa3fh3xekaEavcdtfcuBdbkaParfhPavcefgvaL9hmbkkdnabTmbaDcua3cotgza3cFFF8F0Ecbyd;y:L:cjbHjjjjbbgQBdCcihYaDciBd2aQcbazz:xjjjb8AaXhCkdnawceGmbaCa8Acbyd;y:L:cjbHjjjjbbg5BdbaDaYcefgzBd2aDcxfazcdtfaLcbyd;y:L:cjbHjjjjbbgzBdbaDaYcdfgYBd2azcbaLz:xjjjbh8EarcufhXdnarci9imbarc9:fhCararcef2aKfcefh8Aceh8Fina8Far2hPa8AhvcehqindnaEaqaPfcdtfydbcuSmbavhzaChHinazazRbbgscuasE86bbazcefhzaHcufgHmbkkavarfhvaqcefgqaX9hmbka8AaLfh8Aa8Fcefg8FaX9hmbkkarce9imbcbh8Acbhqcbhvina8EaqfhscbhzindnasazfgHRbbmbaHce86bba5a8AcdtfaqazfBdba8Acefh8Akarazcefgz9hmbkaqarfhqavcefgvar9hmbka8ATmbaKcefhaaKc9:fhharc9:fhgarci9ih8Jina8Ea5a8Acufg8Acdtfydbgvfcb86bbavar2hPdna8JmbaEavcdtfydbcuSmbaKaPfhHaghqindnaHcefgzRbbgscFe9hmbaHRbbmbcbhskazas86bbazhHaqcufgqmbkaharavcef2fhzaXhsindnazRbbgHcFe9hmbazcefRbbmbcbhHkazaH86bbazcufhzascufgsce9kmbkkaaaPfh8Kavavar9Ug8Lar29Rh8FcbhCindnaCceScuaCEa8Ffgzce9imbazaX9ombcuaCciSaCcdSEa8LfgHce9imbaHaX9ombaEaHar2azfg8McdtfydbcuSmba8Jmbaaa8Mar2fhzcbhqa8KhsaghvinazazRbbgHcbaHaHcFeSEasRbbEgP86bbascefhsazcefhzaPaH7aqVhqavcufgvmbkaqcFeGTmba8Ea8MfgzRbbmbazce86bba5a8Acdtfa8MBdba8Acefh8AkaCcefgCcl9hmbka8AmbkkdnaQTmbaKaEaQadaialaoaraOaDawz:rjjjba3TmbJbbjZaO:vhkawcjjjjlGhPdnawcdGTmbJbbnnaOaON:vh8NakJbbbZNhyaQhzinazczfgsIdbg8PazcCfIdbgx:vhmazcxfgqIdbgIax:vhAazcwfgvIdbg8Rax:vh8SakazydbgHcFrG:ZNhRakaHcq4cFrG:ZNh8UakaHcC4cFrG:ZNh8VdnaxJ:p;c;188Ng8WazcKfIdbMg8X:laxJ:983:g81Ngx9ETmba8Wazc3fIdbMazc8KfIdbg8Ya8Ya8X:vg8YN:tg8Z:lax9ETmba8WazcafIdbMazcyfIdbg8Wa8Wa8X:vg80N:tazc8SfIdba8Wa8YN:tg8Wa8Wa8Z:vg8WN:tg81:lax9ETmba8PJ:p;c;188NazcUfIdb:ta80a8RJ:p;c;188Nazc8WfIdb:tg8PN:ta8WaIJ:p;c;188Nazc80fIdb:ta8Ya8PN:tgIN:ta81:vgxam:tg8Ra8RNa8Pa8X:va8YaIa8Z:va8WaxN:tg8XN:ta80axN:tg8Wa8S:tg8Ya8YNa8XaA:tg8Ya8YNMMa8N9DTmbaxaRaxaR9EEgxakaRMgmaxam9DEhma8Xa8Ua8Xa8U9EEgxaka8UMgAaxaA9DEhAa8Wa8Va8Wa8V9EEgxaka8VMg8Saxa8S9DEh8SkdnaPTmbayaRMhmaya8UMhAaya8VMh8SkasamUdbaqaAUdbava8SUdbazc;abfhza3cufg3mbxdkkdnaPTmbakJbbbZNhxaQhzinazczfaxakazydbgHcFrG:ZNMUdbazcxfaxakaHcq4cFrG:ZNMUdbazcwfaxakaHcC4cFrG:ZNMUdbazc;abfhza3cufg3mbxdkkaQcCfhzinazc98fgHaHIdbazIdbgk:vUdbazc94fgHaHIdbak:vUdbazctfgHaHIdbak:vUdbazc;abfhza3cufg3mbkkcbhsdndnarcd9imbarcufh3aEarcdtfhadnabmbaKcefg8Mararcefgz2fh8JaKazfhba8MaLfh8Ecbhscbh8Kina8Kar2h8La8Mheabh8Aa8Eh8Fa8Jh5cbhXindnaEaXa8LfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbclcbaKaqar2fgzarfRbbEazRbbcb9hVczcbazaLfgzRbbEVc;abcbazarfRbbEVhPaehza8AhHa8Fhqa5hva3hQindnaPclcbaHRbbEazRbbcb9hVczcbaqRbbEVc;abcbavRbbEVgPcetVgCTmbaCcFeSmbasaCRb;W;p:cjbfhskazcefhzaHcefhHaqcefhqavcefhvaQcufgQmbkkaearfhea8Aarfh8Aa8Farfh8Fa5arfh5aXcefgXa39hmbka8MaLfh8MabaLfhba8EaLfh8Ea8JaLfh8Ja8Kcefg8Ka39hmbxdkkJbbjZaO:vgkakJk;x8J88NNh8RawcdGh8EaDIdwhkaDIdlhxaDIdbhmcbhscbhPinaPar2h8KcbhvindnaEava8KfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbcbh8AclcbaKaqar2fgYarfRbbEaYRbbcb9hVczcbaYaLfg8JRbbEVc;abcba8JarfRbbEVh8Lindna8LclcbaYa8Ag8Mcefg8AfgzarfRbbEazRbbcb9hVczcba8Ja8AfgzRbbEVc;abcbazarfRbbEVg8LcetVgCTmbaCcFeSmbcbhqdndndnaCRb;W;n:cjbcufPdebdka8ETmeaCcC2gz8Ve;W:L:cjbcltaz8Ve;Y:L:cjbcsGVh8FaKa8Mfh5cxhzaDcjefhHinaHaQaEa8Faz4gqce4ceGavfaqcd4ceGaPfar2fgXcdtfydbcotfa5aqceGfaXar2fRbbcotfcnfBdbaHclfhHazc98fgzc989hmbkaDydjegzIdyaDyd:megHIdyMaDyd:eegqIdyaDyd1egXIdyMMg8XaqIdwaXIdwMJbbbZNgANazIdUaHIdUMaqIdUaXIdUMMg8WMg8Sa8SMazIdaaHIdaMaqIdaaXIdaMMg8YaqIdzaXIdzMJbbbZNg8SNMa8SNazId8SaHId8SMaqId8SaXId8SMMgRa8SNazId80aHId80MaqId80aXId80MMg8UMg8Sa8SMazId3aHId3MaqId3aXId3MMg8VaqIdxaXIdxMJbbbZNg8SNMa8SNazId8KaHId8KMaqId8KaXId8KMMg8Za8SNazId8WaHId8WMaqId8WaXId8WMMg80Mg8Sa8SMazIdKaHIdKMaqIdKaXIdKMMgyaANMaANazId88aHId88MaqId88aXId88MMg8PMMM:lgIa8RazIdCaHIdCMaqIdCaXIdCMMN9Ea8XazIdwaHIdwMJbbbZNgANa8WMg8Sa8SMa8YazIdzaHIdzMJbbbZNg8SNMa8SNaRa8SNa8UMg8Sa8SMa8VazIdxaHIdxMJbbbZNg8SNMa8SNa8Za8SNa80Mg8Sa8SMayaANMaANa8PMMM:laIJ;d;1UZN9DGhqxekaKa8Mfh8FcbhzcrhHindnaCaz4ceGTmba8FazceGfazce4ceGavfazcd4aPfar2fgqar2fRbbgXcFeSmbaQaEaqcdtfydbcotfaXcotfc9efRbbaH4ceGTmbcbhqxdkaHcufhHcehqazcefgzcw9hmbkkaCcC2aqcq2fgH8Ve;W:L:cjbgzTmbaHc;Y:L:cjbfhqaKa8MfhCabasc8K2fhHindnasae9pmbaHaQaEazcD4ceGavfazcq4ceGaPfar2fgXcdtfydbcotfaCazcw4ceGfaXar2fRbbcotfgXc9ifIdbamMUdbaHclfaXc9mfIdbaxMUdbaHcwfaXc9qfIdbakMUdbaHcxfamaQaEazcv4ceGavfazco4ceGaPfar2fgXcdtfydbcotfaCazcl4ceGfaXar2fRbbcotfgXc9ifIdbMUdbaHczfaxaXc9mfIdbMUdbaHcCfakaXc9qfIdbMUdbaHcKfamaQaEazce4ceGavfazcd4ceGaPfar2fgXcdtfydbcotfaCazceGfaXar2fRbbcotfgzc9ifIdbMUdbaHc3faxazc9mfIdbMUdbaHcafakazc9qfIdbMUdbkaHc8KfhHascefhsaq8Vebhzaqcdfhqazmbkka8Aa39hmbkkavcefgva39hmbkaPcefgPa39hmbkaDyd2gYTmekaYcdtaDcxffc98fhzinazydbcbyd;C:L:cjbH:bjjjbbazc98fhzaYcufgYmbkkaDcjif8Kjjjjbask;Kxmiue99due99euz99eui99eud99dud99oudnalTmbaocd4hkaqcdGhxarc99fhqarcethmawawMhPcbhsindndnawavaiascdtfgoclfydbak2cdtfgzIdwgHavaoydbak2cdtfgOIdwgA:tgCaCNazIdbgXaOIdbgQ:tgLaLNazIdlgKaOIdlgY:tg8Aa8ANMMgEavaocwfydbak2cdtfgoIdwg3aA:tg5a5NaoIdbg8EaQ:tg8Fa8FNaoIdlgaaY:tghahNMMggaEag9EEgEa3aH:tgHaHNa8EaX:tgHaHNaaaK:tgHaHNMMgHaEaH9EE:rNgHaHMgH:lJbbb9p9DTmbaH:Ohoxekcjjjj94hokdnaLahNa8Aa8FN:tgHaHNa8Aa5NaCahN:tgXaXNaCa8FNaLa5N:tgKaKNMMg3Jbbbb9BmbJbbjZhEdnaoceaoce9kEgoamaoam9iEg8Jcd9imbJbbjZa8J:Z:vhEkarcb9imbaAaDIdw:th8KaYaDIdl:th8LaQaDIdb:th8Ma8Jcba8Jcb9kEh8NdnadTmbaHJbbjZa3:rgA:vgQNg3aAa8Jcefa8Jcdf2:Y:vgANh8EaKaQNgKaANhyaXaQNgXaXaANNh8PcbhIina8Jcba8Jcb9kEcefh8RaEaI:ZNgQaCNa8KMhgaQa8ANa8LMh8SaQaLNa8MMhRcbhzindndnaPaEaz:ZNgQahNa8SMgYNgH:lJbbb9p9DTmbaH:OhOxekcjjjj94hOkaOce91goaqaoaq6Eh8UdndnaPaQa5NagMgHNga:lJbbb9p9DTmbaa:Oh8Vxekcjjjj94h8Vka8Ua8Vce91goaqaoaq6Eg8Wcefar2fcefgoar2h8XdndnaPaQa8FNaRMgQNga:lJbbb9p9DTmbaa:Oh8Yxekcjjjj94h8Ykadaeaocdtfydbcotfaba8Yce91goaqaoaq6Eg8Zfa8XfcefRbbcotfgocnfa8Ucqta8ZcCtVa8WVBdbaoc9efg8Ua8URbbcea8YceGaOcetcdGVa8VcdtclGVtV86bbaoc9ifgOaQaANaOIdbMUdbaoc9mfgOaYaANaOIdbMUdbaoc9qfgOaHaANaOIdbMUdbaoc9ufgOaAaOIdbMUdbdnaxTmbaoc9yfgOa8PaOIdbMUdbaoc9CfgOaKayNaOIdbMUdbaoc9GfgOa3a8ENaOIdbMUdbaoc9KfgOaXayNaOIdbMUdbaoc9OfgOaXa8ENaOIdbMUdbaoc2fgOaKa8ENaOIdbMUdbaoc9WfgOaXaAa3aHNaXaQNaKaYNMMgY:mNgQNaOIdbMUdbaoctfgOaKaQNaOIdbMUdbaoc94fgOa3aQNaOIdbMUdbaoc98fgoaoIdbaYaQN:tUdbka8Razcefgz9hmbka8Jcufh8JaIa8NShoaIcefhIaoTmbxdkkcbh8Vina8Jcba8Jcb9kEcefh8UaEa8V:ZNgAaCNa8KMhYaAa8ANa8LMhHaAaLNa8MMhXcbhoindndnaPaEao:ZNgAahNaHMNgQ:lJbbb9p9DTmbaQ:Ohzxekcjjjj94hzkazce91gzaqazaq6EhzdndnaPaAa5NaYMNgQ:lJbbb9p9DTmbaQ:OhOxekcjjjj94hOkazaOce91gOaqaOaq6Ecefar2fcefar2hzdndnaPaAa8FNaXMNgA:lJbbb9p9DTmbaA:OhOxekcjjjj94hOkabaOce91gOaqaOaq6Efazfcefce86bba8Uaocefgo9hmbka8Jcufh8Ja8Va8NShoa8Vcefh8VaoTmbkkascifgsal6mbkkk:Nvezu8Jjjjjbcjd9Rgb8Kjjjjbcbheabcbcjdz:xjjjbhdc:W:H:cjbhbinabRbbgicC2glabcqf8Veb87e;4:L:cjbalabcdfgv8Peb83e;W:L:cjbaiabcefRbb86b;W;n:cjbadaifce86bbalavabcxfceaetc:F:d;avGEgi8Peb83e;6:L:cjbalai8Vew87e:c:M:cjbabcQfhbaecefgecK9hmbkcbhoinc;Y:L:cjbhrcbhvindnadavfgwRbbce9hmbavcC2c;W:L:cjbfhDcbhbcehqavc;W;n:cjbfhkinabcitc:G:H:cjbfhlcbhbcbheinaeavab4ceGalabfRbbtVheabcefgbcw9hmbkdnadaecFeGgxfgmRbbmbaxcC2c;W:L:cjbfhPcbhbcehsindnaDabcq2gif8VebgbTmbaraifheaPaifhiinaialabcl4csGfRbbcltalabcw4csGfRbbcwtValabcsGfRbbV87ebaicdfhiae8VebhbaecdfheabmbkkcehbasceGhecbhsaembkamce86bbaxakRbb86b;W;n:cjbkcehbaqceGhlcbhqalmbkawcd86bbkarcCfhravcefgvcjd9hmbkaocefgoci9hmbkcbhic;W:L:cjbhvincuhlavhbinalcefhlab8Vebheabcdfhbaembkaial86b;W;p:cjbavcCfhvaicefgicjd9hmbkadcjdf8Kjjjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:xjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd;y:L:cjbHjjjjbbgvBdxavcFeaoz:xjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd;C:L:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd;G:L:cjbgeabcifc98GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;G:L:cjbgeabcrfc94GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;G:L:cjbge9Rcifc98GaefgbBd;G:L:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk6eiucbhidnadTmbdninabRbbglaeRbbgv9hmeaecefheabcefhbadcufgdmbxdkkalav9Rhikaikk;0vdbcj:Gdk;yvFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeeebebbeebbebbebbbeeebbbbebbbbbbbbbbbbbbbbbbbeeeeeeebebbbeeebbeebbbbbebbbbbebebbbbbbbbbbbbbbbdiorbelvlbodveribbbbbbbbbbbbbbbbbbbbbbebbbbbbbbbbbbbbbbbbbbbibbbbbbbbbbbbbbbbbbbbbobbbbbbbbbbbbbbbbbbbbbrbaebbbbbbbbbbbbbbbbbbsd8We8YbbbbbbbhiaebbbbbbQe8Ke9cebbbbbbbbbbbbbbbbLb8KebbbbbbbbbbbbbbbbbbKbbbbbbbbbbbbbbbbbbbbbYeJbilbbbbbbbbbbbbbbbbEe80e8WlbbbbbbzlAbbbbbbb5eJdnibbbbbbai8Kbbbbbbb8Ee9ce8Ylcibbbb8Yebbbbbbbb8FdOlAdbbbbbb80e8Ylbbbbbb88eTi8KiJv8Jlbbbbbbbbbbbb89e9td8Kv9qibbbbndlvaibbbbZd8Li8KvbbbbbbJdTibbbbbb9Pe81b9GvoiBvbbbbbbbbbbbb9Re9JbvoWibbbbvibbbbbbbb9VeWi9Gvbbbbbb8WvBbbbbbbb9:b9ceBvbbbbbbbbbbbbbbbbubWibbbbbbbbbbbbbbbbbb;Wd9hvSrbbbbbbWl9NvbbbbbbFbbbbbbbbbbbbbbbbbbbbbFFuuFFuuFFuuFFuFFFuFFFuFbc;y:Ldkxebbbdbbb;W:Obb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(n(i),{}).then(function(m){t=m.instance,t.exports.__wasm_call_ctors()});function n(m){for(var _=new Uint8Array(m.length),x=0;x<m.length;++x){var E=m.charCodeAt(x);_[x]=E>96?E-97:E>64?E-39:E+4}for(var M=0,x=0;x<m.length;++x)_[M++]=_[x]<60?e[_[x]]:(_[x]-60)*64+_[++x];return _.buffer.slice(0,M)}function r(m){if(!m)throw new Error("Assertion failed")}function s(m){return new Uint8Array(m.buffer,m.byteOffset,m.byteLength)}function o(m,_,x,E){var M=t.exports.sbrk,I=M(x*4),R=M(x*E*4),N=new Uint8Array(t.exports.memory.buffer);N.set(s(_),R),m(I,R,x,E*4),N=new Uint8Array(t.exports.memory.buffer);var k=new Uint32Array(x);return new Uint8Array(k.buffer).set(N.subarray(I,I+x*4)),M(I-M(0)),k}function c(m,_,x){var E=t.exports.sbrk,M=E(_.length*4),I=E(x*4),R=new Uint8Array(t.exports.memory.buffer),N=s(_);R.set(N,M);var k=m(I,M,_.length,x);R=new Uint8Array(t.exports.memory.buffer);var F=new Uint32Array(x);new Uint8Array(F.buffer).set(R.subarray(I,I+x*4)),E(M-E(0));for(var L=0;L<_.length;++L)_[L]=F[_[L]];return[F,k]}function l(m){for(var _=0,x=0;x<m.length;++x){var E=m[x];_=_<E?E:_}return _}function h(m,_,x,E,M,I,R,N,k){var F=t.exports.sbrk,L=F(4),K=F(x*4),V=F(M*I),W=F(x*4),q=new Uint8Array(t.exports.memory.buffer);q.set(s(E),V),q.set(s(_),W);var re=m(K,W,x,V,M,I,R,N,k,L);q=new Uint8Array(t.exports.memory.buffer);var ne=new Uint32Array(re);s(ne).set(q.subarray(K,K+re*4));var Z=new Float32Array(1);return s(Z).set(q.subarray(L,L+4)),F(L-F(0)),[ne,Z[0]]}function d(m,_,x,E,M,I,R,N,k,F,L,K,V){var W=t.exports.sbrk,q=W(4),re=W(x*4),ne=W(M*I),Z=W(M*N),$=W(k.length*4),ie=W(x*4),se=F?W(M):0,ce=new Uint8Array(t.exports.memory.buffer);ce.set(s(E),ne),ce.set(s(R),Z),ce.set(s(k),$),ce.set(s(_),ie),F&&ce.set(s(F),se);var S=m(re,ie,x,ne,M,I,Z,N,$,k.length,se,L,K,V,q);ce=new Uint8Array(t.exports.memory.buffer);var w=new Uint32Array(S);s(w).set(ce.subarray(re,re+S*4));var G=new Float32Array(1);return s(G).set(ce.subarray(q,q+4)),W(q-W(0)),[w,G[0]]}function u(m,_,x,E,M,I,R,N,k,F,L,K,V){var W=t.exports.sbrk,q=W(4),re=W(M*I),ne=W(M*N),Z=W(k.length*4),$=W(x*4),ie=F?W(M):0,se=new Uint8Array(t.exports.memory.buffer);se.set(s(E),re),se.set(s(R),ne),se.set(s(k),Z),se.set(s(_),$),F&&se.set(s(F),ie);var ce=m($,x,re,M,I,ne,N,Z,k.length,ie,L,K,V,q);se=new Uint8Array(t.exports.memory.buffer),s(_).set(se.subarray($,$+ce*4)),s(E).set(se.subarray(re,re+M*I)),s(R).set(se.subarray(ne,ne+M*N));var S=new Float32Array(1);return s(S).set(se.subarray(q,q+4)),W(q-W(0)),[ce,S[0]]}function p(m,_,x,E){var M=t.exports.sbrk,I=M(x*E),R=new Uint8Array(t.exports.memory.buffer);R.set(s(_),I);var N=m(I,x,E);return M(I-M(0)),N}function A(m,_,x,E,M,I,R,N){var k=t.exports.sbrk,F=k(N*4),L=k(x*E),K=M?k(x*I):0,V=new Uint8Array(t.exports.memory.buffer);V.set(s(_),L),M&&V.set(s(M),K);var W=m(F,L,x,E,K,I,R,N);V=new Uint8Array(t.exports.memory.buffer);var q=new Uint32Array(W);return s(q).set(V.subarray(F,F+W*4)),k(F-k(0)),q}function v(m,_,x,E,M,I,R,N,k){var F=t.exports.sbrk,L=F(4),K=F(x*4),V=F(M*I),W=F(x*4),q=R?F(M):0,re=new Uint8Array(t.exports.memory.buffer);re.set(s(E),V),re.set(s(_),W),R&&re.set(s(R),q);var ne=m(K,W,x,V,M,I,q,N,k,L);re=new Uint8Array(t.exports.memory.buffer);var Z=new Uint32Array(ne);s(Z).set(re.subarray(K,K+ne*4));var $=new Float32Array(1);return s($).set(re.subarray(L,L+4)),F(L-F(0)),[Z,$[0]]}function f(m,_,x,E,M,I,R){var N=t.exports.sbrk,k=N(x*4),F=N(M*I),L=N(x*4),K=new Uint8Array(t.exports.memory.buffer);K.set(s(E),F),K.set(s(_),L);var V=m(k,L,x,F,M,I,R);K=new Uint8Array(t.exports.memory.buffer);var W=new Uint32Array(V);return s(W).set(K.subarray(k,k+V*4)),N(k-N(0)),W}function b(m,_,x,E,M,I){var R=t.exports.sbrk,N=R(x.byteLength),k=R(_.byteLength),F=new Uint8Array(t.exports.memory.buffer);F.set(s(x),N),F.set(s(_),k);var L=x.byteLength/E,K=m(0,0,k,_.length,N,L,E,M,I),V=R(K*9*4),W=m(V,K,k,_.length,N,L,E,M,I);r(W<=K),F=new Uint8Array(t.exports.memory.buffer);var q=new Float32Array(W*9);return s(q).set(F.subarray(V,V+q.byteLength)),R(N-R(0)),q}var g={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,PreserveFolds:128,ErrorClamped:256,_InternalDebug:1<<30},y={Shell:1,Solve:2,Thicken:0,_InternalDebug:1<<30};return{ready:a,supported:!0,compactMesh:function(m){r(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),r(m.length%3==0);var _=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),x=c(t.exports.meshopt_optimizeVertexFetchRemap,_,l(m)+1);if(m!==_)for(var E=0;E<_.length;++E)m[E]=_[E];return x},generatePositionRemap:function(m,_){return r(m instanceof Float32Array),r(m.length%_==0),r(_>=3),o(t.exports.meshopt_generatePositionRemap,m,m.length/_,_)},simplify:function(m,_,x,E,M,I){r(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),r(m.length%3==0),r(_ instanceof Float32Array),r(_.length%x==0),r(x>=3),r(E>=0&&E<=m.length),r(E%3==0),r(M>=0);for(var R=0,N=0;N<(I?I.length:0);++N)r(I[N]in g),R|=g[I[N]];var k=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),F=h(t.exports.meshopt_simplify,k,m.length,_,_.length/x,x*4,E,M,R);return F[0]=m instanceof Uint32Array?F[0]:new m.constructor(F[0]),F},simplifyWithAttributes:function(m,_,x,E,M,I,R,N,k,F){r(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),r(m.length%3==0),r(_ instanceof Float32Array),r(_.length%x==0),r(x>=3),r(E instanceof Float32Array),r(E.length==M*(_.length/x)),r(M>=0),r(R==null||R instanceof Uint8Array),r(R==null||R.length==_.length/x),r(N>=0&&N<=m.length),r(N%3==0),r(k>=0),r(Array.isArray(I)),r(M>=I.length),r(I.length<=32);for(var L=0;L<I.length;++L)r(I[L]>=0);for(var K=0,L=0;L<(F?F.length:0);++L)r(F[L]in g),K|=g[F[L]];var V=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),W=d(t.exports.meshopt_simplifyWithAttributes,V,m.length,_,_.length/x,x*4,E,M*4,new Float32Array(I),R,N,k,K);return W[0]=m instanceof Uint32Array?W[0]:new m.constructor(W[0]),W},simplifyWithUpdate:function(m,_,x,E,M,I,R,N,k,F){r(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),r(m.length%3==0),r(_ instanceof Float32Array),r(_.length%x==0),r(x>=3),r(E instanceof Float32Array),r(E.length==M*(_.length/x)),r(M>=0),r(R==null||R instanceof Uint8Array),r(R==null||R.length==_.length/x),r(N>=0&&N<=m.length),r(N%3==0),r(k>=0),r(Array.isArray(I)),r(M>=I.length),r(I.length<=32);for(var L=0;L<I.length;++L)r(I[L]>=0);for(var K=0,L=0;L<(F?F.length:0);++L)r(F[L]in g),K|=g[F[L]];var V=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),W=u(t.exports.meshopt_simplifyWithUpdate,V,m.length,_,_.length/x,x*4,E,M*4,new Float32Array(I),R,N,k,K);if(m!==V)for(var L=0;L<W[0];++L)m[L]=V[L];return W},getScale:function(m,_){return r(m instanceof Float32Array),r(m.length%_==0),r(_>=3),p(t.exports.meshopt_simplifyScale,m,m.length/_,_*4)},simplifyPoints:function(m,_,x,E,M,I){return r(m instanceof Float32Array),r(m.length%_==0),r(_>=3),r(x>=0&&x<=m.length/_),E?(r(E instanceof Float32Array),r(E.length%M==0),r(M>=3),r(m.length/_==E.length/M),A(t.exports.meshopt_simplifyPoints,m,m.length/_,_*4,E,M*4,I||0,x)):A(t.exports.meshopt_simplifyPoints,m,m.length/_,_*4,void 0,0,0,x)},simplifySloppy:function(m,_,x,E,M,I){r(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),r(m.length%3==0),r(_ instanceof Float32Array),r(_.length%x==0),r(x>=3),r(E==null||E instanceof Uint8Array),r(E==null||E.length==_.length/x),r(M>=0&&M<=m.length),r(M%3==0),r(I>=0);var R=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),N=v(t.exports.meshopt_simplifySloppy,R,m.length,_,_.length/x,x*4,E,M,I);return N[0]=m instanceof Uint32Array?N[0]:new m.constructor(N[0]),N},simplifyPrune:function(m,_,x,E){r(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),r(m.length%3==0),r(_ instanceof Float32Array),r(_.length%x==0),r(x>=3),r(E>=0);var M=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),I=f(t.exports.meshopt_simplifyPrune,M,m.length,_,_.length/x,x*4,E);return I=m instanceof Uint32Array?I:new m.constructor(I),I},remesh:function(m,_,x,E,M){r(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),r(m.length%3==0),r(_ instanceof Float32Array),r(_.length%x==0),r(x>=3),r(E>=4&&E<=256);for(var I=0,R=0;R<(M?M.length:0);++R)r(M[R]in y),I|=y[M[R]];var N=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return b(t.exports.meshopt_remesh,N,_,x*4,E,I)}}}var Fi=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<=820||new URLSearchParams(location.search).has("handheld"),ju=[["map",1024],["normalMap",1024],["emissiveMap",1024],["roughnessMap",512],["metalnessMap",512],["aoMap",512]],Hu=new WeakSet;function uo(i){return Fi&&i.traverse(e=>{if(e.isMesh)for(let t of[].concat(e.material))for(let[a,n]of ju){let r=t[a],s=r?.image;if(!s||Hu.has(r))continue;Hu.add(r);let o=Math.max(s.width,s.height);if(!(o>n))continue;let c=document.createElement("canvas");c.width=Math.round(s.width*n/o),c.height=Math.round(s.height*n/o);let l=c.getContext("2d");l.imageSmoothingQuality="high",l.drawImage(s,0,0,c.width,c.height),s.close?.(),r.image=c,r.needsUpdate=!0,typeof createImageBitmap=="function"&&createImageBitmap(c).then(h=>{if(r.image!==c){h.close();return}r.image=h,r.needsUpdate=!0,c.width=c.height=0},()=>{})}}),i}function Vu(i){i.traverse(e=>{if(e.isMesh){e.geometry?.dispose();for(let t of[].concat(e.material))for(let[a]of ju)t[a]?.dispose()}})}var Pn=new Map,Eh=new WeakMap,_a,Kg=0;function Wg(i){self.onmessage=async({data:{id:e,indices:t,position:a,detail:n,targets:r}})=>{try{await i.ready;let s=r.map(([o,c])=>{if(t.length<=o*3)return null;let[l]=i.simplifyWithAttributes(t,a,3,n,5,[.019,.019,.019,.13,.13],null,o*3,c,["RegularizeLight"]);return l.length<t.length*.95?l:null});self.postMessage({id:e,result:s},s.filter(Boolean).map(o=>o.buffer))}catch{self.postMessage({id:e,result:[]})}}}function qg(){if(_a!==void 0)return _a;if(!Fi||typeof Worker>"u"||typeof WebAssembly>"u")return null;try{let i="("+Wg.toString()+")(("+zu.toString()+")());",e=URL.createObjectURL(new Blob([i],{type:"text/javascript"}));try{_a=new Worker(e)}finally{URL.revokeObjectURL(e)}_a.onmessage=({data:{id:t,result:a}})=>{let n=Pn.get(t);Pn.delete(t),n?.(a)},_a.onerror=t=>{t.preventDefault(),_a.terminate(),_a=null;for(let a of Pn.values())a([]);Pn.clear()}}catch{_a=null}return _a}function Xg(i,e){if(!e)return i;let t=new qe;return t.userData.mobileDetail=!0,t.attributes=i.attributes,t.morphAttributes=i.morphAttributes,t.morphTargetsRelative=i.morphTargetsRelative,t.boundingBox=i.boundingBox,t.boundingSphere=i.boundingSphere,t.setIndex(new We(e,1)),t}function Jg(i,e){if(Eh.has(i))return Eh.get(i);let t=e.map(()=>i);Eh.set(i,t);let{position:a,normal:n,uv:r}=i.attributes;if(!i.index||!a||i.groups.length||i.index.count<=e.at(-1)[0]*3||!qg())return t;let s=i.index.array.slice(),o=new Float32Array(a.count*3),c=new Float32Array(a.count*5);for(let h=0;h<a.count;h++)o[h*3]=a.getX(h),o[h*3+1]=a.getY(h),o[h*3+2]=a.getZ(h),n&&(c[h*5]=n.getX(h),c[h*5+1]=n.getY(h),c[h*5+2]=n.getZ(h)),r&&(c[h*5+3]=r.getX(h),c[h*5+4]=r.getY(h));let l=++Kg;return t.ready=new Promise(h=>Pn.set(l,d=>{d.forEach((u,p)=>{t[p]=Xg(i,u)}),h()})),i.addEventListener("dispose",()=>{Pn.get(l)?.([]),Pn.delete(l);for(let h of t)h!==i&&h.dispose()}),_a.postMessage({id:l,indices:s,position:o,detail:c,targets:e},[s.buffer,o.buffer,c.buffer]),t}function Yg(i,e){if(i.length)return new Promise(t=>{let a=setTimeout(t,e);Promise.all(i).then(()=>{clearTimeout(a),t()})})}function po(i,e=!1){if(!Fi)return null;let t=[];return i.traverse(a=>{if(!a.isSkinnedMesh)return;let n=a.geometry,r=a.castShadow,s=Jg(n,[[16e3,.006],[4900,.016]]);t.push({node:a,full:n,cast:r,variants:s})}),e?Yg(t.map(a=>a.variants.ready).filter(Boolean),90):(a,n=!1)=>{for(let{node:r,full:s,cast:o,variants:c}of t)r.geometry=n?s:c[a?0:1],r.castShadow=o&&(a||n)}}var Oi={ombi:{seconds:2.37,pattern:0,stride:.1,sway:.34,reach:1.23,crossing:.3},tuffel:{seconds:2.37,pattern:0,stride:.055,sway:.14,reach:1.23,crossing:.3},skifer:{seconds:2.48,pattern:1,stride:.027,sway:.11,reach:1.07,crossing:.32},mossum:{seconds:2.4,pattern:2,stride:.158,sway:.43,reach:1.02,crossing:.29},askefroe:{seconds:2.35,pattern:3,stride:.21,sway:.28,reach:.89,crossing:.28,motion:"hop",beats:5,head:.31,limbs:.5,crouch:.13,bank:.22,accent:16756305,echo:15092260,trail:.12},revling:{seconds:2.41,pattern:4,stride:.085,sway:-.52,reach:.96,crossing:.27,motion:"swim",beats:2,head:.12,limbs:.54,crouch:.055,bank:.37,accent:10354670,echo:2533090,trail:.25},plumm:{seconds:2.48,pattern:5,stride:.12,sway:.74,reach:.88,crossing:.32,motion:"unfurl",beats:2,head:.21,limbs:.65,crouch:.11,bank:-.47,accent:14263807,echo:8802805,trail:.27},bulo:{seconds:2.53,pattern:6,stride:.071,sway:-.27,reach:.93,crossing:.3,motion:"roll",beats:2,head:.23,limbs:.7,crouch:.12,bank:1.32,accent:10284799,echo:2466779,trail:.25},olumo:{seconds:2.45,pattern:7,stride:.19,sway:.35,reach:.96,crossing:.27,motion:"glide",beats:3,head:.2,limbs:.89,crouch:.075,bank:.41,accent:16770705,echo:16360503,trail:.52},agerly:{seconds:2.57,pattern:8,stride:.047,sway:-.28,reach:.83,crossing:.33,motion:"root",beats:2,head:.35,limbs:.67,crouch:.32,bank:-.13,accent:13235591,echo:6666342,trail:.045},vexara:{seconds:2.47,pattern:9,stride:.065,sway:.61,reach:.89,crossing:.29,motion:"veil",beats:2,head:.19,limbs:.81,crouch:.14,bank:.59,accent:13220351,echo:6973672,trail:.33},kazrith:{seconds:2.65,pattern:10,stride:.054,sway:-.33,reach:1.15,crossing:.31,motion:"stomp",beats:2,head:.27,limbs:1.02,crouch:.21,bank:-.21,accent:16755543,echo:15813668,trail:.1}},Zg={hop:{seconds:2.35,stride:.21,sway:.28,reach:.89,crossing:.28,beats:5,head:.31,limbs:.5,crouch:.13,bank:.22,trail:.12},swim:{seconds:2.41,stride:.085,sway:-.52,reach:.96,crossing:.27,beats:2,head:.12,limbs:.54,crouch:.055,bank:.37,trail:.25},unfurl:{seconds:2.48,stride:.12,sway:.74,reach:.88,crossing:.32,beats:2,head:.21,limbs:.65,crouch:.11,bank:-.47,trail:.27},roll:{seconds:2.53,stride:.071,sway:-.27,reach:.93,crossing:.3,beats:2,head:.23,limbs:.7,crouch:.12,bank:.62,trail:.25},glide:{seconds:2.45,stride:.19,sway:.35,reach:.96,crossing:.27,beats:3,head:.2,limbs:.89,crouch:.075,bank:.41,trail:.52},root:{seconds:2.57,stride:.047,sway:-.28,reach:.83,crossing:.33,beats:2,head:.35,limbs:.67,crouch:.32,bank:-.13,trail:.045},veil:{seconds:2.47,stride:.065,sway:.61,reach:.89,crossing:.29,beats:2,head:.19,limbs:.81,crouch:.14,bank:.59,trail:.33},stomp:{seconds:2.65,stride:.054,sway:-.33,reach:1.15,crossing:.31,beats:2,head:.27,limbs:1.02,crouch:.21,bank:-.21,trail:.1}},$g={ember:{motion:["hop","stomp"],pattern:[3,10],accent:16756305,echo:15092260},tide:{motion:["swim","roll"],pattern:[4,6],accent:10354670,echo:2533090},grove:{motion:["unfurl","root"],pattern:[2,8],accent:13235591,echo:6666342},veil:{motion:["veil","unfurl"],pattern:[9,5],accent:14263807,echo:8802805},bastion:{motion:["roll","stomp"],pattern:[1,6],accent:14084607,echo:7314372},lumen:{motion:["glide","hop"],pattern:[7,3],accent:16770705,echo:16360503}};function em(i){let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return()=>(e=Math.imul(e^e>>>15,2246822507)>>>0,e=Math.imul(e^e>>>13,3266489909)>>>0,((e^=e>>>16)>>>0)/4294967296)}for(let[i,e]of Object.entries(globalThis.Animyth?.cards??{})){let t=$g[e.faction];if(Oi[i]||!t)continue;let a=em(i),n=e.cost>=4?1:0,r=t.motion[n],s=Zg[r],o=(l,h=.14)=>+(l*(1+(a()*2-1)*h)).toFixed(3),c=a()<.5?-1:1;Oi[i]={auto:!0,motion:r,pattern:t.pattern[n],beats:s.beats,seconds:+(s.seconds+(n?.08:-.06)+(a()-.5)*.1).toFixed(2),stride:o(s.stride),sway:o(Math.abs(s.sway))*c,reach:o(s.reach,.07),crossing:o(s.crossing,.06),head:o(s.head),limbs:o(s.limbs),crouch:o(s.crouch),bank:o(Math.abs(s.bank))*c,trail:o(s.trail),accent:t.accent,echo:t.echo}}function Mh(i,e,t){let a=e*Math.PI,n=Math.sin(a),r=Math.sin(Math.min(1,e*1.65)*Math.PI),s=Math.sin(a*i.beats)*n,o=r*i.crouch,c=n*i.limbs;return{fold:o,open:c,rhythm:s,turn:i.bank*t*r,head:r*i.head}}var Ao=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let a=this.workersResolve[e];if(a&&a(t),this.queue.length){let{resolve:n,msg:r,transfer:s}=this.queue.shift();this.workersResolve[e]=n,this.workers[e].postMessage(r,s)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(a=>{let n=this._getIdleWorker();n!==-1?(this._initWorker(n),this.workerStatus|=1<<n,this.workersResolve[n]=a,this.workers[n].postMessage(e,t)):this.queue.push({resolve:a,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var Ih=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},Qn=class{constructor(e,t,a,n){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,a),this._littleEndian=n,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t){t===void 0&&(t=0);let a=this._offset,n=0;for(;this._dataView.getUint8(this._offset)!==t&&n<e;)n++,this._offset++;return n<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+a,n)}},l0=new Uint8Array([0]),Ft=[171,75,84,88,32,50,48,187,13,10,26,10];function Ku(i){return new TextDecoder().decode(i)}function Wu(i){let e=new Uint8Array(i.buffer,i.byteOffset,Ft.length);if(e[0]!==Ft[0]||e[1]!==Ft[1]||e[2]!==Ft[2]||e[3]!==Ft[3]||e[4]!==Ft[4]||e[5]!==Ft[5]||e[6]!==Ft[6]||e[7]!==Ft[7]||e[8]!==Ft[8]||e[9]!==Ft[9]||e[10]!==Ft[10]||e[11]!==Ft[11])throw new Error("Missing KTX 2.0 identifier.");let t=new Ih,a=17*Uint32Array.BYTES_PER_ELEMENT,n=new Qn(i,Ft.length,a,!0);t.vkFormat=n._nextUint32(),t.typeSize=n._nextUint32(),t.pixelWidth=n._nextUint32(),t.pixelHeight=n._nextUint32(),t.pixelDepth=n._nextUint32(),t.layerCount=n._nextUint32(),t.faceCount=n._nextUint32();let r=n._nextUint32();t.supercompressionScheme=n._nextUint32();let s=n._nextUint32(),o=n._nextUint32(),c=n._nextUint32(),l=n._nextUint32(),h=n._nextUint64(),d=n._nextUint64(),u=new Qn(i,Ft.length+a,3*r*8,!0);for(let W=0;W<r;W++)t.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});let p=new Qn(i,s,o,!0),A={vendorId:p._skip(4)._nextUint16(),descriptorType:p._nextUint16(),versionNumber:p._nextUint16(),descriptorBlockSize:p._nextUint16(),colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},v=(A.descriptorBlockSize/4-6)/4;for(let W=0;W<v;W++){let q={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&q.channelType?(q.sampleLower=p._nextInt32(),q.sampleUpper=p._nextInt32()):(q.sampleLower=p._nextUint32(),q.sampleUpper=p._nextUint32()),A.samples[W]=q}t.dataFormatDescriptor.length=0,t.dataFormatDescriptor.push(A);let f=new Qn(i,c,l,!0);for(;f._offset<l;){let W=f._nextUint32(),q=f._scan(W),re=Ku(q);if(t.keyValue[re]=f._nextUint8Array(W-q.byteLength-1),re.match(/^ktx/i)){let ne=Ku(t.keyValue[re]);t.keyValue[re]=ne.substring(0,ne.lastIndexOf("\0"))}f._skip(W%4?4-W%4:0)}if(d<=0)return t;let b=new Qn(i,h,d,!0),g=b._nextUint16(),y=b._nextUint16(),m=b._nextUint32(),_=b._nextUint32(),x=b._nextUint32(),E=b._nextUint32(),M=[];for(let W=0;W<r;W++)M.push({imageFlags:b._nextUint32(),rgbSliceByteOffset:b._nextUint32(),rgbSliceByteLength:b._nextUint32(),alphaSliceByteOffset:b._nextUint32(),alphaSliceByteLength:b._nextUint32()});let I=h+b._offset,R=I+m,N=R+_,k=N+x,F=new Uint8Array(i.buffer,i.byteOffset+I,m),L=new Uint8Array(i.buffer,i.byteOffset+R,_),K=new Uint8Array(i.buffer,i.byteOffset+N,x),V=new Uint8Array(i.buffer,i.byteOffset+k,E);return t.globalData={endpointCount:g,selectorCount:y,imageDescs:M,endpointsData:F,selectorsData:L,tablesData:K,extendedData:V},t}var wh,Qa,Sh,Ch={env:{emscripten_notify_memory_growth:function(i){Sh=new Uint8Array(Qa.exports.memory.buffer)}}},fo=class{init(){return wh||(wh=typeof fetch<"u"?fetch("data:application/wasm;base64,"+qu).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Ch)).then(this._init):WebAssembly.instantiate(Buffer.from(qu,"base64"),Ch).then(this._init),wh)}_init(e){Qa=e.instance,Ch.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!Qa)throw new Error("ZSTDDecoder: Await .init() before decoding.");let a=e.byteLength,n=Qa.exports.malloc(a);Sh.set(e,n),t=t||Number(Qa.exports.ZSTD_findDecompressedSize(n,a));let r=Qa.exports.malloc(t),s=Qa.exports.ZSTD_decompress(r,t,n,a),o=Sh.slice(r,r+s);return Qa.exports.free(n),Qa.exports.free(r),o}},qu="AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ";var Xu="display-p3",Ju="display-p3-linear";var Th=new WeakMap,Bh=0,Rh,ln=class i extends fa{constructor(e){super(e),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Ao,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return this.workerConfig={astcSupported:await e.hasFeatureAsync("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:await e.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await e.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await e.hasFeatureAsync("texture-compression-bc"),bptcSupported:await e.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await e.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:e.hasFeature("texture-compression-etc1"),etc2Supported:e.hasFeature("texture-compression-etc2"),dxtSupported:e.hasFeature("texture-compression-bc"),bptcSupported:e.hasFeature("texture-compression-bptc"),pvrtcSupported:e.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:e.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:e.extensions.has("WEBGL_compressed_texture_astc")&&e.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:e.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:e.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:e.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:e.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:e.extensions.has("WEBGL_compressed_texture_pvrtc")||e.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let e=new Ua(this.manager);e.setPath(this.transcoderPath),e.setWithCredentials(this.withCredentials);let t=e.loadAsync("basis_transcoder.js"),a=new Ua(this.manager);a.setPath(this.transcoderPath),a.setResponseType("arraybuffer"),a.setWithCredentials(this.withCredentials);let n=a.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([t,n]).then(([r,s])=>{let o=i.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(i.EngineFormat),"let _EngineType = "+JSON.stringify(i.EngineType),"let _TranscoderFormat = "+JSON.stringify(i.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(i.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=s,this.workerPool.setWorkerCreator(()=>{let l=new Worker(this.workerSourceURL),h=this.transcoderBinary.slice(0);return l.postMessage({type:"init",config:this.workerConfig,transcoderBinary:h},[h]),l})}),Bh>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Bh++}return this.transcoderPending}load(e,t,a,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new Ua(this.manager);r.setResponseType("arraybuffer"),r.setWithCredentials(this.withCredentials),r.load(e,s=>{this.parse(s,t,n)},a,n)}parse(e,t,a){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Th.has(e))return Th.get(e).promise.then(t).catch(a);this._createTexture(e).then(n=>t?t(n):null).catch(a)}_createTextureFrom(e,t){let{type:a,error:n,data:{faces:r,width:s,height:o,format:c,type:l,dfdFlags:h}}=e;if(a==="error")return Promise.reject(n);let d;if(t.faceCount===6)d=new Os(r,c,l);else{let u=r[0].mipmaps;d=t.layerCount>1?new Fs(u,s,o,t.layerCount,c,l):new Rn(u,s,o,c,l)}return d.minFilter=r[0].mipmaps.length===1?Nt:Aa,d.magFilter=Nt,d.generateMipmaps=!1,d.needsUpdate=!0,d.colorSpace=pp(t),d.premultiplyAlpha=!!(h&1),d}async _createTexture(e,t={}){let a=Wu(new Uint8Array(e)),n=a.vkFormat===1000066e3&&a.dataFormatDescriptor[0].colorModel===167;if(!(a.vkFormat===0||n&&!this.workerConfig.astcHDRSupported))return cm(a);let s=t,o=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:e,taskConfig:s},[e])).then(c=>this._createTextureFrom(c.data,a));return Th.set(e,{promise:o}),o}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Bh--,this}};ln.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};ln.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};ln.EngineFormat={RGBAFormat:Et,RGBA_ASTC_4x4_Format:mi,RGB_BPTC_UNSIGNED_Format:Ar,RGBA_BPTC_Format:hi,RGBA_ETC2_EAC_Format:pr,RGBA_PVRTC_4BPPV1_Format:hr,RGBA_S3TC_DXT5_Format:li,RGB_ETC1_Format:dr,RGB_ETC2_Format:ur,RGB_PVRTC_4BPPV1_Format:lr,RGBA_S3TC_DXT1_Format:ci};ln.EngineType={UnsignedByteType:Mt,HalfFloatType:ta,FloatType:Ct};ln.BasisWorker=function(){let i,e,t,a=_EngineFormat,n=_EngineType,r=_TranscoderFormat,s=_BasisFormat;self.addEventListener("message",function(A){let v=A.data;switch(v.type){case"init":i=v.config,o(v.transcoderBinary);break;case"transcode":e.then(()=>{try{let{faces:f,buffers:b,width:g,height:y,hasAlpha:m,format:_,type:x,dfdFlags:E}=c(v.buffer);self.postMessage({type:"transcode",id:v.id,data:{faces:f,width:g,height:y,hasAlpha:m,format:_,type:x,dfdFlags:E}},b)}catch(f){console.error(f),self.postMessage({type:"error",id:v.id,error:f.message})}});break}});function o(A){e=new Promise(v=>{t={wasmBinary:A,onRuntimeInitialized:v},BASIS(t)}).then(()=>{t.initializeBasis(),t.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(A){let v=new t.KTX2File(new Uint8Array(A));function f(){v.close(),v.delete()}if(!v.isValid())throw f(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let b;if(v.isUASTC())b=s.UASTC;else if(v.isETC1S())b=s.ETC1S;else if(v.isHDR())b=s.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let g=v.getWidth(),y=v.getHeight(),m=v.getLayers()||1,_=v.getLevels(),x=v.getFaces(),E=v.getHasAlpha(),M=v.getDFDFlags(),{transcoderFormat:I,engineFormat:R,engineType:N}=d(b,g,y,E);if(!g||!y||!_)throw f(),new Error("THREE.KTX2Loader:	Invalid texture");if(!v.startTranscoding())throw f(),new Error("THREE.KTX2Loader: .startTranscoding failed");let k=[],F=[];for(let L=0;L<x;L++){let K=[];for(let V=0;V<_;V++){let W=[],q,re;for(let Z=0;Z<m;Z++){let $=v.getImageLevelInfo(V,Z,L);L===0&&V===0&&Z===0&&($.origWidth%4!==0||$.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),_>1?(q=$.origWidth,re=$.origHeight):(q=$.width,re=$.height);let ie=new Uint8Array(v.getImageTranscodedSizeInBytes(V,Z,0,I)),se=v.transcodeImage(ie,V,Z,L,I,0,-1,-1);if(N===n.HalfFloatType&&(ie=new Uint16Array(ie.buffer,ie.byteOffset,ie.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!se)throw f(),new Error("THREE.KTX2Loader: .transcodeImage failed.");W.push(ie)}let ne=p(W);K.push({data:ne,width:q,height:re}),F.push(ne.buffer)}k.push({mipmaps:K,width:g,height:y,format:R,type:N})}return f(),{faces:k,buffers:F,width:g,height:y,hasAlpha:E,dfdFlags:M,format:R,type:N}}let l=[{if:"astcSupported",basisFormat:[s.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[a.RGBA_ASTC_4x4_Format,a.RGBA_ASTC_4x4_Format],engineType:[n.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[s.ETC1S,s.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[a.RGBA_BPTC_Format,a.RGBA_BPTC_Format],engineType:[n.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[s.ETC1S,s.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[a.RGBA_S3TC_DXT1_Format,a.RGBA_S3TC_DXT5_Format],engineType:[n.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[s.ETC1S,s.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[a.RGB_ETC2_Format,a.RGBA_ETC2_EAC_Format],engineType:[n.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[s.ETC1S,s.UASTC],transcoderFormat:[r.ETC1],engineFormat:[a.RGB_ETC1_Format],engineType:[n.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[s.ETC1S,s.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[a.RGB_PVRTC_4BPPV1_Format,a.RGBA_PVRTC_4BPPV1_Format],engineType:[n.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[s.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[a.RGB_BPTC_UNSIGNED_Format],engineType:[n.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[s.ETC1S,s.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[a.RGBAFormat,a.RGBAFormat],engineType:[n.UnsignedByteType,n.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[s.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[a.RGBAFormat],engineType:[n.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],h={[s.ETC1S]:l.filter(A=>A.basisFormat.includes(s.ETC1S)).sort((A,v)=>A.priorityUASTC-v.priorityUASTC),[s.UASTC]:l.filter(A=>A.basisFormat.includes(s.UASTC)).sort((A,v)=>A.priorityUASTC-v.priorityUASTC),[s.UASTC_HDR]:l.filter(A=>A.basisFormat.includes(s.UASTC_HDR)).sort((A,v)=>A.priorityHDR-v.priorityHDR)};function d(A,v,f,b){let g=h[A];for(let y=0;y<g.length;y++){let m=g[y];if(m.if&&!i[m.if]||!m.basisFormat.includes(A)||b&&m.transcoderFormat.length<2||m.needsPowerOfTwo&&!(u(v)&&u(f)))continue;let _=m.transcoderFormat[b?1:0],x=m.engineFormat[b?1:0],E=m.engineType[0];return{transcoderFormat:_,engineFormat:x,engineType:E}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function u(A){return A<=2?!0:(A&A-1)===0&&A!==0}function p(A){if(A.length===1)return A[0];let v=0;for(let g=0;g<A.length;g++){let y=A[g];v+=y.byteLength}let f=new Uint8Array(v),b=0;for(let g=0;g<A.length;g++){let y=A[g];f.set(y,b),b+=y.byteLength}return f}};var om=new Set([Et,on,Fa]),Nh={109:Et,97:Et,37:Et,43:Et,103:on,83:on,16:on,22:on,100:Fa,76:Fa,15:Fa,9:Fa,1000066e3:mi,166:bi,165:bi},kh={109:Ct,97:ta,37:Mt,43:Mt,103:Ct,83:ta,16:Mt,22:Mt,100:Ct,76:ta,15:Mt,9:Mt,1000066e3:ta,166:Mt,165:Mt};async function cm(i){let{vkFormat:e}=i;if(Nh[e]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let t;i.supercompressionScheme===2&&(Rh||(Rh=new Promise(async r=>{let s=new fo;await s.init(),r(s)})),t=await Rh);let a=[];for(let r=0;r<i.levels.length;r++){let s=Math.max(1,i.pixelWidth>>r),o=Math.max(1,i.pixelHeight>>r),c=i.pixelDepth?Math.max(1,i.pixelDepth>>r):0,l=i.levels[r],h;if(i.supercompressionScheme===0)h=l.levelData;else if(i.supercompressionScheme===2)h=t.decode(l.levelData,l.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let d;kh[e]===Ct?d=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):kh[e]===ta?d=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):d=h,a.push({data:d,width:s,height:o,depth:c})}let n;if(om.has(Nh[e]))n=i.pixelDepth===0?new Ti(a[0].data,i.pixelWidth,i.pixelHeight):new gr(a[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");n=new Rn(a,i.pixelWidth,i.pixelHeight)}return n.mipmaps=a,n.type=kh[e],n.format=Nh[e],n.colorSpace=pp(i),n.needsUpdate=!0,Promise.resolve(n)}function pp(i){let e=i.dataFormatDescriptor[0];return e.colorPrimaries===1?e.transferFunction===2?ht:It:e.colorPrimaries===10?e.transferFunction===2?Xu:Ju:e.colorPrimaries===0?Ra:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${e.colorPrimaries}"`),Ra)}var lm={ondeel:-Math.PI/2,stellit:-Math.PI/2,skimmit:Math.PI/2,revling:Math.PI/2,solette:Math.PI/2};function Ap(i,e,t){let a=lm[i];if(!a||e.userData.turned)return e;let n=new t;n.name="facing-turn",n.rotation.y=a;for(let r of[...e.children])n.add(r);return e.add(n),e.userData.turned=!0,e.updateMatrixWorld(!0),e}var Qi=new Map,Pi=new Map,fp=new ro().setMeshoptDecoder(Du),hm=i=>Qi.has(i)||bo.has(i),dm=!1;var gp=(i,e=!0)=>{let t=n=>window.Animyth?.portal?.asset?.(n)??n,a=()=>fp.loadAsync(t(i));return dm&&e?fp.loadAsync(t(i.replace(".glb?v=",".k1.glb?v=k1-"))).catch(a):a()},ga={askefroe:{yaw:-Math.PI/2,attack:{contact:.625,end:1.7},hit:[0,1.29],hitWeight:.55,wake:[1.5,3.9],wakeWeight:.45,fall:[0,1.5],fallWeight:.5}};for(let i of["brazik","pipple","pebblo","agerly"])ga[i]={...ga.askefroe};for(let i of["rillik","glintfin"])ga[i]={...ga.askefroe};for(let i of["mossum","tuffel"])ga[i]={...ga.askefroe};for(let i of["calderon","yggrum","astralon"])ga[i]={...ga.askefroe};for(let i of["coalossus","mirrow","colossum"])ga[i]={...ga.askefroe};var bo=new Map,mp=new Set(["rillik","plumm","brontik","skifer","agerly","cindervale","glintfin","gearling","budlow","veilet","umbrette"]),um=(()=>{try{return new URLSearchParams(location.search).get("rig")??localStorage.getItem("animyth.rig")??"full"}catch{return"full"}})()!=="classic",yp=Object.freeze({askefroe:1.34,brazik:1.3,pipple:1.36,pebblo:1.10001,agerly:1.59,rillik:1.43,glintfin:1.35,mossum:1.38,tuffel:1.52,coalossus:1.45,mirrow:1.45,colossum:1.45});async function pm(i,e){if(!e&&um&&yp[i]){let n=await gp("assets/"+i+"-full.glb?v="+(mp.has(i)?"full-7":"full-6")).catch(()=>null);if(n?.animations.some(r=>r.name==="idle")&&n.animations.some(r=>r.name==="attack"))return uo(n.scene),bo.set(i,n),po(n.scene,!0);n&&Vu(n.scene)}let t=Object.hasOwn(Dr,i),{scene:a}=await gp("assets/"+i+"-tripo.glb?v="+(t?"home-1":i==="leviarch"?"leviarch-tide-1":i==="kazrith"?"roster-10":mp.has(i)?"roster-11":"roster-9"),!t);if(t)return Qi.set(i,uo(Qu(i,a))),po(Qi.get(i),!0);if(Ap(i,a,je),!a.userData.bones&&!(i==="leviarch"&&a.getObjectByName("tripoTail_1")?.isBone)&&(!a.getObjectByName("head")?.isBone||!a.getObjectByName("fore_L")?.isBone))throw new Error("Missing combat joints: "+i);return Qi.set(i,uo(a)),po(a,!0)}function vp(i){return Object.hasOwn(Pa,i)&&(!Object.hasOwn(Dr,i)||!!globalThis.AnimythHomeAssets?.[i]?.model)}function _p(i,e=!1){return!vp(i)||(e?Qi.has(i):hm(i))?Promise.resolve():Pi.has(i)?e?Pi.get(i).then(()=>_p(i,!0)):Pi.get(i):(Pi.set(i,pm(i,e).finally(()=>Pi.delete(i))),Pi.get(i))}function xp(i,{classic:e=!1}={}){return Promise.all(i.filter(vp).map(t=>_p(t,e)))}var Am=[{mid:[.4479,.5142,.0133],inner:[.4508,.5074,-.0049],outer:[.4393,.5195,.029],lid:[.4518,.5264,.0138],tall:.0118},{mid:[.4194,.515,-.0757],inner:[.4323,.509,-.0635],outer:[.4057,.5189,-.0811],lid:[.4208,.5241,-.0774],tall:.0105}],fm=({mid:i,inner:e,outer:t,lid:a,tall:n})=>{let r=(v,f)=>v.map((b,g)=>b-f[g]),s=(v,f)=>v.reduce((b,g,y)=>b+g*f[y],0),o=v=>v.map(f=>f/Math.hypot(...v)),c=(v,f)=>[v[1]*f[2]-v[2]*f[1],v[2]*f[0]-v[0]*f[2],v[0]*f[1]-v[1]*f[0]],l=o(r(t,e)),h=Math.hypot(...r(t,e))/2,d=r(a,i),u=o(d.map((v,f)=>v-l[f]*s(d,l))),p=c(l,u),A=v=>"vec3("+v.map(f=>f.toFixed(5)).join(",")+")";return`{
vec3 fromEye = vBindStone-${A(i)};
vec2 eye = vec2(dot(fromEye,${A(l)})/${h.toFixed(5)},dot(fromEye,${A(u)})/${n.toFixed(5)});
float onEye = 1.0-smoothstep(.014,.024,abs(dot(fromEye,${A(p)})));
float almond = length(vec2(eye.x,eye.y*(1.0+.75*eye.x*eye.x)));
float open = (1.0-smoothstep(.86,1.0,almond))*onEye;
float socket = (1.0-smoothstep(.95,1.75,almond))*onEye;
vec2 round = vec2(eye.x*${(h/n).toFixed(4)},eye.y);
float ring = length(round);
float slit = 1.0-smoothstep(.72,1.0,length(round/vec2(.17+.05*animythHeat,.86)));
float spokes = sin(atan(round.y,round.x)*26.0+sin(ring*13.0)*.8);
vec3 fire = mix(vec3(1.,.66,.10),vec3(.96,.30,.02),smoothstep(.16,.70,ring));
fire = mix(fire,vec3(.26,.03,.004),smoothstep(.66,1.08,ring))*(.9+.1*spokes);
vec3 eyeColor = mix(fire,vec3(.006,.003,.002),slit);
eyeColor *= mix(.3,1.,smoothstep(1.,.72,almond))*mix(.62,1.,smoothstep(1.05,.2,eye.y));
float glint = (1.0-smoothstep(.09,.24,length(round-vec2(-.36,.40))))+.4*(1.0-smoothstep(.04,.13,length(round-vec2(.36,-.38))));
diffuseColor.rgb = mix(diffuseColor.rgb*mix(1.,.2,socket),eyeColor,open);
ember *= 1.0-socket;
iris = max(iris,open);
eyeGlow += (eyeColor*(.34+.6*animythHeat)*(1.0-slit)+vec3(1.,.95,.84)*glint*1.5)*open;
}
`};function Ep(i,e,t,a){if(i.map&&(i.map.anisotropy=Fi?4:16),i.normalMap&&i.normalScale.set(.82,.82),i.roughness=.86,i.metalness=.08,Pa[e].profile&&e!=="kazrith"){let n=globalThis.Animyth?.cards?.[e],r=n?.faction==="bastion"||/armour|bronze|brass|copper|metal|iron/i.test(n?.look??""),s=n?.faction==="tide"||n?.archetype==="serpent"||["revling","bulo","vexara"].includes(e),o=/fox|pup|cat|mouse|kitten|lynx|rabbit|bear|fur|lion|wolf|otter|moth/i.test(n?.look??"");i.roughness=r?.59:s?.48:o?.88:.73,i.metalness=r?.3:s?.12:o?.01:.045,i.onBeforeCompile=c=>{c.uniforms.animythHeat=t,c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float animythHeat;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          vec3 dye = diffuseColor.rgb;
          float bright = max(max(dye.r,dye.g),dye.b);
          float accent = smoothstep(.13,.5,bright-min(min(dye.r,dye.g),dye.b));
          float gloss = accent*smoothstep(.15,.55,bright);
          roughnessFactor = mix(max(.28,roughnessFactor),.26,gloss*.66);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          totalEmissiveRadiance += dye * (gloss * (.025 + .13 * animythHeat));`)},i.customProgramCacheKey=()=>"animyth-tripo-pigment",e==="agerly"&&i.color.set(10926188),i.emissive.set(Pa[e].hue),i.emissiveIntensity=.015;return}i.onBeforeCompile=n=>{n.uniforms.animythHeat=t,n.uniforms.animythBreath=a,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBindStone;
uniform float animythBreath;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBindStone = position;
${e==="ombi"||e==="tuffel"?`
vec3 ribs = position - ${e==="ombi"?"vec3(0.,.70,-.06)":"vec3(0.,.83,-.12)"};
float ribVolume = 1.0-smoothstep(.22,1.0,length(ribs / vec3(.63,.42,.71)));
transformed += vec3(ribs.x*.095, .035 + ribs.y*.063, ribs.z*.057) * ribVolume * animythBreath;
`:""}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float animythHeat;
varying vec3 vBindStone;`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 pigments = diffuseColor.rgb;
float warmMineral = smoothstep(.047,.235,pigments.r - max(pigments.g,pigments.b));
float ember = 0.0;
float iris = 0.0;
vec3 eyeGlow = vec3(0.0);
${e==="ombi"?`
float crown = smoothstep(1.09,1.66,vBindStone.y)*smoothstep(.20,.64,vBindStone.z);
float wick = smoothstep(.72,1.14,vBindStone.y)*(1.0-smoothstep(-1.43,-1.03,vBindStone.z));
ember = warmMineral*(.12 + max(crown,wick)*.94);
float nearEye = step(-.28,vBindStone.x);
vec2 eyeCenter = mix(vec2(-.458,.78),vec2(-.039,.739),nearEye);
vec2 eyeWidth = mix(vec2(.060,.062),vec2(.090,.076),nearEye);
vec2 eye = (vBindStone.xy-eyeCenter)/eyeWidth;
eye.y -= eye.x*mix(-.25,.25,nearEye);
float eyeRadius = length(eye);
float visibleEye = smoothstep(mix(.92,1.102,nearEye),mix(.986,1.146,nearEye),vBindStone.z);
iris = (1.0-smoothstep(.70,1.02,eyeRadius))*visibleEye;
float irisSpokes = sin(atan(eye.y,eye.x)*30.0 + .6*sin(eyeRadius*17.0));
float pupil = 1.0-smoothstep(.36,.51,length((eye-vec2(.14,.11))*vec2(1.04,.83)));
float amber = exp(-pow((eyeRadius-.69)*3.1,2.0))*(.61+irisSpokes*.20)*(.75-eye.y*.23);
float glint = 1.0-smoothstep(.045,.15,length(eye-vec2(.33,.51)));
float bounce = 1.0-smoothstep(.066,.14,length(eye-vec2(-.26,-.44)));
vec3 eyeColor = mix(vec3(.075,.014,.006)+vec3(.90,.37,.038)*amber,vec3(.006,.003,.002),pupil);
eyeGlow = (eyeColor*.24+vec3(1.,.79,.49)*(glint*.78+bounce*.12))*iris;
float muzzle = (1.0-smoothstep(.0,.28,distance(vBindStone.xy,vec2(-.20,.62))))*smoothstep(.91,1.13,vBindStone.z);
vec3 stone = pigments*mix(vec3(.39,.36,.33),vec3(.88,.56,.37),warmMineral);
stone = mix(stone,pigments*vec3(.73,.59,.48),muzzle*.72);
diffuseColor.rgb = mix(stone,eyeColor,iris*.88);
`:e==="kazrith"?`
float flame = smoothstep(.08,.27,pigments.r-pigments.g);
diffuseColor.rgb = pigments*mix(vec3(.43,.39,.39),vec3(.95,.55,.31),flame);
ember = flame*.78;
${Am.map(fm).join("")}
`:e==="skifer"||e==="mossum"?`
float green = smoothstep(.015,.14,pigments.g-pigments.b);
vec3 coolTint = ${e==="skifer"?"vec3(.72,.79,.86)":"vec3(.92,.92,.75)"};
vec3 leafTint = ${e==="skifer"?"vec3(.75,.91,.42)":"vec3(.91,1.14,.42)"};
diffuseColor.rgb = pigments*mix(coolTint,leafTint,green);
ember = warmMineral*smoothstep(.30,.66,vBindStone.z)*smoothstep(.57,.84,vBindStone.y)*.18;
`:`
float lichen = smoothstep(.003,.084,pigments.g-pigments.b);
diffuseColor.rgb = pigments*mix(vec3(.56,.64,.78),vec3(.74,.87,.42),lichen);
float chestAndEyes = smoothstep(.26,.64,vBindStone.z)*smoothstep(.43,1.24,vBindStone.y);
ember = warmMineral*chestAndEyes*.62;
`}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor,.24,iris);
`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += eyeGlow+vec3(1.,.251,.024)*ember*(.46 + animythHeat*.48);
`)},i.customProgramCacheKey=()=>"animyth-tripo-finish-"+e}var Ga=(i,e,t)=>{let a=Math.min(1,Math.abs(i-e)/t);return(1-a*a)**2};function Uh(i,e,t){if(e!=="cheer")return 0;let a=Math.max(0,Math.sin(Math.PI*t))**.6;return na[i]?a*.52+ho(na[i],t).arms*.48:a}var go=i=>Math.min(1,Math.max(0,i)),mo=i=>{let e=go(i);return e*e*(3-2*e)},Fh=i=>mo(i/.28)*(1-mo((i-.44)/.07)),hn=i=>{let e=go((i-.47)/.11);return e*e*(3-2*e)*(1+.28*Math.sin(go((i-.58)/.1)*Math.PI))*(1-mo((i-.68)/.26))},gm=i=>e=>{if(e<=i[0][0])return i[0][1]*(i[0][0]?e/i[0][0]:1);for(let t=1;t<i.length;t++)if(e<=i[t][0]){let[a,n]=i[t-1],[r,s,o]=i[t],c=(e-a)/(r-a);return n+(s-n)*(o==="s"?c*c*c:c*c*(3-2*c))}return i.at(-1)[1]*(1-go((e-i.at(-1)[0])/Math.max(.001,1-i.at(-1)[0])))},mm=["y","bx","by","hx","hy","fa","fb","fs","hd","ty","tx","mn","run","shake"],kt=i=>Object.fromEntries(mm.map(e=>[e,i[e]?gm(i[e]):null])),Lh={y:[[.3,-.05],[.5,-.06],[.59,.02,"s"],[.72,0]],bx:[[.3,-.06],[.5,-.08],[.59,.22,"s"],[.66,.14],[.86,0]],by:[[.3,.32],[.5,.36],[.59,-.42,"s"],[.68,-.3],[.9,0]],hx:[[.3,-.08],[.59,.12,"s"],[.82,0]],hy:[[.3,-.2],[.59,.2,"s"],[.86,0]],fa:[[.3,.62],[.5,.7],[.59,-1,"s"],[.64,-.85],[.8,-.1]],fb:[[.3,-.25],[.59,.35,"s"],[.86,0]],hd:[[.3,-.14],[.59,.2,"s"],[.86,0]],ty:[[.3,-.2],[.59,.4,"s"],[.9,0]]},Fr={core:kt(Lh),jab:kt(Lh),"jab+":kt({...Lh,by:[[.3,.3],[.42,-.32,"s"],[.5,-.1],[.59,.42,"s"],[.7,.3],[.9,0]],fa:[[.2,.5],[.33,.62],[.42,-.9,"s"],[.48,-.2],[.59,.35],[.85,0]],fb:[[.33,-.2],[.42,.3],[.5,.66],[.59,-1,"s"],[.66,-.8],[.86,0]]}),dash:kt({y:[[.3,-.08],[.46,-.1],[.59,-.02],[.8,0]],bx:[[.3,.1],[.46,.3],[.59,.12,"s"],[.7,.2],[.9,0]],by:[[.3,.25],[.5,.3],[.59,-.55,"s"],[.7,-.4],[.92,0]],hx:[[.46,-.2],[.59,.05],[.9,0]],fa:[[.5,.5],[.59,-.9,"s"],[.7,-.5],[.9,0]],fb:[[.5,.3],[.59,-.6,"s"],[.9,0]],fs:[[.5,.35],[.59,-.15,"s"],[.86,0]],hd:[[.3,-.2],[.59,.25,"s"],[.86,0]],ty:[[.46,-.3],[.59,.5,"s"],[.9,0]],run:[[.44,0],[.48,1],[.55,1],[.59,0]]}),ram:kt({y:[[.2,-.06],[.34,-.13],[.5,-.09],[.59,-.02],[.66,.03],[.86,0]],bx:[[.2,-.12],[.34,-.26],[.44,-.1],[.59,.38,"s"],[.64,.26],[.72,-.1],[.9,0]],hx:[[.34,.3],[.5,.34],[.59,-.2,"s"],[.72,.15],[.9,0]],fa:[[.5,.2],[.59,-.4,"s"],[.8,0]],fb:[[.5,.2],[.59,-.4,"s"],[.8,0]],hd:[[.34,-.3],[.59,.42,"s"],[.8,0]],tx:[[.34,.3],[.59,-.2],[.9,0]],run:[[.36,0],[.42,1],[.55,1],[.59,0]]}),pounce:kt({y:[[.15,-.05],[.32,-.15],[.44,-.16],[.5,.04],[.59,-.06,"s"],[.7,-.1],[.9,0]],bx:[[.32,-.3],[.44,-.34],[.52,-.42],[.59,.32,"s"],[.66,.2],[.9,0]],hx:[[.32,.2],[.52,.3],[.59,-.25,"s"],[.9,0]],fa:[[.32,.3],[.44,.35],[.52,-1],[.59,-.35,"s"],[.66,.1],[.9,0]],fb:[[.32,.26],[.44,.3],[.52,-.9],[.59,-.3,"s"],[.66,.1],[.9,0]],fs:[[.52,.3],[.59,-.1,"s"],[.9,0]],hd:[[.32,-.45],[.44,-.5],[.52,.7],[.59,.2],[.9,0]],tx:[[.32,-.3],[.52,.4],[.9,0]]}),slam:kt({y:[[.3,.08],[.48,.12],[.59,-.14,"s"],[.68,-.1],[.9,0]],bx:[[.3,-.26],[.48,-.34],[.59,.3,"s"],[.68,.22],[.9,0]],hx:[[.3,-.25],[.59,.3,"s"],[.9,0]],fa:[[.3,-1],[.48,-1.25],[.59,.5,"s"],[.68,.35],[.9,0]],fb:[[.3,-1],[.48,-1.25],[.59,.5,"s"],[.68,.35],[.9,0]],fs:[[.3,.5],[.48,.7],[.59,-.3,"s"],[.9,0]],hd:[[.3,-.1],[.59,.15],[.9,0]],mn:[[.48,.3],[.59,.5],[.9,0]]}),sweep:kt({y:[[.3,-.05],[.59,.02],[.8,0]],bx:[[.3,.05],[.59,.15],[.9,0]],by:[[.3,.6],[.46,.7],[.59,-.5,"s"],[.7,-.3],[.9,0]],hy:[[.3,-.4],[.59,.3],[.9,0]],fa:[[.3,.4],[.59,-.7,"s"],[.9,0]],fs:[[.3,.2],[.5,.7],[.59,.85,"s"],[.75,.3],[.9,0]],ty:[[.3,-.5],[.59,.9,"s"],[.72,.5],[.92,0]],mn:[[.3,.1],[.59,.5],[.9,0]]}),roll:kt({y:[[.3,-.08],[.6,-.08],[.85,0]],hx:[[.3,.5],[.6,.5],[.82,0]],fa:[[.3,.6],[.6,.6],[.85,0]],fb:[[.3,.6],[.6,.6],[.85,0]],hd:[[.3,-.5],[.6,-.5],[.85,0]],tx:[[.3,.4],[.6,.4],[.85,0]]}),blink:kt({y:[[.2,-.1],[.3,-.14],[.46,-.05],[.59,.02],[.8,0]],bx:[[.3,.3],[.46,.1],[.59,.2,"s"],[.8,0]],by:[[.46,.5],[.59,-.55,"s"],[.7,-.4],[.84,0]],hx:[[.3,.35],[.46,0],[.59,.1],[.84,0]],fa:[[.3,.3],[.46,.7],[.59,-1,"s"],[.66,-.8],[.82,0]],fs:[[.3,-.2],[.46,.4],[.59,-.2,"s"],[.84,0]],ty:[[.46,-.4],[.59,.6,"s"],[.85,0]]}),dive:kt({y:[[.3,.1],[.44,.14],[.59,-.08,"s"],[.7,0]],bx:[[.3,-.25],[.44,-.3],[.52,.3],[.59,.42,"s"],[.66,.12],[.8,-.1],[.95,0]],hx:[[.44,-.15],[.52,.25],[.59,.1],[.9,0]],fs:[[.3,.7],[.44,.8],[.5,-.55],[.59,-.6],[.64,.7],[.8,.2],[.95,0]],hd:[[.44,.2],[.59,-.6,"s"],[.76,0]],tx:[[.5,-.3],[.59,.2],[.9,0]]}),cast:kt({y:[[.2,.03],[.42,.1],[.5,.12],[.59,-.03,"s"],[.76,-.02],[.95,0]],bx:[[.42,-.22],[.5,-.26],[.59,.3,"s"],[.76,.24],[.95,0]],by:[[.42,.35],[.5,.4],[.59,-.35,"s"],[.76,-.25],[.95,0]],hx:[[.42,-.2],[.59,.15,"s"],[.76,.1],[.95,0]],fa:[[.42,.55],[.5,.7],[.59,-1.05,"s"],[.76,-.9],[.95,0]],fb:[[.42,-.3],[.59,.3,"s"],[.76,.2],[.95,0]],fs:[[.42,.5],[.5,.6],[.59,-.1,"s"],[.76,0]],mn:[[.42,.3],[.59,.5],[.95,0]],ty:[[.5,-.3],[.59,.4,"s"],[.95,0]]}),volley:kt({y:[[.38,.1],[.66,.04],[.95,0]],bx:[[.42,-.15],[.59,.18,"s"],[.8,.14],[.95,0]],by:[[.42,.3],[.59,-.3,"s"],[.624,.3,"s"],[.657,-.35,"s"],[.8,-.2],[.95,0]],fa:[[.42,.6],[.59,-.95,"s"],[.62,-.3],[.657,-.95,"s"],[.8,-.6],[.95,0]],fb:[[.5,.5],[.624,-.95,"s"],[.66,-.3],[.8,0]],fs:[[.42,.5],[.59,.1],[.624,.4],[.657,-.1],[.95,0]],ty:[[.5,-.2],[.657,.4],[.95,0]]}),breath:kt({y:[[.2,.04],[.42,.1],[.5,.12],[.59,.02,"s"],[.85,.02]],bx:[[.42,-.3],[.5,-.36],[.59,.28,"s"],[.85,.24]],hx:[[.42,-.45],[.5,-.5],[.59,.32,"s"],[.85,.26]],fa:[[.42,.3],[.59,-.3,"s"],[.85,-.25]],fb:[[.42,.3],[.59,-.3,"s"],[.85,-.25]],fs:[[.42,.4],[.59,.6,"s"],[.85,.5]],tx:[[.42,.3],[.59,-.2],[.9,0]],mn:[[.42,.4],[.59,.6],[.85,.5]],shake:[[.59,0],[.62,1],[.82,1],[.88,0]]}),erupt:kt({y:[[.2,.03],[.42,.09],[.5,.1],[.59,-.16,"s"],[.8,-.14]],bx:[[.42,-.2],[.5,-.24],[.59,.3,"s"],[.8,.26]],hx:[[.42,-.2],[.59,.35,"s"],[.8,.3]],fa:[[.42,-.9],[.5,-1.05],[.59,.45,"s"],[.8,.4]],fb:[[.42,-.9],[.5,-1.05],[.59,.45,"s"],[.8,.4]],fs:[[.42,.5],[.59,.15,"s"],[.9,0]],mn:[[.42,.3],[.59,.6],[.8,.4]],shake:[[.59,0],[.61,1],[.76,.6],[.82,0]]})},bp={kazrith:[-.132,.045,.05]},bm={kazrith:kt({y:[[.1,-.07],[.2,-.12],[.36,.1],[.5,.16],[.59,-.13,"s"],[.84,-.11],[.96,0]],bx:[[.1,.1],[.2,.16],[.36,-.36],[.5,-.5],[.59,.34,"s"],[.66,.24],[.84,.22],[.96,0]],by:[[.2,.18],[.5,.26],[.59,-.2,"s"],[.72,.08],[.84,-.06],[.96,0]],hx:[[.1,.2],[.2,.3],[.36,-.4],[.5,-.62],[.59,.2,"s"],[.66,.02],[.84,-.02],[.96,0]],hy:[[.36,-.16],[.5,-.2],[.59,.1,"s"],[.7,-.12],[.8,.12],[.96,0]],fa:[[.2,.2],[.36,.75],[.5,.95],[.59,-.7,"s"],[.66,-.5],[.84,-.42],[.96,0]],fb:[[.2,.2],[.36,.6],[.5,.8],[.59,-.55,"s"],[.66,-.4],[.84,-.34],[.96,0]],fs:[[.1,-.2],[.2,-.3],[.36,.8],[.5,1.15],[.59,.5,"s"],[.66,.95],[.84,.8],[.96,0]],hd:[[.2,-.3],[.36,.1],[.5,.2],[.59,-.25,"s"],[.84,-.2],[.96,0]],ty:[[.2,-.3],[.5,-.6],[.59,.9,"s"],[.7,.4],[.8,.6],[.96,0]],tx:[[.36,.35],[.5,.5],[.59,-.3,"s"],[.84,-.2],[.96,0]],shake:[[.59,0],[.62,1],[.82,1],[.88,0]]})},Mp=i=>Math.min(1,i/.1)*Math.exp(-3.4*Math.max(0,i-.1))*(1-mo((i-.7)/.3));function Gn(i,e){let t=i.getObjectByName(e);if(!t)throw new Error("Missing combat joint: "+e);return t}function Ip(i,e){let t=ym(i,e),a=co[i];if(!a)return t;let n=new je,r=new je;return n.add(r),r.add(t.root),{...t,root:n,pose(s){s.action==="attack"&&!s.calm?lo(r.rotation,a,s.progress??0):r.rotation.set(0,0,0),t.pose(s)}}}function ym(i,{classic:e=!1}={}){let t=new Map,a={value:0},n={value:0},s=Oi[i]?new ua(new T(0,0,1),1e3):null;if(bo.has(i)&&!e)return vm(i,a,n,s);let o=xh(Qi.get(i));if(o.traverse(g=>{if(g.isMesh){if(!t.has(g.material)){let y=g.material.clone();Ep(y,i,a,n),s&&(y.clippingPlanes=[s],y.clipShadows=!0),t.set(g.material,y)}g.material=t.get(g.material),g.castShadow=!0,g.receiveShadow=!0}}),o.userData.home)return Gu(i,o,s,a);if(i==="leviarch"&&o.getObjectByName("tripoTail_1"))return Uu(o,t,s);if(o.userData.bones){let g=_m(i,o,a,t);if(g)return{...g,threshold:s};let y=new je;return y.add(o),{root:y,threshold:s,scale:Pa[i]?.scale??1,full:!0,pose(){}}}let c=new je;c.add(o);let l=i==="tuffel",h=Gn(o,"body"),d=Gn(o,"head"),u=["L","R"].map(g=>Gn(o,"fore_"+g)),p=["L","R"].map(g=>Gn(o,"paw_"+g)),A=["L","R"].map(g=>Gn(o,"hind_"+g));if(Pa[i].profile)return Mm(i,c,s,o,h,d,u,A,t,a);let v=i!=="ombi"?[]:Array.from({length:6},(g,y)=>Gn(o,"tail_"+y)),f=d.position.y,b=h.position.y;return i==="skifer"?xm(c,s,h,d,u,p,A,a):i==="mossum"?Em(c,s,h,d,u,A,Gn(o,"mantle"),a):{root:c,threshold:s,scale:l?1.06:1.07,pose({t:g,action:y,progress:m,charged:_,facing:x,recoil:E=0,look:M=0,tilt:I=0}){let R=y==="enter"?Math.sin(Math.PI*m):0,N=y==="attack",k=N?Fh(m):0,F=N?hn(m):0,L=y==="wake"?Ga(m,.57,.53):0,K=y==="hit"?Math.sin(m*Math.PI):E,V=y==="fall"?m:0,W=(g+.62)%(l?4.9:3.8)/(l?4.9:3.8);n.value=g===0?0:Fn.smoothstep(W,0,.39)*(1-Fn.smoothstep(W,.39,.96));let q=n.value,re=m*(l?7.65:9.4),ne=y==="enter"?Ga(m,.33,.24):0;h.position.y=b+R*Math.abs(Math.sin(re))*(l?.053:.092)+k*.09+L*.13-F*(l?.13:-.04)-V*.55,h.rotation.set((l?.108:.04)-k*.13+F*(l?.26:.13)-L*.17-K*.1-V*.15,-x*k*.13+x*F*.16+K*.07,-x*K*.14-V*.91),d.position.y=f+L*.02,d.rotation.set(.013-q*.018-ne*.12+F*.088-L*.19,Math.sin(g*1.12)*.043+x*(F*.1-K*.1)+M,(l?-.091:-.023)+K*.07+k*.046+I),u.forEach((Z,$)=>{let ie=$===0?-1:1,se=R*Math.sin(re+$*Math.PI),ce=$===0?k:k*.52,S=$===0?ne*(l?.48:.69):-ne*.19;Z.rotation.set(($===0?-.232:-.098)-se*.52-S-ce*(l?1.53:.83)+F*(l?.21:-.69)*($===0?1:.35)-L*.27,(l?-.06:-.13)*ie+ie*(F*.1-ce*.13),ie*(.08+k*.19-L*.07)),p[$].rotation.set(se*.31+ce*.34+F*(l?-.17:.4),ie*ce*.08,0),A[$].rotation.set(se*.47+k*.25-F*.22,l?ie*.04:0,ie*(.012+L*.11))}),v.forEach((Z,$)=>{Z.rotation.y=Math.sin(g*3.1-$*.6)*(.062+F*.1)+k*.083,Z.rotation.x=Math.cos(g*2.2-$*.53)*.039+L*.079-F*.066}),a.value=.46+L*1.63+Number(_)*.42+F*.32}}}function vm(i,e,t,a){let n=bo.get(i),r=ga[i],s=xh(n.scene),o=new Map;s.traverse(y=>{if(y.isMesh){if(!o.has(y.material)){let m=y.material.clone();Ep(m,i,e,t),a&&(m.clippingPlanes=[a],m.clipShadows=!0),o.set(y.material,m)}y.material=o.get(y.material),y.castShadow=!0,y.receiveShadow=!0,y.frustumCulled=!1}});let c=new pt().setFromObject(s),l=new je;l.rotation.y=r.yaw??0,l.add(s);let h=yp[i]/(c.max.y-c.min.y);l.scale.setScalar(h);let d=c.getCenter(new T);s.position.set(-d.x,-c.min.y,-d.z);let u=new je,p=new je;p.add(l),u.add(p);let A=new Br(s),v={};for(let y of n.animations){let m=y.clone(),_=m.tracks.find(E=>E.name.endsWith(".position"));if(_)for(let E=0;E<_.values.length;E+=3)_.values[E]=_.values[0],_.values[E+2]=_.values[2];Su.makeClipAdditive(m,0,m,24);let x=A.clipAction(m);x.blendMode=to,x.play(),x.setEffectiveWeight(0),x.paused=!0,v[y.name]={action:x,length:y.duration,weight:0}}v.idle.weight=1;let f=s.getObjectByName("Head")??s.getObjectByName("head"),b=Pa[i].scale??(i==="tuffel"?1.06:1.07),g=0;return{root:u,threshold:a,scale:b,full:!0,pose({t:y,action:m,progress:_=0,charged:x,recoil:E=0,look:M=0,tilt:I=0}){let R=Math.min(.1,Math.max(0,y-g));g=y;let N="idle",k=y%v.idle.length;if(m==="attack"&&v.attack){let{contact:q,end:re}=r.attack,ne=.59;N="attack",k=_<ne?q*(_/ne)**1.35:q+(re-q)*((_-ne)/(1-ne))}else m==="hit"&&v.hit?(N="hit",k=r.hit[0]+(r.hit[1]-r.hit[0])*_):m==="wake"&&v.wake?(N="wake",k=r.wake[0]+(r.wake[1]-r.wake[0])*_):m==="fall"&&v.fall&&(N="fall",k=r.fall[0]+(r.fall[1]-r.fall[0])*_);let F=y===0?1:1-Math.exp(-R*16);for(let[q,re]of Object.entries(v)){let ne=+(q===N)*(r[q+"Weight"]??1);E&&v.hit&&N==="attack"&&(ne=q==="hit"?E*.6:q==="attack"?1-E*.6:0),re.weight+=(ne-re.weight)*F,re.action.setEffectiveWeight(re.weight),q===N?re.action.time=Math.min(re.length-.001,Math.max(0,k)):q==="hit"&&E?re.action.time=r.hit[0]+(r.hit[1]-r.hit[0])*.3:q==="idle"&&(re.action.time=y%re.length)}A.update(0);let L=m==="attack"&&na[i]?Ui(na[i],_):null;f&&(f.rotation.y+=M+(L?.hy??0),f.rotation.z+=I,f.rotation.x+=L?.hx??0);let K=m==="attack"?hn(_):0,V=m==="wake"?Ga(_,.57,.45):0,W=m==="fall"?_:0;l.position.y=V*.12*h-W*.38*h,l.rotation.set(0,r.yaw??0,0),p.rotation.z=W*.76,e.value=.29+V*1.12+K*.35+Number(x)*.17;for(let q of o.values())q.emissiveIntensity=.015+V*.15+K*.033+Number(x)*.026}}}function _m(i,e,t,a){e.traverse(P=>{P.isMesh&&(P.frustumCulled=!1)});let n=[];e.traverse(P=>{P.isBone&&n.push(P)});let r=P=>P.getWorldPosition(new T),s=P=>n.filter(U=>P.test(U.name)).sort((U,H)=>U.name.localeCompare(H.name,"en",{numeric:!0})),o=P=>n.find(U=>U.name===P),c=!!(o("L_Thigh")&&o("R_Thigh")),l=P=>P.map(o).filter(Boolean),h=c?l(["Waist","Spine01","Spine02"]):s(/Spine_\d+$/),d=c?l(["NeckTwist01","NeckTwist02","Head"]):s(/Head_\d+$/),u=s(/Tail_\d+$/),p=r(h[0]??n[0]),A=new T(0,1,0),v=new T(0,0,1),f=new T().crossVectors(A,v),b=new Map;for(let P of n){let U=P.name.match(/(\d+)_(Left|Right)_Limb_(\d+)$/);if(!U)continue;let H=U[1]+U[2];b.has(H)||b.set(H,[]),b.get(H).push(P)}let g=[...b.values()].map(P=>{P.sort((ee,ae)=>ee.name.localeCompare(ae.name,"en",{numeric:!0}));let U=r(P[0]),H=r(P.at(-1));return{chain:P,along:U.clone().sub(p).dot(v),side:Math.sign(H.clone().sub(p).dot(f))||1,length:Math.max(.01,U.y-H.y)}}),y=new Map;for(let P of g){let U=P.chain[0].name.match(/(\d+)_(?:Left|Right)_Limb/)[1];y.set(U,[...y.get(U)??[],P])}if(c)for(let[P,U]of[[!0,["Upperarm","Forearm","Hand"]],[!1,["Thigh","Calf","Foot"]]]){let H=["L_","R_"].map(ee=>l(U.map(ae=>ee+ae))).filter(ee=>ee.length>=2).map(ee=>{let ae=r(ee[0]),de=r(ee.at(-1));return{chain:ee,arm:P,along:P?1:0,side:1,length:Math.max(.01,P?ae.distanceTo(de):ae.y-de.y)}});y.set(P?"arms":"legs",H),g.push(...H)}let m=[...y.values()].sort((P,U)=>U.reduce((H,ee)=>H+ee.along,0)/U.length-P.reduce((H,ee)=>H+ee.along,0)/P.length);for(let[P,U]of m.entries()){let H=ee=>r(ee.chain.at(-1)).dot(f);U.sort((ee,ae)=>H(ee)-H(ae));for(let[ee,ae]of U.entries())ae.front=P===0,ae.side=U.length===2?ee?1:-1:ae.side}let _=g.flatMap(P=>P.chain);g.splice(0,g.length,...m.filter(P=>P.length===2&&P.every(U=>U.chain.length>=2)).flat());let x=e.userData.kind==="avian",E=[];if(x)for(let P of[...g]){let U=r(P.chain[0]),H=r(P.chain.at(-1));Math.abs(H.clone().sub(U).dot(f))>Math.abs(H.y-U.y)*.8&&(E.push(P),g.splice(g.indexOf(P),1))}for(let P of g)x&&(P.front=!1);if(!h.length||!(x?E.length||d.length:g.length&&d.length))return null;let M=new Set([...h,...d,...u,..._]),I=(P,U)=>{for(let H=P.parent;H&&H!==e;H=H.parent)if(U.test(H.name))return!0;return!1},R=n.filter(P=>!M.has(P)&&/bone_\d+$/.test(P.name)&&I(P,/Head_\d+$/)&&!I(P,/Limb_\d+$/)&&!P.children.some(U=>M.has(U))),N=[];if(e.userData.wings&&!x)for(let P of n){if(!/^bone_\d+$/.test(P.name)||!h.includes(P.parent))continue;let U=[];if(P.traverse(ae=>{ae!==P&&U.push(ae)}),U.length<4||U.some(ae=>M.has(ae)))continue;let H=[P];for(;H.at(-1).children.length===1;)H.push(H.at(-1).children[0]);let ee=H.at(-1).children.filter(ae=>ae.isBone).sort((ae,de)=>r(de.children[0]??de).z-r(ae.children[0]??ae).z);H.length<2||ee.length<2||N.push({arm:H,fingers:ee,side:Math.sign(r(H.at(-1)).dot(f))||1})}let k=N.length?Oi[i]:null,F=new T,L=g.filter(P=>!P.arm&&!x).map(P=>P.chain.at(-1)),K=P=>e.worldToLocal(P.getWorldPosition(F)).y;e.updateWorldMatrix(!0,!0);let V=L.map(K),W=new Map(n.map(P=>[P,{q:P.quaternion.clone(),w:P.getWorldQuaternion(new it)}])),q=new pt().setFromObject(e),re=new je;re.add(e);let ne=e.userData.height/(q.max.y-q.min.y);re.scale.setScalar(ne);let Z=q.getCenter(new T);e.position.set(-Z.x,-q.min.y,-Z.z);let $=e.position.y,ie=new je,se=new je;se.add(re),ie.add(se);let{scale:ce=1.05,pace:S=1,hover:w=0}=Pa[i],G=new it,z=new it,D=new Map,Q=(P,U,H)=>{if(!P||!H)return;let{w:ee}=W.get(P);G.setFromAxisAngle(U,H),P.quaternion.multiply(z.copy(ee).invert()).multiply(G).multiply(ee)},C=(P,U)=>{P&&(Q(P,f,U),D.set(P,(D.get(P)??0)+U))},O=P=>{let U=0;for(let H=P.parent;H&&H!==e;H=H.parent)U+=D.get(H)??0;return U},j=[...i].reduce((P,U)=>P+U.charCodeAt(0),0);return{root:ie,scale:ce,full:!0,bones:!0,strikingPaws:g.filter(P=>P.front).map(P=>P.chain.at(-1)),mouth:bp[i]&&d.length?(P,U)=>{let H=d.at(-1);return H.updateWorldMatrix(!0,!1),H.localToWorld(P.fromArray(bp[i])),U.setFromMatrixPosition(H.matrixWorld),U.subVectors(P,U).normalize(),P}:null,nose:(q.max.z-q.min.z)*.5*ne,about:{forward:v.toArray().map(P=>+P.toFixed(2)),legs:g.map(P=>(P.front?"F":"H")+(P.side<0?"L":"R")+P.chain.length+":"+P.length.toFixed(2)),spine:h.length,neck:d.length,tail:u.length,loose:R.length,size:+ne.toFixed(3)},pose({t:P,action:U,progress:H=0,charged:ee,recoil:ae=0,look:de=0,tilt:pe=0,style:be=null,hand:ve=1,power:Oe=.4,facing:Ne=1}){for(let[De,{q:He}]of W)De.quaternion.copy(He);D.clear();let me=U==="attack"?bm[i]??Fr[be]??Fr.core:null,ze=me&&na[i]?Ui(na[i],H):null,Me=(De,He=H)=>(me?.[De]?.(He)??0)+(ze?.[De]??0),Ke=U==="attack"?hn(H):0,fe=U==="wake"?Ga(H,.57,.45):0,ke=U==="enter"?Math.sin(Math.PI*H):0,Ie=U==="fall"?H:0,za=Ie?Math.sin(Math.PI*Math.min(1,H*1.7)):0,st=U==="hit"?Mp(H)*(.75+.9*Oe):ae,Ye=Uh(i,U,H),St=Math.sin(P*2.7*S),ia=Math.sin(P*.83+j),X=Me("shake")*Math.sin(H*190),Qt=Me("run")+ke,dn=U==="attack"?H*58:H*24*S,et=U==="idle"?1:0,ra=k&&ke?Mh(k,H,Ne):null,un=x?1:g.length<4?.15:1,Gi=(x?(w+Math.sin(P*2.1*S)*.035)*(1-Ie):0)+Math.max(0,Me("y"))+Math.min(0,Me("y"))*un+fe*.1-Ie*.3-st*.03*un+Ye*.04+Qt*Math.abs(Math.sin(dn))*.03+St*.006,Or=x?0:(Math.max(0,-Me("y"))+st*.06)*un+Ie*.25+et*(.012+.008*St)*un+(ra?.fold??0)*.4;e.position.y=$+Gi/ne;let xa=Me("bx")-fe*.14-st*.22-za*.28-Ye*.34+Qt*Math.sin(dn*2)*.07+X*.012+(ra?.fold??0)*.8,zn=ve*Me("by")+et*ia*.03+(ra?.turn??0)*.41;C(h[0],xa*.55),C(h[1]??h[0],xa*.45+St*.012),Q(h[0],A,zn*.4),Q(h[1]??h[0],A,zn*.6),Q(h[0],v,ve*st*.1+et*ia*.015);let Pr=Me("hx")-fe*.19-st*.36+Ie*.5-Ye*.2-xa*.45+St*.015-(ra?.head??0),Ea=ve*Me("hy")+de+X*.05-ve*st*.12+et*Math.sin(P*1.41*S)*.05-(ra?.turn??0)*.34;for(let[De,He]of d.entries()){let Ze=1/d.length,at=Me("hx",H-.02*De)-Me("hx");C(He,(Pr+at)*Ze),Q(He,A,Ea*Ze),De===d.length-1&&Q(He,v,pe+st*.14)}for(let De of g){let{chain:He,side:Ze,front:at,length:Ma}=De,Gt=Ze<0==(ve===1),Tt=dn+(at?0:Math.PI*.6)+(Ze<0?0:Math.PI),Wt=Qt*Math.sin(Tt)*.5,B=Qt*Math.max(0,Math.cos(Tt))*.5,J=at?Me(Gt?"fa":"fb"):0,te=at?0:Me("hd"),oe=De.arm?J*1.5+Wt*.8-Ke*(Gt?1.25:.3)-Ye*2.3+st*.5+Ie*.5:at?J*.8+Wt-Ye*.9+st*.2+Ie*.3:te*.85-Wt+st*.1-Ie*.25,Y=N.length&&at?Math.max(0,Math.sin(xa))*Math.max(0,De.along)*ne*2.6:0,he=De.arm?0:Math.min(.92,(Or+Y)/(1.15*Ma*ne)),Ae=Math.acos(1-he)*.9+B*(De.arm?.5:1)+Ie*.7+(De.arm?Math.max(0,J)*1.1+Ye*.25-Ke*.3:at?Math.max(0,J)*.55+Ye*.5:Math.max(0,-te)*.5)+(et&&De===g[j%Math.max(1,g.length)]?Math.max(0,Math.sin(P*.31+j)-.93)*5:0),ge=at?1:-1;C(He[0],oe-O(He[0])*.88+ge*Ae*.5),Q(He[0],v,-Ze*(Me("fs")*(at?.32:.08)+fe*.12+Ie*.3+st*.1)),He.length>2?(C(He[1],-ge*Ae),C(He[2],ge*Ae*.5-(at?J*.15:0))):He[1]&&C(He[1],-ge*Ae*.7)}for(let De of E){let{chain:He,side:Ze}=De,at=Math.min(He.length,4),Ma=6.4*S*(1+Qt*.6+Ye*.5),Gt=Me("fa")*.5-Ke*.55+st*.35;for(let Tt=0;Tt<at;Tt++){let Wt=Tt===0?.5:.5/(at-1),B=Math.sin(P*Ma-Tt*.55)*(.42+Qt*.2+Ye*.25)*(1-Ie);Q(He[Tt],v,Ze*((B+Ye*.5-Ie*1.1-st*.3)*Wt)),Q(He[Tt],A,Ze*Gt*Wt)}}for(let{arm:De,fingers:He,side:Ze}of N){let at=Math.sin(P*1.7*S+Ze*.3),Ma=Math.max(0,Math.sin(P*.43+j+Ze)-.9)*10*Math.sin(P*17),Gt=Y=>Math.max(0,Me("fs",Y))+Math.max(0,-Me("fa",Y))*.35,Tt=ra?.open??0,Wt=U==="attack"?hn(H):0,B=U==="attack"?hn(H-.05):0,J=at*.06+Ma*.04+Gt(H)*.4-Wt*.55+fe*.4-st*.2-Ie*.8+Ye*(.3+.12*Math.sin(P*11))+Tt*.3+(ra?.rhythm??0)*.16+Qt*Math.sin(dn)*.08,te=Gt(H)*.22-Wt*.4+st*.42+Ie*.3-fe*.1-Tt*.12+et*ia*.03,oe=Math.sin(P*1.7*S+Ze*.3-.7)*.09+Ma*.06+Gt(H-.04)*.32+B*.3+fe*.5-st*.12-Ie*.6+Ye*.3+Tt*.3;Q(De[0],v,Ze*J*.6),Q(De[1],v,Ze*J*.4),Q(De[0],A,Ze*te);for(let[Y,he]of He.entries())Q(he,v,Ze*oe*(.75+.25*Y/(He.length-1)))}for(let[De,He]of u.entries()){let Ze=H-.03*(De+1),at=(De+1)/u.length;Q(He,A,Math.sin(P*(3.2+Ye*9)*S-De*.62)*(.07+Ye*.22+et*.03)+ve*Me("ty",Ze)*(.25+at*.3)-zn*.3+X*.05+(ra?.rhythm??0)*.12*at),C(He,Me("tx",Ze)*.35+st*.14*at-Ie*.2-xa*.25*(De===0?1:0)+St*.012)}for(let[De,He]of R.entries()){let Ze=Math.max(0,Math.sin(P*.9+De*2.3+j)-.96)*9;C(He,st*.45+Ke*.28-Ye*.2+Ze*.25+Math.sin(P*2.1+De)*.02)}if(L.length&&!Ie&&(N.length||U==="attack"||U==="hit")){e.updateWorldMatrix(!0,!0);let De=0;for(let[He,Ze]of L.entries())De=Math.max(De,V[He]-K(Ze)-Gi/ne);e.position.y+=De}se.rotation.z=Ie*.76,t.value=.29+fe*1.12+Ke*.35+Number(ee)*.17+Ye*.25;for(let De of a.values())De.emissiveIntensity=.015+fe*.15+Ke*.033+Number(ee)*.026}}}function xm(i,e,t,a,n,r,s,o){let c=t.position.y;return{root:i,threshold:e,scale:1.15,pose({t:l,action:h,progress:d,recoil:u=0}){let p=h==="attack"?Fh(d):0,A=h==="attack"?hn(d):0,v=h==="wake"?Ga(d,.55,.44):0,f=h==="enter"?Math.sin(Math.PI*d):0,b=h==="hit"?Math.sin(d*Math.PI):u,g=h==="fall"?d:0,y=Math.sin(l*2.7)*.011;o.value=.4+v*.84+A*.19,t.position.y=c+y+f*.033-p*.097+A*.034+v*.043-g*.19,t.rotation.set(p*.122-A*.185+b*.115,Math.sin(l*1.1)*.025,y*.4+b*.12-g*.67),a.rotation.set(p*.15-A*.12-v*.21-Uh("skifer",h,d)*.33,Math.sin(l*1.5)*.045,0);for(let m=0;m<2;m++){let _=f*Math.sin(d*27+m*Math.PI);n[m].rotation.set(-_*.2+p*.2-A*.39,0,(m?.07:-.07)*v),r[m].rotation.x=_*.16-p*.16+A*.28,s[m].rotation.x=_*.24-p*.21+A*.15}}}}function Em(i,e,t,a,n,r,s,o){let c=t.position.y;return{root:i,threshold:e,scale:1.07,pose({t:l,action:h,progress:d,recoil:u=0,facing:p}){let A=h==="enter"?Math.sin(Math.PI*d):0,v=h==="enter"?Ga(d,.31,.28):0,f=h==="enter"?Ga(d,.71,.22):0,b=h==="attack"?Fh(d):0,g=h==="attack"?hn(d):0,y=h==="wake"?Ga(d,.56,.45):0,m=h==="hit"?Math.sin(d*Math.PI):u,_=h==="fall"?d:0,x=Math.sin(l*2.2)*.012;o.value=.42+y*.85+g*.17,t.position.y=c+A*Math.abs(Math.sin(d*13))*.092-f*.055-b*.054+g*.051+y*.12-_*.51,t.rotation.set(b*.08-g*.17-y*.19+m*.14-v*.14+f*.14,p*(b*.49-g*.58)+A*Math.cos(d*13)*.145,p*(b*.15-g*.11+m*.1)-_*.68),a.rotation.set(x*1.2-b*.077+g*.12-y*.13-v*.1,p*(g*.27-b*.22)+Math.sin(l*1.4)*.06,m*.095),s.rotation.set(Math.sin(l*3.2)*.049+v*.33+A*.12+g*.25+y*.18,Math.sin(l*2.1)*.052+p*b*.14-p*g*.17,Math.cos(l*2.3)*.035+g*.1);for(let[E,M]of r.entries()){let I=E?1:-1,R=A*Math.sin(d*13+E*Math.PI);M.rotation.set(R*.51+b*.12-g*(E?.2:-.17),-p*(b*.22-g*.21),y*I*.055),n[E].rotation.set(-v*.42-R*.39-b*.31+g*(E?-.23:-.58),I*(v*.34+g*.31),I*(v*.43+b*.19-y*.06))}}}}function Mm(i,e,t,a,n,r,s,o,c,l){let{profile:h,scale:d,pace:u,hover:p=0,limb:A=1}=Pa[i],v=n.position.y,f=a.getObjectByName("mantle"),b=Array.from({length:3},(E,M)=>a.getObjectByName("tail_"+M)).filter(Boolean),g=["roll","dive","slam"].includes(h),y=h==="sweep",m=["slam","roll","ram"].includes(h),_=[...c.values()],x=Oi[i];return{root:e,threshold:t,scale:d,pose({t:E,action:M,progress:I,facing:R,recoil:N=0,charged:k,look:F=0,tilt:L=0,style:K=null,hand:V=R,power:W=.4}){let q=M==="attack"?Fr[K]??Fr[h]??Fr.core:null,re=q&&na[i]?Ui(na[i],I):null,ne=O=>(q?.[O]?.(I)??0)+(re?.[O]??0),Z=M==="attack"?hn(I):0,$=M==="wake"?Ga(I,.57,.45):0,ie=M==="enter"?Math.sin(Math.PI*I):0,se=ie&&x?Mh(x,I,R):null,ce=M==="fall"?I:0,S=ce?Math.sin(Math.PI*Math.min(1,I*1.7)):0,w=M==="hit"?Mp(I)*(.75+.9*W):N,G=Uh(i,M,I),z=Math.sin(E*2.7*u),D=ne("shake")*Math.sin(I*190),Q=ne("run");l.value=.29+$*1.12+Z*.35+Number(k)*.17+G*.25;let C=p?(p+z*.033)*(1-ce):Math.abs(Math.sin(I*22*u))*ie*.064;n.position.y=v+C+z*.011-(se?.fold??0)*.62+ne("y")+$*.12-ce*.38-w*.03+Q*Math.abs(Math.sin(I*58))*.035+D*.006,n.rotation.set(ne("bx")-$*.14-w*.24-S*.3-G*.2+(se?.fold??0)*1.24+D*.012,V*ne("by")+(se?.turn??0)*.41+R*w*.12,R*(z*.022+Z*(h==="roll"?.49:0))+ce*.76+(se?.rhythm??0)*.12+V*w*.1),r.rotation.set(ne("hx")-$*.19-w*.34+ce*.5-G*.28-(se?.head??0),Math.sin(E*1.41*u)*.046*(q?0:1)+V*ne("hy")-R*w*.14-(se?.turn??0)*.34+F+D*.05,w*.16+L);for(let O=0;O<2;O++){let j=O===0?-1:1,P=se?se.rhythm*j:Math.sin(I*24*u+O*Math.PI)*ie,U=Math.sin(E*5.7*u+j*.4)*(p?.14:.052)*(q?.4:1),H=(se?.open??0)+(i==="pyrrit"?$*1.35:0),ae=ne(O===0==(V===1)?"fa":"fb"),de=Q*Math.sin(I*58+O*Math.PI)*.5;if(g){let pe=H*(x?.motion==="roll"?-.59:.34+P*.74);s[O].rotation.set(ae*.25-H*.17+ce*.2,j*(H*.3-ae*.12),j*(U+pe+ne("fs")-ae*.3+$*.46+w*.4+ce*.5+G*.8))}else{let pe=O===0==(R===1)?1:.4;s[O].rotation.set(-P*.54-H*.78*pe+ae+de-$*.37+ce*.4-G*1.1+w*.25,j*(H*.26-ae*.14),j*(H*.34+ne("fs")*.6+$*.4+w*.32+ce*.45+G*.3)),s[O].rotation.x*=A}o[O].rotation.set(P*.38+ne("hd")-de*.8-ce*.3+w*.12,0,j*(.04+$*.12+ce*.2))}f&&f.rotation.set(z*.055+ne("mn")+w*.25+(se?.open??0)*.28,V*ne("by")*-.5+(se?.turn??0)*.61,$*.18);for(let[O,j]of b.entries())j.rotation.y=Math.sin(E*(3.24+G*9)*u-O*.61)*(.1+G*.2)+V*ne("ty")*(.5+O*.25)+D*.1+(se?.rhythm??0)*.36*(O+1)/3,j.rotation.x=z*.043+$*.14+ne("tx")+w*.2-ce*.3;for(let O of _)O.emissiveIntensity=.015+$*.15+Z*.033+Number(k)*.026}}}function wp(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.3,"rgba(255,255,255,.7)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Ps(i)}function Im(i,e,t){let n=new Float32Array(2700),r=new Float32Array(900).fill(1),s=new Float32Array(900),o=Array.from({length:900},()=>new T),c=new Float32Array(900).fill(1),l=new Float32Array(900),h=new qe;h.setAttribute("position",new We(n,3)),h.setAttribute("life",new We(r,1)),h.setAttribute("size",new We(s,1)),h.setAttribute("kind",new We(l,1));let d=new Bn(h,new Vt({transparent:!0,depthWrite:!1,blending:Nl,uniforms:{map:{value:wp()},tall:{value:600}},vertexShader:`attribute float life; attribute float size; attribute float kind; uniform float tall; varying float age; varying float spark;
      void main(){ age = life; spark = kind; vec4 seen = modelViewMatrix * vec4(position, 1.);
        float grow = kind > .5 ? 1. - life * .6 : .55 + 2.0 * life;
        gl_PointSize = life >= 1. ? 0. : size * grow * tall / -seen.z; gl_Position = projectionMatrix * seen; }`,fragmentShader:`uniform sampler2D map; varying float age; varying float spark;
      void main(){ float soft = texture2D(map, gl_PointCoord).a;
        vec3 heat = mix(vec3(1., .88, .5), vec3(1., .56, .1), smoothstep(0., .2, age));
        heat = mix(heat, vec3(.95, .2, .03), smoothstep(.2, .6, age)); heat = mix(heat, vec3(.22, .03, .01), smoothstep(.55, 1., age));
        float fade = smoothstep(0., .025, age) * pow(1. - age, spark > .5 ? .6 : 1.2);
        gl_FragColor = vec4(heat * (spark > .5 ? 1.6 : 1.), soft * fade * (spark > .5 ? 1. : .42)); }`}));d.frustumCulled=!1,i.add(d);let u=new Ln(16747050,0,e*6,1.6);i.add(u);let p=0,A=0,v=new T,f=new T,b=new T(0,1,0),g=(y,m,_,x,E,M,I)=>{let R=p;p=(p+1)%900,v.crossVectors(m,b).normalize(),f.crossVectors(v,m);let N=Math.random()*6.283,k=Math.sqrt(Math.random())*x;o[R].copy(m).addScaledVector(v,Math.cos(N)*k).addScaledVector(f,Math.sin(N)*k).multiplyScalar(_),n[R*3]=y.x,n[R*3+1]=y.y,n[R*3+2]=y.z,r[R]=0,c[R]=E,s[R]=M,l[R]=I};return{update(y,m,_,x,E){for(d.material.uniforms.tall.value=t.domElement.height*1.87,A+=y*(x*760+E*30);A>=1;)if(A-=1,x){let M=Math.random()<.16;g(m,_,e*(M?2.4+Math.random()*2.6:2.5+Math.random()*1.2),M?.36:.12,M?.7+Math.random()*.5:.42+Math.random()*.26,e*(M?.012:.05+Math.random()*.035),M?1:0)}else g(m,_,e*.12,1.4,.3+Math.random()*.2,e*.03,1);for(let M=0;M<900;M++){if(r[M]>=1)continue;r[M]=Math.min(1,r[M]+y/c[M]);let I=l[M]>.5?.6:2.6;o[M].multiplyScalar(Math.max(0,1-I*y)),o[M].y+=e*(l[M]>.5?-.9:1.5)*y*r[M],n[M*3]+=o[M].x*y,n[M*3+1]+=o[M].y*y,n[M*3+2]+=o[M].z*y}h.attributes.position.needsUpdate=h.attributes.life.needsUpdate=h.attributes.size.needsUpdate=h.attributes.kind.needsUpdate=!0,u.position.copy(m).addScaledVector(_,e*.5),u.intensity+=((x*34+E*5)*(.85+.15*Math.sin(performance.now()*.06))-u.intensity)*Math.min(1,y*14)}}}async function wm({canvas:i,id:e,root:t,hue:a="#e7b96f",calm:n=!1}){Hl.setURLModifier(ie=>ie.startsWith("assets/")?t+ie:ie),await xp([e]);let r=Ip(e),s=new Bs({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio||1,2)),s.outputColorSpace=ht,s.toneMapping=ru,s.toneMappingExposure=1.05,s.shadowMap.enabled=!0,s.shadowMap.type=iu;let o=new Rs,c=new ye(a);o.add(new Ys(16774368,2106414,2.6));let l=new Un(16773336,4.2);l.position.set(2.4,4.5,3.2),l.castShadow=!0,l.shadow.mapSize.set(1024,1024),Object.assign(l.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.5,far:14}),l.shadow.bias=-4e-4,o.add(l);let h=new Un(c,5);h.position.set(-3,2.2,-3.4),o.add(h);let d=new Ln(c,6,8,1.6);d.position.set(0,.3,1.6),o.add(d);let u=new je;o.add(u),u.add(r.root),r.root.scale.multiplyScalar(r.scale??1),r.pose({t:0,action:"idle",progress:0,charged:!1,facing:1,recoil:0}),r.root.updateMatrixWorld(!0);let p=new pt().setFromObject(r.root),A=p.getSize(new T),v=p.getCenter(new T);r.root.position.x-=v.x,r.root.position.z-=v.z,r.root.position.y-=p.min.y;let f=Math.max(A.x,A.z,A.y*.8),b=new ut(new Ni(f*.72,f*.8,f*.09,64),new nn({color:1316638,roughness:.55,metalness:.45}));b.position.y=-f*.045,b.receiveShadow=!0,u.add(b);let g=new ut(new Sr(f*.74,f*.01,12,96),new $t({color:c}));g.rotation.x=Math.PI/2,g.position.y=.002,u.add(g);let y=new ut(new Mr(f*2.6,48),new Vt({transparent:!0,depthWrite:!1,uniforms:{tone:{value:c}},vertexShader:"varying vec2 at; void main(){ at = uv - .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform vec3 tone; varying vec2 at; void main(){ float d = length(at) * 2.; gl_FragColor = vec4(tone, smoothstep(1., .1, d) * .34); }"}));y.rotation.x=-Math.PI/2,y.position.y=-f*.09,o.add(y);let m=70,_=new Float32Array(m*3),x=Array.from({length:m},()=>[Math.random()*6.28,.5+Math.random()*1.1,Math.random()]),E=new Bn(new qe().setAttribute("position",new We(_,3)),new Tn({color:c,size:f*.06,map:wp(),transparent:!0,opacity:.8,blending:Nl,depthWrite:!1}));o.add(E);let M=new bt(30,1,.1,60),I=new T(0,A.y*.48,0),R=()=>{let ie=i.clientWidth,se=i.clientHeight;if(!ie||!se)return;s.setSize(ie,se,!1),M.aspect=ie/se;let ce=Math.tan(M.fov*Math.PI/360),S=Math.max(A.y*.62/ce,f*(M.aspect<1?.56:.78)/(ce*M.aspect));M.position.set(0,A.y*.62,S*1.18),M.lookAt(I),M.updateProjectionMatrix()};R(),new ResizeObserver(R).observe(i);let N=e==="leviarch"?-1.32:-.5,k=n?0:.25,F=null;i.addEventListener("pointerdown",ie=>{F=ie.clientX,k=0,i.setPointerCapture(ie.pointerId)}),i.addEventListener("pointermove",ie=>{if(F===null)return;let se=(ie.clientX-F)*.011;N+=se,k=se*30,F=ie.clientX});for(let ie of["pointerup","pointercancel"])i.addEventListener(ie,()=>{F=null});let L=r.mouth?Im(o,f,s):null,K=new T,V=new T,W=null,q=!0,re=performance.now(),ne=0,Z=0;new IntersectionObserver(([ie])=>{q=ie.isIntersecting}).observe(i);let $={cheer:1.5,attack:L?2.3:1.15,hit:.8};return s.setAnimationLoop(ie=>{let se=Math.min(.05,(ie-re)/1e3);if(re=ie,!q)return;ne+=se,Z=Math.min(1,Z+se/1.1),F===null&&(N+=k*se,k+=((n?0:.25)-k)*se*.8),u.rotation.y=N;let ce="idle",S=0;W&&(S=(ne-W.at)/$[W.name],S>=1?W=null:ce=W.name);try{r.pose({t:n?0:ne,calm:n,action:ce,progress:W?S:0,charged:!1,facing:1,recoil:0,power:.7})}catch{W=null}let w=1-Math.pow(1-Z,3);u.scale.setScalar(.6+.4*w),u.position.y=(1-w)*-A.y*.5;for(let G=0;G<m;G++){let[z,D,Q]=x[G],C=(ne*.12+Q)%1;_[G*3]=Math.cos(z+ne*.2)*f*D,_[G*3+1]=C*A.y*1.5,_[G*3+2]=Math.sin(z+ne*.2)*f*D}if(E.geometry.attributes.position.needsUpdate=!0,E.material.opacity=.8*w,L){let G=ce==="attack"?Math.min(1,Math.max(0,(S-.585)/.03))*Math.min(1,Math.max(0,(.83-S)/.05)):0,z=ce==="attack"?Math.min(1,Math.max(0,(S-.3)/.2))*(S<.585?1:0):0;o.updateMatrixWorld(!0),r.mouth(K,V),V.y=Math.max(V.y,-.16),V.normalize(),L.update(se,K,V,G,z)}s.render(o,M)}),{blow:$.attack*.59,breathes:!!L,act(ie){return!$[ie]||L&&W?.name==="attack"?!1:(W={name:ie,at:ne},!0)}}}return Lp(Cm);})();
