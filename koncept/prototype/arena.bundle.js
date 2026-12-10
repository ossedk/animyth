(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ag=1;var Kd=0,Yc=1,jn=2,sg=0,Yd=1,Rn=2;var Pa=100,x1=101,y1=102;var _1=200,M1=201,w1=202,S1=203,Au=204,Eu=205,T1=206,A1=207,E1=208,R1=209,C1=210,P1=211,I1=212,L1=213,D1=214,U1=0,k1=1,N1=2,O1=3,F1=4,B1=5,z1=6,G1=7;var og=1,lg=2,cg=3,Js=4;var hg=6,ug=7,Fp="attached",V1="detached",dg=300,Os=301,Fs=302,Ru=303,Cu=304,Jc=306,bi=1e3,La=1001,Yo=1002,si=1003,Jd=1004;var Ps=1005;var gi=1006,Wo=1007;var Tr=1008;var $r=1009,fg=1010,pg=1011,Jo=1012,Zd=1013,Da=1014,Ki=1015,Qi=1016,Qd=1017,$d=1018,Bs=1020,mg=35902,gg=1021,bg=1022,Yi=1023,vg=1024,xg=1025,Zo=1026,zs=1027,ef=1028,tf=1029,yg=1030,nf=1031;var rf=1033,bc=33776,vc=33777,xc=33778,yc=33779,Pu=35840,Iu=35841,Lu=35842,Du=35843,Uu=36196,ku=37492,Nu=37496,Ou=37808,Fu=37809,Bu=37810,zu=37811,Gu=37812,Vu=37813,Hu=37814,Wu=37815,ju=37816,qu=37817,Xu=37818,Ku=37819,Yu=37820,Ju=37821,_c=36492,Zu=36494,Qu=36495,_g=36283,$u=36284,ed=36285,td=36286;var Gs=2300,Vs=2301,Vh=2302,Is=2400,Ls=2401,Mc=2402,H1=2500,Zc=2501,Mg=0,Qc=1,dl=2;var Cs="",Qe="srgb",Zt="srgb-linear",$c="linear",_t="srgb";var us=7680;var W1=512,j1=513,q1=514,X1=515,K1=516,Y1=517,J1=518,Z1=519,nd=35044;var Bp="300 es",Hs=2e3,wc=2001,Er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zp=1234567,Us=Math.PI/180,Ws=180/Math.PI;function Ei(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Vn[255&n]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]+"-"+Vn[255&e]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[63&t|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[255&i]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]).toLowerCase()}function bn(n,e,t){return Math.max(e,Math.min(t,n))}function id(n,e){return(n%e+e)%e}function jo(n,e,t){return(1-t)*n+t*e}function Xi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Tt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Et={DEG2RAD:Us,RAD2DEG:Ws,generateUUID:Ei,clamp:bn,euclideanModulo:id,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:jo,damp:function(n,e,t,i){return jo(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(id(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(zp=n);let e=zp+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Us},radToDeg:function(n){return n*Ws},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),f=a((i-e)/2),p=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Tt,denormalize:Xi},ae=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(bn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],v=r[0],m=r[3],g=r[6],b=r[1],x=r[4],y=r[7],_=r[2],M=r[5],S=r[8];return a[0]=s*v+o*b+l*_,a[3]=s*m+o*x+l*M,a[6]=s*g+o*y+l*S,a[1]=c*v+h*b+u*_,a[4]=c*m+h*x+u*M,a[7]=c*g+h*y+u*S,a[2]=d*v+f*b+p*_,a[5]=d*m+f*x+p*M,a[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,f=c*a-s*l,p=t*u+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Hh.makeScale(e,t)),this}rotate(e){return this.premultiply(Hh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hh=new Ke;function wg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Q1(){let n=Qo("canvas");return n.style.display="block",n}var Gp={};function Ho(n){n in Gp||(Gp[n]=!0,console.warn(n))}var nt={enabled:!0,workingColorSpace:Zt,spaces:{},convert:function(n,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===_t&&(n.r=Ar(n.r),n.g=Ar(n.g),n.b=Ar(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(n.r=ks(n.r),n.g=ks(n.g),n.b=ks(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Cs?$c:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ar(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function ks(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Vp=[.64,.33,.3,.6,.15,.06],Hp=[.2126,.7152,.0722],Wp=[.3127,.329],jp=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qp=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ds;nt.define({[Zt]:{primaries:Vp,whitePoint:Wp,transfer:$c,toXYZ:jp,fromXYZ:qp,luminanceCoefficients:Hp,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:Vp,whitePoint:Wp,transfer:_t,toXYZ:jp,fromXYZ:qp,luminanceCoefficients:Hp,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}});var rd=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ds===void 0&&(ds=Qo("canvas")),ds.width=e.width,ds.height=e.height;let i=ds.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ds}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Ar(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Ar(t[i]/255)):t[i]=Ar(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$1=0,Sc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Wh(r[s].image)):a.push(Wh(r[s]))}else a=Wh(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Wh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var eb=0,An=class n extends Er{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eb++}),this.uuid=Ei(),this.name="",this.source=new Sc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x=e.x-Math.floor(e.x);break;case La:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y=e.y-Math.floor(e.y);break;case La:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null,An.DEFAULT_MAPPING=dg,An.DEFAULT_ANISOTROPY=1;var bt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(f+1)/2,_=(g+1)/2,M=(h+d)/4,S=(u+v)/4,C=(p+m)/4;return x>y&&x>_?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=M/i,a=S/i):y>_?y<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),i=M/r,a=C/r):_<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(_),i=S/a,r=C/a),this.set(i,r,a,t),this}let b=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ad=class extends Er{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new An(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Sc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends ad{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Tc=class extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=si,this.minFilter=si,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sd=class extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=si,this.minFilter=si,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=a[s+0],f=a[s+1],p=a[s+2],v=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=p,void(e[t+3]=v);if(u!==v||l!==d||c!==f||h!==p){let m=1-o,g=l*d+c*f+h*p+u*v,b=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let _=Math.sqrt(x),M=Math.atan2(_,g*b);m=Math.sin(m*M)/_,o=Math.sin(o*M)/_}let y=o*b;if(l=l*m+d*y,c=c*m+f*y,h=h*m+p*y,u=u*m+v*y,m===1-o){let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=a[s],d=a[s+1],f=a[s+2],p=a[s+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(a/2),d=l(i/2),f=l(r/2),p=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(s-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(a-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(s-r)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jh.copy(this).projectOnVector(e),this.sub(jh)}reflect(e){return this.sub(jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(bn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jh=new T,Xp=new Lt,Dt=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Wi):Wi.fromBufferAttribute(a,s),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nl.copy(i.boundingBox)),Nl.applyMatrix4(e.matrixWorld),this.union(Nl)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Po),Ol.subVectors(this.max,Po),fs.subVectors(e.a,Po),ps.subVectors(e.b,Po),ms.subVectors(e.c,Po),Hr.subVectors(ps,fs),Wr.subVectors(ms,ps),wa.subVectors(fs,ms);let t=[0,-Hr.z,Hr.y,0,-Wr.z,Wr.y,0,-wa.z,wa.y,Hr.z,0,-Hr.x,Wr.z,0,-Wr.x,wa.z,0,-wa.x,-Hr.y,Hr.x,0,-Wr.y,Wr.x,0,-wa.y,wa.x,0];return!!qh(t,fs,ps,ms,Ol)&&(t=[1,0,0,0,1,0,0,0,1],!!qh(t,fs,ps,ms,Ol)&&(Fl.crossVectors(Hr,Wr),t=[Fl.x,Fl.y,Fl.z],qh(t,fs,ps,ms,Ol)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Wi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vr=[new T,new T,new T,new T,new T,new T,new T,new T],Wi=new T,Nl=new Dt,fs=new T,ps=new T,ms=new T,Hr=new T,Wr=new T,wa=new T,Po=new T,Ol=new T,Fl=new T,Sa=new T;function qh(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Sa.fromArray(n,a);let o=r.x*Math.abs(Sa.x)+r.y*Math.abs(Sa.y)+r.z*Math.abs(Sa.z),l=e.dot(Sa),c=t.dot(Sa),h=i.dot(Sa);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var tb=new Dt,Io=new T,Xh=new T,oi=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tb.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);let t=Io.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Io,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(Xh)),this.expandByPoint(Io.copy(e.center).sub(Xh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xr=new T,Kh=new T,Bl=new T,jr=new T,Yh=new T,zl=new T,Jh=new T,Rr=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xr.copy(this.origin).addScaledVector(this.direction,t),xr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Kh.copy(e).add(t).multiplyScalar(.5),Bl.copy(t).sub(e).normalize(),jr.copy(this.origin).sub(Kh);let a=.5*e.distanceTo(t),s=-this.direction.dot(Bl),o=jr.dot(this.direction),l=-jr.dot(Bl),c=jr.lengthSq(),h=Math.abs(1-s*s),u,d,f,p;if(h>0)if(u=s*l-o,d=s*o-l,p=a*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Kh).addScaledVector(Bl,d),f}intersectSphere(e,t){xr.subVectors(e.center,this.origin);let i=xr.dot(this.direction),r=xr.dot(xr)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,xr)!==null}intersectTriangle(e,t,i,r,a){Yh.subVectors(t,e),zl.subVectors(i,e),Jh.crossVectors(Yh,zl);let s,o=this.direction.dot(Jh);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}jr.subVectors(this.origin,e);let l=s*this.direction.dot(zl.crossVectors(jr,zl));if(l<0)return null;let c=s*this.direction.dot(Yh.cross(jr));if(c<0||l+c>o)return null;let h=-s*jr.dot(Jh);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class n{constructor(e,t,i,r,a,s,o,l,c,h,u,d,f,p,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,d,f,p,v,m)}set(e,t,i,r,a,s,o,l,c,h,u,d,f,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/gs.setFromMatrixColumn(e,0).length(),a=1/gs.setFromMatrixColumn(e,1).length(),s=1/gs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,f=s*u,p=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*o,t[4]=p*o-f,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=f*o-p,t[6]=v+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*o,t[4]=-s*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,f=s*u,p=o*h,v=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,f=s*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,f=s*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=s*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nb,e,ib)}lookAt(e,t,i){let r=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),qr.crossVectors(i,fi),qr.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),qr.crossVectors(i,fi)),qr.normalize(),Gl.crossVectors(fi,qr),r[0]=qr.x,r[4]=Gl.x,r[8]=fi.x,r[1]=qr.y,r[5]=Gl.y,r[9]=fi.y,r[2]=qr.z,r[6]=Gl.z,r[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],b=i[3],x=i[7],y=i[11],_=i[15],M=r[0],S=r[4],C=r[8],P=r[12],B=r[1],j=r[5],H=r[9],X=r[13],V=r[2],$=r[6],K=r[10],ie=r[14],ne=r[3],oe=r[7],de=r[11],ee=r[15];return a[0]=s*M+o*B+l*V+c*ne,a[4]=s*S+o*j+l*$+c*oe,a[8]=s*C+o*H+l*K+c*de,a[12]=s*P+o*X+l*ie+c*ee,a[1]=h*M+u*B+d*V+f*ne,a[5]=h*S+u*j+d*$+f*oe,a[9]=h*C+u*H+d*K+f*de,a[13]=h*P+u*X+d*ie+f*ee,a[2]=p*M+v*B+m*V+g*ne,a[6]=p*S+v*j+m*$+g*oe,a[10]=p*C+v*H+m*K+g*de,a[14]=p*P+v*X+m*ie+g*ee,a[3]=b*M+x*B+y*V+_*ne,a[7]=b*S+x*j+y*$+_*oe,a[11]=b*C+x*H+y*K+_*de,a[15]=b*P+x*X+y*ie+_*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14];return e[3]*(+a*l*u-r*c*u-a*o*d+i*c*d+r*o*f-i*l*f)+e[7]*(+t*l*f-t*c*d+a*s*d-r*s*f+r*c*h-a*l*h)+e[11]*(+t*c*u-t*o*f-a*s*u+i*s*f+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],b=u*m*c-v*d*c+v*l*f-o*m*f-u*l*g+o*d*g,x=p*d*c-h*m*c-p*l*f+s*m*f+h*l*g-s*d*g,y=h*v*c-p*u*c+p*o*f-s*v*f-h*o*g+s*u*g,_=p*u*l-h*v*l-p*o*d+s*v*d+h*o*m-s*u*m,M=t*b+i*x+r*y+a*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=b*S,e[1]=(v*d*a-u*m*a-v*r*f+i*m*f+u*r*g-i*d*g)*S,e[2]=(o*m*a-v*l*a+v*r*c-i*m*c-o*r*g+i*l*g)*S,e[3]=(u*l*a-o*d*a-u*r*c+i*d*c+o*r*f-i*l*f)*S,e[4]=x*S,e[5]=(h*m*a-p*d*a+p*r*f-t*m*f-h*r*g+t*d*g)*S,e[6]=(p*l*a-s*m*a-p*r*c+t*m*c+s*r*g-t*l*g)*S,e[7]=(s*d*a-h*l*a+h*r*c-t*d*c-s*r*f+t*l*f)*S,e[8]=y*S,e[9]=(p*u*a-h*v*a-p*i*f+t*v*f+h*i*g-t*u*g)*S,e[10]=(s*v*a-p*o*a+p*i*c-t*v*c-s*i*g+t*o*g)*S,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*f-t*o*f)*S,e[12]=_*S,e[13]=(h*v*r-p*u*r+p*i*d-t*v*d-h*i*m+t*u*m)*S,e[14]=(p*o*r-s*v*r-p*i*l+t*v*l+s*i*m-t*o*m)*S,e[15]=(s*u*r-h*o*r+h*i*l-t*u*l-s*i*d+t*o*d)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,f=a*h,p=a*u,v=s*h,m=s*u,g=o*u,b=l*c,x=l*h,y=l*u,_=i.x,M=i.y,S=i.z;return r[0]=(1-(v+g))*_,r[1]=(f+y)*_,r[2]=(p-x)*_,r[3]=0,r[4]=(f-y)*M,r[5]=(1-(d+g))*M,r[6]=(m+b)*M,r[7]=0,r[8]=(p+x)*S,r[9]=(m-b)*S,r[10]=(1-(d+v))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=gs.set(r[0],r[1],r[2]).length(),s=gs.set(r[4],r[5],r[6]).length(),o=gs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],ji.copy(this);let l=1/a,c=1/s,h=1/o;return ji.elements[0]*=l,ji.elements[1]*=l,ji.elements[2]*=l,ji.elements[4]*=c,ji.elements[5]*=c,ji.elements[6]*=c,ji.elements[8]*=h,ji.elements[9]*=h,ji.elements[10]*=h,t.setFromRotationMatrix(ji),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),f,p;if(o===Hs)f=-(s+a)/(s-a),p=-2*s*a/(s-a);else{if(o!==wc)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-a),p=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*c,f=(i+r)*h,p,v;if(o===Hs)p=(s+a)*u,v=-2*u;else{if(o!==wc)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);p=a*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},gs=new T,ji=new Ce,nb=new T(0,0,0),ib=new T(1,1,1),qr=new T,Gl=new T,fi=new T,Kp=new Ce,Yp=new Lt,sr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(bn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(bn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-bn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(bn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-bn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yp.setFromEuler(this),this.setFromQuaternion(Yp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sr.DEFAULT_ORDER="XYZ";var $o=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},rb=0,Jp=new T,bs=new Lt,yr=new Ce,Vl=new T,Lo=new T,ab=new T,sb=new Lt,Zp=new T(1,0,0),Qp=new T(0,1,0),$p=new T(0,0,1),em={type:"added"},ob={type:"removed"},vs={type:"childadded",child:null},Zh={type:"childremoved",child:null},vt=class n extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rb++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new T,t=new sr,i=new Lt,r=new T(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ce},normalMatrix:{value:new Ke}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(Zp,e)}rotateY(e){return this.rotateOnAxis(Qp,e)}rotateZ(e){return this.rotateOnAxis($p,e)}translateOnAxis(e,t){return Jp.copy(e).applyQuaternion(this.quaternion),this.position.add(Jp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zp,e)}translateY(e){return this.translateOnAxis(Qp,e)}translateZ(e){return this.translateOnAxis($p,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Vl.copy(e):Vl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(Lo,Vl,this.up):yr.lookAt(Vl,Lo,this.up),this.quaternion.setFromRotationMatrix(yr),r&&(yr.extractRotation(r.matrixWorld),bs.setFromRotationMatrix(yr),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(em),vs.child=e,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ob),Zh.child=e,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(em),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,e,ab),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,sb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),f=s(e.animations),p=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};vt.DEFAULT_UP=new T(0,1,0),vt.DEFAULT_MATRIX_AUTO_UPDATE=!0,vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qi=new T,_r=new T,Qh=new T,Mr=new T,xs=new T,ys=new T,tm=new T,$h=new T,eu=new T,tu=new T,nu=new bt,iu=new bt,ru=new bt,Sr=class n{constructor(e=new T,t=new T,i=new T){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),qi.subVectors(e,t),r.cross(qi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){qi.subVectors(r,t),_r.subVectors(i,t),Qh.subVectors(e,t);let s=qi.dot(qi),o=qi.dot(_r),l=qi.dot(Qh),c=_r.dot(_r),h=_r.dot(Qh),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(s*h-o*l)*d;return a.set(1-f-p,p,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Mr)!==null&&Mr.x>=0&&Mr.y>=0&&Mr.x+Mr.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Mr.x),l.addScaledVector(s,Mr.y),l.addScaledVector(o,Mr.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return nu.setScalar(0),iu.setScalar(0),ru.setScalar(0),nu.fromBufferAttribute(e,t),iu.fromBufferAttribute(e,i),ru.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(nu,a.x),s.addScaledVector(iu,a.y),s.addScaledVector(ru,a.z),s}static isFrontFacing(e,t,i,r){return qi.subVectors(i,t),_r.subVectors(e,t),qi.cross(_r).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),_r.subVectors(this.a,this.b),.5*qi.cross(_r).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;xs.subVectors(r,i),ys.subVectors(a,i),$h.subVectors(e,i);let l=xs.dot($h),c=ys.dot($h);if(l<=0&&c<=0)return t.copy(i);eu.subVectors(e,r);let h=xs.dot(eu),u=ys.dot(eu);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(xs,s);tu.subVectors(e,a);let f=xs.dot(tu),p=ys.dot(tu);if(p>=0&&f<=p)return t.copy(a);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(ys,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return tm.subVectors(a,r),o=(u-h)/(u-h+(f-p)),t.copy(r).addScaledVector(tm,o);let g=1/(m+v+d);return s=v*g,o=d*g,t.copy(i).addScaledVector(xs,s).addScaledVector(ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xr={h:0,s:0,l:0},Hl={h:0,s:0,l:0};function au(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=nt.workingColorSpace){if(e=id(e,1),t=bn(t,0,1),i=bn(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=au(s,a,e+1/3),this.g=au(s,a,e),this.b=au(s,a,e-1/3)}return nt.toWorkingColorSpace(this,r),this}setStyle(e,t=Qe){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qe){let i=Sg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qe){return nt.fromWorkingColorSpace(Hn.copy(this),e),65536*Math.round(bn(255*Hn.r,0,255))+256*Math.round(bn(255*Hn.g,0,255))+Math.round(bn(255*Hn.b,0,255))}getHexString(e=Qe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Hn.copy(this),t);let i=Hn.r,r=Hn.g,a=Hn.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Qe){nt.fromWorkingColorSpace(Hn.copy(this),e);let t=Hn.r,i=Hn.g,r=Hn.b;return e!==Qe?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Xr),this.setHSL(Xr.h+e,Xr.s+t,Xr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xr),e.getHSL(Hl);let i=jo(Xr.h,Hl.h,t),r=jo(Xr.s,Hl.s,t),a=jo(Xr.l,Hl.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new pe;pe.NAMES=Sg;var lb=0,li=class extends Er{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lb++}),this.uuid=Ei(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Au,this.blendDst=Eu,this.blendEquation=Pa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Au&&(i.blendSrc=this.blendSrc),this.blendDst!==Eu&&(i.blendDst=this.blendDst),this.blendEquation!==Pa&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ut=class extends li{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},T_=cb();function cb(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var fn=new T,Wl=new ae,lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=nd,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wl.fromBufferAttribute(this,t),Wl.applyMatrix3(e),this.setXY(t,Wl.x,Wl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Xi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Tt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),r=Tt(r,this.array),a=Tt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nd&&(e.usage=this.usage),e}};var Ac=class extends lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ec=class extends lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pe=class extends lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},hb=0,Ai=new Ce,su=new vt,_s=new T,pi=new Dt,Do=new Dt,Tn=new T,Be=class n extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wg(e)?Ec:Ac)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ke().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,i){return Ai.makeTranslation(e,t,i),this.applyMatrix4(Ai),this}scale(e,t,i){return Ai.makeScale(e,t,i),this.applyMatrix4(Ai),this}lookAt(e){return su.lookAt(e),su.updateMatrix(),this.applyMatrix4(su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Pe(i,3))}else{for(let i=0,r=t.count;i<r;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];pi.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new T,1/0);if(e){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Do.setFromBufferAttribute(o),this.morphTargetsRelative?(Tn.addVectors(pi.min,Do.min),pi.expandByPoint(Tn),Tn.addVectors(pi.max,Do.max),pi.expandByPoint(Tn)):(pi.expandByPoint(Do.min),pi.expandByPoint(Do.max))}pi.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Tn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Tn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Tn.fromBufferAttribute(o,c),l&&(_s.fromBufferAttribute(e,c),Tn.add(_s)),r=Math.max(r,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new lt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new T,l[C]=new T;let c=new T,h=new T,u=new T,d=new ae,f=new ae,p=new ae,v=new T,m=new T;function g(C,P,B){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,B),d.fromBufferAttribute(a,C),f.fromBufferAttribute(a,P),p.fromBufferAttribute(a,B),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let j=1/(f.x*p.y-p.x*f.y);isFinite(j)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(j),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(j),o[C].add(v),o[P].add(v),o[B].add(v),l[C].add(m),l[P].add(m),l[B].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,P=b.length;C<P;++C){let B=b[C],j=B.start;for(let H=j,X=j+B.count;H<X;H+=3)g(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let x=new T,y=new T,_=new T,M=new T;function S(C){_.fromBufferAttribute(r,C),M.copy(_);let P=o[C];x.copy(P),x.sub(_.multiplyScalar(_.dot(P))).normalize(),y.crossVectors(M,P);let B=y.dot(l[C])<0?-1:1;s.setXYZW(C,x.x,x.y,x.z,B)}for(let C=0,P=b.length;C<P;++C){let B=b[C],j=B.start;for(let H=j,X=j+B.count;H<X;H+=3)S(e.getX(H+0)),S(e.getX(H+1)),S(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new lt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new T,a=new T,s=new T,o=new T,l=new T,c=new T,h=new T,u=new T;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,p),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,m),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){f=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new lt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nm=new Ce,Ta=new Rr,jl=new oi,im=new T,ql=new T,Xl=new T,Kl=new T,ou=new T,Yl=new T,rm=new T,Jl=new T,Ne=class extends vt{constructor(e=new Be,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Yl.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(ou.fromBufferAttribute(u,e),s?Yl.addScaledVector(ou,h):Yl.addScaledVector(ou.sub(t),h))}t.add(Yl)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),jl.copy(i.boundingSphere),jl.applyMatrix4(a),Ta.copy(e.ray).recast(e.near),jl.containsPoint(Ta.origin)===!1&&(Ta.intersectSphere(jl,im)===null||Ta.origin.distanceToSquared(im)>(e.far-e.near)**2))return;nm.copy(a).invert(),Ta.copy(e.ray).applyMatrix4(nm),i.boundingBox!==null&&Ta.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Ta)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=s[m.materialIndex];for(let b=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));b<x;b+=3)r=Zl(this,g,e,i,c,h,u,o.getX(b),o.getX(b+1),o.getX(b+2)),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);p<v;p+=3)r=Zl(this,s,e,i,c,h,u,o.getX(p),o.getX(p+1),o.getX(p+2)),r&&(r.faceIndex=Math.floor(p/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=s[m.materialIndex];for(let b=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));b<x;b+=3)r=Zl(this,g,e,i,c,h,u,b,b+1,b+2),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);p<v;p+=3)r=Zl(this,s,e,i,c,h,u,p,p+1,p+2),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}};function Zl(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,ql),n.getVertexPosition(l,Xl),n.getVertexPosition(c,Kl);let h=(function(u,d,f,p,v,m,g,b){let x;if(x=d.side===1?p.intersectTriangle(g,m,v,!0,b):p.intersectTriangle(v,m,g,d.side===0,b),x===null)return null;Jl.copy(b),Jl.applyMatrix4(u.matrixWorld);let y=f.ray.origin.distanceTo(Jl);return y<f.near||y>f.far?null:{distance:y,point:Jl.clone(),object:u}})(n,e,t,i,ql,Xl,Kl,rm);if(h){let u=new T;Sr.getBarycoord(rm,ql,Xl,Kl,u),r&&(h.uv=Sr.getInterpolatedAttribute(r,o,l,c,u,new ae)),a&&(h.uv1=Sr.getInterpolatedAttribute(a,o,l,c,u,new ae)),s&&(h.normal=Sr.getInterpolatedAttribute(s,o,l,c,u,new T),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new T,materialIndex:0};Sr.getNormal(ql,Xl,Kl,d.normal),h.face=d,h.barycoord=u}return h}var or=class n extends Be{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,f=0;function p(v,m,g,b,x,y,_,M,S,C,P){let B=y/S,j=_/C,H=y/2,X=_/2,V=M/2,$=S+1,K=C+1,ie=0,ne=0,oe=new T;for(let de=0;de<K;de++){let ee=de*j-X;for(let se=0;se<$;se++){let ue=se*B-H;oe[v]=ue*b,oe[m]=ee*x,oe[g]=V,c.push(oe.x,oe.y,oe.z),oe[v]=0,oe[m]=0,oe[g]=M>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(se/S),u.push(1-de/C),ie+=1}}for(let de=0;de<C;de++)for(let ee=0;ee<S;ee++){let se=d+ee+$*de,ue=d+ee+$*(de+1),fe=d+(ee+1)+$*(de+1),ge=d+(ee+1)+$*de;l.push(se,ue,ge),l.push(ue,fe,ge),ne+=6}o.addGroup(f,ne,P),f+=ne,d+=ie}p("z","y","x",-1,-1,i,t,e,s,a,0),p("z","y","x",1,-1,i,t,-e,s,a,1),p("x","z","y",1,1,e,i,t,r,s,2),p("x","z","y",1,-1,e,i,-t,r,s,3),p("x","y","z",1,-1,e,t,i,r,a,4),p("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function js(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Zn(n){let e={};for(let t=0;t<n.length;t++){let i=js(n[t]);for(let r in i)e[r]=i[r]}return e}function Tg(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var ur={clone:js,merge:Zn},ht=class extends li{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},el=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Hs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kr=new T,am=new ae,sm=new ae,Kt=class extends el{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ws*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Us*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ws*Math.atan(Math.tan(.5*Us*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kr.x,Kr.y).multiplyScalar(-e/Kr.z),Kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kr.x,Kr.y).multiplyScalar(-e/Kr.z)}getViewSize(e,t){return this.getViewBounds(e,am,sm),t.subVectors(sm,am)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Us*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ms=-90,od=class extends vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kt(Ms,1,e,t);r.layers=this.layers,this.add(r);let a=new Kt(Ms,1,e,t);a.layers=this.layers,this.add(a);let s=new Kt(Ms,1,e,t);s.layers=this.layers,this.add(s);let o=new Kt(Ms,1,e,t);o.layers=this.layers,this.add(o);let l=new Kt(Ms,1,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Ms,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Hs)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==wc)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Rc=class extends An{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Os,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ld=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Rc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new or(5,5,5),a=new ht({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new Ne(r,a),o=t.minFilter;return t.minFilter===Tr&&(t.minFilter=gi),new od(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},lu=new T,ub=new T,db=new Ke,mi=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=lu.subVectors(i,t).cross(ub.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(lu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||db.getNormalMatrix(e),r=this.coplanarPoint(lu).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Aa=new oi,Ql=new T,qs=class{constructor(e=new mi,t=new mi,i=new mi,r=new mi,a=new mi,s=new mi){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],p=r[9],v=r[10],m=r[11],g=r[12],b=r[13],x=r[14],y=r[15];if(i[0].setComponents(l-a,d-c,m-f,y-g).normalize(),i[1].setComponents(l+a,d+c,m+f,y+g).normalize(),i[2].setComponents(l+s,d+h,m+p,y+b).normalize(),i[3].setComponents(l-s,d-h,m-p,y-b).normalize(),i[4].setComponents(l-o,d-u,m-v,y-x).normalize(),t===Hs)i[5].setComponents(l+o,d+u,m+v,y+x).normalize();else{if(t!==wc)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Aa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Aa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Aa)}intersectsSprite(e){return Aa.center.set(0,0,0),Aa.radius=.7071067811865476,Aa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Aa)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ql.x=r.normal.x>0?e.max.x:e.min.x,Ql.y=r.normal.y>0?e.max.y:e.min.y,Ql.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ag(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function fb(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],f=c[u];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let f=c[u];n.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var Jt=class n extends Be{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let b=g*d-s;for(let x=0;x<c;x++){let y=x*u-a;p.push(y,-b,0),v.push(0,0,1),m.push(x/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let x=b+c*g,y=b+c*(g+1),_=b+1+c*(g+1),M=b+1+c*g;f.push(x,y,M),f.push(y,_,M)}this.setIndex(f),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ze={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},xe={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ar={basic:{uniforms:Zn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Zn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new pe(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Zn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Zn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Zn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new pe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Zn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Zn([xe.points,xe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Zn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Zn([xe.common,xe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Zn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Zn([xe.sprite,xe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Zn([xe.common,xe.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Zn([xe.lights,xe.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};ar.physical={uniforms:Zn([ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var $l={r:0,b:0,g:0},Ea=new sr,pb=new Ce;function mb(n,e,t,i,r,a,s){let o=new pe(0),l,c,h=a===!0?0:1,u=null,d=0,f=null;function p(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB($l,Tg(n)),i.buffers.color.setClear($l.r,$l.g,$l.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let g=!1,b=p(m);b===null?v(o,h):b&&b.isColor&&(v(b,1),g=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(m,g){let b=p(g);b&&(b.isCubeTexture||b.mapping===Jc)?(c===void 0&&(c=new Ne(new or(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:js(ar.backgroundCube.uniforms),vertexShader:ar.backgroundCube.vertexShader,fragmentShader:ar.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,y,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Ea.copy(g.backgroundRotation),Ea.x*=-1,Ea.y*=-1,Ea.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ea.y*=-1,Ea.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pb.makeRotationFromEuler(Ea)),c.material.toneMapped=nt.getTransfer(b.colorSpace)!==_t,u===b&&d===b.version&&f===n.toneMapping||(c.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ne(new Jt(2,2),new ht({name:"BackgroundMaterial",uniforms:js(ar.background.uniforms),vertexShader:ar.background.vertexShader,fragmentShader:ar.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=nt.getTransfer(b.colorSpace)!==_t,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),u===b&&d===b.version&&f===n.toneMapping||(l.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function gb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function l(g){return n.deleteVertexArray(g)}function c(g){let b=[],x=[],y=[];for(let _=0;_<t;_++)b[_]=0,x[_]=0,y[_]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:x,attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let b=0,x=g.length;b<x;b++)g[b]=0}function u(g){d(g,0)}function d(g,b){let x=a.newAttributes,y=a.enabledAttributes,_=a.attributeDivisors;x[g]=1,y[g]===0&&(n.enableVertexAttribArray(g),y[g]=1),_[g]!==b&&(n.vertexAttribDivisor(g,b),_[g]=b)}function f(){let g=a.newAttributes,b=a.enabledAttributes;for(let x=0,y=b.length;x<y;x++)b[x]!==g[x]&&(n.disableVertexAttribArray(x),b[x]=0)}function p(g,b,x,y,_,M,S){S===!0?n.vertexAttribIPointer(g,b,x,_,M):n.vertexAttribPointer(g,b,x,y,_,M)}function v(){m(),s=!0,a!==r&&(a=r,o(a.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,b,x,y,_){let M=!1,S=(function(C,P,B){let j=B.wireframe===!0,H=i[C.id];H===void 0&&(H={},i[C.id]=H);let X=H[P.id];X===void 0&&(X={},H[P.id]=X);let V=X[j];return V===void 0&&(V=c(n.createVertexArray()),X[j]=V),V})(y,x,b);a!==S&&(a=S,o(a.object)),M=(function(C,P,B,j){let H=a.attributes,X=P.attributes,V=0,$=B.getAttributes();for(let K in $)if($[K].location>=0){let ie=H[K],ne=X[K];if(ne===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(ne=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(ne=C.instanceColor)),ie===void 0||ie.attribute!==ne||ne&&ie.data!==ne.data)return!0;V++}return a.attributesNum!==V||a.index!==j})(g,y,x,_),M&&(function(C,P,B,j){let H={},X=P.attributes,V=0,$=B.getAttributes();for(let K in $)if($[K].location>=0){let ie=X[K];ie===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor));let ne={};ne.attribute=ie,ie&&ie.data&&(ne.data=ie.data),H[K]=ne,V++}a.attributes=H,a.attributesNum=V,a.index=j})(g,y,x,_),_!==null&&e.update(_,n.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(C,P,B,j){h();let H=j.attributes,X=B.getAttributes(),V=P.defaultAttributeValues;for(let $ in X){let K=X[$];if(K.location>=0){let ie=H[$];if(ie===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor)),ie!==void 0){let ne=ie.normalized,oe=ie.itemSize,de=e.get(ie);if(de===void 0)continue;let ee=de.buffer,se=de.type,ue=de.bytesPerElement,fe=se===n.INT||se===n.UNSIGNED_INT||ie.gpuType===Zd;if(ie.isInterleavedBufferAttribute){let ge=ie.data,A=ge.stride,R=ie.offset;if(ge.isInstancedInterleavedBuffer){for(let z=0;z<K.locationSize;z++)d(K.location+z,ge.meshPerAttribute);C.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let z=0;z<K.locationSize;z++)u(K.location+z);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let z=0;z<K.locationSize;z++)p(K.location+z,oe/K.locationSize,se,ne,A*ue,(R+oe/K.locationSize*z)*ue,fe)}else{if(ie.isInstancedBufferAttribute){for(let ge=0;ge<K.locationSize;ge++)d(K.location+ge,ie.meshPerAttribute);C.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ge=0;ge<K.locationSize;ge++)u(K.location+ge);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let ge=0;ge<K.locationSize;ge++)p(K.location+ge,oe/K.locationSize,se,ne,oe*ue,oe/K.locationSize*ge*ue,fe)}}else if(V!==void 0){let ne=V[$];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(K.location,ne);break;case 3:n.vertexAttrib3fv(K.location,ne);break;case 4:n.vertexAttrib4fv(K.location,ne);break;default:n.vertexAttrib1fv(K.location,ne)}}}}f()})(g,b,x,y),_!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(_).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in i){let b=i[g];for(let x in b){let y=b[x];for(let _ in y)l(y[_].object),delete y[_];delete b[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let b=i[g.id];for(let x in b){let y=b[x];for(let _ in y)l(y[_].object),delete y[_];delete b[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let b in i){let x=i[b];if(x[g.id]===void 0)continue;let y=x[g.id];for(let _ in y)l(y[_].object),delete y[_];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function bb(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,i,1)}}}function vb(n,e,t,i){let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===Yi||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let f=d===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==$r&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Ki&&!f)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function xb(n){let e=this,t=null,i=0,r=!1,a=!1,s=new mi,o=new Ke,l={value:null,needsUpdate:!1};function c(h,u,d,f){let p=h!==null?h.length:0,v=null;if(p!==0){if(v=l.value,f!==!0||v===null){let m=d+4*p,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let b=0,x=d;b!==p;++b,x+=4)s.copy(h[b]).applyMatrix4(g,o),s.normal.toArray(v,x),v[x+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let f=h.clippingPlanes,p=h.clipIntersection,v=h.clipShadows,m=n.get(h);if(!r||f===null||f.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,b=4*g,x=m.clippingState||null;l.value=x,x=c(f,u,b,d);for(let y=0;y!==b;++y)x[y]=t[y];m.clippingState=x,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=g}}}function yb(n){let e=new WeakMap;function t(r,a){return a===Ru?r.mapping=Os:a===Cu&&(r.mapping=Fs),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===Ru||a===Cu){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new ld(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var lr=class extends el{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},om=[.125,.215,.35,.446,.526,.582],Uo=20,cu=new lr,lm=new pe,hu=null,uu=0,du=0,fu=!1,Ca=(1+Math.sqrt(5))/2,ws=1/Ca,cm=[new T(-Ca,ws,0),new T(Ca,ws,0),new T(-ws,0,Ca),new T(ws,0,Ca),new T(0,Ca,-ws),new T(0,Ca,ws),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],Cc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=um(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hu,uu,du),this._renderer.xr.enabled=fu,e.scissorTest=!1,ec(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Os||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:Qi,format:Yi,colorSpace:Zt,depthBuffer:!1},r=hm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hm(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+om.length;for(let d=0;d<u;d++){let f=Math.pow(2,h);l.push(f);let p=1/f;d>s-4?p=om[d-s+4-1]:d===0&&(p=0),c.push(p);let v=1/(f-2),m=-v,g=1+v,b=[m,m,g,m,g,g,m,m,g,g,m,g],x=6,y=6,_=3,M=2,S=1,C=new Float32Array(_*y*x),P=new Float32Array(M*y*x),B=new Float32Array(S*y*x);for(let H=0;H<x;H++){let X=H%3*2/3-1,V=H>2?0:-1,$=[X,V,0,X+2/3,V,0,X+2/3,V+1,0,X,V,0,X+2/3,V+1,0,X,V+1,0];C.set($,_*y*H),P.set(b,M*y*H);let K=[H,H,H,H,H,H];B.set(K,S*y*H)}let j=new Be;j.setAttribute("position",new lt(C,_)),j.setAttribute("uv",new lt(P,M)),j.setAttribute("faceIndex",new lt(B,S)),o.push(j),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Uo),h=new T(0,1,0);return new ht({name:"SphericalGaussianBlur",defines:{n:Uo,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:af(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,cu)}_sceneToCubeUV(e,t,i,r){let a=new Kt(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(lm),l.toneMapping=0,l.autoClear=!1;let u=new Ut({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Ne(new or,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(lm),f=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):m===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let g=this._cubeSize;ec(r,m*g,v>2?g:0,g,g),l.setRenderTarget(r),f&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Os||e.mapping===Fs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=dm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=um());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Ne(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;ec(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,cu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=cm[(r-a-1)%cm.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ne(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,f=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,p=a/f,v=isFinite(a)?1+Math.floor(3*p):Uo;v>Uo&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let y=0;y<Uo;++y){let _=y/p,M=Math.exp(-_*_/2);m.push(M),y===0?g+=M:y<v&&(g+=2*M)}for(let y=0;y<m.length;y++)m[y]=m[y]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=f,u.mipInt.value=b-i;let x=this._sizeLods[r];ec(t,3*x*(r>b-4?r-b+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,cu)}};function hm(n,e,t){let i=new Un(n,e,t);return i.texture.mapping=Jc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ec(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function um(){return new ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:af(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function dm(){return new ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function af(){return`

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
	`}function _b(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===Ru||a===Cu,o=a===Os||a===Fs;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Cc(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,f=6;for(let p=0;p<f;p++)u[p]!==void 0&&d++;return d===f})(h)?(t===null&&(t=new Cc(n)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Mb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ho("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function wb(n,e,t,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let f=0,p=d.length;f<p;f++)e.remove(d[f])}c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let m=0,g=v.length;m<g;m+=3){let b=v[m+0],x=v[m+1],y=v[m+2];c.push(b,x,x,y,y,b)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let b=m+0,x=m+1,y=m+2;c.push(b,x,x,y,y,b)}}}let f=new(wg(c)?Ec:Ac)(c,1);f.version=d;let p=a.get(l);p&&e.remove(p),a.set(l,f)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],n.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let f=0,p=d.length;f<p;f++)e.update(d[f],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function Sb(n,e,t){let i,r,a;function s(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*a,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*a),t.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=l[f]*h[f];t.update(d,i,1)}}}function Tb(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Ab(n,e,t){let i=new WeakMap,r=new bt;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===void 0||u.count!==h){let C=function(){M.dispose(),i.delete(s),s.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,p=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],m=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],b=0;d===!0&&(b=1),f===!0&&(b=2),p===!0&&(b=3);let x=s.attributes.position.count*b,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let _=new Float32Array(x*y*4*h),M=new Tc(_,x,y,h);M.type=Ki,M.needsUpdate=!0;let S=4*b;for(let P=0;P<h;P++){let B=v[P],j=m[P],H=g[P],X=x*y*4*P;for(let V=0;V<B.count;V++){let $=V*S;d===!0&&(r.fromBufferAttribute(B,V),_[X+$+0]=r.x,_[X+$+1]=r.y,_[X+$+2]=r.z,_[X+$+3]=0),f===!0&&(r.fromBufferAttribute(j,V),_[X+$+4]=r.x,_[X+$+5]=r.y,_[X+$+6]=r.z,_[X+$+7]=0),p===!0&&(r.fromBufferAttribute(H,V),_[X+$+8]=r.x,_[X+$+9]=r.y,_[X+$+10]=r.z,_[X+$+11]=H.itemSize===4?r.w:1)}}u={count:h,texture:M,size:new ae(x,y)},i.set(s,u),s.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let p=0;p<l.length;p++)d+=l[p];let f=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",f),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function Eb(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Pc=class extends An{constructor(e,t,i,r,a,s,o,l,c,h=1026){if(h!==Zo&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Zo&&(i=Da),i===void 0&&h===zs&&(i=Bs),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:si,this.minFilter=l!==void 0?l:si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Eg=new An,fm=new Pc(1,1),Rg=new Tc,Cg=new sd,Pg=new Rc,pm=[],mm=[],gm=new Float32Array(16),bm=new Float32Array(9),vm=new Float32Array(4);function Zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=pm[r];if(a===void 0&&(a=new Float32Array(r),pm[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function vn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function eh(n,e){let t=mm[e];t===void 0&&(t=new Int32Array(e),mm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Rb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Cb(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2fv(this.addr,e),xn(t,e)}}function Pb(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;n.uniform3fv(this.addr,e),xn(t,e)}}function Ib(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4fv(this.addr,e),xn(t,e)}}function Lb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,i))return;vm.set(i),n.uniformMatrix2fv(this.addr,!1,vm),xn(t,i)}}function Db(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,i))return;bm.set(i),n.uniformMatrix3fv(this.addr,!1,bm),xn(t,i)}}function Ub(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,i))return;gm.set(i),n.uniformMatrix4fv(this.addr,!1,gm),xn(t,i)}}function kb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Nb(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2iv(this.addr,e),xn(t,e)}}function Ob(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3iv(this.addr,e),xn(t,e)}}function Fb(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4iv(this.addr,e),xn(t,e)}}function Bb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zb(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2uiv(this.addr,e),xn(t,e)}}function Gb(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3uiv(this.addr,e),xn(t,e)}}function Vb(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4uiv(this.addr,e),xn(t,e)}}function Hb(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(fm.compareFunction=515,a=fm):a=Eg,t.setTexture2D(e||a,r)}function Wb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Cg,r)}function jb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Pg,r)}function qb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Rg,r)}function Xb(n,e){n.uniform1fv(this.addr,e)}function Kb(n,e){let t=Zs(e,this.size,2);n.uniform2fv(this.addr,t)}function Yb(n,e){let t=Zs(e,this.size,3);n.uniform3fv(this.addr,t)}function Jb(n,e){let t=Zs(e,this.size,4);n.uniform4fv(this.addr,t)}function Zb(n,e){let t=Zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Qb(n,e){let t=Zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $b(n,e){let t=Zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ev(n,e){n.uniform1iv(this.addr,e)}function tv(n,e){n.uniform2iv(this.addr,e)}function nv(n,e){n.uniform3iv(this.addr,e)}function iv(n,e){n.uniform4iv(this.addr,e)}function rv(n,e){n.uniform1uiv(this.addr,e)}function av(n,e){n.uniform2uiv(this.addr,e)}function sv(n,e){n.uniform3uiv(this.addr,e)}function ov(n,e){n.uniform4uiv(this.addr,e)}function lv(n,e,t){let i=this.cache,r=e.length,a=eh(t,r);vn(i,a)||(n.uniform1iv(this.addr,a),xn(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Eg,a[s])}function cv(n,e,t){let i=this.cache,r=e.length,a=eh(t,r);vn(i,a)||(n.uniform1iv(this.addr,a),xn(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Cg,a[s])}function hv(n,e,t){let i=this.cache,r=e.length,a=eh(t,r);vn(i,a)||(n.uniform1iv(this.addr,a),xn(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Pg,a[s])}function uv(n,e,t){let i=this.cache,r=e.length,a=eh(t,r);vn(i,a)||(n.uniform1iv(this.addr,a),xn(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Rg,a[s])}var cd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Rb;case 35664:return Cb;case 35665:return Pb;case 35666:return Ib;case 35674:return Lb;case 35675:return Db;case 35676:return Ub;case 5124:case 35670:return kb;case 35667:case 35671:return Nb;case 35668:case 35672:return Ob;case 35669:case 35673:return Fb;case 5125:return Bb;case 36294:return zb;case 36295:return Gb;case 36296:return Vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Hb;case 35679:case 36299:case 36307:return Wb;case 35680:case 36300:case 36308:case 36293:return jb;case 36289:case 36303:case 36311:case 36292:return qb}})(t.type)}},hd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Xb;case 35664:return Kb;case 35665:return Yb;case 35666:return Jb;case 35674:return Zb;case 35675:return Qb;case 35676:return $b;case 5124:case 35670:return ev;case 35667:case 35671:return tv;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return rv;case 36294:return av;case 36295:return sv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return uv}})(t.type)}},ud=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},pu=/(\w+)(\])?(\[|\.)?/g;function xm(n,e){n.seq.push(e),n.map[e.id]=e}function dv(n,e,t){let i=n.name,r=i.length;for(pu.lastIndex=0;;){let a=pu.exec(i),s=pu.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){xm(t,c===void 0?new cd(o,n,e):new hd(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new ud(o),xm(t,h)),t=h}}}var Ns=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);dv(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function ym(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var fv=0,_m=new Ke;function Mm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let f=u;f<d;f++){let p=f+1;h.push(`${p===l?">":" "} ${p}: ${c[f]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function pv(n,e){let t=(function(i){nt._getMatrix(_m,nt.workingColorSpace,i);let r=`mat3( ${_m.elements.map((a=>a.toFixed(4)))} )`;switch(nt.getTransfer(i)){case $c:return[r,"LinearTransferOETF"];case _t:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mv(n,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tc=new T;function gv(){return nt.getLuminanceCoefficients(tc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${tc.x.toFixed(4)}, ${tc.y.toFixed(4)}, ${tc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ko(n){return n!==""}function wm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function dd(n){return n.replace(bv,xv)}var vv=new Map;function xv(n,e){let t=Ze[e];if(t===void 0){let i=vv.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return dd(t)}var yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tm(n){return n.replace(yv,_v)}function _v(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Am(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Mv(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(j){let H="SHADOWMAP_TYPE_BASIC";return j.shadowMapType===1?H="SHADOWMAP_TYPE_PCF":j.shadowMapType===2?H="SHADOWMAP_TYPE_PCF_SOFT":j.shadowMapType===3&&(H="SHADOWMAP_TYPE_VSM"),H})(t),c=(function(j){let H="ENVMAP_TYPE_CUBE";if(j.envMap)switch(j.envMapMode){case Os:case Fs:H="ENVMAP_TYPE_CUBE";break;case Jc:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),h=(function(j){let H="ENVMAP_MODE_REFLECTION";return j.envMap&&j.envMapMode===Fs&&(H="ENVMAP_MODE_REFRACTION"),H})(t),u=(function(j){let H="ENVMAP_BLENDING_NONE";if(j.envMap)switch(j.combine){case 0:H="ENVMAP_BLENDING_MULTIPLY";break;case 1:H="ENVMAP_BLENDING_MIX";break;case 2:H="ENVMAP_BLENDING_ADD"}return H})(t),d=(function(j){let H=j.envMapCubeUVHeight;if(H===null)return null;let X=Math.log2(H)-2,V=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,X),112)),texelHeight:V,maxMip:X}})(t),f=(function(j){return[j.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",j.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)})(t),p=(function(j){let H=[];for(let X in j){let V=j[X];V!==!1&&H.push("#define "+X+" "+V)}return H.join(`
`)})(a),v=r.createProgram(),m,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ko).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ko).join(`
`),g.length>0&&(g+=`
`)):(m=[Am(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),g=[Am(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ze.tonemapping_pars_fragment:"",t.toneMapping!==0?mv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,pv("linearToOutputTexel",t.outputColorSpace),gv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),s=dd(s),s=wm(s,t),s=Sm(s,t),o=dd(o),o=wm(o,t),o=Sm(o,t),s=Tm(s),o=Tm(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Bp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=b+m+s,y=b+g+o,_=ym(r,r.VERTEX_SHADER,x),M=ym(r,r.FRAGMENT_SHADER,y);function S(j){if(n.debug.checkShaderErrors){let H=r.getProgramInfoLog(v).trim(),X=r.getShaderInfoLog(_).trim(),V=r.getShaderInfoLog(M).trim(),$=!0,K=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,_,M);else{let ie=Mm(r,_,"vertex"),ne=Mm(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+H+`
`+ie+`
`+ne)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):X!==""&&V!==""||(K=!1);K&&(j.diagnostics={runnable:$,programLog:H,vertexShader:{log:X,prefix:m},fragmentShader:{log:V,prefix:g}})}r.deleteShader(_),r.deleteShader(M),C=new Ns(r,v),P=(function(H,X){let V={},$=H.getProgramParameter(X,H.ACTIVE_ATTRIBUTES);for(let K=0;K<$;K++){let ie=H.getActiveAttrib(X,K),ne=ie.name,oe=1;ie.type===H.FLOAT_MAT2&&(oe=2),ie.type===H.FLOAT_MAT3&&(oe=3),ie.type===H.FLOAT_MAT4&&(oe=4),V[ne]={type:ie.type,location:H.getAttribLocation(X,ne),locationSize:oe}}return V})(r,v)}let C,P;r.attachShader(v,_),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return C===void 0&&S(this),C},this.getAttributes=function(){return P===void 0&&S(this),P};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(v,37297)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=M,this}var wv=0,fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new pd(e),t.set(e,i)),i}},pd=class{constructor(e){this.id=wv++,this.code=e,this.usedTimes=0}};function Sv(n,e,t,i,r,a,s){let o=new $o,l=new fd,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,b,x,y){let _=x.fog,M=y.geometry,S=m.isMeshStandardMaterial?x.environment:null,C=(m.isMeshStandardMaterial?t:e).get(m.envMap||S),P=C&&C.mapping===Jc?C.image.height:null,B=p[m.type];m.precision!==null&&(f=r.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));let j=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,H=j!==void 0?j.length:0,X,V,$,K,ie=0;if(M.morphAttributes.position!==void 0&&(ie=1),M.morphAttributes.normal!==void 0&&(ie=2),M.morphAttributes.color!==void 0&&(ie=3),B){let nr=ar[B];X=nr.vertexShader,V=nr.fragmentShader}else X=m.vertexShader,V=m.fragmentShader,l.update(m),$=l.getVertexShaderID(m),K=l.getFragmentShaderID(m);let ne=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),de=y.isInstancedMesh===!0,ee=y.isBatchedMesh===!0,se=!!m.map,ue=!!m.matcap,fe=!!C,ge=!!m.aoMap,A=!!m.lightMap,R=!!m.bumpMap,z=!!m.normalMap,F=!!m.displacementMap,L=!!m.emissiveMap,k=!!m.metalnessMap,w=!!m.roughnessMap,U=m.anisotropy>0,W=m.clearcoat>0,N=m.dispersion>0,I=m.iridescence>0,G=m.sheen>0,O=m.transmission>0,D=U&&!!m.anisotropyMap,J=W&&!!m.clearcoatMap,le=W&&!!m.clearcoatNormalMap,ce=W&&!!m.clearcoatRoughnessMap,be=I&&!!m.iridescenceMap,De=I&&!!m.iridescenceThicknessMap,Se=G&&!!m.sheenColorMap,_e=G&&!!m.sheenRoughnessMap,Te=!!m.specularMap,Ue=!!m.specularColorMap,je=!!m.specularIntensityMap,we=O&&!!m.transmissionMap,Ae=O&&!!m.thicknessMap,ft=!!m.gradientMap,Bt=!!m.alphaMap,hn=m.alphaTest>0,Ln=!!m.alphaHash,ai=!!m.extensions,Fi=0;m.toneMapped&&(ne!==null&&ne.isXRRenderTarget!==!0||(Fi=n.toneMapping));let q={shaderID:B,shaderType:m.type,shaderName:m.name,vertexShader:X,fragmentShader:V,defines:m.defines,customVertexShaderID:$,customFragmentShaderID:K,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:ee,batchingColor:ee&&y._colorsTexture!==null,instancing:de,instancingColor:de&&y.instanceColor!==null,instancingMorph:de&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Zt,alphaToCoverage:!!m.alphaToCoverage,map:se,matcap:ue,envMap:fe,envMapMode:fe&&C.mapping,envMapCubeUVHeight:P,aoMap:ge,lightMap:A,bumpMap:R,normalMap:z,displacementMap:d&&F,emissiveMap:L,normalMapObjectSpace:z&&m.normalMapType===1,normalMapTangentSpace:z&&m.normalMapType===0,metalnessMap:k,roughnessMap:w,anisotropy:U,anisotropyMap:D,clearcoat:W,clearcoatMap:J,clearcoatNormalMap:le,clearcoatRoughnessMap:ce,dispersion:N,iridescence:I,iridescenceMap:be,iridescenceThicknessMap:De,sheen:G,sheenColorMap:Se,sheenRoughnessMap:_e,specularMap:Te,specularColorMap:Ue,specularIntensityMap:je,transmission:O,transmissionMap:we,thicknessMap:Ae,gradientMap:ft,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Bt,alphaTest:hn,alphaHash:Ln,combine:m.combine,mapUv:se&&v(m.map.channel),aoMapUv:ge&&v(m.aoMap.channel),lightMapUv:A&&v(m.lightMap.channel),bumpMapUv:R&&v(m.bumpMap.channel),normalMapUv:z&&v(m.normalMap.channel),displacementMapUv:F&&v(m.displacementMap.channel),emissiveMapUv:L&&v(m.emissiveMap.channel),metalnessMapUv:k&&v(m.metalnessMap.channel),roughnessMapUv:w&&v(m.roughnessMap.channel),anisotropyMapUv:D&&v(m.anisotropyMap.channel),clearcoatMapUv:J&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:le&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:De&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:_e&&v(m.sheenRoughnessMap.channel),specularMapUv:Te&&v(m.specularMap.channel),specularColorMapUv:Ue&&v(m.specularColorMap.channel),specularIntensityMapUv:je&&v(m.specularIntensityMap.channel),transmissionMapUv:we&&v(m.transmissionMap.channel),thicknessMapUv:Ae&&v(m.thicknessMap.channel),alphaMapUv:Bt&&v(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(z||U),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!M.attributes.uv&&(se||Bt),fog:!!_,useFog:m.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:oe,skinning:y.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:ie,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fi,decodeVideoTexture:se&&m.map.isVideoTexture===!0&&nt.getTransfer(m.map.colorSpace)===_t,decodeVideoTextureEmissive:L&&m.emissiveMap.isVideoTexture===!0&&nt.getTransfer(m.emissiveMap.colorSpace)===_t,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ai&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ai&&m.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return q.vertexUv1s=c.has(1),q.vertexUv2s=c.has(2),q.vertexUv3s=c.has(3),c.clear(),q},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let b in m.defines)g.push(b),g.push(m.defines[b]);return m.isRawShaderMaterial===!1&&((function(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)})(g,m),(function(b,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),b.push(o.mask)})(g,m),g.push(n.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=p[m.type],b;if(g){let x=ar[g];b=ur.clone(x.uniforms)}else b=m.uniforms;return b},acquireProgram:function(m,g){let b;for(let x=0,y=h.length;x<y;x++){let _=h[x];if(_.cacheKey===g){b=_,++b.usedTimes;break}}return b===void 0&&(b=new Mv(n,g,m,a),h.push(b)),b},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Tv(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function Av(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Em(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rm(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||Av),i.length>1&&i.sort(o||Em),r.length>1&&r.sort(o||Em)}}}function Ev(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Rm,n.set(e,[r])):t>=i.length?(r=new Rm,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function Rv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new pe};break;case"SpotLight":t={position:new T,direction:new T,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new T,halfWidth:new T,halfHeight:new T}}return n[e.id]=t,t}}}var Cv=0;function Pv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Iv(n){let e=new Rv,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new T);let r=new T,a=new Ce,s=new Ce;return{setup:function(o){let l=0,c=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,d=0,f=0,p=0,v=0,m=0,g=0,b=0,x=0,y=0,_=0;o.sort(Pv);for(let S=0,C=o.length;S<C;S++){let P=o[S],B=P.color,j=P.intensity,H=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=B.r*j,c+=B.g*j,h+=B.b*j;else if(P.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],j);_++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,K=t.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.directionalShadow[u]=K,i.directionalShadowMap[u]=X,i.directionalShadowMatrix[u]=P.shadow.matrix,m++}i.directional[u]=V,u++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(B).multiplyScalar(j),V.distance=H,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[f]=V;let $=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,$.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[f]=$.matrix,P.castShadow){let K=t.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.spotShadow[f]=K,i.spotShadowMap[f]=X,b++}f++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(B).multiplyScalar(j),V.halfWidth.set(.5*P.width,0,0),V.halfHeight.set(0,.5*P.height,0),i.rectArea[p]=V,p++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let $=P.shadow,K=t.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,K.shadowCameraNear=$.camera.near,K.shadowCameraFar=$.camera.far,i.pointShadow[d]=K,i.pointShadowMap[d]=X,i.pointShadowMatrix[d]=P.shadow.matrix,g++}i.point[d]=V,d++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(j),V.groundColor.copy(P.groundColor).multiplyScalar(j),i.hemi[v]=V,v++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let M=i.hash;M.directionalLength===u&&M.pointLength===d&&M.spotLength===f&&M.rectAreaLength===p&&M.hemiLength===v&&M.numDirectionalShadows===m&&M.numPointShadows===g&&M.numSpotShadows===b&&M.numSpotMaps===x&&M.numLightProbes===_||(i.directional.length=u,i.spot.length=f,i.rectArea.length=p,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=b+x-y,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=_,M.directionalLength=u,M.pointLength=d,M.spotLength=f,M.rectAreaLength=p,M.hemiLength=v,M.numDirectionalShadows=m,M.numPointShadows=g,M.numSpotShadows=b,M.numSpotMaps=x,M.numLightProbes=_,i.version=Cv++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,f=0,p=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let g=o[v];if(g.isDirectionalLight){let b=i.directional[c];b.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),c++}else if(g.isSpotLight){let b=i.spot[u];b.position.setFromMatrixPosition(g.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),u++}else if(g.isRectAreaLight){let b=i.rectArea[d];b.position.setFromMatrixPosition(g.matrixWorld),b.position.applyMatrix4(p),s.identity(),a.copy(g.matrixWorld),a.premultiply(p),s.extractRotation(a),b.halfWidth.set(.5*g.width,0,0),b.halfHeight.set(0,.5*g.height,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let b=i.point[h];b.position.setFromMatrixPosition(g.matrixWorld),b.position.applyMatrix4(p),h++}else if(g.isHemisphereLight){let b=i.hemi[f];b.direction.setFromMatrixPosition(g.matrixWorld),b.direction.transformDirection(p),f++}}},state:i}}function Cm(n){let e=new Iv(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function Lv(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new Cm(n),e.set(t,[a])):i>=r.length?(a=new Cm(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}var md=class extends li{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gd=class extends li{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Dv(n,e,t){let i=new qs,r=new ae,a=new ae,s=new bt,o=new md({depthPacking:3201}),l=new gd,c={},h=t.maxTextureSize,u={[Kd]:1,[Yc]:0,[jn]:2},d=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Be;p.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function b(M,S){let C=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Un(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,C,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,C,f,v,null)}function x(M,S,C,P){let B=null,j=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(j!==void 0)B=j;else if(B=C.isPointLight===!0?l:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let H=B.uuid,X=S.uuid,V=c[H];V===void 0&&(V={},c[H]=V);let $=V[X];$===void 0&&($=B.clone(),V[X]=$,S.addEventListener("dispose",_)),B=$}return B.visible=S.visible,B.wireframe=S.wireframe,B.side=P===3?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:u[S.side],B.alphaMap=S.alphaMap,B.alphaTest=S.alphaTest,B.map=S.map,B.clipShadows=S.clipShadows,B.clippingPlanes=S.clippingPlanes,B.clipIntersection=S.clipIntersection,B.displacementMap=S.displacementMap,B.displacementScale=S.displacementScale,B.displacementBias=S.displacementBias,B.wireframeLinewidth=S.wireframeLinewidth,B.linewidth=S.linewidth,C.isPointLight===!0&&B.isMeshDistanceMaterial===!0&&(n.properties.get(B).light=C),B}function y(M,S,C,P,B){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===3)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let H=e.update(M),X=M.material;if(Array.isArray(X)){let V=H.groups;for(let $=0,K=V.length;$<K;$++){let ie=V[$],ne=X[ie.materialIndex];if(ne&&ne.visible){let oe=x(M,ne,P,B);M.onBeforeShadow(n,M,S,C,H,oe,ie),n.renderBufferDirect(C,null,H,oe,M,ie),M.onAfterShadow(n,M,S,C,H,oe,ie)}}}else if(X.visible){let V=x(M,X,P,B);M.onBeforeShadow(n,M,S,C,H,V,null),n.renderBufferDirect(C,null,H,V,M,null),M.onAfterShadow(n,M,S,C,H,V,null)}}let j=M.children;for(let H=0,X=j.length;H<X;H++)y(j[H],S,C,P,B)}function _(M){M.target.removeEventListener("dispose",_);for(let S in c){let C=c[S],P=M.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}this.render=function(M,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let P=n.getRenderTarget(),B=n.getActiveCubeFace(),j=n.getActiveMipmapLevel(),H=n.state;H.setBlending(0),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let X=g!==3&&this.type===3,V=g===3&&this.type!==3;for(let $=0,K=M.length;$<K;$++){let ie=M[$],ne=ie.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;r.copy(ne.mapSize);let oe=ne.getFrameExtents();if(r.multiply(oe),a.copy(ne.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/oe.x),r.x=a.x*oe.x,ne.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/oe.y),r.y=a.y*oe.y,ne.mapSize.y=a.y)),ne.map===null||X===!0||V===!0){let ee=this.type!==3?{minFilter:si,magFilter:si}:{};ne.map!==null&&ne.map.dispose(),ne.map=new Un(r.x,r.y,ee),ne.map.texture.name=ie.name+".shadowMap",ne.camera.updateProjectionMatrix()}n.setRenderTarget(ne.map),n.clear();let de=ne.getViewportCount();for(let ee=0;ee<de;ee++){let se=ne.getViewport(ee);s.set(a.x*se.x,a.y*se.y,a.x*se.z,a.y*se.w),H.viewport(s),ne.updateMatrices(ie,ee),i=ne.getFrustum(),y(S,C,ne.camera,ie,this.type)}ne.isPointLightShadow!==!0&&this.type===3&&b(ne,C),ne.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,B,j)}}var Uv={[U1]:1,[N1]:6,[F1]:7,[O1]:5,[k1]:0,[z1]:2,[G1]:4,[B1]:3};function kv(n,e){let t=new function(){let w=!1,U=new bt,W=null,N=new bt(0,0,0,0);return{setMask:function(I){W===I||w||(n.colorMask(I,I,I,I),W=I)},setLocked:function(I){w=I},setClear:function(I,G,O,D,J){J===!0&&(I*=D,G*=D,O*=D),U.set(I,G,O,D),N.equals(U)===!1&&(n.clearColor(I,G,O,D),N.copy(U))},reset:function(){w=!1,W=null,N.set(-1,0,0,0)}}},i=new function(){let w=!1,U=!1,W=null,N=null,I=null;return{setReversed:function(G){if(U!==G){let O=e.get("EXT_clip_control");U?O.clipControlEXT(O.LOWER_LEFT_EXT,O.ZERO_TO_ONE_EXT):O.clipControlEXT(O.LOWER_LEFT_EXT,O.NEGATIVE_ONE_TO_ONE_EXT);let D=I;I=null,this.setClear(D)}U=G},getReversed:function(){return U},setTest:function(G){G?fe(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(G){W===G||w||(n.depthMask(G),W=G)},setFunc:function(G){if(U&&(G=Uv[G]),N!==G){switch(G){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}N=G}},setLocked:function(G){w=G},setClear:function(G){I!==G&&(U&&(G=1-G),n.clearDepth(G),I=G)},reset:function(){w=!1,W=null,N=null,I=null,U=!1}}},r=new function(){let w=!1,U=null,W=null,N=null,I=null,G=null,O=null,D=null,J=null;return{setTest:function(le){w||(le?fe(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(le){U===le||w||(n.stencilMask(le),U=le)},setFunc:function(le,ce,be){W===le&&N===ce&&I===be||(n.stencilFunc(le,ce,be),W=le,N=ce,I=be)},setOp:function(le,ce,be){G===le&&O===ce&&D===be||(n.stencilOp(le,ce,be),G=le,O=ce,D=be)},setLocked:function(le){w=le},setClear:function(le){J!==le&&(n.clearStencil(le),J=le)},reset:function(){w=!1,U=null,W=null,N=null,I=null,G=null,O=null,D=null,J=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,p=null,v=null,m=null,g=null,b=null,x=null,y=new pe(0,0,0),_=0,M=!1,S=null,C=null,P=null,B=null,j=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,V=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec($)[1]),X=V>=1):$.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=V>=2);let K=null,ie={},ne=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),de=new bt().fromArray(ne),ee=new bt().fromArray(oe);function se(w,U,W,N){let I=new Uint8Array(4),G=n.createTexture();n.bindTexture(w,G),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let O=0;O<W;O++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(U,0,n.RGBA,1,1,N,0,n.RGBA,n.UNSIGNED_BYTE,I):n.texImage2D(U+O,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,I);return G}let ue={};function fe(w){o[w]!==!0&&(n.enable(w),o[w]=!0)}function ge(w){o[w]!==!1&&(n.disable(w),o[w]=!1)}ue[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),fe(n.DEPTH_TEST),i.setFunc(3),F(!1),L(1),fe(n.CULL_FACE),z(0);let A={[Pa]:n.FUNC_ADD,[x1]:n.FUNC_SUBTRACT,[y1]:n.FUNC_REVERSE_SUBTRACT};A[103]=n.MIN,A[104]=n.MAX;let R={[_1]:n.ZERO,[M1]:n.ONE,[w1]:n.SRC_COLOR,[Au]:n.SRC_ALPHA,[C1]:n.SRC_ALPHA_SATURATE,[E1]:n.DST_COLOR,[T1]:n.DST_ALPHA,[S1]:n.ONE_MINUS_SRC_COLOR,[Eu]:n.ONE_MINUS_SRC_ALPHA,[R1]:n.ONE_MINUS_DST_COLOR,[A1]:n.ONE_MINUS_DST_ALPHA,[P1]:n.CONSTANT_COLOR,[I1]:n.ONE_MINUS_CONSTANT_COLOR,[L1]:n.CONSTANT_ALPHA,[D1]:n.ONE_MINUS_CONSTANT_ALPHA};function z(w,U,W,N,I,G,O,D,J,le){if(w!==0){if(d===!1&&(fe(n.BLEND),d=!0),w===5)I=I||U,G=G||W,O=O||N,U===p&&I===g||(n.blendEquationSeparate(A[U],A[I]),p=U,g=I),W===v&&N===m&&G===b&&O===x||(n.blendFuncSeparate(R[W],R[N],R[G],R[O]),v=W,m=N,b=G,x=O),D.equals(y)!==!1&&J===_||(n.blendColor(D.r,D.g,D.b,J),y.copy(D),_=J),f=w,M=!1;else if(w!==f||le!==M){if(p===Pa&&g===Pa||(n.blendEquation(n.FUNC_ADD),p=Pa,g=Pa),le)switch(w){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}v=null,m=null,b=null,x=null,y.set(0,0,0),_=0,f=w,M=le}}else d===!0&&(ge(n.BLEND),d=!1)}function F(w){S!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),S=w)}function L(w){w!==0?(fe(n.CULL_FACE),w!==C&&(w===1?n.cullFace(n.BACK):w===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),C=w}function k(w,U,W){w?(fe(n.POLYGON_OFFSET_FILL),B===U&&j===W||(n.polygonOffset(U,W),B=U,j=W)):ge(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:fe,disable:ge,bindFramebuffer:function(w,U){return l[w]!==U&&(n.bindFramebuffer(w,U),l[w]=U,w===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=U),w===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=U),!0)},drawBuffers:function(w,U){let W=h,N=!1;if(w){W=c.get(U),W===void 0&&(W=[],c.set(U,W));let I=w.textures;if(W.length!==I.length||W[0]!==n.COLOR_ATTACHMENT0){for(let G=0,O=I.length;G<O;G++)W[G]=n.COLOR_ATTACHMENT0+G;W.length=I.length,N=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,N=!0);N&&n.drawBuffers(W)},useProgram:function(w){return u!==w&&(n.useProgram(w),u=w,!0)},setBlending:z,setMaterial:function(w,U){w.side===2?ge(n.CULL_FACE):fe(n.CULL_FACE);let W=w.side===1;U&&(W=!W),F(W),w.blending===1&&w.transparent===!1?z(0):z(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),i.setFunc(w.depthFunc),i.setTest(w.depthTest),i.setMask(w.depthWrite),t.setMask(w.colorWrite);let N=w.stencilWrite;r.setTest(N),N&&(r.setMask(w.stencilWriteMask),r.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),r.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),k(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:F,setCullFace:L,setLineWidth:function(w){w!==P&&(X&&n.lineWidth(w),P=w)},setPolygonOffset:k,setScissorTest:function(w){w?fe(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=n.TEXTURE0+H-1),K!==w&&(n.activeTexture(w),K=w)},bindTexture:function(w,U,W){W===void 0&&(W=K===null?n.TEXTURE0+H-1:K);let N=ie[W];N===void 0&&(N={type:void 0,texture:void 0},ie[W]=N),N.type===w&&N.texture===U||(K!==W&&(n.activeTexture(W),K=W),n.bindTexture(w,U||ue[w]),N.type=w,N.texture=U)},unbindTexture:function(){let w=ie[K];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,U){let W=s.get(U);W===void 0&&(W=new WeakMap,s.set(U,W));let N=W.get(w);N===void 0&&(N=n.getUniformBlockIndex(U,w.name),W.set(w,N))},uniformBlockBinding:function(w,U){let W=s.get(U).get(w);a.get(U)!==W&&(n.uniformBlockBinding(U,W,w.__bindingPointIndex),a.set(U,W))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){de.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),de.copy(w))},viewport:function(w){ee.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),ee.copy(w))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},K=null,ie={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,p=null,v=null,m=null,g=null,b=null,x=null,y=new pe(0,0,0),_=0,M=!1,S=null,C=null,P=null,B=null,j=null,de.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function Pm(n,e,t,i){let r=(function(a){switch(a){case $r:case fg:return{byteLength:1,components:1};case Jo:case pg:case Qi:return{byteLength:2,components:1};case Qd:case $d:return{byteLength:2,components:4};case Da:case Zd:case Ki:return{byteLength:4,components:1};case mg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case gg:case vg:return n*e;case xg:return n*e*2;case ef:case tf:return n*e/r.components*r.byteLength;case yg:case nf:return n*e*2/r.components*r.byteLength;case bg:return n*e*3/r.components*r.byteLength;case Yi:case rf:return n*e*4/r.components*r.byteLength;case bc:case vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xc:case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Iu:case Du:return Math.max(n,16)*Math.max(e,8)/4;case Pu:case Lu:return Math.max(n,8)*Math.max(e,8)/2;case Uu:case ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nu:case Ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Gu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Vu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ju:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case qu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Xu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ku:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ju:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _c:case Zu:case Qu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _g:case $u:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ed:case td:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nv(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,R){return f?new OffscreenCanvas(A,R):Qo("canvas")}function v(A,R,z){let F=1,L=ge(A);if((L.width>z||L.height>z)&&(F=z/Math.max(L.width,L.height)),F<1){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let k=Math.floor(F*L.width),w=Math.floor(F*L.height);u===void 0&&(u=p(k,w));let U=R?p(k,w):u;return U.width=k,U.height=w,U.getContext("2d").drawImage(A,0,0,k,w),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+k+"x"+w+")."),U}return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),A}return A}function m(A){return A.generateMipmaps}function g(A){n.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(A,R,z,F,L=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let k=R;if(R===n.RED&&(z===n.FLOAT&&(k=n.R32F),z===n.HALF_FLOAT&&(k=n.R16F),z===n.UNSIGNED_BYTE&&(k=n.R8)),R===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(k=n.R8UI),z===n.UNSIGNED_SHORT&&(k=n.R16UI),z===n.UNSIGNED_INT&&(k=n.R32UI),z===n.BYTE&&(k=n.R8I),z===n.SHORT&&(k=n.R16I),z===n.INT&&(k=n.R32I)),R===n.RG&&(z===n.FLOAT&&(k=n.RG32F),z===n.HALF_FLOAT&&(k=n.RG16F),z===n.UNSIGNED_BYTE&&(k=n.RG8)),R===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(k=n.RG8UI),z===n.UNSIGNED_SHORT&&(k=n.RG16UI),z===n.UNSIGNED_INT&&(k=n.RG32UI),z===n.BYTE&&(k=n.RG8I),z===n.SHORT&&(k=n.RG16I),z===n.INT&&(k=n.RG32I)),R===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(k=n.RGB8UI),z===n.UNSIGNED_SHORT&&(k=n.RGB16UI),z===n.UNSIGNED_INT&&(k=n.RGB32UI),z===n.BYTE&&(k=n.RGB8I),z===n.SHORT&&(k=n.RGB16I),z===n.INT&&(k=n.RGB32I)),R===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(k=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(k=n.RGBA16UI),z===n.UNSIGNED_INT&&(k=n.RGBA32UI),z===n.BYTE&&(k=n.RGBA8I),z===n.SHORT&&(k=n.RGBA16I),z===n.INT&&(k=n.RGBA32I)),R===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(k=n.RGB9_E5),R===n.RGBA){let w=L?$c:nt.getTransfer(F);z===n.FLOAT&&(k=n.RGBA32F),z===n.HALF_FLOAT&&(k=n.RGBA16F),z===n.UNSIGNED_BYTE&&(k=w===_t?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(k=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(k=n.RGB5_A1)}return k!==n.R16F&&k!==n.R32F&&k!==n.RG16F&&k!==n.RG32F&&k!==n.RGBA16F&&k!==n.RGBA32F||e.get("EXT_color_buffer_float"),k}function y(A,R){let z;return A?R===null||R===Da||R===Bs?z=n.DEPTH24_STENCIL8:R===Ki?z=n.DEPTH32F_STENCIL8:R===Jo&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Da||R===Bs?z=n.DEPTH_COMPONENT24:R===Ki?z=n.DEPTH_COMPONENT32F:R===Jo&&(z=n.DEPTH_COMPONENT16),z}function _(A,R){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==si&&A.minFilter!==gi?Math.log2(Math.max(R.width,R.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?R.mipmaps.length:1}function M(A){let R=A.target;R.removeEventListener("dispose",M),(function(z){let F=i.get(z);if(F.__webglInit===void 0)return;let L=z.source,k=d.get(L);if(k){let w=k[F.__cacheKey];w.usedTimes--,w.usedTimes===0&&C(z),Object.keys(k).length===0&&d.delete(L)}i.remove(z)})(R),R.isVideoTexture&&h.delete(R)}function S(A){let R=A.target;R.removeEventListener("dispose",S),(function(z){let F=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(F.__webglFramebuffer[k]))for(let w=0;w<F.__webglFramebuffer[k].length;w++)n.deleteFramebuffer(F.__webglFramebuffer[k][w]);else n.deleteFramebuffer(F.__webglFramebuffer[k]);F.__webglDepthbuffer&&n.deleteRenderbuffer(F.__webglDepthbuffer[k])}else{if(Array.isArray(F.__webglFramebuffer))for(let k=0;k<F.__webglFramebuffer.length;k++)n.deleteFramebuffer(F.__webglFramebuffer[k]);else n.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&n.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&n.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let k=0;k<F.__webglColorRenderbuffer.length;k++)F.__webglColorRenderbuffer[k]&&n.deleteRenderbuffer(F.__webglColorRenderbuffer[k]);F.__webglDepthRenderbuffer&&n.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let L=z.textures;for(let k=0,w=L.length;k<w;k++){let U=i.get(L[k]);U.__webglTexture&&(n.deleteTexture(U.__webglTexture),s.memory.textures--),i.remove(L[k])}i.remove(z)})(R)}function C(A){let R=i.get(A);n.deleteTexture(R.__webglTexture);let z=A.source;delete d.get(z)[R.__cacheKey],s.memory.textures--}let P=0;function B(A,R){let z=i.get(A);if(A.isVideoTexture&&(function(F){let L=s.render.frame;h.get(F)!==L&&(h.set(F,L),F.update())})(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){let F=A.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(F.complete!==!1)return void K(z,A,R);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+R)}let j={[bi]:n.REPEAT,[La]:n.CLAMP_TO_EDGE,[Yo]:n.MIRRORED_REPEAT},H={[si]:n.NEAREST,[Jd]:n.NEAREST_MIPMAP_NEAREST,[Ps]:n.NEAREST_MIPMAP_LINEAR,[gi]:n.LINEAR,[Wo]:n.LINEAR_MIPMAP_NEAREST,[Tr]:n.LINEAR_MIPMAP_LINEAR},X={[W1]:n.NEVER,[Z1]:n.ALWAYS,[j1]:n.LESS,[X1]:n.LEQUAL,[q1]:n.EQUAL,[J1]:n.GEQUAL,[K1]:n.GREATER,[Y1]:n.NOTEQUAL};function V(A,R){if(R.type!==Ki||e.has("OES_texture_float_linear")!==!1||R.magFilter!==gi&&R.magFilter!==Wo&&R.magFilter!==Ps&&R.magFilter!==Tr&&R.minFilter!==gi&&R.minFilter!==Wo&&R.minFilter!==Ps&&R.minFilter!==Tr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,j[R.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,j[R.wrapT]),A!==n.TEXTURE_3D&&A!==n.TEXTURE_2D_ARRAY||n.texParameteri(A,n.TEXTURE_WRAP_R,j[R.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,H[R.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,H[R.minFilter]),R.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,X[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===si||R.minFilter!==Ps&&R.minFilter!==Tr||R.type===Ki&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function $(A,R){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,R.addEventListener("dispose",M));let F=R.source,L=d.get(F);L===void 0&&(L={},d.set(F,L));let k=(function(w){let U=[];return U.push(w.wrapS),U.push(w.wrapT),U.push(w.wrapR||0),U.push(w.magFilter),U.push(w.minFilter),U.push(w.anisotropy),U.push(w.internalFormat),U.push(w.format),U.push(w.type),U.push(w.generateMipmaps),U.push(w.premultiplyAlpha),U.push(w.flipY),U.push(w.unpackAlignment),U.push(w.colorSpace),U.join()})(R);if(k!==A.__cacheKey){L[k]===void 0&&(L[k]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,z=!0),L[k].usedTimes++;let w=L[A.__cacheKey];w!==void 0&&(L[A.__cacheKey].usedTimes--,w.usedTimes===0&&C(R)),A.__cacheKey=k,A.__webglTexture=L[k].texture}return z}function K(A,R,z){let F=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(F=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(F=n.TEXTURE_3D);let L=$(A,R),k=R.source;t.bindTexture(F,A.__webglTexture,n.TEXTURE0+z);let w=i.get(k);if(k.version!==w.__version||L===!0){t.activeTexture(n.TEXTURE0+z);let U=nt.getPrimaries(nt.workingColorSpace),W=R.colorSpace===Cs?null:nt.getPrimaries(R.colorSpace),N=R.colorSpace===Cs||U===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let I=v(R.image,!1,r.maxTextureSize);I=fe(R,I);let G=a.convert(R.format,R.colorSpace),O=a.convert(R.type),D,J=x(R.internalFormat,G,O,R.colorSpace,R.isVideoTexture);V(F,R);let le=R.mipmaps,ce=R.isVideoTexture!==!0,be=w.__version===void 0||L===!0,De=k.dataReady,Se=_(R,I);if(R.isDepthTexture)J=y(R.format===zs,R.type),be&&(ce?t.texStorage2D(n.TEXTURE_2D,1,J,I.width,I.height):t.texImage2D(n.TEXTURE_2D,0,J,I.width,I.height,0,G,O,null));else if(R.isDataTexture)if(le.length>0){ce&&be&&t.texStorage2D(n.TEXTURE_2D,Se,J,le[0].width,le[0].height);for(let _e=0,Te=le.length;_e<Te;_e++)D=le[_e],ce?De&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,D.width,D.height,G,O,D.data):t.texImage2D(n.TEXTURE_2D,_e,J,D.width,D.height,0,G,O,D.data);R.generateMipmaps=!1}else ce?(be&&t.texStorage2D(n.TEXTURE_2D,Se,J,I.width,I.height),De&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,G,O,I.data)):t.texImage2D(n.TEXTURE_2D,0,J,I.width,I.height,0,G,O,I.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ce&&be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,J,le[0].width,le[0].height,I.depth);for(let _e=0,Te=le.length;_e<Te;_e++)if(D=le[_e],R.format!==Yi)if(G!==null)if(ce){if(De)if(R.layerUpdates.size>0){let Ue=Pm(D.width,D.height,R.format,R.type);for(let je of R.layerUpdates){let we=D.data.subarray(je*Ue/D.data.BYTES_PER_ELEMENT,(je+1)*Ue/D.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,je,D.width,D.height,1,G,we)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,D.width,D.height,I.depth,G,D.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_e,J,D.width,D.height,I.depth,0,D.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?De&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,D.width,D.height,I.depth,G,O,D.data):t.texImage3D(n.TEXTURE_2D_ARRAY,_e,J,D.width,D.height,I.depth,0,G,O,D.data)}else{ce&&be&&t.texStorage2D(n.TEXTURE_2D,Se,J,le[0].width,le[0].height);for(let _e=0,Te=le.length;_e<Te;_e++)D=le[_e],R.format!==Yi?G!==null?ce?De&&t.compressedTexSubImage2D(n.TEXTURE_2D,_e,0,0,D.width,D.height,G,D.data):t.compressedTexImage2D(n.TEXTURE_2D,_e,J,D.width,D.height,0,D.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?De&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,D.width,D.height,G,O,D.data):t.texImage2D(n.TEXTURE_2D,_e,J,D.width,D.height,0,G,O,D.data)}else if(R.isDataArrayTexture)if(ce){if(be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,J,I.width,I.height,I.depth),De)if(R.layerUpdates.size>0){let _e=Pm(I.width,I.height,R.format,R.type);for(let Te of R.layerUpdates){let Ue=I.data.subarray(Te*_e/I.data.BYTES_PER_ELEMENT,(Te+1)*_e/I.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Te,I.width,I.height,1,G,O,Ue)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,G,O,I.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,J,I.width,I.height,I.depth,0,G,O,I.data);else if(R.isData3DTexture)ce?(be&&t.texStorage3D(n.TEXTURE_3D,Se,J,I.width,I.height,I.depth),De&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,G,O,I.data)):t.texImage3D(n.TEXTURE_3D,0,J,I.width,I.height,I.depth,0,G,O,I.data);else if(R.isFramebufferTexture){if(be)if(ce)t.texStorage2D(n.TEXTURE_2D,Se,J,I.width,I.height);else{let _e=I.width,Te=I.height;for(let Ue=0;Ue<Se;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,J,_e,Te,0,G,O,null),_e>>=1,Te>>=1}}else if(le.length>0){if(ce&&be){let _e=ge(le[0]);t.texStorage2D(n.TEXTURE_2D,Se,J,_e.width,_e.height)}for(let _e=0,Te=le.length;_e<Te;_e++)D=le[_e],ce?De&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,G,O,D):t.texImage2D(n.TEXTURE_2D,_e,J,G,O,D);R.generateMipmaps=!1}else if(ce){if(be){let _e=ge(I);t.texStorage2D(n.TEXTURE_2D,Se,J,_e.width,_e.height)}De&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,G,O,I)}else t.texImage2D(n.TEXTURE_2D,0,J,G,O,I);m(R)&&g(F),w.__version=k.version,R.onUpdate&&R.onUpdate(R)}A.__version=R.version}function ie(A,R,z,F,L,k){let w=a.convert(z.format,z.colorSpace),U=a.convert(z.type),W=x(z.internalFormat,w,U,z.colorSpace),N=i.get(R),I=i.get(z);if(I.__renderTarget=R,!N.__hasExternalTextures){let G=Math.max(1,R.width>>k),O=Math.max(1,R.height>>k);L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?t.texImage3D(L,k,W,G,O,R.depth,0,w,U,null):t.texImage2D(L,k,W,G,O,0,w,U,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ue(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,F,L,I.__webglTexture,0,se(R)):(L===n.TEXTURE_2D||L>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,F,L,I.__webglTexture,k),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(A,R,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),R.depthBuffer){let F=R.depthTexture,L=F&&F.isDepthTexture?F.type:null,k=y(R.stencilBuffer,L),w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=se(R);ue(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,U,k,R.width,R.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,U,k,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,k,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,w,n.RENDERBUFFER,A)}else{let F=R.textures;for(let L=0;L<F.length;L++){let k=F[L],w=a.convert(k.format,k.colorSpace),U=a.convert(k.type),W=x(k.internalFormat,w,U,k.colorSpace),N=se(R);z&&ue(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,N,W,R.width,R.height):ue(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,N,W,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,W,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(A){let R=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==A.depthTexture){let F=A.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),F){let L=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,F.removeEventListener("dispose",L)};F.addEventListener("dispose",L),R.__depthDisposeCallback=L}R.__boundDepthTexture=F}if(A.depthTexture&&!R.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");(function(F,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!L.depthTexture||!L.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=i.get(L.depthTexture);k.__renderTarget=L,k.__webglTexture&&L.depthTexture.image.width===L.width&&L.depthTexture.image.height===L.height||(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),B(L.depthTexture,0);let w=k.__webglTexture,U=se(L);if(L.depthTexture.format===Zo)ue(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0,U):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0);else{if(L.depthTexture.format!==zs)throw new Error("Unknown depthTexture format");ue(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0,U):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0)}})(R.__webglFramebuffer,A)}else if(z){R.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[F]),R.__webglDepthbuffer[F]===void 0)R.__webglDepthbuffer[F]=n.createRenderbuffer(),ne(R.__webglDepthbuffer[F],A,!1);else{let L=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=R.__webglDepthbuffer[F];n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,L,n.RENDERBUFFER,k)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ne(R.__webglDepthbuffer,A,!1);else{let F=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,L),n.framebufferRenderbuffer(n.FRAMEBUFFER,F,n.RENDERBUFFER,L)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let de=[],ee=[];function se(A){return Math.min(r.maxSamples,A.samples)}function ue(A){let R=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function fe(A,R){let z=A.colorSpace,F=A.format,L=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Zt&&z!==Cs&&(nt.getTransfer(z)===_t?F===Yi&&L===$r||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),R}function ge(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=function(){let A=P;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A},this.resetTextureUnits=function(){P=0},this.setTexture2D=B,this.setTexture2DArray=function(A,R){let z=i.get(A);A.version>0&&z.__version!==A.version?K(z,A,R):t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+R)},this.setTexture3D=function(A,R){let z=i.get(A);A.version>0&&z.__version!==A.version?K(z,A,R):t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+R)},this.setTextureCube=function(A,R){let z=i.get(A);A.version>0&&z.__version!==A.version?(function(F,L,k){if(L.image.length!==6)return;let w=$(F,L),U=L.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+k);let W=i.get(U);if(U.version!==W.__version||w===!0){t.activeTexture(n.TEXTURE0+k);let N=nt.getPrimaries(nt.workingColorSpace),I=L.colorSpace===Cs?null:nt.getPrimaries(L.colorSpace),G=L.colorSpace===Cs||N===I?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let O=L.isCompressedTexture||L.image[0].isCompressedTexture,D=L.image[0]&&L.image[0].isDataTexture,J=[];for(let we=0;we<6;we++)J[we]=O||D?D?L.image[we].image:L.image[we]:v(L.image[we],!0,r.maxCubemapSize),J[we]=fe(L,J[we]);let le=J[0],ce=a.convert(L.format,L.colorSpace),be=a.convert(L.type),De=x(L.internalFormat,ce,be,L.colorSpace),Se=L.isVideoTexture!==!0,_e=W.__version===void 0||w===!0,Te=U.dataReady,Ue,je=_(L,le);if(V(n.TEXTURE_CUBE_MAP,L),O){Se&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,je,De,le.width,le.height);for(let we=0;we<6;we++){Ue=J[we].mipmaps;for(let Ae=0;Ae<Ue.length;Ae++){let ft=Ue[Ae];L.format!==Yi?ce!==null?Se?Te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ae,0,0,ft.width,ft.height,ce,ft.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ae,De,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ae,0,0,ft.width,ft.height,ce,be,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ae,De,ft.width,ft.height,0,ce,be,ft.data)}}}else{if(Ue=L.mipmaps,Se&&_e){Ue.length>0&&je++;let we=ge(J[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,je,De,we.width,we.height)}for(let we=0;we<6;we++)if(D){Se?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,J[we].width,J[we].height,ce,be,J[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,De,J[we].width,J[we].height,0,ce,be,J[we].data);for(let Ae=0;Ae<Ue.length;Ae++){let ft=Ue[Ae].image[we].image;Se?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ae+1,0,0,ft.width,ft.height,ce,be,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ae+1,De,ft.width,ft.height,0,ce,be,ft.data)}}else{Se?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ce,be,J[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,De,ce,be,J[we]);for(let Ae=0;Ae<Ue.length;Ae++){let ft=Ue[Ae];Se?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ae+1,0,0,ce,be,ft.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ae+1,De,ce,be,ft.image[we])}}}m(L)&&g(n.TEXTURE_CUBE_MAP),W.__version=U.version,L.onUpdate&&L.onUpdate(L)}F.__version=L.version})(z,A,R):t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+R)},this.rebindTextures=function(A,R,z){let F=i.get(A);R!==void 0&&ie(F.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&oe(A)},this.setupRenderTarget=function(A){let R=A.texture,z=i.get(A),F=i.get(R);A.addEventListener("dispose",S);let L=A.textures,k=A.isWebGLCubeRenderTarget===!0,w=L.length>1;if(w||(F.__webglTexture===void 0&&(F.__webglTexture=n.createTexture()),F.__version=R.version,s.memory.textures++),k){z.__webglFramebuffer=[];for(let U=0;U<6;U++)if(R.mipmaps&&R.mipmaps.length>0){z.__webglFramebuffer[U]=[];for(let W=0;W<R.mipmaps.length;W++)z.__webglFramebuffer[U][W]=n.createFramebuffer()}else z.__webglFramebuffer[U]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){z.__webglFramebuffer=[];for(let U=0;U<R.mipmaps.length;U++)z.__webglFramebuffer[U]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(w)for(let U=0,W=L.length;U<W;U++){let N=i.get(L[U]);N.__webglTexture===void 0&&(N.__webglTexture=n.createTexture(),s.memory.textures++)}if(A.samples>0&&ue(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let U=0;U<L.length;U++){let W=L[U];z.__webglColorRenderbuffer[U]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[U]);let N=a.convert(W.format,W.colorSpace),I=a.convert(W.type),G=x(W.internalFormat,N,I,W.colorSpace,A.isXRRenderTarget===!0),O=se(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,O,G,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+U,n.RENDERBUFFER,z.__webglColorRenderbuffer[U])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(k){t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture),V(n.TEXTURE_CUBE_MAP,R);for(let U=0;U<6;U++)if(R.mipmaps&&R.mipmaps.length>0)for(let W=0;W<R.mipmaps.length;W++)ie(z.__webglFramebuffer[U][W],A,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+U,W);else ie(z.__webglFramebuffer[U],A,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);m(R)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(w){for(let U=0,W=L.length;U<W;U++){let N=L[U],I=i.get(N);t.bindTexture(n.TEXTURE_2D,I.__webglTexture),V(n.TEXTURE_2D,N),ie(z.__webglFramebuffer,A,N,n.COLOR_ATTACHMENT0+U,n.TEXTURE_2D,0),m(N)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let U=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(U=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,F.__webglTexture),V(U,R),R.mipmaps&&R.mipmaps.length>0)for(let W=0;W<R.mipmaps.length;W++)ie(z.__webglFramebuffer[W],A,R,n.COLOR_ATTACHMENT0,U,W);else ie(z.__webglFramebuffer,A,R,n.COLOR_ATTACHMENT0,U,0);m(R)&&g(U),t.unbindTexture()}A.depthBuffer&&oe(A)},this.updateRenderTargetMipmap=function(A){let R=A.textures;for(let z=0,F=R.length;z<F;z++){let L=R[z];if(m(L)){let k=b(A),w=i.get(L).__webglTexture;t.bindTexture(k,w),g(k),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(A.samples>0){if(ue(A)===!1){let R=A.textures,z=A.width,F=A.height,L=n.COLOR_BUFFER_BIT,k=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,w=i.get(A),U=R.length>1;if(U)for(let W=0;W<R.length;W++)t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let W=0;W<R.length;W++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(L|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(L|=n.STENCIL_BUFFER_BIT)),U){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,w.__webglColorRenderbuffer[W]);let N=i.get(R[W]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,z,F,0,0,z,F,L,n.NEAREST),l===!0&&(de.length=0,ee.length=0,de.push(n.COLOR_ATTACHMENT0+W),A.depthBuffer&&A.resolveDepthBuffer===!1&&(de.push(k),ee.push(k),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ee)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),U)for(let W=0;W<R.length;W++){t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,w.__webglColorRenderbuffer[W]);let N=i.get(R[W]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let R=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}},this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=ue}function Ov(n,e){return{convert:function(t,i=""){let r,a=nt.getTransfer(i);if(t===$r)return n.UNSIGNED_BYTE;if(t===Qd)return n.UNSIGNED_SHORT_4_4_4_4;if(t===$d)return n.UNSIGNED_SHORT_5_5_5_1;if(t===mg)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===fg)return n.BYTE;if(t===pg)return n.SHORT;if(t===Jo)return n.UNSIGNED_SHORT;if(t===Zd)return n.INT;if(t===Da)return n.UNSIGNED_INT;if(t===Ki)return n.FLOAT;if(t===Qi)return n.HALF_FLOAT;if(t===gg)return n.ALPHA;if(t===bg)return n.RGB;if(t===Yi)return n.RGBA;if(t===vg)return n.LUMINANCE;if(t===xg)return n.LUMINANCE_ALPHA;if(t===Zo)return n.DEPTH_COMPONENT;if(t===zs)return n.DEPTH_STENCIL;if(t===ef)return n.RED;if(t===tf)return n.RED_INTEGER;if(t===yg)return n.RG;if(t===nf)return n.RG_INTEGER;if(t===rf)return n.RGBA_INTEGER;if(t===bc||t===vc||t===xc||t===yc)if(a===_t){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===bc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===bc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===vc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===xc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===yc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Pu||t===Iu||t===Lu||t===Du){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Pu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Iu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Lu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Du)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Uu||t===ku||t===Nu){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Uu||t===ku)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Nu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Ou||t===Fu||t===Bu||t===zu||t===Gu||t===Vu||t===Hu||t===Wu||t===ju||t===qu||t===Xu||t===Ku||t===Yu||t===Ju){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Ou)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Fu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Bu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===zu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Gu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Vu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Hu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Wu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===ju)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===qu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Xu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Ku)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Yu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Ju)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===_c||t===Zu||t===Qu){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===_c)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Zu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Qu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===_g||t===$u||t===ed||t===td){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(t===$u)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ed)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===td)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Bs?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var bd=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ve=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fv={type:"move"},qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fv)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new An;e.properties.get(r).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ht({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new Jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xd=class extends Er{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=new vd,m=t.getContextAttributes(),g=null,b=null,x=[],y=[],_=new ae,M=null,S=new Kt;S.viewport=new bt;let C=new Kt;C.viewport=new bt;let P=[S,C],B=new bd,j=null,H=null;function X(ee){let se=y.indexOf(ee.inputSource);if(se===-1)return;let ue=x[se];ue!==void 0&&(ue.update(ee.inputSource,ee.frame,c||s),ue.dispatchEvent({type:ee.type,data:ee.inputSource}))}function V(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",$);for(let ee=0;ee<x.length;ee++){let se=y[ee];se!==null&&(y[ee]=null,x[ee].disconnect(se))}j=null,H=null,v.reset(),e.setRenderTarget(g),f=null,d=null,u=null,r=null,b=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),i.dispatchEvent({type:"sessionend"})}function $(ee){for(let se=0;se<ee.removed.length;se++){let ue=ee.removed[se],fe=y.indexOf(ue);fe>=0&&(y[fe]=null,x[fe].disconnect(ue))}for(let se=0;se<ee.added.length;se++){let ue=ee.added[se],fe=y.indexOf(ue);if(fe===-1){for(let A=0;A<x.length;A++){if(A>=y.length){y.push(ue),fe=A;break}if(y[A]===null){y[A]=ue,fe=A;break}}if(fe===-1)break}let ge=x[fe];ge&&ge.connect(ue)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let se=x[ee];return se===void 0&&(se=new qo,x[ee]=se),se.getTargetRaySpace()},this.getControllerGrip=function(ee){let se=x[ee];return se===void 0&&(se=new qo,x[ee]=se),se.getGripSpace()},this.getHand=function(ee){let se=x[ee];return se===void 0&&(se=new qo,x[ee]=se),se.getHandSpace()},this.setFramebufferScaleFactor=function(ee){a=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",V),r.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),r.renderState.layers===void 0){let se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Un(f.framebufferWidth,f.framebufferHeight,{format:Yi,type:$r,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let se=null,ue=null,fe=null;m.depth&&(fe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?zs:Zo,ue=m.stencil?Bs:Da);let ge={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(ge),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Un(d.textureWidth,d.textureHeight,{format:Yi,type:$r,depthTexture:new Pc(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),de.setContext(r),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let K=new T,ie=new T;function ne(ee,se){se===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(se.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let se=ee.near,ue=ee.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),B.near=C.near=S.near=se,B.far=C.far=S.far=ue,j===B.near&&H===B.far||(r.updateRenderState({depthNear:B.near,depthFar:B.far}),j=B.near,H=B.far),S.layers.mask=2|ee.layers.mask,C.layers.mask=4|ee.layers.mask,B.layers.mask=S.layers.mask|C.layers.mask;let fe=ee.parent,ge=B.cameras;ne(B,fe);for(let A=0;A<ge.length;A++)ne(ge[A],fe);ge.length===2?(function(A,R,z){K.setFromMatrixPosition(R.matrixWorld),ie.setFromMatrixPosition(z.matrixWorld);let F=K.distanceTo(ie),L=R.projectionMatrix.elements,k=z.projectionMatrix.elements,w=L[14]/(L[10]-1),U=L[14]/(L[10]+1),W=(L[9]+1)/L[5],N=(L[9]-1)/L[5],I=(L[8]-1)/L[0],G=(k[8]+1)/k[0],O=w*I,D=w*G,J=F/(-I+G),le=J*-I;if(R.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(le),A.translateZ(J),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),L[10]===-1)A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{let ce=w+J,be=U+J,De=O-le,Se=D+(F-le),_e=W*U/be*ce,Te=N*U/be*ce;A.projectionMatrix.makePerspective(De,Se,_e,Te,ce,be),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}})(B,S,C):B.projectionMatrix.copy(S.projectionMatrix),(function(A,R,z){z===null?A.matrix.copy(R.matrixWorld):(A.matrix.copy(z.matrixWorld),A.matrix.invert(),A.matrix.multiply(R.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrixInverse.copy(R.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*Ws*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)})(ee,B,fe)},this.getCamera=function(){return B},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(B)};let oe=null,de=new Ag;de.setAnimationLoop((function(ee,se){if(h=se.getViewerPose(c||s),p=se,h!==null){let ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let fe=!1;ue.length!==B.cameras.length&&(B.cameras.length=0,fe=!0);for(let A=0;A<ue.length;A++){let R=ue[A],z=null;if(f!==null)z=f.getViewport(R);else{let L=u.getViewSubImage(d,R);z=L.viewport,A===0&&(e.setRenderTargetTextures(b,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(b))}let F=P[A];F===void 0&&(F=new Kt,F.layers.enable(A),F.viewport=new bt,P[A]=F),F.matrix.fromArray(R.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(R.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(z.x,z.y,z.width,z.height),A===0&&(B.matrix.copy(F.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),fe===!0&&B.cameras.push(F)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")){let A=u.getDepthInformation(ue[0]);A&&A.isValid&&A.texture&&v.init(e,A,r.renderState)}}for(let ue=0;ue<x.length;ue++){let fe=y[ue],ge=x[ue];fe!==null&&ge!==void 0&&ge.update(fe,se,c||s)}oe&&oe(ee,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),p=null})),this.setAnimationLoop=function(ee){oe=ee},this.dispose=function(){}}},Ra=new sr,Bv=new Ce;function zv(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===1&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===1&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,Ra.copy(l),Ra.x*=-1,Ra.y*=-1,Ra.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ra.y*=-1,Ra.z*=-1),r.envMapRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(Ra)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Tg(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Gv(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,f,p){let v=u.value,m=d+"_"+f;if(p[m]===void 0)return p[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=p[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return p[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=s.indexOf(d.__bindingPointIndex);s.splice(f,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let f=d.program;i.uniformBlockBinding(u,f)},update:function(u,d){let f=r[u.id];f===void 0&&((function(m){let g=m.uniforms,b=0,x=16;for(let _=0,M=g.length;_<M;_++){let S=Array.isArray(g[_])?g[_]:[g[_]];for(let C=0,P=S.length;C<P;C++){let B=S[C],j=Array.isArray(B.value)?B.value:[B.value];for(let H=0,X=j.length;H<X;H++){let V=c(j[H]),$=b%x,K=$%V.boundary,ie=$+K;b+=K,ie!==0&&x-ie<V.storage&&(b+=x-ie),B.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=V.storage}}}let y=b%x;y>0&&(b+=x-y),m.__size=b,m.__cache={}})(u),f=(function(m){let g=(function(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let b=n.createBuffer(),x=m.__size,y=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,x,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,b),b})(u),r[u.id]=f,u.addEventListener("dispose",h));let p=d.program;i.updateUBOMapping(u,p);let v=e.render.frame;a[u.id]!==v&&((function(m){let g=r[m.id],b=m.uniforms,x=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let y=0,_=b.length;y<_;y++){let M=Array.isArray(b[y])?b[y]:[b[y]];for(let S=0,C=M.length;S<C;S++){let P=M[S];if(l(P,y,S,x)===!0){let B=P.__offset,j=Array.isArray(P.value)?P.value:[P.value],H=0;for(let X=0;X<j.length;X++){let V=j[X],$=c(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,B+H,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,H),H+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a={}}}}var Xs=class{constructor(e={}){let{canvas:t=Q1(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,f;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=s;let p=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this.toneMapping=0,this.toneMappingExposure=1;let y=this,_=!1,M=0,S=0,C=null,P=-1,B=null,j=new bt,H=new bt,X=null,V=new pe(0),$=0,K=t.width,ie=t.height,ne=1,oe=null,de=null,ee=new bt(0,0,K,ie),se=new bt(0,0,K,ie),ue=!1,fe=new qs,ge=!1,A=!1,R=new Ce,z=new Ce,F=new T,L=new bt,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},w=!1;function U(){return C===null?ne:1}let W,N,I,G,O,D,J,le,ce,be,De,Se,_e,Te,Ue,je,we,Ae,ft,Bt,hn,Ln,ai,Fi,q=i;function nr(E,Y){return t.getContext(E,Y)}try{let E={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",xa,!1),t.addEventListener("webglcontextrestored",kh,!1),t.addEventListener("webglcontextcreationerror",Eo,!1),q===null){let Y="webgl2";if(q=nr(Y,E),q===null)throw nr(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}function ir(){W=new Mb(q),W.init(),Ln=new Ov(q,W),N=new vb(q,W,e,Ln),I=new kv(q,W),N.reverseDepthBuffer&&d&&I.buffers.depth.setReversed(!0),G=new Tb(q),O=new Tv,D=new Nv(q,W,I,O,N,Ln,G),J=new yb(y),le=new _b(y),ce=new fb(q),ai=new gb(q,ce),be=new wb(q,ce,G,ai),De=new Eb(q,be,ce,G),ft=new Ab(q,N,D),je=new xb(O),Se=new Sv(y,J,le,W,N,ai,je),_e=new zv(y,O),Te=new Ev,Ue=new Lv(W),Ae=new mb(y,J,le,I,De,f,l),we=new Dv(y,De,N),Fi=new Gv(q,G,N,I),Bt=new bb(q,W,G),hn=new Sb(q,W,G),G.programs=Se.programs,y.capabilities=N,y.extensions=W,y.properties=O,y.renderLists=Te,y.shadowMap=we,y.state=I,y.info=G}ir();let Ct=new xd(y,q);function xa(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function kh(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let E=G.autoReset,Y=we.enabled,te=we.autoUpdate,re=we.needsUpdate,Q=we.type;ir(),G.autoReset=E,we.enabled=Y,we.autoUpdate=te,we.needsUpdate=re,we.type=Q}function Eo(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Dl(E){let Y=E.target;Y.removeEventListener("dispose",Dl),(function(te){(function(re){let Q=O.get(re).programs;Q!==void 0&&(Q.forEach((function(he){Se.releaseProgram(he)})),re.isShaderMaterial&&Se.releaseShaderCache(re))})(te),O.remove(te)})(Y)}function Br(E,Y,te){E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=1,E.needsUpdate=!0,Sn(E,Y,te),E.side=0,E.needsUpdate=!0,Sn(E,Y,te),E.side=2):Sn(E,Y,te)}this.xr=Ct,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let E=W.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=W.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(E){E!==void 0&&(ne=E,this.setSize(K,ie,!1))},this.getSize=function(E){return E.set(K,ie)},this.setSize=function(E,Y,te=!0){Ct.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(K=E,ie=Y,t.width=Math.floor(E*ne),t.height=Math.floor(Y*ne),te===!0&&(t.style.width=E+"px",t.style.height=Y+"px"),this.setViewport(0,0,E,Y))},this.getDrawingBufferSize=function(E){return E.set(K*ne,ie*ne).floor()},this.setDrawingBufferSize=function(E,Y,te){K=E,ie=Y,ne=te,t.width=Math.floor(E*te),t.height=Math.floor(Y*te),this.setViewport(0,0,E,Y)},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(ee)},this.setViewport=function(E,Y,te,re){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,Y,te,re),I.viewport(j.copy(ee).multiplyScalar(ne).round())},this.getScissor=function(E){return E.copy(se)},this.setScissor=function(E,Y,te,re){E.isVector4?se.set(E.x,E.y,E.z,E.w):se.set(E,Y,te,re),I.scissor(H.copy(se).multiplyScalar(ne).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){I.setScissorTest(ue=E)},this.setOpaqueSort=function(E){oe=E},this.setTransparentSort=function(E){de=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(E=!0,Y=!0,te=!0){let re=0;if(E){let Q=!1;if(C!==null){let he=C.texture.format;Q=he===rf||he===nf||he===tf}if(Q){let he=C.texture.type,Me=he===$r||he===Da||he===Jo||he===Bs||he===Qd||he===$d,Re=Ae.getClearColor(),ke=Ae.getClearAlpha(),Xe=Re.r,Je=Re.g,Oe=Re.b;Me?(p[0]=Xe,p[1]=Je,p[2]=Oe,p[3]=ke,q.clearBufferuiv(q.COLOR,0,p)):(v[0]=Xe,v[1]=Je,v[2]=Oe,v[3]=ke,q.clearBufferiv(q.COLOR,0,v))}else re|=q.COLOR_BUFFER_BIT}Y&&(re|=q.DEPTH_BUFFER_BIT),te&&(re|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xa,!1),t.removeEventListener("webglcontextrestored",kh,!1),t.removeEventListener("webglcontextcreationerror",Eo,!1),Te.dispose(),Ue.dispose(),O.dispose(),J.dispose(),le.dispose(),De.dispose(),ai.dispose(),Fi.dispose(),Se.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Ul),Ct.removeEventListener("sessionend",kl),qe.stop()},this.renderBufferDirect=function(E,Y,te,re,Q,he){Y===null&&(Y=k);let Me=Q.isMesh&&Q.matrixWorld.determinant()<0,Re=(function(ot,Yn,Dn,tt,We){Yn.isScene!==!0&&(Yn=k),D.resetTextureUnits();let Gi=Yn.fog,Nh=tt.isMeshStandardMaterial?Yn.environment:null,Ro=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Zt,hs=(tt.isMeshStandardMaterial?le:J).get(tt.envMap||Nh),Oh=tt.vertexColors===!0&&!!Dn.attributes.color&&Dn.attributes.color.itemSize===4,Fh=!!Dn.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Bh=!!Dn.morphAttributes.position,Gr=!!Dn.morphAttributes.normal,g1=!!Dn.morphAttributes.color,Up=0;tt.toneMapped&&(C!==null&&C.isXRRenderTarget!==!0||(Up=y.toneMapping));let kp=Dn.morphAttributes.position||Dn.morphAttributes.normal||Dn.morphAttributes.color,b1=kp!==void 0?kp.length:0,st=O.get(tt),v1=g.state.lights;if(ge===!0&&(A===!0||ot!==B)){let Ti=ot===B&&tt.id===P;je.setState(tt,ot,Ti)}let Vi=!1;tt.version===st.__version?st.needsLights&&st.lightsStateVersion!==v1.state.version||st.outputColorSpace!==Ro||We.isBatchedMesh&&st.batching===!1?Vi=!0:We.isBatchedMesh||st.batching!==!0?We.isBatchedMesh&&st.batchingColor===!0&&We.colorTexture===null||We.isBatchedMesh&&st.batchingColor===!1&&We.colorTexture!==null||We.isInstancedMesh&&st.instancing===!1?Vi=!0:We.isInstancedMesh||st.instancing!==!0?We.isSkinnedMesh&&st.skinning===!1?Vi=!0:We.isSkinnedMesh||st.skinning!==!0?We.isInstancedMesh&&st.instancingColor===!0&&We.instanceColor===null||We.isInstancedMesh&&st.instancingColor===!1&&We.instanceColor!==null||We.isInstancedMesh&&st.instancingMorph===!0&&We.morphTexture===null||We.isInstancedMesh&&st.instancingMorph===!1&&We.morphTexture!==null||st.envMap!==hs||tt.fog===!0&&st.fog!==Gi?Vi=!0:st.numClippingPlanes===void 0||st.numClippingPlanes===je.numPlanes&&st.numIntersection===je.numIntersection?(st.vertexAlphas!==Oh||st.vertexTangents!==Fh||st.morphTargets!==Bh||st.morphNormals!==Gr||st.morphColors!==g1||st.toneMapping!==Up||st.morphTargetsCount!==b1)&&(Vi=!0):Vi=!0:Vi=!0:Vi=!0:Vi=!0:(Vi=!0,st.__version=tt.version);let _a=st.currentProgram;Vi===!0&&(_a=Sn(tt,Yn,We));let Np=!1,Co=!1,zh=!1,un=_a.getUniforms(),Vr=st.uniforms;if(I.useProgram(_a.program)&&(Np=!0,Co=!0,zh=!0),tt.id!==P&&(P=tt.id,Co=!0),Np||B!==ot){I.buffers.depth.getReversed()?(R.copy(ot.projectionMatrix),(function(Ma){let jt=Ma.elements;jt[2]=.5*jt[2]+.5*jt[3],jt[6]=.5*jt[6]+.5*jt[7],jt[10]=.5*jt[10]+.5*jt[11],jt[14]=.5*jt[14]+.5*jt[15]})(R),(function(Ma){let jt=Ma.elements;jt[11]===-1?(jt[10]=-jt[10]-1,jt[14]=-jt[14]):(jt[10]=-jt[10],jt[14]=1-jt[14])})(R),un.setValue(q,"projectionMatrix",R)):un.setValue(q,"projectionMatrix",ot.projectionMatrix),un.setValue(q,"viewMatrix",ot.matrixWorldInverse);let Ti=un.map.cameraPosition;Ti!==void 0&&Ti.setValue(q,F.setFromMatrixPosition(ot.matrixWorld)),N.logarithmicDepthBuffer&&un.setValue(q,"logDepthBufFC",2/(Math.log(ot.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&un.setValue(q,"isOrthographic",ot.isOrthographicCamera===!0),B!==ot&&(B=ot,Co=!0,zh=!0)}if(We.isSkinnedMesh){un.setOptional(q,We,"bindMatrix"),un.setOptional(q,We,"bindMatrixInverse");let Ti=We.skeleton;Ti&&(Ti.boneTexture===null&&Ti.computeBoneTexture(),un.setValue(q,"boneTexture",Ti.boneTexture,D))}We.isBatchedMesh&&(un.setOptional(q,We,"batchingTexture"),un.setValue(q,"batchingTexture",We._matricesTexture,D),un.setOptional(q,We,"batchingIdTexture"),un.setValue(q,"batchingIdTexture",We._indirectTexture,D),un.setOptional(q,We,"batchingColorTexture"),We._colorsTexture!==null&&un.setValue(q,"batchingColorTexture",We._colorsTexture,D));let Gh=Dn.morphAttributes;Gh.position===void 0&&Gh.normal===void 0&&Gh.color===void 0||ft.update(We,Dn,_a),(Co||st.receiveShadow!==We.receiveShadow)&&(st.receiveShadow=We.receiveShadow,un.setValue(q,"receiveShadow",We.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Vr.envMap.value=hs,Vr.flipEnvMap.value=hs.isCubeTexture&&hs.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&Yn.environment!==null&&(Vr.envMapIntensity.value=Yn.environmentIntensity),Co&&(un.setValue(q,"toneMappingExposure",y.toneMappingExposure),st.needsLights&&(Hi=zh,(rr=Vr).ambientLightColor.needsUpdate=Hi,rr.lightProbe.needsUpdate=Hi,rr.directionalLights.needsUpdate=Hi,rr.directionalLightShadows.needsUpdate=Hi,rr.pointLights.needsUpdate=Hi,rr.pointLightShadows.needsUpdate=Hi,rr.spotLights.needsUpdate=Hi,rr.spotLightShadows.needsUpdate=Hi,rr.rectAreaLights.needsUpdate=Hi,rr.hemisphereLights.needsUpdate=Hi),Gi&&tt.fog===!0&&_e.refreshFogUniforms(Vr,Gi),_e.refreshMaterialUniforms(Vr,tt,ne,ie,g.state.transmissionRenderTarget[ot.id]),Ns.upload(q,Si(st),Vr,D));var rr,Hi;if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ns.upload(q,Si(st),Vr,D),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&un.setValue(q,"center",We.center),un.setValue(q,"modelViewMatrix",We.modelViewMatrix),un.setValue(q,"normalMatrix",We.normalMatrix),un.setValue(q,"modelMatrix",We.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let Ti=tt.uniformsGroups;for(let Ma=0,jt=Ti.length;Ma<jt;Ma++){let Op=Ti[Ma];Fi.update(Op,_a),Fi.bind(Op,_a)}}return _a})(E,Y,te,re,Q);I.setMaterial(re,Me);let ke=te.index,Xe=1;if(re.wireframe===!0){if(ke=be.getWireframeAttribute(te),ke===void 0)return;Xe=2}let Je=te.drawRange,Oe=te.attributes.position,it=Je.start*Xe,rn=(Je.start+Je.count)*Xe;he!==null&&(it=Math.max(it,he.start*Xe),rn=Math.min(rn,(he.start+he.count)*Xe)),ke!==null?(it=Math.max(it,0),rn=Math.min(rn,ke.count)):Oe!=null&&(it=Math.max(it,0),rn=Math.min(rn,Oe.count));let Nt=rn-it;if(Nt<0||Nt===1/0)return;let gn;ai.setup(Q,re,Re,te,ke);let zt=Bt;if(ke!==null&&(gn=ce.get(ke),zt=hn,zt.setIndex(gn)),Q.isMesh)re.wireframe===!0?(I.setLineWidth(re.wireframeLinewidth*U()),zt.setMode(q.LINES)):zt.setMode(q.TRIANGLES);else if(Q.isLine){let ot=re.linewidth;ot===void 0&&(ot=1),I.setLineWidth(ot*U()),Q.isLineSegments?zt.setMode(q.LINES):Q.isLineLoop?zt.setMode(q.LINE_LOOP):zt.setMode(q.LINE_STRIP)}else Q.isPoints?zt.setMode(q.POINTS):Q.isSprite&&zt.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)zt.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))zt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let ot=Q._multiDrawStarts,Yn=Q._multiDrawCounts,Dn=Q._multiDrawCount,tt=ke?ce.get(ke).bytesPerElement:1,We=O.get(re).currentProgram.getUniforms();for(let Gi=0;Gi<Dn;Gi++)We.setValue(q,"_gl_DrawID",Gi),zt.render(ot[Gi]/tt,Yn[Gi])}else if(Q.isInstancedMesh)zt.renderInstances(it,Nt,Q.count);else if(te.isInstancedBufferGeometry){let ot=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Yn=Math.min(te.instanceCount,ot);zt.renderInstances(it,Nt,Yn)}else zt.render(it,Nt)},this.compile=function(E,Y,te=null){te===null&&(te=E),g=Ue.get(te),g.init(Y),x.push(g),te.traverseVisible((function(Q){Q.isLight&&Q.layers.test(Y.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))})),E!==te&&E.traverseVisible((function(Q){Q.isLight&&Q.layers.test(Y.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))})),g.setupLights();let re=new Set;return E.traverse((function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let he=Q.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){let Re=he[Me];Br(Re,te,Q),re.add(Re)}else Br(he,te,Q),re.add(he)})),x.pop(),g=null,re},this.compileAsync=function(E,Y,te=null){let re=this.compile(E,Y,te);return new Promise((Q=>{function he(){re.forEach((function(Me){O.get(Me).currentProgram.isReady()&&re.delete(Me)})),re.size!==0?setTimeout(he,10):Q(E)}W.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)}))};let ya=null;function Ul(){qe.stop()}function kl(){qe.start()}let qe=new Ag;function ct(E,Y,te,re){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)te=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||fe.intersectsSprite(E)){re&&L.setFromMatrixPosition(E.matrixWorld).applyMatrix4(z);let he=De.update(E),Me=E.material;Me.visible&&m.push(E,he,Me,te,L.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||fe.intersectsObject(E))){let he=De.update(E),Me=E.material;if(re&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),L.copy(E.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),L.copy(he.boundingSphere.center)),L.applyMatrix4(E.matrixWorld).applyMatrix4(z)),Array.isArray(Me)){let Re=he.groups;for(let ke=0,Xe=Re.length;ke<Xe;ke++){let Je=Re[ke],Oe=Me[Je.materialIndex];Oe&&Oe.visible&&m.push(E,he,Oe,te,L.z,Je)}}else Me.visible&&m.push(E,he,Me,te,L.z,null)}}let Q=E.children;for(let he=0,Me=Q.length;he<Me;he++)ct(Q[he],Y,te,re)}function Pt(E,Y,te,re){let Q=E.opaque,he=E.transmissive,Me=E.transparent;g.setupLightsView(te),ge===!0&&je.setGlobalState(y.clippingPlanes,te),re&&I.viewport(j.copy(re)),Q.length>0&&Bi(Q,Y,te),he.length>0&&Bi(he,Y,te),Me.length>0&&Bi(Me,Y,te),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Xt(E,Y,te,re){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[re.id]===void 0&&(g.state.transmissionRenderTarget[re.id]=new Un(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?Qi:$r,minFilter:Tr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let Q=g.state.transmissionRenderTarget[re.id],he=re.viewport||j;Q.setSize(he.z,he.w);let Me=y.getRenderTarget();y.setRenderTarget(Q),y.getClearColor(V),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),w&&Ae.render(te);let Re=y.toneMapping;y.toneMapping=0;let ke=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),g.setupLightsView(re),ge===!0&&je.setGlobalState(y.clippingPlanes,re),Bi(E,te,re),D.updateMultisampleRenderTarget(Q),D.updateRenderTargetMipmap(Q),W.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Je=0,Oe=Y.length;Je<Oe;Je++){let it=Y[Je],rn=it.object,Nt=it.geometry,gn=it.material,zt=it.group;if(gn.side===2&&rn.layers.test(re.layers)){let ot=gn.side;gn.side=1,gn.needsUpdate=!0,zi(rn,te,re,Nt,gn,zt),gn.side=ot,gn.needsUpdate=!0,Xe=!0}}Xe===!0&&(D.updateMultisampleRenderTarget(Q),D.updateRenderTargetMipmap(Q))}y.setRenderTarget(Me),y.setClearColor(V,$),ke!==void 0&&(re.viewport=ke),y.toneMapping=Re}function Bi(E,Y,te){let re=Y.isScene===!0?Y.overrideMaterial:null;for(let Q=0,he=E.length;Q<he;Q++){let Me=E[Q],Re=Me.object,ke=Me.geometry,Xe=re===null?Me.material:re,Je=Me.group;Re.layers.test(te.layers)&&zi(Re,Y,te,ke,Xe,Je)}}function zi(E,Y,te,re,Q,he){E.onBeforeRender(y,Y,te,re,Q,he),E.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Q.onBeforeRender(y,Y,te,re,E,he),Q.transparent===!0&&Q.side===2&&Q.forceSinglePass===!1?(Q.side=1,Q.needsUpdate=!0,y.renderBufferDirect(te,Y,re,Q,E,he),Q.side=0,Q.needsUpdate=!0,y.renderBufferDirect(te,Y,re,Q,E,he),Q.side=2):y.renderBufferDirect(te,Y,re,Q,E,he),E.onAfterRender(y,Y,te,re,Q,he)}function Sn(E,Y,te){Y.isScene!==!0&&(Y=k);let re=O.get(E),Q=g.state.lights,he=g.state.shadowsArray,Me=Q.state.version,Re=Se.getParameters(E,Q.state,he,Y,te),ke=Se.getProgramCacheKey(Re),Xe=re.programs;re.environment=E.isMeshStandardMaterial?Y.environment:null,re.fog=Y.fog,re.envMap=(E.isMeshStandardMaterial?le:J).get(E.envMap||re.environment),re.envMapRotation=re.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,Xe===void 0&&(E.addEventListener("dispose",Dl),Xe=new Map,re.programs=Xe);let Je=Xe.get(ke);if(Je!==void 0){if(re.currentProgram===Je&&re.lightsStateVersion===Me)return zr(E,Re),Je}else Re.uniforms=Se.getUniforms(E),E.onBeforeCompile(Re,y),Je=Se.acquireProgram(Re,ke),Xe.set(ke,Je),re.uniforms=Re.uniforms;let Oe=re.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(Oe.clippingPlanes=je.uniform),zr(E,Re),re.needsLights=(function(it){return it.isMeshLambertMaterial||it.isMeshToonMaterial||it.isMeshPhongMaterial||it.isMeshStandardMaterial||it.isShadowMaterial||it.isShaderMaterial&&it.lights===!0})(E),re.lightsStateVersion=Me,re.needsLights&&(Oe.ambientLightColor.value=Q.state.ambient,Oe.lightProbe.value=Q.state.probe,Oe.directionalLights.value=Q.state.directional,Oe.directionalLightShadows.value=Q.state.directionalShadow,Oe.spotLights.value=Q.state.spot,Oe.spotLightShadows.value=Q.state.spotShadow,Oe.rectAreaLights.value=Q.state.rectArea,Oe.ltc_1.value=Q.state.rectAreaLTC1,Oe.ltc_2.value=Q.state.rectAreaLTC2,Oe.pointLights.value=Q.state.point,Oe.pointLightShadows.value=Q.state.pointShadow,Oe.hemisphereLights.value=Q.state.hemi,Oe.directionalShadowMap.value=Q.state.directionalShadowMap,Oe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Oe.spotShadowMap.value=Q.state.spotShadowMap,Oe.spotLightMatrix.value=Q.state.spotLightMatrix,Oe.spotLightMap.value=Q.state.spotLightMap,Oe.pointShadowMap.value=Q.state.pointShadowMap,Oe.pointShadowMatrix.value=Q.state.pointShadowMatrix),re.currentProgram=Je,re.uniformsList=null,Je}function Si(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=Ns.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function zr(E,Y){let te=O.get(E);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}qe.setAnimationLoop((function(E){ya&&ya(E)})),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(E){ya=E,Ct.setAnimationLoop(E),E===null?qe.stop():qe.start()},Ct.addEventListener("sessionstart",Ul),Ct.addEventListener("sessionend",kl),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(_===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(Y),Y=Ct.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,Y,C),g=Ue.get(E,x.length),g.init(Y),x.push(g),z.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),fe.setFromProjectionMatrix(z),A=this.localClippingEnabled,ge=je.init(this.clippingPlanes,A),m=Te.get(E,b.length),m.init(),b.push(m),Ct.enabled===!0&&Ct.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&ct(he,Y,-1/0,y.sortObjects)}ct(E,Y,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(oe,de),w=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,w&&Ae.addToRenderList(m,E),this.info.render.frame++,ge===!0&&je.beginShadows();let te=g.state.shadowsArray;we.render(te,E,Y),ge===!0&&je.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=m.opaque,Q=m.transmissive;if(g.setupLights(),Y.isArrayCamera){let he=Y.cameras;if(Q.length>0)for(let Me=0,Re=he.length;Me<Re;Me++)Xt(re,Q,E,he[Me]);w&&Ae.render(E);for(let Me=0,Re=he.length;Me<Re;Me++){let ke=he[Me];Pt(m,E,ke,ke.viewport)}}else Q.length>0&&Xt(re,Q,E,Y),w&&Ae.render(E),Pt(m,E,Y);C!==null&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(y,E,Y),ai.resetDefaultState(),P=-1,B=null,x.pop(),x.length>0?(g=x[x.length-1],ge===!0&&je.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,b.pop(),m=b.length>0?b[b.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,Y,te){O.get(E.texture).__webglTexture=Y,O.get(E.depthTexture).__webglTexture=te;let re=O.get(E);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=te===void 0,re.__autoAllocateDepthBuffer||W.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,Y){let te=O.get(E);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(E,Y=0,te=0){C=E,M=Y,S=te;let re=!0,Q=null,he=!1,Me=!1;if(E){let Re=O.get(E);if(Re.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(q.FRAMEBUFFER,null),re=!1;else if(Re.__webglFramebuffer===void 0)D.setupRenderTarget(E);else if(Re.__hasExternalTextures)D.rebindTextures(E,O.get(E.texture).__webglTexture,O.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Je=E.depthTexture;if(Re.__boundDepthTexture!==Je){if(Je!==null&&O.has(Je)&&(E.width!==Je.image.width||E.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(E)}}let ke=E.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Me=!0);let Xe=O.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Q=Array.isArray(Xe[Y])?Xe[Y][te]:Xe[Y],he=!0):Q=E.samples>0&&D.useMultisampledRTT(E)===!1?O.get(E).__webglMultisampledFramebuffer:Array.isArray(Xe)?Xe[te]:Xe,j.copy(E.viewport),H.copy(E.scissor),X=E.scissorTest}else j.copy(ee).multiplyScalar(ne).floor(),H.copy(se).multiplyScalar(ne).floor(),X=ue;if(I.bindFramebuffer(q.FRAMEBUFFER,Q)&&re&&I.drawBuffers(E,Q),I.viewport(j),I.scissor(H),I.setScissorTest(X),he){let Re=O.get(E.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Re.__webglTexture,te)}else if(Me){let Re=O.get(E.texture),ke=Y||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Re.__webglTexture,te||0,ke)}P=-1},this.readRenderTargetPixels=function(E,Y,te,re,Q,he,Me){if(!E||!E.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=O.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Re=Re[Me]),Re){I.bindFramebuffer(q.FRAMEBUFFER,Re);try{let ke=E.texture,Xe=ke.format,Je=ke.type;if(!N.textureFormatReadable(Xe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(Je))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Y>=0&&Y<=E.width-re&&te>=0&&te<=E.height-Q&&q.readPixels(Y,te,re,Q,Ln.convert(Xe),Ln.convert(Je),he)}finally{let ke=C!==null?O.get(C).__webglFramebuffer:null;I.bindFramebuffer(q.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(E,Y,te,re,Q,he,Me){if(!E||!E.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=O.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Re=Re[Me]),Re){let ke=E.texture,Xe=ke.format,Je=ke.type;if(!N.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=E.width-re&&te>=0&&te<=E.height-Q){I.bindFramebuffer(q.FRAMEBUFFER,Re);let Oe=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Oe),q.bufferData(q.PIXEL_PACK_BUFFER,he.byteLength,q.STREAM_READ),q.readPixels(Y,te,re,Q,Ln.convert(Xe),Ln.convert(Je),0);let it=C!==null?O.get(C).__webglFramebuffer:null;I.bindFramebuffer(q.FRAMEBUFFER,it);let rn=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await(function(Nt,gn,zt){return new Promise((function(ot,Yn){setTimeout((function Dn(){switch(Nt.clientWaitSync(gn,Nt.SYNC_FLUSH_COMMANDS_BIT,0)){case Nt.WAIT_FAILED:Yn();break;case Nt.TIMEOUT_EXPIRED:setTimeout(Dn,zt);break;default:ot()}}),zt)}))})(q,rn,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Oe),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,he),q.deleteBuffer(Oe),q.deleteSync(rn),he}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,Y=null,te=0){E.isTexture!==!0&&(Ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1]);let re=Math.pow(2,-te),Q=Math.floor(E.image.width*re),he=Math.floor(E.image.height*re),Me=Y!==null?Y.x:0,Re=Y!==null?Y.y:0;D.setTexture2D(E,0),q.copyTexSubImage2D(q.TEXTURE_2D,te,0,0,Me,Re,Q,he),I.unbindTexture()},this.copyTextureToTexture=function(E,Y,te=null,re=null,Q=0){let he,Me,Re,ke,Xe,Je,Oe,it,rn;E.isTexture!==!0&&(Ho("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,E=arguments[1],Y=arguments[2],Q=arguments[3]||0,te=null);let Nt=E.isCompressedTexture?E.mipmaps[Q]:E.image;te!==null?(he=te.max.x-te.min.x,Me=te.max.y-te.min.y,Re=te.isBox3?te.max.z-te.min.z:1,ke=te.min.x,Xe=te.min.y,Je=te.isBox3?te.min.z:0):(he=Nt.width,Me=Nt.height,Re=Nt.depth||1,ke=0,Xe=0,Je=0),re!==null?(Oe=re.x,it=re.y,rn=re.z):(Oe=0,it=0,rn=0);let gn=Ln.convert(Y.format),zt=Ln.convert(Y.type),ot;Y.isData3DTexture?(D.setTexture3D(Y,0),ot=q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(D.setTexture2DArray(Y,0),ot=q.TEXTURE_2D_ARRAY):(D.setTexture2D(Y,0),ot=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Y.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,Y.unpackAlignment);let Yn=q.getParameter(q.UNPACK_ROW_LENGTH),Dn=q.getParameter(q.UNPACK_IMAGE_HEIGHT),tt=q.getParameter(q.UNPACK_SKIP_PIXELS),We=q.getParameter(q.UNPACK_SKIP_ROWS),Gi=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,Nt.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Nt.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,ke),q.pixelStorei(q.UNPACK_SKIP_ROWS,Xe),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Je);let Nh=E.isDataArrayTexture||E.isData3DTexture,Ro=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let hs=O.get(E),Oh=O.get(Y),Fh=O.get(hs.__renderTarget),Bh=O.get(Oh.__renderTarget);I.bindFramebuffer(q.READ_FRAMEBUFFER,Fh.__webglFramebuffer),I.bindFramebuffer(q.DRAW_FRAMEBUFFER,Bh.__webglFramebuffer);for(let Gr=0;Gr<Re;Gr++)Nh&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,O.get(E).__webglTexture,Q,Je+Gr),E.isDepthTexture?(Ro&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,O.get(Y).__webglTexture,Q,rn+Gr),q.blitFramebuffer(ke,Xe,he,Me,Oe,it,he,Me,q.DEPTH_BUFFER_BIT,q.NEAREST)):Ro?q.copyTexSubImage3D(ot,Q,Oe,it,rn+Gr,ke,Xe,he,Me):q.copyTexSubImage2D(ot,Q,Oe,it,rn+Gr,ke,Xe,he,Me);I.bindFramebuffer(q.READ_FRAMEBUFFER,null),I.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ro?E.isDataTexture||E.isData3DTexture?q.texSubImage3D(ot,Q,Oe,it,rn,he,Me,Re,gn,zt,Nt.data):Y.isCompressedArrayTexture?q.compressedTexSubImage3D(ot,Q,Oe,it,rn,he,Me,Re,gn,Nt.data):q.texSubImage3D(ot,Q,Oe,it,rn,he,Me,Re,gn,zt,Nt):E.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Q,Oe,it,he,Me,gn,zt,Nt.data):E.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Q,Oe,it,Nt.width,Nt.height,gn,Nt.data):q.texSubImage2D(q.TEXTURE_2D,Q,Oe,it,he,Me,gn,zt,Nt);q.pixelStorei(q.UNPACK_ROW_LENGTH,Yn),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Dn),q.pixelStorei(q.UNPACK_SKIP_PIXELS,tt),q.pixelStorei(q.UNPACK_SKIP_ROWS,We),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Gi),Q===0&&Y.generateMipmaps&&q.generateMipmap(ot),I.unbindTexture()},this.copyTextureToTexture3D=function(E,Y,te=null,re=null,Q=0){return E.isTexture!==!0&&(Ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,re=arguments[1]||null,E=arguments[2],Y=arguments[3],Q=arguments[4]||0),Ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,Y,te,re,Q)},this.initRenderTarget=function(E){O.get(E).__webglFramebuffer===void 0&&D.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?D.setTextureCube(E,0):E.isData3DTexture?D.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?D.setTexture2DArray(E,0):D.setTexture2D(E,0),I.unbindTexture()},this.resetState=function(){M=0,S=0,C=null,I.reset(),ai.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}},Ic=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new pe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ua=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sr,this.environmentIntensity=1,this.environmentRotation=new sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ks=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nd,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jn=new T,ka=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Xi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Tt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),r=Tt(r,this.array),a=Tt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new lt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ea=class extends li{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ss,No=new T,Ts=new T,As=new T,Es=new ae,Oo=new ae,Ig=new Ce,nc=new T,Fo=new T,ic=new T,Im=new ae,mu=new ae,Lm=new ae,Na=class extends vt{constructor(e=new ea){if(super(),this.isSprite=!0,this.type="Sprite",Ss===void 0){Ss=new Be;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ks(t,5);Ss.setIndex([0,1,2,0,2,3]),Ss.setAttribute("position",new ka(i,3,0,!1)),Ss.setAttribute("uv",new ka(i,2,3,!1))}this.geometry=Ss,this.material=e,this.center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),Ig.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-As.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let s=this.center;rc(nc.set(-.5,-.5,0),As,s,Ts,r,a),rc(Fo.set(.5,-.5,0),As,s,Ts,r,a),rc(ic.set(.5,.5,0),As,s,Ts,r,a),Im.set(0,0),mu.set(1,0),Lm.set(1,1);let o=e.ray.intersectTriangle(nc,Fo,ic,!1,No);if(o===null&&(rc(Fo.set(-.5,.5,0),As,s,Ts,r,a),mu.set(0,1),o=e.ray.intersectTriangle(nc,ic,Fo,!1,No),o===null))return;let l=e.ray.origin.distanceTo(No);l<e.near||l>e.far||t.push({distance:l,point:No.clone(),uv:Sr.getInterpolation(No,nc,Fo,ic,Im,mu,Lm,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function rc(n,e,t,i,r,a){Es.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Oo.x=a*Es.x-r*Es.y,Oo.y=r*Es.x+a*Es.y):Oo.copy(Es),n.copy(e),n.x+=Oo.x,n.y+=Oo.y,n.applyMatrix4(Ig)}var A_=new T,E_=new T;var Dm=new T,Um=new bt,km=new bt,Vv=new T,Nm=new Ce,ac=new T,gu=new oi,Om=new Ce,bu=new Rr,Lc=class extends Ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fp,this.bindMatrix=new Ce,this.bindMatrixInverse=new Ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ac),this.boundingBox.expandByPoint(ac)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ac),this.boundingSphere.expandByPoint(ac)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gu.copy(this.boundingSphere),gu.applyMatrix4(r),e.ray.intersectsSphere(gu)!==!1&&(Om.copy(r).invert(),bu.copy(e.ray).applyMatrix4(Om),this.boundingBox!==null&&bu.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,bu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===V1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Um.fromBufferAttribute(r.attributes.skinIndex,e),km.fromBufferAttribute(r.attributes.skinWeight,e),Dm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=km.getComponent(a);if(s!==0){let o=Um.getComponent(a);Nm.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Vv.copy(Dm).applyMatrix4(Nm),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},tl=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Dc=class extends An{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fm=new Ce,Hv=new Ce,Uc=class n{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ce)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ce;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:Hv;Fm.multiplyMatrices(o,t[a]),Fm.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Dc(t,e,e,Yi,Ki);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new tl),this.bones.push(s),this.boneInverses.push(new Ce().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},Oa=class extends lt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rs=new Ce,Bm=new Ce,sc=[],zm=new Dt,Wv=new Ce,Bo=new Ne,zo=new oi,Ci=class extends Ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oa(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Wv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rs),zm.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(zm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rs),zo.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(zo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(i),e.ray.intersectsSphere(zo)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Rs),Bm.multiplyMatrices(i,Rs),Bo.matrixWorld=Bm,Bo.raycast(e,sc);for(let s=0,o=sc.length;s<o;s++){let l=sc[s];l.instanceId=a,l.object=this,t.push(l)}sc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Oa(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Dc(new Float32Array(r*this.count),r,this.count,ef,Ki));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var yd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},R_=new Ce,C_=new pe(1,1,1),P_=new qs,I_=new Dt,L_=new oi,D_=new T,U_=new T,k_=new T,N_=new yd,O_=new Ne;var Cr=class extends li{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},kc=new T,Nc=new T,Gm=new Ce,Go=new Rr,oc=new oi,vu=new T,Vm=new T,ta=class extends vt{constructor(e=new Be,t=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)kc.fromBufferAttribute(t,r-1),Nc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=kc.distanceTo(Nc);e.setAttribute("lineDistance",new Pe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oc.copy(i.boundingSphere),oc.applyMatrix4(r),oc.radius+=a,e.ray.intersectsSphere(oc)===!1)return;Gm.copy(r).invert(),Go.copy(e.ray).applyMatrix4(Gm);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,s.start),f=Math.min(h.count,s.start+s.count);for(let p=d,v=f-1;p<v;p+=c){let m=h.getX(p),g=h.getX(p+1),b=lc(this,e,Go,l,m,g);b&&t.push(b)}if(this.isLineLoop){let p=h.getX(f-1),v=h.getX(d),m=lc(this,e,Go,l,p,v);m&&t.push(m)}}else{let d=Math.max(0,s.start),f=Math.min(u.count,s.start+s.count);for(let p=d,v=f-1;p<v;p+=c){let m=lc(this,e,Go,l,p,p+1);m&&t.push(m)}if(this.isLineLoop){let p=lc(this,e,Go,l,f-1,d);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function lc(n,e,t,i,r,a){let s=n.geometry.attributes.position;if(kc.fromBufferAttribute(s,r),Nc.fromBufferAttribute(s,a),t.distanceSqToSegment(kc,Nc,vu,Vm)>i)return;vu.applyMatrix4(n.matrixWorld);let o=e.ray.origin.distanceTo(vu);return o<e.near||o>e.far?void 0:{distance:o,point:Vm.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Hm=new T,Wm=new T,Fa=class extends ta{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Hm.fromBufferAttribute(t,r),Wm.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Hm.distanceTo(Wm);e.setAttribute("lineDistance",new Pe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Oc=class extends ta{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Pr=class extends li{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jm=new Ce,_d=new Rr,cc=new oi,hc=new T,Wn=class extends vt{constructor(e=new Be,t=new Pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cc.copy(i.boundingSphere),cc.applyMatrix4(r),cc.radius+=a,e.ray.intersectsSphere(cc)===!1)return;jm.copy(r).invert(),_d.copy(e.ray).applyMatrix4(jm);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let u=Math.max(0,s.start),d=Math.min(c.count,s.start+s.count);u<d;u++){let f=c.getX(u);hc.fromBufferAttribute(h,f),qm(hc,f,l,r,e,t,this)}else for(let u=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);u<d;u++)hc.fromBufferAttribute(h,u),qm(hc,u,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function qm(n,e,t,i,r,a,s){let o=_d.distanceSqToPoint(n);if(o<t){let l=new T;_d.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var En=class extends An{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ae:new T);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new T,r=[],a=[],s=[],o=new T,l=new Ce;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new T)}a[0]=new T,s[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(bn(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,p))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(bn(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let p=1;p<=e;p++)a[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),s[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},nl=class extends Pi{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Md=class extends nl{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function sf(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,f*=h,r(s,o,d,f)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var uc=new T,xu=new sf,yu=new sf,_u=new sf,Ji=class extends Pi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new T){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(uc.subVectors(r[0],r[1]).add(r[0]),o=uc);let u=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(uc.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=uc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(l),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),xu.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,p,v,m),yu.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,p,v,m),_u.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,p,v,m)}else this.curveType==="catmullrom"&&(xu.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),yu.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),_u.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(xu.calc(h),yu.calc(h),_u.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new T().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xm(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function Xo(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function Ko(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Fc=class extends Pi{constructor(e=new ae,t=new ae,i=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ae){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Ko(e,r.x,a.x,s.x,o.x),Ko(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wd=class extends Pi{constructor(e=new T,t=new T,i=new T,r=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new T){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Ko(e,r.x,a.x,s.x,o.x),Ko(e,r.y,a.y,s.y,o.y),Ko(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bc=class extends Pi{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sd=class extends Pi{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zc=class extends Pi{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Xo(e,r.x,a.x,s.x),Xo(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Pi{constructor(e=new T,t=new T,i=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new T){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Xo(e,r.x,a.x,s.x),Xo(e,r.y,a.y,s.y),Xo(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends Pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(Xm(o,l.x,c.x,h.x,u.x),Xm(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ae().fromArray(r))}return this}},Vc=Object.freeze({__proto__:null,ArcCurve:Md,CatmullRomCurve3:Ji,CubicBezierCurve:Fc,CubicBezierCurve3:wd,EllipseCurve:nl,LineCurve:Bc,LineCurve3:Sd,QuadraticBezierCurve:zc,QuadraticBezierCurve3:na,SplineCurve:Gc}),Td=class extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Vc[r.type]().fromJSON(r))}return this}},il=class extends Td{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Bc(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new zc(this.currentPoint.clone(),new ae(e,t),new ae(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Fc(this.currentPoint.clone(),new ae(e,t),new ae(i,r),new ae(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Gc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new nl(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hc=class n extends Be{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=bn(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new T,d=new ae,f=new T,p=new T,v=new T,m=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,f.x=1*g,f.y=-m,f.z=0*g,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,f.x=1*g,f.y=-m,f.z=0*g,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let b=0;b<=t;b++){let x=i+b*h*r,y=Math.sin(x),_=Math.cos(x);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*_,s.push(u.x,u.y,u.z),d.x=b/t,d.y=M/(e.length-1),o.push(d.x,d.y);let S=l[3*M+0]*y,C=l[3*M+1],P=l[3*M+0]*_;c.push(S,C,P)}}for(let b=0;b<t;b++)for(let x=0;x<e.length-1;x++){let y=x+b*e.length,_=y,M=y+e.length,S=y+e.length+1,C=y+1;a.push(_,M,C),a.push(S,C,M)}this.setIndex(a),this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(o,2)),this.setAttribute("normal",new Pe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ad=class n extends Hc{constructor(e=1,t=1,i=4,r=8){let a=new il;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},rl=class n extends Be{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new T,h=new ae;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kn=class n extends Be{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],f=[],p=0,v=[],m=i/2,g=0;function b(x){let y=p,_=new ae,M=new T,S=0,C=x===!0?e:t,P=x===!0?1:-1;for(let j=1;j<=r;j++)u.push(0,m*P,0),d.push(0,P,0),f.push(.5,.5),p++;let B=p;for(let j=0;j<=r;j++){let H=j/r*l+o,X=Math.cos(H),V=Math.sin(H);M.x=C*V,M.y=m*P,M.z=C*X,u.push(M.x,M.y,M.z),d.push(0,P,0),_.x=.5*X+.5,_.y=.5*V*P+.5,f.push(_.x,_.y),p++}for(let j=0;j<r;j++){let H=y+j,X=B+j;x===!0?h.push(X,X+1,H):h.push(X+1,X,H),S+=3}c.addGroup(g,S,x===!0?1:2),g+=S}(function(){let x=new T,y=new T,_=0,M=(t-e)/i;for(let S=0;S<=a;S++){let C=[],P=S/a,B=P*(t-e)+e;for(let j=0;j<=r;j++){let H=j/r,X=H*l+o,V=Math.sin(X),$=Math.cos(X);y.x=B*V,y.y=-P*i+m,y.z=B*$,u.push(y.x,y.y,y.z),x.set(V,M,$).normalize(),d.push(x.x,x.y,x.z),f.push(H,1-P),C.push(p++)}v.push(C)}for(let S=0;S<r;S++)for(let C=0;C<a;C++){let P=v[C][S],B=v[C+1][S],j=v[C+1][S+1],H=v[C][S+1];(e>0||C!==0)&&(h.push(P,B,H),_+=3),(t>0||C!==a-1)&&(h.push(B,j,H),_+=3)}c.addGroup(g,_,0),g+=_})(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ia=class n extends kn{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ba=class n extends Be{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,f,p,v){let m=v+1,g=[];for(let b=0;b<=m;b++){g[b]=[];let x=d.clone().lerp(p,b/m),y=f.clone().lerp(p,b/m),_=m-b;for(let M=0;M<=_;M++)g[b][M]=M===0&&b===m?x:x.clone().lerp(y,M/_)}for(let b=0;b<m;b++)for(let x=0;x<2*(m-b)-1;x++){let y=Math.floor(x/2);x%2==0?(l(g[b][y+1]),l(g[b+1][y]),l(g[b][y])):(l(g[b][y+1]),l(g[b+1][y+1]),l(g[b+1][y]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,f){let p=3*d;f.x=e[p+0],f.y=e[p+1],f.z=e[p+2]}function h(d,f,p,v){v<0&&d.x===1&&(s[f]=d.x-1),p.x===0&&p.z===0&&(s[f]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new T,p=new T,v=new T;for(let m=0;m<t.length;m+=3)c(t[m+0],f),c(t[m+1],p),c(t[m+2],v),o(f,p,v,d)})(r),(function(d){let f=new T;for(let p=0;p<a.length;p+=3)f.x=a[p+0],f.y=a[p+1],f.z=a[p+2],f.normalize().multiplyScalar(d),a[p+0]=f.x,a[p+1]=f.y,a[p+2]=f.z})(i),(function(){let d=new T;for(let p=0;p<a.length;p+=3){d.x=a[p+0],d.y=a[p+1],d.z=a[p+2];let v=u(d)/2/Math.PI+.5,m=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);s.push(v,1-m)}var f;(function(){let p=new T,v=new T,m=new T,g=new T,b=new ae,x=new ae,y=new ae;for(let _=0,M=0;_<a.length;_+=9,M+=6){p.set(a[_+0],a[_+1],a[_+2]),v.set(a[_+3],a[_+4],a[_+5]),m.set(a[_+6],a[_+7],a[_+8]),b.set(s[M+0],s[M+1]),x.set(s[M+2],s[M+3]),y.set(s[M+4],s[M+5]),g.copy(p).add(v).add(m).divideScalar(3);let S=u(g);h(b,M+0,p,S),h(x,M+2,v,S),h(y,M+4,m,S)}})(),(function(){for(let p=0;p<s.length;p+=6){let v=s[p+0],m=s[p+2],g=s[p+4],b=Math.max(v,m,g),x=Math.min(v,m,g);b>.9&&x<.1&&(v<.2&&(s[p+0]+=1),m<.2&&(s[p+2]+=1),g<.2&&(s[p+4]+=1))}})()})(),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(a.slice(),3)),this.setAttribute("uv",new Pe(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Ed=class n extends Ba{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},dc=new T,fc=new T,Mu=new T,pc=new Sr,Rd=class extends Be{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Us*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let p=0;p<l;p+=3){s?(c[0]=s.getX(p),c[1]=s.getX(p+1),c[2]=s.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:m,c:g}=pc;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),pc.getNormal(Mu),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let b=0;b<3;b++){let x=(b+1)%3,y=u[b],_=u[x],M=pc[h[b]],S=pc[h[x]],C=`${y}_${_}`,P=`${_}_${y}`;P in d&&d[P]?(Mu.dot(d[P].normal)<=a&&(f.push(M.x,M.y,M.z),f.push(S.x,S.y,S.z)),d[P]=null):C in d||(d[C]={index0:c[b],index1:c[x],normal:Mu.clone()})}}for(let p in d)if(d[p]){let{index0:v,index1:m}=d[p];dc.fromBufferAttribute(o,v),fc.fromBufferAttribute(o,m),f.push(dc.x,dc.y,dc.z),f.push(fc.x,fc.y,fc.z)}this.setAttribute("position",new Pe(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ii=class extends il{constructor(e){super(e),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new il().fromJSON(r))}return this}},jv=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Km(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,f;if(i&&(a=(function(p,v,m,g){let b=[],x,y,_,M,S;for(x=0,y=v.length;x<y;x++)_=v[x]*g,M=x<y-1?v[x+1]*g:p.length,S=Km(p,_,M,g,!1),S===S.next&&(S.steiner=!0),b.push($v(S));for(b.sort(Jv),x=0;x<b.length;x++)m=Zv(b[x],m);return m})(n,e,a,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let p=t;p<r;p+=t)u=n[p],d=n[p+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return al(a,s,t,o,l,f,0),s};function Km(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let u=0;for(let d=l,f=c-h;d<c;d+=h)u+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return u})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=Ym(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=Ym(a,n[a],n[a+1],s);return s&&th(s,s.next)&&(ol(s),s=s.next),s}function za(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!th(i,i.next)&&Yt(i.prev,i,i.next)!==0)i=i.next;else{if(ol(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function al(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,f){let p=h;do p.z===0&&(p.z=Cd(p.x,p.y,u,d,f)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==h);p.prevZ.nextZ=null,p.prevZ=null,(function(v){let m,g,b,x,y,_,M,S,C=1;do{for(g=v,v=null,y=null,_=0;g;){for(_++,b=g,M=0,m=0;m<C&&(M++,b=b.nextZ,b);m++);for(S=C;M>0||S>0&&b;)M!==0&&(S===0||!b||g.z<=b.z)?(x=g,g=g.nextZ,M--):(x=b,b=b.nextZ,S--),y?y.nextZ=x:v=x,x.prevZ=y,y=x;g=b}y.nextZ=null,C*=2}while(_>1)})(p)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?Xv(n,i,r,a):qv(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),ol(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?al(n=Kv(za(n),e,t),e,t,i,r,a,2):s===2&&Yv(n,e,t,i,r,a):al(za(n),e,t,i,r,a,1);break}}function qv(n){let e=n.prev,t=n,i=n.next;if(Yt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=r>a?r>s?r:s:a>s?a:s,f=o>l?o>c?o:c:l>c?l:c,p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Ds(r,o,a,l,s,c,p.x,p.y)&&Yt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Xv(n,e,t,i){let r=n.prev,a=n,s=n.next;if(Yt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,d=s.y,f=o<l?o<c?o:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=Cd(f,p,e,t,i),b=Cd(v,m,e,t,i),x=n.prevZ,y=n.nextZ;for(;x&&x.z>=g&&y&&y.z<=b;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==r&&x!==s&&Ds(o,h,l,u,c,d,x.x,x.y)&&Yt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==r&&y!==s&&Ds(o,h,l,u,c,d,y.x,y.y)&&Yt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==r&&x!==s&&Ds(o,h,l,u,c,d,x.x,x.y)&&Yt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=b;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==r&&y!==s&&Ds(o,h,l,u,c,d,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Kv(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!th(r,a)&&Lg(r,i,i.next,a)&&sl(r,a)&&sl(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),ol(i),ol(i.next),i=n=a),i=i.next}while(i!==n);return za(i)}function Yv(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&ex(s,o)){let l=Dg(s,o);return s=za(s,s.next),l=za(l,l.next),al(s,e,t,i,r,a,0),void al(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function Jv(n,e){return n.x-e.x}function Zv(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,s=o.x<o.next.x?o:o.next,m===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,f=s.y,p,v=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&Ds(h<f?c:l,h,d,f,h<f?l:c,h,o.x,o.y)&&(p=Math.abs(h-o.y)/(c-o.x),sl(o,r)&&(p<v||p===v&&(o.x>s.x||o.x===s.x&&Qv(s,o)))&&(s=o,v=p)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=Dg(t,n);return za(i,i.next),za(t,t.next)}function Qv(n,e){return Yt(n.prev,n,e.prev)<0&&Yt(e.next,n,n.next)<0}function Cd(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function $v(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ds(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function ex(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&Lg(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(sl(n,e)&&sl(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(Yt(n.prev,n,e.prev)||Yt(n,e.prev,e))||th(n,e)&&Yt(n.prev,n,n.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function th(n,e){return n.x===e.x&&n.y===e.y}function Lg(n,e,t,i){let r=gc(Yt(n,e,t)),a=gc(Yt(n,e,i)),s=gc(Yt(t,i,n)),o=gc(Yt(t,i,e));return r!==a&&s!==o||!(r!==0||!mc(n,t,e))||!(a!==0||!mc(n,i,e))||!(s!==0||!mc(t,n,i))||!(o!==0||!mc(t,e,i))}function mc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function gc(n){return n>0?1:n<0?-1:0}function sl(n,e){return Yt(n.prev,n,n.next)<0?Yt(n,e,n.next)>=0&&Yt(n,n.prev,e)>=0:Yt(n,e,n.prev)<0||Yt(n,n.next,e)<0}function Dg(n,e){let t=new Pd(n.i,n.x,n.y),i=new Pd(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Ym(n,e,t,i){let r=new Pd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ol(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pd(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Qr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];Jm(e),Zm(i,e);let s=e.length;t.forEach(Jm);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Zm(i,t[l]);let o=jv(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Jm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Zm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ra=class n extends Be{constructor(e=new Ii([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:tx,x,y,_,M,S,C=!1;g&&(x=g.getSpacedPoints(h),C=!0,d=!1,y=g.computeFrenetFrames(h,!1),_=new T,M=new T,S=new T),d||(m=0,f=0,p=0,v=0);let P=o.extractPoints(c),B=P.shape,j=P.holes;if(!Qr.isClockWise(B)){B=B.reverse();for(let F=0,L=j.length;F<L;F++){let k=j[F];Qr.isClockWise(k)&&(j[F]=k.reverse())}}let H=Qr.triangulateShape(B,j),X=B;for(let F=0,L=j.length;F<L;F++){let k=j[F];B=B.concat(k)}function V(F,L,k){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(L,k)}let $=B.length,K=H.length;function ie(F,L,k){let w,U,W,N=F.x-L.x,I=F.y-L.y,G=k.x-F.x,O=k.y-F.y,D=N*N+I*I,J=N*O-I*G;if(Math.abs(J)>Number.EPSILON){let le=Math.sqrt(D),ce=Math.sqrt(G*G+O*O),be=L.x-I/le,De=L.y+N/le,Se=((k.x-O/ce-be)*O-(k.y+G/ce-De)*G)/(N*O-I*G);w=be+N*Se-F.x,U=De+I*Se-F.y;let _e=w*w+U*U;if(_e<=2)return new ae(w,U);W=Math.sqrt(_e/2)}else{let le=!1;N>Number.EPSILON?G>Number.EPSILON&&(le=!0):N<-Number.EPSILON?G<-Number.EPSILON&&(le=!0):Math.sign(I)===Math.sign(O)&&(le=!0),le?(w=-I,U=N,W=Math.sqrt(D)):(w=N,U=I,W=Math.sqrt(D/2))}return new ae(w/W,U/W)}let ne=[];for(let F=0,L=X.length,k=L-1,w=F+1;F<L;F++,k++,w++)k===L&&(k=0),w===L&&(w=0),ne[F]=ie(X[F],X[k],X[w]);let oe=[],de,ee=ne.concat();for(let F=0,L=j.length;F<L;F++){let k=j[F];de=[];for(let w=0,U=k.length,W=U-1,N=w+1;w<U;w++,W++,N++)W===U&&(W=0),N===U&&(N=0),de[w]=ie(k[w],k[W],k[N]);oe.push(de),ee=ee.concat(de)}for(let F=0;F<m;F++){let L=F/m,k=f*Math.cos(L*Math.PI/2),w=p*Math.sin(L*Math.PI/2)+v;for(let U=0,W=X.length;U<W;U++){let N=V(X[U],ne[U],w);fe(N.x,N.y,-k)}for(let U=0,W=j.length;U<W;U++){let N=j[U];de=oe[U];for(let I=0,G=N.length;I<G;I++){let O=V(N[I],de[I],w);fe(O.x,O.y,-k)}}}let se=p+v;for(let F=0;F<$;F++){let L=d?V(B[F],ee[F],se):B[F];C?(M.copy(y.normals[0]).multiplyScalar(L.x),_.copy(y.binormals[0]).multiplyScalar(L.y),S.copy(x[0]).add(M).add(_),fe(S.x,S.y,S.z)):fe(L.x,L.y,0)}for(let F=1;F<=h;F++)for(let L=0;L<$;L++){let k=d?V(B[L],ee[L],se):B[L];C?(M.copy(y.normals[F]).multiplyScalar(k.x),_.copy(y.binormals[F]).multiplyScalar(k.y),S.copy(x[F]).add(M).add(_),fe(S.x,S.y,S.z)):fe(k.x,k.y,u/h*F)}for(let F=m-1;F>=0;F--){let L=F/m,k=f*Math.cos(L*Math.PI/2),w=p*Math.sin(L*Math.PI/2)+v;for(let U=0,W=X.length;U<W;U++){let N=V(X[U],ne[U],w);fe(N.x,N.y,u+k)}for(let U=0,W=j.length;U<W;U++){let N=j[U];de=oe[U];for(let I=0,G=N.length;I<G;I++){let O=V(N[I],de[I],w);C?fe(O.x,O.y+x[h-1].y,x[h-1].x+k):fe(O.x,O.y,u+k)}}}function ue(F,L){let k=F.length;for(;--k>=0;){let w=k,U=k-1;U<0&&(U=F.length-1);for(let W=0,N=h+2*m;W<N;W++){let I=$*W,G=$*(W+1);A(L+w+I,L+U+I,L+U+G,L+w+G)}}}function fe(F,L,k){l.push(F),l.push(L),l.push(k)}function ge(F,L,k){R(F),R(L),R(k);let w=r.length/3,U=b.generateTopUV(i,r,w-3,w-2,w-1);z(U[0]),z(U[1]),z(U[2])}function A(F,L,k,w){R(F),R(L),R(w),R(L),R(k),R(w);let U=r.length/3,W=b.generateSideWallUV(i,r,U-6,U-3,U-2,U-1);z(W[0]),z(W[1]),z(W[3]),z(W[1]),z(W[2]),z(W[3])}function R(F){r.push(l[3*F+0]),r.push(l[3*F+1]),r.push(l[3*F+2])}function z(F){a.push(F.x),a.push(F.y)}(function(){let F=r.length/3;if(d){let L=0,k=$*L;for(let w=0;w<K;w++){let U=H[w];ge(U[2]+k,U[1]+k,U[0]+k)}L=h+2*m,k=$*L;for(let w=0;w<K;w++){let U=H[w];ge(U[0]+k,U[1]+k,U[2]+k)}}else{for(let L=0;L<K;L++){let k=H[L];ge(k[2],k[1],k[0])}for(let L=0;L<K;L++){let k=H[L];ge(k[0]+$*h,k[1]+$*h,k[2]+$*h)}}i.addGroup(F,r.length/3-F,0)})(),(function(){let F=r.length/3,L=0;ue(X,L),L+=X.length;for(let k=0,w=j.length;k<w;k++){let U=j[k];ue(U,L),L+=U.length}i.addGroup(F,r.length/3-F,1)})()}this.setAttribute("position",new Pe(r,3)),this.setAttribute("uv",new Pe(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Vc[r.type]().fromJSON(r)),new n(i,e.options)}},tx={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new ae(a,s),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],f=e[3*r+1],p=e[3*r+2],v=e[3*a],m=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new ae(s,1-l),new ae(c,1-u),new ae(d,1-p),new ae(v,1-g)]:[new ae(o,1-l),new ae(h,1-u),new ae(f,1-p),new ae(m,1-g)]}},Ga=class n extends Ba{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Id=class n extends Ba{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ll=class n extends Be{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),f=new T,p=new ae;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){let g=a+m/i*s;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let v=0;v<r;v++){let m=v*(i+1);for(let g=0;g<i;g++){let b=g+m,x=b,y=b+i+1,_=b+i+2,M=b+1;o.push(x,y,M),o.push(y,_,M)}}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Va=class n extends Be{constructor(e=new Ii([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Qr.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let b=p[m];Qr.isClockWise(b)===!0&&(p[m]=b.reverse())}let v=Qr.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let b=p[m];f=f.concat(b)}for(let m=0,g=f.length;m<g;m++){let b=f[m];r.push(b.x,b.y,0),a.push(0,0,1),s.push(b.x,b.y)}for(let m=0,g=v.length;m<g;m++){let b=v[m],x=b[0]+u,y=b[1]+u,_=b[2]+u;i.push(x,y,_),l+=3}}this.setIndex(i),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Ir=class n extends Be{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new T,d=new T,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let b=[],x=g/i,y=0;g===0&&s===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let _=0;_<=t;_++){let M=_/t;u.x=-e*Math.cos(r+M*a)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(r+M*a)*Math.sin(s+x*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(M+y,1-x),b.push(c++)}h.push(b)}for(let g=0;g<i;g++)for(let b=0;b<t;b++){let x=h[g][b+1],y=h[g][b],_=h[g+1][b],M=h[g+1][b+1];(g!==0||s>0)&&f.push(x,y,M),(g!==i-1||l<Math.PI)&&f.push(y,_,M)}this.setIndex(f),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ld=class n extends Ba{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ha=class n extends Be{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new T,u=new T,d=new T;for(let f=0;f<=i;f++)for(let p=0;p<=r;p++){let v=p/r*a,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=r;p++){let v=(r+1)*f+p-1,m=(r+1)*(f-1)+p-1,g=(r+1)*(f-1)+p,b=(r+1)*f+p;s.push(v,m,b),s.push(m,g,b)}this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Dd=class n extends Be{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new T,d=new T,f=new T,p=new T,v=new T,m=new T,g=new T;for(let x=0;x<=i;++x){let y=x/i*a*Math.PI*2;b(y,a,s,e,f),b(y+.01,a,s,e,p),m.subVectors(p,f),g.addVectors(p,f),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let _=0;_<=r;++_){let M=_/r*Math.PI*2,S=-t*Math.cos(M),C=t*Math.sin(M);u.x=f.x+(S*g.x+C*v.x),u.y=f.y+(S*g.y+C*v.y),u.z=f.z+(S*g.z+C*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(x/i),h.push(_/r)}}for(let x=1;x<=i;x++)for(let y=1;y<=r;y++){let _=(r+1)*(x-1)+(y-1),M=(r+1)*x+(y-1),S=(r+1)*x+y,C=(r+1)*(x-1)+y;o.push(_,M,C),o.push(M,S,C)}function b(x,y,_,M,S){let C=Math.cos(x),P=Math.sin(x),B=_/y*x,j=Math.cos(B);S.x=M*(2+j)*.5*C,S.y=M*(2+j)*P*.5,S.z=M*Math.sin(B)*.5}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ci=class n extends Be{constructor(e=new na(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new T,l=new T,c=new ae,h=new T,u=[],d=[],f=[],p=[];function v(m){h=e.getPointAt(m/t,h);let g=s.normals[m],b=s.binormals[m];for(let x=0;x<=r;x++){let y=x/r*Math.PI*2,_=Math.sin(y),M=-Math.cos(y);l.x=M*g.x+_*b.x,l.y=M*g.y+_*b.y,l.z=M*g.z+_*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(a===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=r;g++)c.x=m/t,c.y=g/r,f.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=r;g++){let b=(r+1)*(m-1)+(g-1),x=(r+1)*m+(g-1),y=(r+1)*m+g,_=(r+1)*(m-1)+g;p.push(b,x,_),p.push(x,y,_)}})()})(),this.setIndex(p),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Vc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ud=class extends Be{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new T,a=new T;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let f=d,p=d+u.count;f<p;f+=3)for(let v=0;v<3;v++){let m=o.getX(f+v),g=o.getX(f+(v+1)%3);r.fromBufferAttribute(s,m),a.fromBufferAttribute(s,g),Qm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),Qm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Pe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Qm(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var F_=Object.freeze({__proto__:null,BoxGeometry:or,CapsuleGeometry:Ad,CircleGeometry:rl,ConeGeometry:ia,CylinderGeometry:kn,DodecahedronGeometry:Ed,EdgesGeometry:Rd,ExtrudeGeometry:ra,IcosahedronGeometry:Ga,LatheGeometry:Hc,OctahedronGeometry:Id,PlaneGeometry:Jt,PolyhedronGeometry:Ba,RingGeometry:ll,ShapeGeometry:Va,SphereGeometry:Ir,TetrahedronGeometry:Ld,TorusGeometry:Ha,TorusKnotGeometry:Dd,TubeGeometry:ci,WireframeGeometry:Ud});var Wc=class extends ht{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Mt=class extends li{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vi=class extends Mt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ia(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ug(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function kg(n){let e=n.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort((function(i,r){return n[i]-n[r]})),t}function kd(n,e,t){let i=n.length,r=new n.constructor(i);for(let a=0,s=0;s!==i;++a){let o=t[a]*e;for(let l=0;l!==e;++l)r[s++]=n[o+l]}return r}function of(n,e,t,i){let r=1,a=n[0];for(;a!==void 0&&a[i]===void 0;)a=n[r++];if(a===void 0)return;let s=a[i];if(s!==void 0)if(Array.isArray(s))do s=a[i],s!==void 0&&(e.push(a.time),t.push.apply(t,s)),a=n[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[i],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=n[r++];while(a!==void 0);else do s=a[i],s!==void 0&&(e.push(a.time),t.push(s)),a=n[r++];while(a!==void 0)}var Ng={convertArray:Ia,isTypedArray:Ug,getKeyframeOrder:kg,sortedArray:kd,flattenJSON:of,subclip:function(n,e,t,i,r=30){let a=n.clone();a.name=e;let s=[];for(let l=0;l<a.tracks.length;++l){let c=a.tracks[l],h=c.getValueSize(),u=[],d=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*r;if(!(p<t||p>=i)){u.push(c.times[f]);for(let v=0;v<h;++v)d.push(c.values[f*h+v])}}u.length!==0&&(c.times=Ia(u,c.times.constructor),c.values=Ia(d,c.values.constructor),s.push(c))}a.tracks=s;let o=1/0;for(let l=0;l<a.tracks.length;++l)o>a.tracks[l].times[0]&&(o=a.tracks[l].times[0]);for(let l=0;l<a.tracks.length;++l)a.tracks[l].shift(-1*o);return a.resetDuration(),a},makeClipAdditive:function(n,e=0,t=n,i=30){i<=0&&(i=30);let r=t.tracks.length,a=e/i;for(let s=0;s<r;++s){let o=t.tracks[s],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=n.tracks.find((function(g){return g.name===o.name&&g.ValueTypeName===l}));if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let p=o.times.length-1,v;if(a<=o.times[0]){let g=h,b=u-h;v=o.values.slice(g,b)}else if(a>=o.times[p]){let g=p*u+h,b=g+u-h;v=o.values.slice(g,b)}else{let g=o.createInterpolant(),b=h,x=u-h;g.evaluate(a),v=g.resultBuffer.slice(b,x)}l==="quaternion"&&new Lt().fromArray(v).normalize().conjugate().toArray(v);let m=c.times.length;for(let g=0;g<m;++g){let b=g*f+d;if(l==="quaternion")Lt.multiplyQuaternionsFlat(c.values,b,v,0,c.values,b);else{let x=f-2*d;for(let y=0;y<x;++y)c.values[b+y]-=v[y]}}}return n.blendMode=Zc,n}},aa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];e:{t:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break t}s=t.length;break n}if(e>=a)break e;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break t}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nd=class extends aa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Is,endingEnd:Is}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Ls:a=e,o=2*t-i;break;case Mc:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ls:s=e,l=2*i-t;break;case Mc:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(r-t),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,b=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,x=(-1-f)*m+(1.5+f)*v+.5*p,y=f*m-f*v;for(let _=0;_!==o;++_)a[_]=g*s[h+_]+b*s[c+_]+x*s[l+_]+y*s[u+_];return a}},jc=class extends aa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},Od=class extends aa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ri=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ia(t,this.TimeBufferType),this.values=Ia(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ia(e.times,Array),values:Ia(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Od(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case Vs:t=this.InterpolantFactoryMethodLinear;break;case Vh:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Vs;case this.InterpolantFactoryMethodSmooth:return Vh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&Ug(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Vh,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let f=0;f!==i;++f){let p=t[h+f];if(p!==t[u+f]||p!==t[d+f]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ri.prototype.TimeBufferType=Float32Array,Ri.prototype.ValueBufferType=Float32Array,Ri.prototype.DefaultInterpolation=Vs;var Yr=class extends Ri{constructor(e,t,i){super(e,t,i)}};Yr.prototype.ValueTypeName="bool",Yr.prototype.ValueBufferType=Array,Yr.prototype.DefaultInterpolation=Gs,Yr.prototype.InterpolantFactoryMethodLinear=void 0,Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends Ri{};qc.prototype.ValueTypeName="color";var Lr=class extends Ri{};Lr.prototype.ValueTypeName="number";var Fd=class extends aa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Lt.slerpFlat(a,0,s,c-o,s,c,l);return a}},cr=class extends Ri{InterpolantFactoryMethodLinear(e){return new Fd(this.times,this.values,this.getValueSize(),e)}};cr.prototype.ValueTypeName="quaternion",cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends Ri{constructor(e,t,i){super(e,t,i)}};Jr.prototype.ValueTypeName="string",Jr.prototype.ValueBufferType=Array,Jr.prototype.DefaultInterpolation=Gs,Jr.prototype.InterpolantFactoryMethodLinear=void 0,Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends Ri{};hr.prototype.ValueTypeName="vector";var Wa=class{constructor(e="",t=-1,i=[],r=2500){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Ei(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let s=0,o=i.length;s!==o;++s)t.push(nx(i[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,s=i.length;a!==s;++a)t.push(Ri.toJSON(i[a]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let h=kg(l);l=kd(l,1,h),c=kd(c,1,h),r||l[0]!==0||(l.push(a),c.push(c[0])),s.push(new Lr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,s)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(a);if(h&&h.length>1){let u=h[1],d=r[u];d||(r[u]=d=[]),d.push(c)}}let s=[];for(let o in r)s.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return s}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,u,d,f,p){if(d.length!==0){let v=[],m=[];of(d,v,m,f),v.length!==0&&p.push(new h(u,v,m))}},r=[],a=e.name||"default",s=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},f;for(f=0;f<u.length;f++)if(u[f].morphTargets)for(let p=0;p<u[f].morphTargets.length;p++)d[u[f].morphTargets[p]]=-1;for(let p in d){let v=[],m=[];for(let g=0;g!==u[f].morphTargets.length;++g){let b=u[f];v.push(b.time),m.push(b.morphTarget===p?1:0)}r.push(new Lr(".morphTargetInfluence["+p+"]",v,m))}l=d.length*s}else{let d=".bones["+t[h].name+"]";i(hr,d+".position",u,"pos",r),i(cr,d+".quaternion",u,"rot",r),i(hr,d+".scale",u,"scl",r)}}return r.length===0?null:new this(a,l,r,o)}resetDuration(){let e=0;for(let t=0,i=this.tracks.length;t!==i;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function nx(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Lr;case"vector":case"vector2":case"vector3":case"vector4":return hr;case"color":return qc;case"quaternion":return cr;case"bool":case"boolean":return Yr;case"string":return Jr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(n.type);if(n.times===void 0){let t=[],i=[];of(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Zr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Bd=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},ix=new Bd,Dr=class{constructor(e){this.manager=e!==void 0?e:ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Dr.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr={},zd=class extends Error{constructor(e,t){super(e),this.response=t}},cl=class extends Dr{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Zr.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(a),this.manager.itemEnd(e)}),0),a;if(wr[e]!==void 0)return void wr[e].push({onLoad:t,onProgress:i,onError:r});wr[e]=[],wr[e].push({onLoad:t,onProgress:i,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(s).then((c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=wr[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,v=0,m=new ReadableStream({start(g){(function b(){u.read().then((({done:x,value:y})=>{if(x)g.close();else{v+=y.byteLength;let _=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let M=0,S=h.length;M<S;M++){let C=h[M];C.onProgress&&C.onProgress(_)}g.enqueue(y),b()}}),(x=>{g.error(x)}))})()}});return new Response(m)}throw new zd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)})).then((c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((h=>new DOMParser().parseFromString(h,o)));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then((f=>d.decode(f)))}}})).then((c=>{Zr.add(e,c);let h=wr[e];delete wr[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}})).catch((c=>{let h=wr[e];if(h===void 0)throw this.manager.itemError(e),c;delete wr[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Gd=class extends Dr{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Zr.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=Qo("img");function l(){h(),Zr.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var Zi=class extends Dr{constructor(e){super(e)}load(e,t,i,r){let a=new An,s=new Gd(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),i,r),a}},Ys=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},sa=class extends Ys{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wu=new Ce,$m=new T,eg=new T,hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;$m.setFromMatrixPosition(e.matrixWorld),t.position.copy($m),eg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eg),t.updateMatrixWorld(),wu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vd=class extends hl{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=2*Ws*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;i===t.fov&&r===t.aspect&&a===t.far||(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ja=class extends Ys{constructor(e,t,i=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Vd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},tg=new Ce,Vo=new T,Su=new T,Hd=class extends hl{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new bt(2,1,1,1),new bt(0,1,1,1),new bt(3,1,1,1),new bt(1,1,1,1),new bt(3,0,1,1),new bt(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Vo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Vo),Su.copy(i.position),Su.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Su),i.updateMatrixWorld(),r.makeTranslation(-Vo.x,-Vo.y,-Vo.z),tg.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tg)}},Qn=class extends Ys{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Hd}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Wd=class extends hl{constructor(){super(new lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xi=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Wd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var oa=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,r=e.length;i<r;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Xc=class extends Dr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Zr.get(e);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then((c=>{t&&t(c),a.manager.itemEnd(e)})).catch((c=>{r&&r(c)})):(setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then((function(c){return c.blob()})).then((function(c){return createImageBitmap(c,Object.assign(a.options,{colorSpaceConversion:"none"}))})).then((function(c){return Zr.add(e,c),t&&t(c),a.manager.itemEnd(e),c})).catch((function(c){r&&r(c),Zr.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)}));Zr.add(e,l),a.manager.itemStart(e)}};var B_=new Ce,z_=new Ce,G_=new Ce;var Kc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ng(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=ng();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function ng(){return performance.now()}var V_=new T,H_=new Lt,W_=new T,j_=new T;var q_=new T,X_=new Lt,K_=new T,Y_=new T;var jd=class{constructor(e,t,i){let r,a,s;switch(this.binding=e,this.valueSize=i,t){case"quaternion":r=this._slerp,a=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*i),this._workIndex=5;break;case"string":case"bool":r=this._select,a=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(5*i);break;default:r=this._lerp,a=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*i)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=a,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,r=this.valueSize,a=e*r+r,s=this.cumulativeWeight;if(s===0){for(let o=0;o!==r;++o)i[a+o]=i[o];s=t}else{s+=t;let o=t/s;this._mixBufferRegion(i,a,0,o,r)}this.cumulativeWeight=s}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,r=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,r=e*t+t,a=this.cumulativeWeight,s=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){let l=t*this._origIndex;this._mixBufferRegion(i,r,l,1-a,t)}s>0&&this._mixBufferRegionAdditive(i,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,r=i*this._origIndex;e.getValue(t,r);for(let a=i,s=r;a!==s;++a)t[a]=t[r+a%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=3*this.valueSize;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,r,a){if(r>=.5)for(let s=0;s!==a;++s)e[t+s]=e[i+s]}_slerp(e,t,i,r){Lt.slerpFlat(e,t,e,t,e,i,r)}_slerpAdditive(e,t,i,r,a){let s=this._workIndex*a;Lt.multiplyQuaternionsFlat(e,s,e,t,e,i),Lt.slerpFlat(e,t,e,t,e,s,r)}_lerp(e,t,i,r,a){let s=1-r;for(let o=0;o!==a;++o){let l=t+o;e[l]=e[l]*s+e[i+o]*r}}_lerpAdditive(e,t,i,r,a){for(let s=0;s!==a;++s){let o=t+s;e[o]=e[o]+e[i+s]*r}}},lf="\\[\\]\\.:\\/",rx=new RegExp("["+lf+"]","g"),Tu="[^"+lf+"]",ax="[^"+lf.replace("\\.","")+"]",sx=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Tu)+/(WCOD+)?/.source.replace("WCOD",ax)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu)+"$"),ox=["material","materials","bones","map"],It=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rx,"")}static parseTrackName(e){let t=sx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);ox.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=class{constructor(n,e,t){let i=t||It.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray],It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qd=class{constructor(e,t,i=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=r;let a=t.tracks,s=a.length,o=new Array(s),l={endingStart:Is,endingEnd:Is};for(let c=0;c!==s;++c){let h=a[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let r=this._clip.duration,a=e._clip.duration,s=a/r,o=r/a;e.warp(1,s,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let r=this._mixer,a=r.time,s=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=a,l[1]=a+i,c[0]=e/s,c[1]=t/s,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,r){if(!this.enabled)return void this._updateWeight(e);let a=this._startTime;if(a!==null){let l=(e-a)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let s=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;if(this.blendMode===Zc)for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(s),c[h].accumulateAdditive(o);else for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(s),c[h].accumulate(r,o)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;i!==null&&(t*=i.evaluate(e)[0],e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t))}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,r=this.time+e,a=this._loopCount,s=i===2202;if(e===0)return a===-1||!s||1&~a?r:t-r;if(i===2200){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else{if(!(r<0)){this.time=r;break e}r=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,s)):this._setEndings(this.repetitions===0,!0,s)),r>=t||r<0){let o=Math.floor(r/t);r-=t*o,a+=Math.abs(o);let l=this.repetitions-a;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,s)}else this._setEndings(!1,!1,s);this._loopCount=a,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=r;if(s&&!(1&~a))return t-r}return r}_setEndings(e,t,i){let r=this._interpolantSettings;i?(r.endingStart=Ls,r.endingEnd=Ls):(r.endingStart=e?this.zeroSlopeAtStart?Ls:Is:Mc,r.endingEnd=t?this.zeroSlopeAtEnd?Ls:Is:Mc)}_scheduleFading(e,t,i){let r=this._mixer,a=r.time,s=this._weightInterpolant;s===null&&(s=r._lendControlInterpolant(),this._weightInterpolant=s);let o=s.parameterPositions,l=s.sampleValues;return o[0]=a,l[0]=t,o[1]=a+e,l[1]=i,this}},lx=new Float32Array(1),ul=class extends Er{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,r=e._clip.tracks,a=r.length,s=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==a;++u){let d=r[u],f=d.name,p=h[f];if(p!==void 0)++p.referenceCount,s[u]=p;else{if(p=s[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;p=new jd(It.create(i,f,v),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),s[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,r=e._clip.uuid,a=this._actionsByClip[r];this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,r,i)}let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.useCount++==0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.useCount==0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let r=this._actions,a=this._actionsByClip,s=a[t];if(s===void 0)s={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,a[t]=s;else{let o=s.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=r.length,r.push(e),s.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],r=e._cacheIndex;i._cacheIndex=r,t[r]=i,t.pop(),e._cacheIndex=null;let a=e._clip.uuid,s=this._actionsByClip,o=s[a],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null,delete o.actionByRoot[(e._localRoot||this._root).uuid],l.length===0&&delete s[a],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.referenceCount==0&&this._removeInactiveBinding(a)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,r=this._nActiveActions++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,r=--this._nActiveActions,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_addInactiveBinding(e,t,i){let r=this._bindingsByRootAndName,a=this._bindings,s=r[t];s===void 0&&(s={},r[t]=s),s[i]=e,e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,r=i.rootNode.uuid,a=i.path,s=this._bindingsByRootAndName,o=s[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[a],Object.keys(o).length===0&&delete s[r]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,r=this._nActiveBindings++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,r=--this._nActiveBindings,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new jc(new Float32Array(2),new Float32Array(2),1,lx),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,r=--this._nActiveControlInterpolants,a=t[r];e.__cacheIndex=r,t[r]=e,a.__cacheIndex=i,t[i]=a}clipAction(e,t,i){let r=t||this._root,a=r.uuid,s=typeof e=="string"?Wa.findByName(r,e):e,o=s!==null?s.uuid:e,l=this._actionsByClip[o],c=null;if(i===void 0&&(i=s!==null?s.blendMode:H1),l!==void 0){let u=l.actionByRoot[a];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],s===null&&(s=c._clip)}if(s===null)return null;let h=new qd(this,s,t,i);return this._bindAction(h,c),this._addInactiveAction(h,o,a),h}existingAction(e,t){let i=t||this._root,r=i.uuid,a=typeof e=="string"?Wa.findByName(i,e):e,s=a?a.uuid:e,o=this._actionsByClip[s];return o!==void 0&&o.actionByRoot[r]||null}stopAllAction(){let e=this._actions;for(let t=this._nActiveActions-1;t>=0;--t)e[t].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,r=this.time+=e,a=Math.sign(e),s=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(r,e,a,s);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(s);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,r=this._actionsByClip,a=r[i];if(a!==void 0){let s=a.knownActions;for(let o=0,l=s.length;o!==l;++o){let c=s[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a in i){let s=i[a].actionByRoot[t];s!==void 0&&(this._deactivateAction(s),this._removeInactiveAction(s))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let a in r){let s=r[a];s.restoreOriginalState(),this._removeInactiveBinding(s)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var ig=new Ce,qa=class{constructor(e,t,i=0,r=1/0){this.ray=new Rr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new $o,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ig.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ig),this}intersectObject(e,t=!0,i=[]){return Xd(e,this,i,t),i.sort(rg),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)Xd(e[r],this,i,t);return i.sort(rg),i}};function rg(n,e){return n.distance-e.distance}function Xd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let a=n.children;for(let s=0,o=a.length;s<o;s++)Xd(a[s],e,t,!0)}}var J_=new ae;var Z_=new T,Q_=new T;var $_=new T;var e2=new T,t2=new Ce,n2=new Ce;var i2=new T,r2=new pe,a2=new pe;var s2=new T,o2=new T,l2=new T;var c2=new T,h2=new el;var u2=new Dt;var d2=new T;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var nh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var yi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},cx=new lr(-1,1,1,-1,0,1),cf=class extends Be{constructor(){super(),this.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pe([0,2,0,0,2,0],2))}},hx=new cf,ca=class{constructor(e){this._mesh=new Ne(hx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ih=class extends yi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ht?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ur.clone(e.uniforms),this.material=new ht({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ca(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var fl=class extends yi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let s,o;this.inverse?(s=0,o=1):(s=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},rh=class extends yi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ah=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ae);this._width=i.width,this._height=i.height,t=new Un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ih(nh),this.copyPass.material.blending=sg,this.clock=new Kc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}fl!==void 0&&(s instanceof fl?i=!0:s instanceof rh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var sh=class extends yi{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pe}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let a,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}};var Og={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Qs=class n extends yi{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new pe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Un(a,s,{type:Qi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Un(a,s,{type:Qi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Un(a,s,{type:Qi});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),s=Math.round(s/2)}let o=Og;this.highPassUniforms=ur.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ht({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ae(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=nh;this.copyUniforms=ur.clone(h.uniforms),this.blendMaterial=new ht({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Rn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pe,this.oldClearAlpha=1,this.basic=new Ut,this.fsQuad=new ca(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,r),this.renderTargetsVertical[a].setSize(i,r),this.separableBlurMaterials[a].uniforms.invSize.value=new ae(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=s}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new ht({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new ht({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Qs.BlurDirectionX=new ae(1,0);Qs.BlurDirectionY=new ae(0,1);var Fg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var oh=class extends yi{constructor(){super();let e=Fg;this.uniforms=ur.clone(e.uniforms),this.material=new Wc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ca(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nt.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===og?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===lg?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===cg?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Js?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hg?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ug&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Nn={width:1672,height:941,yaw:.11,distance:11.8,elevation:5.48,lookHeight:.47,lookDepth:1.37,fieldWidth:14.94,shiftX:-.0269,shiftY:.0648};function Bg(){let n=Nn,e=new Kt(42,n.width/n.height,.12,100),t=new T(0,n.lookHeight,n.lookDepth);return e.position.set(Math.sin(n.yaw)*n.distance,n.elevation,n.lookDepth+Math.cos(n.yaw)*n.distance),e.fov=Et.radToDeg(2*Math.atan(n.fieldWidth/e.aspect/(2*e.position.distanceTo(t)))),e.lookAt(t),e.setViewOffset(n.width,n.height,n.width*n.shiftX,n.height*n.shiftY,n.width,n.height),e.updateMatrixWorld(),e}function Gg(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),a={},s={},o=n[0].morphTargetsRelative,l=new Be,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in a){let u=zg(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in s){let u=s[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<s[h].length;++v)f.push(s[h][v][d]);let p=zg(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function zg(n){let e,t,i,r=-1,a=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}let s=new e(a),o=new lt(s,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let v=h.getComponent(d,p);o.setComponent(d+u,p,v)}}else s.set(h.array,l);l+=h.count*t}return r!==void 0&&(o.gpuType=r),o}function hf(n,e){if(e===Mg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===dl||e===Qc){let t=n.getIndex();if(t===null){let s=[],o=n.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)s.push(l);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===dl)for(let s=1;s<=i;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let a=n.clone();return a.setIndex(r),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Ka=class extends Dr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new If(t)})}load(e,t,i,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=oa.extractUrlBase(e);s=oa.resolveURL(c,this.path)}else s=oa.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new cl(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,s,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let a,s={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===qg){try{s[rt.KHR_BINARY_GLTF]=new Lf(e)}catch(u){r&&r(u);return}a=JSON.parse(s[rt.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Bf(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,s[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){let u=a.extensionsUsed[h],d=a.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:s[u]=new mf;break;case rt.KHR_DRACO_MESH_COMPRESSION:s[u]=new Df(a,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:s[u]=new Uf;break;case rt.KHR_MESH_QUANTIZATION:s[u]=new kf;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,a){i.parse(e,t,r,a)})}};function ux(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},pf=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,h=new pe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Zt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new xi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Qn(h),c.distance=u;break;case"spot":c=new ja(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ur(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,a=i.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},mf=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,i){let r=[];e.color=new pe(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],Zt),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",a.baseColorTexture,Qe))}return Promise.all(r)}},gf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=r.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}},bf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];if(s.clearcoatFactor!==void 0&&(t.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(a.push(i.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let o=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(o,o)}return Promise.all(a)}},vf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=r.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}},xf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];return s.iridescenceFactor!==void 0&&(t.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(t.iridescenceIOR=s.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(a)}},yf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[];t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let s=r.extensions[this.name];if(s.sheenColorFactor!==void 0){let o=s.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Zt)}return s.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&a.push(i.assignTexture(t,"sheenColorMap",s.sheenColorTexture,Qe)),s.sheenRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(a)}},_f=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];return s.transmissionFactor!==void 0&&(t.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&a.push(i.assignTexture(t,"transmissionMap",s.transmissionTexture)),Promise.all(a)}},Mf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&a.push(i.assignTexture(t,"thicknessMap",s.thicknessTexture)),t.attenuationDistance=s.attenuationDistance||1/0;let o=s.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(o[0],o[1],o[2],Zt),Promise.all(a)}},wf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=r.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}},Sf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&a.push(i.assignTexture(t,"specularIntensityMap",s.specularTexture));let o=s.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(o[0],o[1],o[2],Zt),s.specularColorTexture!==void 0&&a.push(i.assignTexture(t,"specularColorMap",s.specularColorTexture,Qe)),Promise.all(a)}},Tf=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];return t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&a.push(i.assignTexture(t,"bumpMap",s.bumpTexture)),Promise.all(a)}},Af=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];return s.anisotropyStrength!==void 0&&(t.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(t.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&a.push(i.assignTexture(t,"anisotropyMap",s.anisotropyTexture)),Promise.all(a)}},Ef=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},Rf=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,s.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Cf=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,s.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Pf=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,d=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,u,d,r.mode,r.filter).then(function(f){return f.buffer}):s.ready.then(function(){let f=new ArrayBuffer(h*u);return s.decodeGltfBuffer(new Uint8Array(f),h,u,d,r.mode,r.filter),f})})}else return null}},If=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let c of r.primitives)if(c.mode!==Li.TRIANGLES&&c.mode!==Li.TRIANGLE_STRIP&&c.mode!==Li.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=i.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let v=new Ce,m=new T,g=new Lt,b=new T(1,1,1),x=new Ci(p.geometry,p.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,y),l.SCALE&&b.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,v.compose(m,g,b));for(let y in l)if(y==="_COLOR_0"){let _=l[y];x.instanceColor=new Oa(_.array,_.itemSize,_.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,l[y]);vt.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},qg="glTF",pl=12,Vg={JSON:1313821514,BIN:5130562},Lf=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,pl),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-pl,a=new DataView(e,pl),s=0;for(;s<r;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===Vg.JSON){let c=new Uint8Array(e,pl+s,o);this.content=i.decode(c)}else if(l===Vg.BIN){let c=pl+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Df=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let h in s){let u=Of[h]||h.toLowerCase();o[u]=s[h]}for(let h in e.attributes){let u=Of[h]||h.toLowerCase();if(s[h]!==void 0){let d=i.accessors[e.attributes[h]],f=$s[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,d){r.decodeDracoFile(h,function(f){for(let p in f.attributes){let v=f.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}u(f)},o,c,Zt,d)})})}},Uf=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},kf=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},lh=class extends aa{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=i[a+s];return t}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=r-t,u=(i-t)/h,d=u*u,f=d*u,p=e*c,v=p-c,m=-2*f+3*d,g=f-d,b=1-m,x=g-d+u;for(let y=0;y!==o;y++){let _=s[v+y+o],M=s[v+y+l]*h,S=s[p+y+o],C=s[p+y]*h;a[y]=b*_+x*M+m*S+g*C}return a}},dx=new Lt,Nf=class extends lh{interpolate_(e,t,i,r){let a=super.interpolate_(e,t,i,r);return dx.fromArray(a).normalize().toArray(a),a}},Li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$s={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hg={9728:si,9729:gi,9984:Jd,9985:Wo,9986:Ps,9987:Tr},Wg={33071:La,33648:Yo,10497:bi},uf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Of={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ha={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fx={CUBICSPLINE:void 0,LINEAR:Vs,STEP:Gs},df={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function px(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Mt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Kd})),n.DefaultMaterial}function Xa(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ur(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function mx(n,e,t){let i=!1,r=!1,a=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(a=!0),i&&r&&a)break}if(!i&&!r&&!a)return Promise.resolve(n);let s=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;s.push(d)}if(r){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(d)}if(a){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(n.morphAttributes.position=h),r&&(n.morphAttributes.normal=u),a&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function gx(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function bx(n){let e,t=n.extensions&&n.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ff(t.attributes):e=n.indices+":"+ff(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+ff(n.targets[i]);return e}function ff(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Ff(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vx(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var xx=new Ce,Bf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ux,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,s=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||a&&s<98?this.textureLoader=new Zi(this.options.manager):this.textureLoader=new Xc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new cl(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(s){let o={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:i,userData:{}};return Xa(a,o,r),Ur(o,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(i[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,h]of s.children.entries())a(h,o.children[c])};return a(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&i.push(a)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return i.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){i.load(oa.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=uf[r.type],o=$s[r.componentType],l=r.normalized===!0,c=new o(r.count*s);return Promise.resolve(new lt(c,s,l))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=uf[r.type],c=$s[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=r.byteOffset||0,f=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0,v,m;if(f&&f!==u){let g=Math.floor(d/f),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+g+":"+r.count,x=t.cache.get(b);x||(v=new c(o,g*f,r.count*f/h),x=new Ks(v,f/h),t.cache.add(b,x)),m=new ka(x,l,d%f/h,p)}else o===null?v=new c(r.count*l):v=new c(o,d,r.count*l),m=new lt(v,l,p);if(r.sparse!==void 0){let g=uf.SCALAR,b=$s[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,_=new b(s[1],x,r.sparse.count*g),M=new c(s[2],y,r.sparse.count*l);o!==null&&(m=new lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,C=_.length;S<C;S++){let P=_[S];if(m.setX(P,M[S*l]),l>=2&&m.setY(P,M[S*l+1]),l>=3&&m.setZ(P,M[S*l+2]),l>=4&&m.setW(P,M[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,i=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let l=i.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,i){let r=this,a=this.json,s=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=s.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(a.samplers||{})[s.sampler]||{};return h.magFilter=Hg[d.magFilter]||gi,h.minFilter=Hg[d.minFilter]||Tr,h.wrapS=Wg[d.wrapS]||bi,h.wrapT=Wg[d.wrapT]||bi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==si&&h.minFilter!==gi,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let s=r.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1;if(s.bufferView!==void 0)l=i.getDependency("bufferView",s.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:s.mimeType});return l=o.createObjectURL(d),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(v){let m=new An(v);m.needsUpdate=!0,d(m)}),t.load(oa.resolveURL(u,a.path),p,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Ur(u,s),u.userData.mimeType=s.mimeType||vx(s.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,r){let a=this;return this.getDependency("texture",i.index).then(function(s){if(!s)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(s=s.clone(),s.channel=i.texCoord),a.extensions[rt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Pr,li.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Cr,li.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(r||a||s){let o="ClonedMaterial:"+i.uuid+":";r&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Mt}loadMaterial(e){let t=this,i=this.json,r=this.extensions,a=i.materials[e],s,o={},l=a.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let u=r[rt.KHR_MATERIALS_UNLIT];s=u.getMaterialType(),c.push(u.extendParams(o,a,t))}else{let u=a.pbrMetallicRoughness||{};if(o.color=new pe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Zt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Qe)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),s=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=jn);let h=a.alphaMode||df.OPAQUE;if(h===df.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===df.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==Ut&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new ae(1,1),a.normalTexture.scale!==void 0)){let u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&s!==Ut&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==Ut){let u=a.emissiveFactor;o.emissive=new pe().setRGB(u[0],u[1],u[2],Zt)}return a.emissiveTexture!==void 0&&s!==Ut&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,Qe)),Promise.all(c).then(function(){let u=new s(o);return a.name&&(u.name=a.name),Ur(u,a),t.associations.set(u,{materials:e}),a.extensions&&Xa(r,u,a),u})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function a(o){return i[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return jg(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=bx(c),u=r[h];if(u)s.push(u.promise);else{let d;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?d=a(c):d=jg(new Be,c,t),r[h]={primitive:c,promise:d},s.push(d)}}return Promise.all(s)}loadMesh(e){let t=this,i=this.json,r=this.extensions,a=i.meshes[e],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let h=s[l].material===void 0?px(this.cache):this.getDependency("material",s[l].material);o.push(h)}return o.push(t.loadGeometries(s)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let v=h[f],m=s[f],g,b=c[f];if(m.mode===Li.TRIANGLES||m.mode===Li.TRIANGLE_STRIP||m.mode===Li.TRIANGLE_FAN||m.mode===void 0)g=a.isSkinnedMesh===!0?new Lc(v,b):new Ne(v,b),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Li.TRIANGLE_STRIP?g.geometry=hf(g.geometry,Qc):m.mode===Li.TRIANGLE_FAN&&(g.geometry=hf(g.geometry,dl));else if(m.mode===Li.LINES)g=new Fa(v,b);else if(m.mode===Li.LINE_STRIP)g=new ta(v,b);else if(m.mode===Li.LINE_LOOP)g=new Oc(v,b);else if(m.mode===Li.POINTS)g=new Wn(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&gx(g,a),g.name=t.createUniqueName(a.name||"mesh_"+e),Ur(g,a),m.extensions&&Xa(r,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return a.extensions&&Xa(r,u[0],a),u[0];let d=new Ve;a.extensions&&Xa(r,d,a),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Kt(Et.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new lr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ur(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,a=t.joints.length;r<a;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let a=r.pop(),s=r,o=[],l=[];for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u){o.push(u);let d=new Ce;a!==null&&d.fromArray(a.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Uc(o,l)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],o=[],l=[],c=[],h=[];for(let u=0,d=r.channels.length;u<d;u++){let f=r.channels[u],p=r.samplers[f.sampler],v=f.target,m=v.node,g=r.parameters!==void 0?r.parameters[p.input]:p.input,b=r.parameters!==void 0?r.parameters[p.output]:p.output;v.node!==void 0&&(s.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",b)),c.push(p),h.push(v))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],v=u[3],m=u[4],g=[];for(let b=0,x=d.length;b<x;b++){let y=d[b],_=f[b],M=p[b],S=v[b],C=m[b];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let P=i._createAnimationTracks(y,_,M,S,C);if(P)for(let B=0;B<P.length;B++)g.push(P[B])}return new Wa(a,void 0,g)})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(a){let s=i._getNodeRef(i.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),s})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],a=i._loadNodeShallow(e),s=[],o=r.children||[];for(let c=0,h=o.length;c<h;c++)s.push(i.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,xx)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new tl:c.length>1?h=new Ve:c.length===1?h=c[0]:h=new vt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=s),Ur(h,a),a.extensions&&Xa(i,h,a),a.matrix!==void 0){let u=new Ce;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);return r.associations.has(h)||r.associations.set(h,{}),r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,a=new Ve;i.name&&(a.name=r.createUniqueName(i.name)),Ur(a,i),i.extensions&&Xa(t,a,i);let s=i.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(r.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)a.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of r.associations)(d instanceof li||d instanceof An)&&u.set(d,f);return h.traverse(d=>{let f=r.associations.get(d);f!=null&&u.set(d,f)}),u};return r.associations=c(a),a})}_createAnimationTracks(e,t,i,r,a){let s=[],o=e.name?e.name:e.uuid,l=[];ha[a.path]===ha.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(ha[a.path]){case ha.weights:c=Lr;break;case ha.rotation:c=cr;break;case ha.position:case ha.scale:c=hr;break;default:i.itemSize===1?c=Lr:c=hr;break}let h=r.interpolation!==void 0?fx[r.interpolation]:Vs,u=this._getArrayFromAccessor(i);for(let d=0,f=l.length;d<f;d++){let p=new c(l[d]+"."+ha[a.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),s.push(p)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Ff(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof cr?Nf:lh;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function yx(n,e,t){let i=e.attributes,r=new Dt;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new T(l[0],l[1],l[2]),new T(c[0],c[1],c[2])),o.normalized){let h=Ff($s[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new T,l=new T;for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let v=Ff($s[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}n.boundingBox=r;let s=new oi;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=s}function jg(n,e,t){let i=e.attributes,r=[];function a(s,o){return t.getDependency("accessor",s).then(function(l){n.setAttribute(o,l)})}for(let s in i){let o=Of[s]||s.toLowerCase();o in n.attributes||r.push(a(i[s],o))}if(e.indices!==void 0&&!n.index){let s=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});r.push(s)}return nt.workingColorSpace!==Zt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Ur(n,e),yx(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?mx(n,e.targets,t):n})}var ml=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(n),a,s=WebAssembly.instantiate(r,{}).then(function(g){a=g.instance,a.exports.__wasm_call_ctors()});function o(g){for(var b=new Uint8Array(g.length),x=0;x<g.length;++x){var y=g.charCodeAt(x);b[x]=y>96?y-97:y>64?y-39:y+4}for(var _=0,x=0;x<g.length;++x)b[_++]=b[x]<60?i[b[x]]:(b[x]-60)*64+b[++x];return b.buffer.slice(0,_)}function l(g,b,x,y,_,M,S){var C=g.exports.sbrk,P=y+3&-4,B=C(P*_),j=C(M.length),H=new Uint8Array(g.exports.memory.buffer);H.set(M,j);var X=b(B,y,_,j,M.length);if(X==0&&S&&S(B,P,_),x.set(H.subarray(B,B+y*_)),C(B-C(0)),X!=0)throw new Error("Malformed buffer data: "+X)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(g){var b={object:new Worker(g),pending:0,requests:{}};return b.object.onmessage=function(x){var y=x.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function p(g){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),x=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(x),_=u.length;_<g;++_)u[_]=f(y);for(var _=g;_<u.length;++_)u[_].object.postMessage({});u.length=g,URL.revokeObjectURL(y)}function v(g,b,x,y,_){for(var M=u[0],S=1;S<u.length;++S)u[S].pending<M.pending&&(M=u[S]);return new Promise(function(C,P){var B=new Uint8Array(x),j=++d;M.pending+=g,M.requests[j]={resolve:C,reject:P},M.object.postMessage({id:j,count:g,size:b,source:B,mode:y,filter:_},[B.buffer])})}function m(g){var b=g.data;self.ready.then(function(x){if(!b.id)return self.close();try{var y=new Uint8Array(b.count*b.size);l(x,x.exports[b.mode],y,b.count,b.size,b.source,x.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:y},[y.buffer])}catch(_){self.postMessage({id:b.id,count:b.count,action:"reject",value:_})}})}return{ready:s,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,b,x,y,_){l(a,a.exports.meshopt_decodeVertexBuffer,g,b,x,y,a.exports[c[_]])},decodeIndexBuffer:function(g,b,x,y){l(a,a.exports.meshopt_decodeIndexBuffer,g,b,x,y)},decodeIndexSequence:function(g,b,x,y){l(a,a.exports.meshopt_decodeIndexSequence,g,b,x,y)},decodeGltfBuffer:function(g,b,x,y,_,M){l(a,a.exports[h[_]],g,b,x,y,a.exports[c[M]])},decodeGltfBufferAsync:function(g,b,x,y,_){return u.length>0?v(g,b,x,h[y],c[_]):s.then(function(){var M=new Uint8Array(g*b);return l(a,a.exports[h[y]],M,g,b,x,a.exports[c[_]]),M})}}})();function zf(n){let e=new Map,t=new Map,i=n.clone();return Xg(n,i,function(r,a){e.set(a,r),t.set(r,a)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),o=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),i}function Xg(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Xg(n.children[i],e.children[i],t)}var Kg={pyrrit:{hue:15832677,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},sootling:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},flarrow:{hue:15832677,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},kindra:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},emberhorn:{hue:15832677,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},scoriax:{hue:15832677,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:1.24},tindertusk:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},ashwing:{hue:15832677,reach:.32,leap:.3,profile:"sweep",scale:.92,pace:1.11,hover:.15},forgepup:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},magmole:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},cairnflare:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},vulkit:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},slagmaw:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:.92,pace:.98},pyrelisk:{hue:15832677,reach:.34,leap:.12,profile:"sweep",scale:1,pace:.98},furnax:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},coalossus:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.98},ignarok:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:.98,limb:.5},embermane:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1,pace:.85,limb:.5},solfurn:{hue:15832677,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.85,hover:.15},calderon:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},dribble:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.37,hover:.12},murl:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.37,hover:.12},skimmit:{hue:8506821,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},brinket:{hue:8506821,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},lapwyn:{hue:8506821,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},ondeel:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:1.24},coralump:{hue:8506821,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},swashle:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.11,hover:.12},mistrel:{hue:8506821,reach:.32,leap:.3,profile:"sweep",scale:.92,pace:1.11,hover:.15},tidewhisk:{hue:8506821,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},pearlback:{hue:8506821,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},keluma:{hue:8506821,reach:.31,leap:.06,profile:"ram",scale:.92,pace:.98},surgefin:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1,pace:.98,hover:.12},nautilux:{hue:8506821,reach:.32,leap:.3,profile:"sweep",scale:1,pace:.98,hover:.15},harbrook:{hue:8506821,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},glacielle:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:.98},marrowave:{hue:8506821,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.85},abyssoth:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1.06,pace:.85,hover:.12},thalmora:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.12,pace:.85},leviarch:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1.12,pace:.72,hover:.12},spriggle:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:1.37},mothlet:{hue:11586947,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},budlow:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1,pace:1.37},thornip:{hue:11586947,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},loamy:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},fernwick:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},burrowl:{hue:11586947,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},petalynx:{hue:11586947,reach:.4,leap:.26,profile:"dash",scale:1.06,pace:1.24,limb:.5},barkbit:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},hollo:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:1.11},mulchin:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},briarback:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},willowisp:{hue:11586947,reach:.32,leap:.3,profile:"sweep",scale:1,pace:1.11,hover:.15},grumroot:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:.98},mosshorn:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},thicketusk:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},oldbough:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1.06,pace:.85},sylvara:{hue:11586947,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.85},heartwood:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1.12,pace:.85},yggrum:{hue:11586947,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},wispin:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},noxlet:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},lullamoth:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},duskit:{hue:12886243,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},shadeling:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},veilet:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},hushwing:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},mirrow:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},gloamer:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},inkmaw:{hue:12886243,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.11,hover:.12},umbrette:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},phantusk:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},somnol:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},creptile:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:.92,pace:.98},eclipsa:{hue:12886243,reach:.32,leap:.3,profile:"sweep",scale:1,pace:.98,hover:.15},moonmask:{hue:12886243,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},revenor:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:.98},noctilus:{hue:12886243,reach:.36,leap:.22,profile:"dash",scale:1.06,pace:.85,hover:.12},umbralisk:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:1.12,pace:.85},nihilune:{hue:12886243,reach:.32,leap:.3,profile:"sweep",scale:1.12,pace:.72,hover:.15},cobbit:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.37,limb:.5},rivvet:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.37},tinkit:{hue:11586527,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},gravlet:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},latchkin:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},bulwink:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},slabbo:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},keystone:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},mortarr:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},gatelin:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},anvilon:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},gearling:{hue:11586527,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:1.11,hover:.15},turrum:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:.92,pace:.98,limb:.5},cragmaw:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},buttress:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},wardstone:{hue:11586527,reach:.31,leap:.06,profile:"ram",scale:1.06,pace:.98},colossum:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.98},rampor:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:.92,pace:.85,limb:.5},bastior:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.85},citadrel:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},twinkit:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.37,limb:.5},lumlet:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.37},zipzap:{hue:15455643,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},dawnlet:{hue:15455643,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},beamish:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},prismew:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},voltik:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},solette:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},raylynx:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},glintor:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},stellit:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1,pace:1.11,hover:.15},auroram:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},lanternaut:{hue:15455643,reach:.34,leap:.1,profile:"ram",scale:.92,pace:.98},thundrum:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},corusk:{hue:15455643,reach:.34,leap:.12,profile:"sweep",scale:1,pace:.98},heliora:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.98,hover:.15},zenithar:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.85,hover:.15},astralon:{hue:15455643,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.85},solarch:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1.12,pace:.85,limb:.5},novaryn:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.12,pace:.72,hover:.15}};var Qt={...Kg,ombi:{hue:16741430,reach:.39,leap:.39,profile:"dash",scale:1.02,pace:1.3,limb:.5},tuffel:{hue:10213119,reach:.3,leap:0,profile:"slam",scale:1.1,pace:.75},skifer:{hue:9815800,reach:.32,leap:.054},mossum:{hue:10211674,reach:.33,leap:.12,profile:"sweep",scale:1,pace:1},askefroe:{hue:16746289,reach:.36,leap:.15,profile:"jab",scale:.94,pace:1.28},revling:{hue:6810872,reach:.43,leap:.23,profile:"dash",scale:1.03,pace:1.45},rillik:{hue:5433287,reach:.37,leap:.25,profile:"dash",scale:1.03,pace:1.31},brontik:{hue:11632895,reach:.33,leap:.17,profile:"ram",scale:1.05,pace:.92},glintfin:{hue:10479103,reach:.4,leap:.28,profile:"jab",scale:1,pace:1.42},cindervale:{hue:15707490,reach:.34,leap:.29,profile:"sweep",scale:1.02,pace:1.19,hover:.11},plumm:{hue:11830522,reach:.36,leap:.28,profile:"sweep",scale:.99,pace:1.08,hover:.17},bulo:{hue:3727089,reach:.29,leap:.19,profile:"roll",scale:1.09,pace:.72,hover:.2},olumo:{hue:16042359,reach:.3,leap:.37,profile:"dive",scale:1.06,pace:1.43,hover:.14},agerly:{hue:11460203,reach:.36,leap:.085,profile:"sweep",scale:1.03,pace:.88},vexara:{hue:8816637,reach:.28,leap:.17,profile:"sweep",scale:1.03,pace:.73,hover:.12},kazrith:{hue:16738106,reach:.29,leap:.2,profile:"slam",scale:1.12,pace:.77},cindrel:{hue:16747068,reach:.4,leap:.27,profile:"dash",scale:.92,pace:1.48},brazik:{hue:16742958,reach:.34,leap:.14,profile:"jab",scale:.98,pace:1.12},pipple:{hue:6284274,reach:.35,leap:.2,profile:"jab",scale:.98,pace:1.36},nubbin:{hue:11130983,reach:.33,leap:.16,profile:"jab",scale:.9,pace:1.3},verdantler:{hue:10474588,reach:.36,leap:.2,profile:"ram",scale:1.1,pace:.86},murkit:{hue:10517503,reach:.4,leap:.3,profile:"dash",scale:.92,pace:1.4},nyxie:{hue:11832575,reach:.33,leap:.3,profile:"dive",scale:.96,pace:1.22,hover:.16},lunessa:{hue:9403903,reach:.3,leap:.12,profile:"sweep",scale:1.08,pace:.78,hover:.06},pebblo:{hue:9422066,reach:.31,leap:.08,profile:"ram",scale:.94,pace:.9},ironhide:{hue:9288168,reach:.32,leap:.1,profile:"ram",scale:1.06,pace:.8},aegisaur:{hue:10276341,reach:.3,leap:.06,profile:"ram",scale:1.12,pace:.7},glimmo:{hue:16767370,reach:.33,leap:.32,profile:"dive",scale:.92,pace:1.38,hover:.15},halowl:{hue:16174972,reach:.32,leap:.22,profile:"sweep",scale:1,pace:1.02},prismane:{hue:16769704,reach:.36,leap:.24,profile:"ram",scale:1.1,pace:1.05}};var pn={ombi:{seconds:2.37,pattern:0,stride:.1,sway:.34,reach:1.23,crossing:.3},tuffel:{seconds:2.37,pattern:0,stride:.055,sway:.14,reach:1.23,crossing:.3},skifer:{seconds:2.48,pattern:1,stride:.027,sway:.11,reach:1.07,crossing:.32},mossum:{seconds:2.4,pattern:2,stride:.158,sway:.43,reach:1.02,crossing:.29},askefroe:{seconds:2.35,pattern:3,stride:.21,sway:.28,reach:.89,crossing:.28,motion:"hop",beats:5,head:.31,limbs:.5,crouch:.13,bank:.22,accent:16756305,echo:15092260,trail:.12},revling:{seconds:2.41,pattern:4,stride:.085,sway:-.52,reach:.96,crossing:.27,motion:"swim",beats:2,head:.12,limbs:.54,crouch:.055,bank:.37,accent:10354670,echo:2533090,trail:.25},plumm:{seconds:2.48,pattern:5,stride:.12,sway:.74,reach:.88,crossing:.32,motion:"unfurl",beats:2,head:.21,limbs:.65,crouch:.11,bank:-.47,accent:14263807,echo:8802805,trail:.27},bulo:{seconds:2.53,pattern:6,stride:.071,sway:-.27,reach:.93,crossing:.3,motion:"roll",beats:2,head:.23,limbs:.7,crouch:.12,bank:1.32,accent:10284799,echo:2466779,trail:.25},olumo:{seconds:2.45,pattern:7,stride:.19,sway:.35,reach:.96,crossing:.27,motion:"glide",beats:3,head:.2,limbs:.89,crouch:.075,bank:.41,accent:16770705,echo:16360503,trail:.52},agerly:{seconds:2.57,pattern:8,stride:.047,sway:-.28,reach:.83,crossing:.33,motion:"root",beats:2,head:.35,limbs:.67,crouch:.32,bank:-.13,accent:13235591,echo:6666342,trail:.045},vexara:{seconds:2.47,pattern:9,stride:.065,sway:.61,reach:.89,crossing:.29,motion:"veil",beats:2,head:.19,limbs:.81,crouch:.14,bank:.59,accent:13220351,echo:6973672,trail:.33},kazrith:{seconds:2.65,pattern:10,stride:.054,sway:-.33,reach:1.15,crossing:.31,motion:"stomp",beats:2,head:.27,limbs:1.02,crouch:.21,bank:-.21,accent:16755543,echo:15813668,trail:.1}},_x={hop:{seconds:2.35,stride:.21,sway:.28,reach:.89,crossing:.28,beats:5,head:.31,limbs:.5,crouch:.13,bank:.22,trail:.12},swim:{seconds:2.41,stride:.085,sway:-.52,reach:.96,crossing:.27,beats:2,head:.12,limbs:.54,crouch:.055,bank:.37,trail:.25},unfurl:{seconds:2.48,stride:.12,sway:.74,reach:.88,crossing:.32,beats:2,head:.21,limbs:.65,crouch:.11,bank:-.47,trail:.27},roll:{seconds:2.53,stride:.071,sway:-.27,reach:.93,crossing:.3,beats:2,head:.23,limbs:.7,crouch:.12,bank:.62,trail:.25},glide:{seconds:2.45,stride:.19,sway:.35,reach:.96,crossing:.27,beats:3,head:.2,limbs:.89,crouch:.075,bank:.41,trail:.52},root:{seconds:2.57,stride:.047,sway:-.28,reach:.83,crossing:.33,beats:2,head:.35,limbs:.67,crouch:.32,bank:-.13,trail:.045},veil:{seconds:2.47,stride:.065,sway:.61,reach:.89,crossing:.29,beats:2,head:.19,limbs:.81,crouch:.14,bank:.59,trail:.33},stomp:{seconds:2.65,stride:.054,sway:-.33,reach:1.15,crossing:.31,beats:2,head:.27,limbs:1.02,crouch:.21,bank:-.21,trail:.1}},Mx={ember:{motion:["hop","stomp"],pattern:[3,10],accent:16756305,echo:15092260},tide:{motion:["swim","roll"],pattern:[4,6],accent:10354670,echo:2533090},grove:{motion:["unfurl","root"],pattern:[2,8],accent:13235591,echo:6666342},veil:{motion:["veil","unfurl"],pattern:[9,5],accent:14263807,echo:8802805},bastion:{motion:["roll","stomp"],pattern:[1,6],accent:14084607,echo:7314372},lumen:{motion:["glide","hop"],pattern:[7,3],accent:16770705,echo:16360503}};function wx(n){let e=2166136261;for(let t of n)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return()=>(e=Math.imul(e^e>>>15,2246822507)>>>0,e=Math.imul(e^e>>>13,3266489909)>>>0,((e^=e>>>16)>>>0)/4294967296)}for(let[n,e]of Object.entries(globalThis.Animyth?.cards??{})){let t=Mx[e.faction];if(pn[n]||!t)continue;let i=wx(n),r=e.cost>=4?1:0,a=t.motion[r],s=_x[a],o=(c,h=.14)=>+(c*(1+(i()*2-1)*h)).toFixed(3),l=i()<.5?-1:1;pn[n]={auto:!0,motion:a,pattern:t.pattern[r],beats:s.beats,seconds:+(s.seconds+(r?.08:-.06)+(i()-.5)*.1).toFixed(2),stride:o(s.stride),sway:o(Math.abs(s.sway))*l,reach:o(s.reach,.07),crossing:o(s.crossing,.06),head:o(s.head),limbs:o(s.limbs),crouch:o(s.crouch),bank:o(Math.abs(s.bank))*l,trail:o(s.trail),accent:t.accent,echo:t.echo}}function Gf(n,e,t){let i=e*Math.PI,r=Math.sin(i),a=Math.sin(Math.min(1,e*1.65)*Math.PI),s=Math.sin(i*n.beats)*r,o=a*n.crouch,l=r*n.limbs;return{fold:o,open:l,rhythm:s,turn:n.bank*t*a,head:a*n.head}}var eo=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<=820||new URLSearchParams(location.search).has("handheld"),Jg=[["map",1024],["normalMap",1024],["emissiveMap",1024],["roughnessMap",512],["metalnessMap",512],["aoMap",512]],Yg=new WeakSet;function ua(n){return eo&&n.traverse(e=>{if(e.isMesh)for(let t of[].concat(e.material))for(let[i,r]of Jg){let a=t[i],s=a?.image;if(!s||Yg.has(a))continue;Yg.add(a);let o=Math.max(s.width,s.height);if(!(o>r))continue;let l=document.createElement("canvas");l.width=Math.round(s.width*r/o),l.height=Math.round(s.height*r/o);let c=l.getContext("2d");c.imageSmoothingQuality="high",c.drawImage(s,0,0,l.width,l.height),s.close?.(),a.image=l,a.needsUpdate=!0}}),n}function Vf(n){n.traverse(e=>{if(e.isMesh){e.geometry?.dispose();for(let t of[].concat(e.material))for(let[i]of Jg)t[i]?.dispose()}})}var bl=new Map,ch=new Map,Zg=new Ka().setMeshoptDecoder(ml),Wf=n=>bl.has(n),dr={askefroe:{yaw:-Math.PI/2,attack:{contact:.625,end:1.7},hit:[0,1.29],hitWeight:.55,wake:[1.5,3.9],wakeWeight:.45,fall:[0,1.5],fallWeight:.5}};for(let n of["brazik","pipple","pebblo","agerly"])dr[n]={...dr.askefroe};for(let n of["mossum","tuffel"])dr[n]={...dr.askefroe};for(let n of["calderon","yggrum","astralon"])dr[n]={...dr.askefroe};for(let n of["coalossus","mirrow","colossum"])dr[n]={...dr.askefroe};var dh=new Map,Sx=(()=>{try{return new URLSearchParams(location.search).get("rig")??localStorage.getItem("animyth.rig")??"full"}catch{return"full"}})()!=="classic";function Tx(n){return Wf(n)?Promise.resolve():(ch.has(n)||ch.set(n,Zg.loadAsync("assets/"+n+"-tripo.glb?v="+(n==="kazrith"?"roster-10":"roster-9")).then(({scene:e})=>{if(e.userData.bones){bl.set(n,ua(e));return}if(!e.getObjectByName("head")?.isBone||!e.getObjectByName("fore_L")?.isBone)throw new Error("Missing combat joints: "+n);if(bl.set(n,ua(e)),!(!Sx||!dr[n]))return Zg.loadAsync("assets/"+n+"-full.glb?v=full-6").then(t=>{t.animations.some(i=>i.name==="idle")&&t.animations.some(i=>i.name==="attack")&&(ua(t.scene),dh.set(n,t))},()=>{})}).finally(()=>ch.delete(n))),ch.get(n))}function Qg(n){let e=new Set(n);for(let[t,i]of bl)e.has(t)||Vf(i);for(let[t,i]of dh)e.has(t)||Vf(i.scene)}function to(n){return Promise.all(n.filter(e=>Object.hasOwn(Qt,e)).map(Tx))}function $g(n,e,t,i){if(n.map&&(n.map.anisotropy=8),n.normalMap&&n.normalScale.set(.82,.82),n.roughness=.86,n.metalness=.08,Qt[e].profile&&e!=="kazrith"){n.roughness=.73,n.metalness=["revling","bulo","vexara"].includes(e)?.17:.055,e==="agerly"&&n.color.set(10926188),n.emissive.set(Qt[e].hue),n.emissiveIntensity=.015;return}n.onBeforeCompile=r=>{r.uniforms.animythHeat=t,r.uniforms.animythBreath=i,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBindStone;
uniform float animythBreath;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBindStone = position;
${e==="ombi"||e==="tuffel"?`
vec3 ribs = position - ${e==="ombi"?"vec3(0.,.70,-.06)":"vec3(0.,.83,-.12)"};
float ribVolume = 1.0-smoothstep(.22,1.0,length(ribs / vec3(.63,.42,.71)));
transformed += vec3(ribs.x*.095, .035 + ribs.y*.063, ribs.z*.057) * ribVolume * animythBreath;
`:""}`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
`)},n.customProgramCacheKey=()=>"animyth-tripo-finish-"+e}var kr=(n,e,t)=>{let i=Math.min(1,Math.abs(n-e)/t);return(1-i*i)**2},hh=n=>Math.min(1,Math.max(0,n)),uh=n=>{let e=hh(n);return e*e*(3-2*e)},jf=n=>uh(n/.28)*(1-uh((n-.44)/.07)),da=n=>{let e=hh((n-.47)/.11);return e*e*(3-2*e)*(1+.28*Math.sin(hh((n-.58)/.1)*Math.PI))*(1-uh((n-.68)/.26))},Ax=n=>e=>{if(e<=n[0][0])return n[0][1]*(n[0][0]?e/n[0][0]:1);for(let t=1;t<n.length;t++)if(e<=n[t][0]){let[i,r]=n[t-1],[a,s,o]=n[t],l=(e-i)/(a-i);return r+(s-r)*(o==="s"?l*l*l:l*l*(3-2*l))}return n.at(-1)[1]*(1-hh((e-n.at(-1)[0])/Math.max(.001,1-n.at(-1)[0])))},Ex=["y","bx","by","hx","hy","fa","fb","fs","hd","ty","tx","mn","run","shake"],$n=n=>Object.fromEntries(Ex.map(e=>[e,n[e]?Ax(n[e]):null])),Hf={y:[[.3,-.05],[.5,-.06],[.59,.02,"s"],[.72,0]],bx:[[.3,-.06],[.5,-.08],[.59,.22,"s"],[.66,.14],[.86,0]],by:[[.3,.32],[.5,.36],[.59,-.42,"s"],[.68,-.3],[.9,0]],hx:[[.3,-.08],[.59,.12,"s"],[.82,0]],hy:[[.3,-.2],[.59,.2,"s"],[.86,0]],fa:[[.3,.62],[.5,.7],[.59,-1,"s"],[.64,-.85],[.8,-.1]],fb:[[.3,-.25],[.59,.35,"s"],[.86,0]],hd:[[.3,-.14],[.59,.2,"s"],[.86,0]],ty:[[.3,-.2],[.59,.4,"s"],[.9,0]]},gl={core:$n(Hf),jab:$n(Hf),"jab+":$n({...Hf,by:[[.3,.3],[.42,-.32,"s"],[.5,-.1],[.59,.42,"s"],[.7,.3],[.9,0]],fa:[[.2,.5],[.33,.62],[.42,-.9,"s"],[.48,-.2],[.59,.35],[.85,0]],fb:[[.33,-.2],[.42,.3],[.5,.66],[.59,-1,"s"],[.66,-.8],[.86,0]]}),dash:$n({y:[[.3,-.08],[.46,-.1],[.59,-.02],[.8,0]],bx:[[.3,.1],[.46,.3],[.59,.12,"s"],[.7,.2],[.9,0]],by:[[.3,.25],[.5,.3],[.59,-.55,"s"],[.7,-.4],[.92,0]],hx:[[.46,-.2],[.59,.05],[.9,0]],fa:[[.5,.5],[.59,-.9,"s"],[.7,-.5],[.9,0]],fb:[[.5,.3],[.59,-.6,"s"],[.9,0]],fs:[[.5,.35],[.59,-.15,"s"],[.86,0]],hd:[[.3,-.2],[.59,.25,"s"],[.86,0]],ty:[[.46,-.3],[.59,.5,"s"],[.9,0]],run:[[.44,0],[.48,1],[.55,1],[.59,0]]}),ram:$n({y:[[.2,-.06],[.34,-.13],[.5,-.09],[.59,-.02],[.66,.03],[.86,0]],bx:[[.2,-.12],[.34,-.26],[.44,-.1],[.59,.38,"s"],[.64,.26],[.72,-.1],[.9,0]],hx:[[.34,.3],[.5,.34],[.59,-.2,"s"],[.72,.15],[.9,0]],fa:[[.5,.2],[.59,-.4,"s"],[.8,0]],fb:[[.5,.2],[.59,-.4,"s"],[.8,0]],hd:[[.34,-.3],[.59,.42,"s"],[.8,0]],tx:[[.34,.3],[.59,-.2],[.9,0]],run:[[.36,0],[.42,1],[.55,1],[.59,0]]}),pounce:$n({y:[[.15,-.05],[.32,-.15],[.44,-.16],[.5,.04],[.59,-.06,"s"],[.7,-.1],[.9,0]],bx:[[.32,-.3],[.44,-.34],[.52,-.42],[.59,.32,"s"],[.66,.2],[.9,0]],hx:[[.32,.2],[.52,.3],[.59,-.25,"s"],[.9,0]],fa:[[.32,.3],[.44,.35],[.52,-1],[.59,-.35,"s"],[.66,.1],[.9,0]],fb:[[.32,.26],[.44,.3],[.52,-.9],[.59,-.3,"s"],[.66,.1],[.9,0]],fs:[[.52,.3],[.59,-.1,"s"],[.9,0]],hd:[[.32,-.45],[.44,-.5],[.52,.7],[.59,.2],[.9,0]],tx:[[.32,-.3],[.52,.4],[.9,0]]}),slam:$n({y:[[.3,.08],[.48,.12],[.59,-.14,"s"],[.68,-.1],[.9,0]],bx:[[.3,-.26],[.48,-.34],[.59,.3,"s"],[.68,.22],[.9,0]],hx:[[.3,-.25],[.59,.3,"s"],[.9,0]],fa:[[.3,-1],[.48,-1.25],[.59,.5,"s"],[.68,.35],[.9,0]],fb:[[.3,-1],[.48,-1.25],[.59,.5,"s"],[.68,.35],[.9,0]],fs:[[.3,.5],[.48,.7],[.59,-.3,"s"],[.9,0]],hd:[[.3,-.1],[.59,.15],[.9,0]],mn:[[.48,.3],[.59,.5],[.9,0]]}),sweep:$n({y:[[.3,-.05],[.59,.02],[.8,0]],bx:[[.3,.05],[.59,.15],[.9,0]],by:[[.3,.6],[.46,.7],[.59,-.5,"s"],[.7,-.3],[.9,0]],hy:[[.3,-.4],[.59,.3],[.9,0]],fa:[[.3,.4],[.59,-.7,"s"],[.9,0]],fs:[[.3,.2],[.5,.7],[.59,.85,"s"],[.75,.3],[.9,0]],ty:[[.3,-.5],[.59,.9,"s"],[.72,.5],[.92,0]],mn:[[.3,.1],[.59,.5],[.9,0]]}),roll:$n({y:[[.3,-.08],[.6,-.08],[.85,0]],hx:[[.3,.5],[.6,.5],[.82,0]],fa:[[.3,.6],[.6,.6],[.85,0]],fb:[[.3,.6],[.6,.6],[.85,0]],hd:[[.3,-.5],[.6,-.5],[.85,0]],tx:[[.3,.4],[.6,.4],[.85,0]]}),blink:$n({y:[[.2,-.1],[.3,-.14],[.46,-.05],[.59,.02],[.8,0]],bx:[[.3,.3],[.46,.1],[.59,.2,"s"],[.8,0]],by:[[.46,.5],[.59,-.55,"s"],[.7,-.4],[.84,0]],hx:[[.3,.35],[.46,0],[.59,.1],[.84,0]],fa:[[.3,.3],[.46,.7],[.59,-1,"s"],[.66,-.8],[.82,0]],fs:[[.3,-.2],[.46,.4],[.59,-.2,"s"],[.84,0]],ty:[[.46,-.4],[.59,.6,"s"],[.85,0]]}),dive:$n({y:[[.3,.1],[.44,.14],[.59,-.08,"s"],[.7,0]],bx:[[.3,-.25],[.44,-.3],[.52,.3],[.59,.42,"s"],[.66,.12],[.8,-.1],[.95,0]],hx:[[.44,-.15],[.52,.25],[.59,.1],[.9,0]],fs:[[.3,.7],[.44,.8],[.5,-.55],[.59,-.6],[.64,.7],[.8,.2],[.95,0]],hd:[[.44,.2],[.59,-.6,"s"],[.76,0]],tx:[[.5,-.3],[.59,.2],[.9,0]]}),cast:$n({y:[[.2,.03],[.42,.1],[.5,.12],[.59,-.03,"s"],[.76,-.02],[.95,0]],bx:[[.42,-.22],[.5,-.26],[.59,.3,"s"],[.76,.24],[.95,0]],by:[[.42,.35],[.5,.4],[.59,-.35,"s"],[.76,-.25],[.95,0]],hx:[[.42,-.2],[.59,.15,"s"],[.76,.1],[.95,0]],fa:[[.42,.55],[.5,.7],[.59,-1.05,"s"],[.76,-.9],[.95,0]],fb:[[.42,-.3],[.59,.3,"s"],[.76,.2],[.95,0]],fs:[[.42,.5],[.5,.6],[.59,-.1,"s"],[.76,0]],mn:[[.42,.3],[.59,.5],[.95,0]],ty:[[.5,-.3],[.59,.4,"s"],[.95,0]]}),volley:$n({y:[[.38,.1],[.66,.04],[.95,0]],bx:[[.42,-.15],[.59,.18,"s"],[.8,.14],[.95,0]],by:[[.42,.3],[.59,-.3,"s"],[.624,.3,"s"],[.657,-.35,"s"],[.8,-.2],[.95,0]],fa:[[.42,.6],[.59,-.95,"s"],[.62,-.3],[.657,-.95,"s"],[.8,-.6],[.95,0]],fb:[[.5,.5],[.624,-.95,"s"],[.66,-.3],[.8,0]],fs:[[.42,.5],[.59,.1],[.624,.4],[.657,-.1],[.95,0]],ty:[[.5,-.2],[.657,.4],[.95,0]]}),breath:$n({y:[[.2,.04],[.42,.1],[.5,.12],[.59,.02,"s"],[.85,.02]],bx:[[.42,-.3],[.5,-.36],[.59,.28,"s"],[.85,.24]],hx:[[.42,-.45],[.5,-.5],[.59,.32,"s"],[.85,.26]],fa:[[.42,.3],[.59,-.3,"s"],[.85,-.25]],fb:[[.42,.3],[.59,-.3,"s"],[.85,-.25]],fs:[[.42,.4],[.59,.6,"s"],[.85,.5]],tx:[[.42,.3],[.59,-.2],[.9,0]],mn:[[.42,.4],[.59,.6],[.85,.5]],shake:[[.59,0],[.62,1],[.82,1],[.88,0]]}),erupt:$n({y:[[.2,.03],[.42,.09],[.5,.1],[.59,-.16,"s"],[.8,-.14]],bx:[[.42,-.2],[.5,-.24],[.59,.3,"s"],[.8,.26]],hx:[[.42,-.2],[.59,.35,"s"],[.8,.3]],fa:[[.42,-.9],[.5,-1.05],[.59,.45,"s"],[.8,.4]],fb:[[.42,-.9],[.5,-1.05],[.59,.45,"s"],[.8,.4]],fs:[[.42,.5],[.59,.15,"s"],[.9,0]],mn:[[.42,.3],[.59,.6],[.8,.4]],shake:[[.59,0],[.61,1],[.76,.6],[.82,0]]})},e0=n=>Math.min(1,n/.1)*Math.exp(-3.4*Math.max(0,n-.1))*(1-uh((n-.7)/.3));function Ya(n,e){let t=n.getObjectByName(e);if(!t)throw new Error("Missing combat joint: "+e);return t}function vl(n,{classic:e=!1}={}){let t=zf(bl.get(n)),i=new Map,r={value:0},a={value:0},o=pn[n]?new mi(new T(0,0,1),1e3):null;if(t.traverse(b=>{if(b.isMesh){if(!i.has(b.material)){let x=b.material.clone();$g(x,n,r,a),o&&(x.clippingPlanes=[o],x.clipShadows=!0),i.set(b.material,x)}b.material=i.get(b.material),b.castShadow=!0,b.receiveShadow=!0}}),t.userData.bones){let b=Cx(n,t,r,i);if(b)return{...b,threshold:o};let x=new Ve;return x.add(t),{root:x,threshold:o,scale:Qt[n]?.scale??1,full:!0,pose(){}}}if(dh.has(n)&&!e)return Rx(n,t,r,a,o);let l=new Ve;l.add(t);let c=n==="tuffel",h=Ya(t,"body"),u=Ya(t,"head"),d=["L","R"].map(b=>Ya(t,"fore_"+b)),f=["L","R"].map(b=>Ya(t,"paw_"+b)),p=["L","R"].map(b=>Ya(t,"hind_"+b));if(Qt[n].profile)return Lx(n,l,o,t,h,u,d,p,i,r);let v=n!=="ombi"?[]:Array.from({length:6},(b,x)=>Ya(t,"tail_"+x)),m=u.position.y,g=h.position.y;return n==="skifer"?Px(l,o,h,u,d,f,p,r):n==="mossum"?Ix(l,o,h,u,d,p,Ya(t,"mantle"),r):{root:l,threshold:o,scale:c?1.06:1.07,pose({t:b,action:x,progress:y,charged:_,facing:M,recoil:S=0,look:C=0,tilt:P=0}){let B=x==="enter"?Math.sin(Math.PI*y):0,j=x==="attack",H=j?jf(y):0,X=j?da(y):0,V=x==="wake"?kr(y,.57,.53):0,$=x==="hit"?Math.sin(y*Math.PI):S,K=x==="fall"?y:0,ie=(b+.62)%(c?4.9:3.8)/(c?4.9:3.8);a.value=b===0?0:Et.smoothstep(ie,0,.39)*(1-Et.smoothstep(ie,.39,.96));let ne=a.value,oe=y*(c?7.65:9.4),de=x==="enter"?kr(y,.33,.24):0;h.position.y=g+B*Math.abs(Math.sin(oe))*(c?.053:.092)+H*.09+V*.13-X*(c?.13:-.04)-K*.55,h.rotation.set((c?.108:.04)-H*.13+X*(c?.26:.13)-V*.17-$*.1-K*.15,-M*H*.13+M*X*.16+$*.07,-M*$*.14-K*.91),u.position.y=m+V*.02,u.rotation.set(.013-ne*.018-de*.12+X*.088-V*.19,Math.sin(b*1.12)*.043+M*(X*.1-$*.1)+C,(c?-.091:-.023)+$*.07+H*.046+P),d.forEach((ee,se)=>{let ue=se===0?-1:1,fe=B*Math.sin(oe+se*Math.PI),ge=se===0?H:H*.52,A=se===0?de*(c?.48:.69):-de*.19;ee.rotation.set((se===0?-.232:-.098)-fe*.52-A-ge*(c?1.53:.83)+X*(c?.21:-.69)*(se===0?1:.35)-V*.27,(c?-.06:-.13)*ue+ue*(X*.1-ge*.13),ue*(.08+H*.19-V*.07)),f[se].rotation.set(fe*.31+ge*.34+X*(c?-.17:.4),ue*ge*.08,0),p[se].rotation.set(fe*.47+H*.25-X*.22,c?ue*.04:0,ue*(.012+V*.11))}),v.forEach((ee,se)=>{ee.rotation.y=Math.sin(b*3.1-se*.6)*(.062+X*.1)+H*.083,ee.rotation.x=Math.cos(b*2.2-se*.53)*.039+V*.079-X*.066}),r.value=.46+V*1.63+Number(_)*.42+X*.32}}}function Rx(n,e,t,i,r){let a=dh.get(n),s=dr[n],o=zf(a.scene),l=new Map;o.traverse(_=>{if(_.isMesh){if(!l.has(_.material)){let M=_.material.clone();$g(M,n,t,i),r&&(M.clippingPlanes=[r],M.clipShadows=!0),l.set(_.material,M)}_.material=l.get(_.material),_.castShadow=!0,_.receiveShadow=!0,_.frustumCulled=!1}});let c=new Dt().setFromObject(e),h=new Dt().setFromObject(o),u=new Ve;u.rotation.y=s.yaw??0,u.add(o);let d=(c.max.y-c.min.y)/(h.max.y-h.min.y);u.scale.setScalar(d);let f=h.getCenter(new T);o.position.set(-f.x,-h.min.y,-f.z);let p=new Ve,v=new Ve;v.add(u),p.add(v);let m=new ul(o),g={};for(let _ of a.animations){let M=_.clone(),S=M.tracks.find(P=>P.name.endsWith(".position"));if(S)for(let P=0;P<S.values.length;P+=3)S.values[P]=S.values[0],S.values[P+2]=S.values[2];Ng.makeClipAdditive(M,0,M,24);let C=m.clipAction(M);C.blendMode=Zc,C.play(),C.setEffectiveWeight(0),C.paused=!0,g[_.name]={action:C,length:_.duration,weight:0}}g.idle.weight=1;let b=o.getObjectByName("Head")??o.getObjectByName("head"),x=Qt[n].scale??(n==="tuffel"?1.06:1.07),y=0;return{root:p,threshold:r,scale:x,full:!0,pose({t:_,action:M,progress:S=0,charged:C,recoil:P=0,look:B=0,tilt:j=0}){let H=Math.min(.1,Math.max(0,_-y));y=_;let X="idle",V=_%g.idle.length;if(M==="attack"&&g.attack){let{contact:oe,end:de}=s.attack,ee=.53;X="attack",V=S<ee?oe*(S/ee)**1.35:oe+(de-oe)*((S-ee)/(1-ee))}else M==="hit"&&g.hit?(X="hit",V=s.hit[0]+(s.hit[1]-s.hit[0])*S):M==="wake"&&g.wake?(X="wake",V=s.wake[0]+(s.wake[1]-s.wake[0])*S):M==="fall"&&g.fall&&(X="fall",V=s.fall[0]+(s.fall[1]-s.fall[0])*S);let $=_===0?1:1-Math.exp(-H*16);for(let[oe,de]of Object.entries(g)){let ee=+(oe===X)*(s[oe+"Weight"]??1);P&&g.hit&&X==="attack"&&(ee=oe==="hit"?P*.6:oe==="attack"?1-P*.6:0),de.weight+=(ee-de.weight)*$,de.action.setEffectiveWeight(de.weight),oe===X?de.action.time=Math.min(de.length-.001,Math.max(0,V)):oe==="hit"&&P?de.action.time=s.hit[0]+(s.hit[1]-s.hit[0])*.3:oe==="idle"&&(de.action.time=_%de.length)}m.update(0),b&&(b.rotation.y+=B,b.rotation.z+=j);let K=M==="attack"?da(S):0,ie=M==="wake"?kr(S,.57,.45):0,ne=M==="fall"?S:0;u.position.y=ie*.12*d-ne*.38*d,u.rotation.set(0,s.yaw??0,0),v.rotation.z=ne*.76,t.value=.29+ie*1.12+K*.35+Number(C)*.17;for(let oe of l.values())oe.emissiveIntensity=.015+ie*.15+K*.033+Number(C)*.026}}}function Cx(n,e,t,i){e.traverse(N=>{N.isMesh&&(N.frustumCulled=!1)});let r=[];e.traverse(N=>{N.isBone&&r.push(N)});let a=N=>N.getWorldPosition(new T),s=N=>r.filter(I=>N.test(I.name)).sort((I,G)=>I.name.localeCompare(G.name,"en",{numeric:!0})),o=N=>r.find(I=>I.name===N),l=!!(o("L_Thigh")&&o("R_Thigh")),c=N=>N.map(o).filter(Boolean),h=l?c(["Waist","Spine01","Spine02"]):s(/Spine_\d+$/),u=l?c(["NeckTwist01","NeckTwist02","Head"]):s(/Head_\d+$/),d=s(/Tail_\d+$/),f=a(h[0]??r[0]),p=new T(0,1,0),v=new T(0,0,1),m=new T().crossVectors(p,v),g=new Map;for(let N of r){let I=N.name.match(/(\d+)_(Left|Right)_Limb_(\d+)$/);if(!I)continue;let G=I[1]+I[2];g.has(G)||g.set(G,[]),g.get(G).push(N)}let b=[...g.values()].map(N=>{N.sort((O,D)=>O.name.localeCompare(D.name,"en",{numeric:!0}));let I=a(N[0]),G=a(N.at(-1));return{chain:N,along:I.clone().sub(f).dot(v),side:Math.sign(G.clone().sub(f).dot(m))||1,length:Math.max(.01,I.y-G.y)}}),x=new Map;for(let N of b){let I=N.chain[0].name.match(/(\d+)_(?:Left|Right)_Limb/)[1];x.set(I,[...x.get(I)??[],N])}if(l)for(let[N,I]of[[!0,["Upperarm","Forearm","Hand"]],[!1,["Thigh","Calf","Foot"]]]){let G=["L_","R_"].map(O=>c(I.map(D=>O+D))).filter(O=>O.length>=2).map(O=>{let D=a(O[0]),J=a(O.at(-1));return{chain:O,arm:N,along:N?1:0,side:1,length:Math.max(.01,N?D.distanceTo(J):D.y-J.y)}});x.set(N?"arms":"legs",G),b.push(...G)}let y=[...x.values()].sort((N,I)=>I.reduce((G,O)=>G+O.along,0)/I.length-N.reduce((G,O)=>G+O.along,0)/N.length);for(let[N,I]of y.entries()){let G=O=>a(O.chain.at(-1)).dot(m);I.sort((O,D)=>G(O)-G(D));for(let[O,D]of I.entries())D.front=N===0,D.side=I.length===2?O?1:-1:D.side}let _=b.flatMap(N=>N.chain);b.splice(0,b.length,...y.filter(N=>N.length===2&&N.every(I=>I.chain.length>=2)).flat());let M=e.userData.kind==="avian",S=[];if(M)for(let N of[...b]){let I=a(N.chain[0]),G=a(N.chain.at(-1));Math.abs(G.clone().sub(I).dot(m))>Math.abs(G.y-I.y)*.8&&(S.push(N),b.splice(b.indexOf(N),1))}for(let N of b)M&&(N.front=!1);if(!h.length||!(M?S.length||u.length:b.length&&u.length))return null;let C=new Set([...h,...u,...d,..._]),P=(N,I)=>{for(let G=N.parent;G&&G!==e;G=G.parent)if(I.test(G.name))return!0;return!1},B=r.filter(N=>!C.has(N)&&/bone_\d+$/.test(N.name)&&P(N,/Head_\d+$/)&&!P(N,/Limb_\d+$/)&&!N.children.some(I=>C.has(I))),j=[];if(e.userData.wings&&!M)for(let N of r){if(!/^bone_\d+$/.test(N.name)||!h.includes(N.parent))continue;let I=[];if(N.traverse(D=>{D!==N&&I.push(D)}),I.length<4||I.some(D=>C.has(D)))continue;let G=[N];for(;G.at(-1).children.length===1;)G.push(G.at(-1).children[0]);let O=G.at(-1).children.filter(D=>D.isBone).sort((D,J)=>a(J.children[0]??J).z-a(D.children[0]??D).z);G.length<2||O.length<2||j.push({arm:G,fingers:O,side:Math.sign(a(G.at(-1)).dot(m))||1})}let H=j.length?pn[n]:null,X=new T,V=j.length?b.map(N=>N.chain.at(-1)):[],$=N=>e.worldToLocal(N.getWorldPosition(X)).y;e.updateWorldMatrix(!0,!0);let K=V.map($),ie=new Map(r.map(N=>[N,{q:N.quaternion.clone(),w:N.getWorldQuaternion(new Lt)}])),ne=new Dt().setFromObject(e),oe=new Ve;oe.add(e);let de=e.userData.height/(ne.max.y-ne.min.y);oe.scale.setScalar(de);let ee=ne.getCenter(new T);e.position.set(-ee.x,-ne.min.y,-ee.z);let se=e.position.y,ue=new Ve,fe=new Ve;fe.add(oe),ue.add(fe);let{scale:ge=1.05,pace:A=1,hover:R=0}=Qt[n],z=new Lt,F=new Lt,L=new Map,k=(N,I,G)=>{if(!N||!G)return;let{w:O}=ie.get(N);z.setFromAxisAngle(I,G),N.quaternion.multiply(F.copy(O).invert()).multiply(z).multiply(O)},w=(N,I)=>{N&&(k(N,m,I),L.set(N,(L.get(N)??0)+I))},U=N=>{let I=0;for(let G=N.parent;G&&G!==e;G=G.parent)I+=L.get(G)??0;return I},W=[...n].reduce((N,I)=>N+I.charCodeAt(0),0);return{root:ue,scale:ge,full:!0,bones:!0,nose:(ne.max.z-ne.min.z)*.5*de,about:{forward:v.toArray().map(N=>+N.toFixed(2)),legs:b.map(N=>(N.front?"F":"H")+(N.side<0?"L":"R")+N.chain.length+":"+N.length.toFixed(2)),spine:h.length,neck:u.length,tail:d.length,loose:B.length,size:+de.toFixed(3)},pose({t:N,action:I,progress:G=0,charged:O,recoil:D=0,look:J=0,tilt:le=0,style:ce=null,hand:be=1,power:De=.4,facing:Se=1}){for(let[qe,{q:ct}]of ie)qe.quaternion.copy(ct);L.clear();let _e=I==="attack"?gl[ce]??gl.core:null,Te=(qe,ct=G)=>_e?.[qe]?.(ct)??0,Ue=I==="attack"?da(G):0,je=I==="wake"?kr(G,.57,.45):0,we=I==="enter"?Math.sin(Math.PI*G):0,Ae=I==="fall"?G:0,ft=Ae?Math.sin(Math.PI*Math.min(1,G*1.7)):0,Bt=I==="hit"?e0(G)*(.75+.9*De):D,hn=I==="cheer"?Math.sin(Math.PI*G)**.6:0,Ln=Math.sin(N*2.7*A),ai=Math.sin(N*.83+W),Fi=Te("shake")*Math.sin(G*190),q=Te("run")+we,nr=I==="attack"?G*58:G*24*A,ir=I==="idle"?1:0,Ct=H&&we?Gf(H,G,Se):null,xa=M?1:b.length<4?.15:1,Eo=(M?(R+Math.sin(N*2.1*A)*.035)*(1-Ae):0)+Math.max(0,Te("y"))+Math.min(0,Te("y"))*xa+je*.1-Ae*.3-Bt*.03*xa+hn*.04+q*Math.abs(Math.sin(nr))*.03+Ln*.006,Dl=M?0:(Math.max(0,-Te("y"))+Bt*.06)*xa+Ae*.25+ir*(.012+.008*Ln)*xa+(Ct?.fold??0)*.4;e.position.y=se+Eo/de;let Br=Te("bx")-je*.14-Bt*.22-ft*.28-hn*.34+q*Math.sin(nr*2)*.07+Fi*.012+(Ct?.fold??0)*.8,ya=be*Te("by")+ir*ai*.03+(Ct?.turn??0)*.41;w(h[0],Br*.55),w(h[1]??h[0],Br*.45+Ln*.012),k(h[0],p,ya*.4),k(h[1]??h[0],p,ya*.6),k(h[0],v,be*Bt*.1+ir*ai*.015);let Ul=Te("hx")-je*.19-Bt*.36+Ae*.5-hn*.2-Br*.45+Ln*.015-(Ct?.head??0),kl=be*Te("hy")+J+Fi*.05-be*Bt*.12+ir*Math.sin(N*1.41*A)*.05-(Ct?.turn??0)*.34;for(let[qe,ct]of u.entries()){let Pt=1/u.length,Xt=Te("hx",G-.02*qe)-Te("hx");w(ct,(Ul+Xt)*Pt),k(ct,p,kl*Pt),qe===u.length-1&&k(ct,v,le+Bt*.14)}for(let qe of b){let{chain:ct,side:Pt,front:Xt,length:Bi}=qe,zi=Pt<0==(be===1),Sn=nr+(Xt?0:Math.PI*.6)+(Pt<0?0:Math.PI),Si=q*Math.sin(Sn)*.5,zr=q*Math.max(0,Math.cos(Sn))*.5,E=Xt?Te(zi?"fa":"fb"):0,Y=Xt?0:Te("hd"),te=qe.arm?E*1.5+Si*.8-Ue*(zi?1.25:.3)-hn*2.3+Bt*.5+Ae*.5:Xt?E*.8+Si-hn*.9+Bt*.2+Ae*.3:Y*.85-Si+Bt*.1-Ae*.25,re=j.length&&Xt?Math.max(0,Math.sin(Br))*Math.max(0,qe.along)*de*2.6:0,Q=qe.arm?0:Math.min(.92,(Dl+re)/(1.15*Bi*de)),he=Math.acos(1-Q)*.9+zr*(qe.arm?.5:1)+Ae*.7+(qe.arm?Math.max(0,E)*1.1+hn*.25-Ue*.3:Xt?Math.max(0,E)*.55+hn*.5:Math.max(0,-Y)*.5)+(ir&&qe===b[W%Math.max(1,b.length)]?Math.max(0,Math.sin(N*.31+W)-.93)*5:0),Me=Xt?1:-1;w(ct[0],te-U(ct[0])*.88+Me*he*.5),k(ct[0],v,-Pt*(Te("fs")*(Xt?.32:.08)+je*.12+Ae*.3+Bt*.1)),ct.length>2?(w(ct[1],-Me*he),w(ct[2],Me*he*.5-(Xt?E*.15:0))):ct[1]&&w(ct[1],-Me*he*.7)}for(let qe of S){let{chain:ct,side:Pt}=qe,Xt=Math.min(ct.length,4),Bi=6.4*A*(1+q*.6+hn*.5),zi=Te("fa")*.5-Ue*.55+Bt*.35;for(let Sn=0;Sn<Xt;Sn++){let Si=Sn===0?.5:.5/(Xt-1),zr=Math.sin(N*Bi-Sn*.55)*(.42+q*.2+hn*.25)*(1-Ae);k(ct[Sn],v,Pt*((zr+hn*.5-Ae*1.1-Bt*.3)*Si)),k(ct[Sn],p,Pt*zi*Si)}}for(let{arm:qe,fingers:ct,side:Pt}of j){let Xt=Math.sin(N*1.7*A+Pt*.3),Bi=Math.max(0,Math.sin(N*.43+W+Pt)-.9)*10*Math.sin(N*17),zi=re=>Math.max(0,Te("fs",re))+Math.max(0,-Te("fa",re))*.35,Sn=Ct?.open??0,Si=I==="attack"?da(G):0,zr=I==="attack"?da(G-.05):0,E=Xt*.06+Bi*.04+zi(G)*.4-Si*.55+je*.4-Bt*.2-Ae*.8+hn*(.3+.12*Math.sin(N*11))+Sn*.3+(Ct?.rhythm??0)*.16+q*Math.sin(nr)*.08,Y=zi(G)*.22-Si*.4+Bt*.42+Ae*.3-je*.1-Sn*.12+ir*ai*.03,te=Math.sin(N*1.7*A+Pt*.3-.7)*.09+Bi*.06+zi(G-.04)*.32+zr*.3+je*.5-Bt*.12-Ae*.6+hn*.3+Sn*.3;k(qe[0],v,Pt*E*.6),k(qe[1],v,Pt*E*.4),k(qe[0],p,Pt*Y);for(let[re,Q]of ct.entries())k(Q,v,Pt*te*(.75+.25*re/(ct.length-1)))}for(let[qe,ct]of d.entries()){let Pt=G-.03*(qe+1),Xt=(qe+1)/d.length;k(ct,p,Math.sin(N*(3.2+hn*9)*A-qe*.62)*(.07+hn*.22+ir*.03)+be*Te("ty",Pt)*(.25+Xt*.3)-ya*.3+Fi*.05+(Ct?.rhythm??0)*.12*Xt),w(ct,Te("tx",Pt)*.35+Bt*.14*Xt-Ae*.2-Br*.25*(qe===0?1:0)+Ln*.012)}for(let[qe,ct]of B.entries()){let Pt=Math.max(0,Math.sin(N*.9+qe*2.3+W)-.96)*9;w(ct,Bt*.45+Ue*.28-hn*.2+Pt*.25+Math.sin(N*2.1+qe)*.02)}if(V.length&&!Ae){e.updateWorldMatrix(!0,!0);let qe=0;for(let[ct,Pt]of V.entries())qe=Math.max(qe,K[ct]-$(Pt)-Eo/de);e.position.y+=qe}fe.rotation.z=Ae*.76,t.value=.29+je*1.12+Ue*.35+Number(O)*.17+hn*.25;for(let qe of i.values())qe.emissiveIntensity=.015+je*.15+Ue*.033+Number(O)*.026}}}function Px(n,e,t,i,r,a,s,o){let l=t.position.y;return{root:n,threshold:e,scale:1.15,pose({t:c,action:h,progress:u,recoil:d}){let f=h==="attack"?jf(u):0,p=h==="attack"?da(u):0,v=h==="wake"?kr(u,.55,.44):0,m=h==="enter"?Math.sin(Math.PI*u):0,g=h==="hit"?Math.sin(u*Math.PI):d,b=h==="fall"?u:0,x=Math.sin(c*2.7)*.011;o.value=.4+v*.84+p*.19,t.position.y=l+x+m*.033-f*.097+p*.034+v*.043-b*.19,t.rotation.set(f*.122-p*.185+g*.115,Math.sin(c*1.1)*.025,x*.4+g*.12-b*.67),i.rotation.set(f*.15-p*.12-v*.21,Math.sin(c*1.5)*.045,0);for(let y=0;y<2;y++){let _=m*Math.sin(u*27+y*Math.PI);r[y].rotation.set(-_*.2+f*.2-p*.39,0,(y?.07:-.07)*v),a[y].rotation.x=_*.16-f*.16+p*.28,s[y].rotation.x=_*.24-f*.21+p*.15}}}}function Ix(n,e,t,i,r,a,s,o){let l=t.position.y;return{root:n,threshold:e,scale:1.07,pose({t:c,action:h,progress:u,recoil:d,facing:f}){let p=h==="enter"?Math.sin(Math.PI*u):0,v=h==="enter"?kr(u,.31,.28):0,m=h==="enter"?kr(u,.71,.22):0,g=h==="attack"?jf(u):0,b=h==="attack"?da(u):0,x=h==="wake"?kr(u,.56,.45):0,y=h==="hit"?Math.sin(u*Math.PI):d,_=h==="fall"?u:0,M=Math.sin(c*2.2)*.012;o.value=.42+x*.85+b*.17,t.position.y=l+p*Math.abs(Math.sin(u*13))*.092-m*.055-g*.054+b*.051+x*.12-_*.51,t.rotation.set(g*.08-b*.17-x*.19+y*.14-v*.14+m*.14,f*(g*.49-b*.58)+p*Math.cos(u*13)*.145,f*(g*.15-b*.11+y*.1)-_*.68),i.rotation.set(M*1.2-g*.077+b*.12-x*.13-v*.1,f*(b*.27-g*.22)+Math.sin(c*1.4)*.06,y*.095),s.rotation.set(Math.sin(c*3.2)*.049+v*.33+p*.12+b*.25+x*.18,Math.sin(c*2.1)*.052+f*g*.14-f*b*.17,Math.cos(c*2.3)*.035+b*.1);for(let[S,C]of a.entries()){let P=S?1:-1,B=p*Math.sin(u*13+S*Math.PI);C.rotation.set(B*.51+g*.12-b*(S?.2:-.17),-f*(g*.22-b*.21),x*P*.055),r[S].rotation.set(-v*.42-B*.39-g*.31+b*(S?-.23:-.58),P*(v*.34+b*.31),P*(v*.43+g*.19-x*.06))}}}}function Lx(n,e,t,i,r,a,s,o,l,c){let{profile:h,scale:u,pace:d,hover:f=0,limb:p=1}=Qt[n],v=r.position.y,m=i.getObjectByName("mantle"),g=Array.from({length:3},(S,C)=>i.getObjectByName("tail_"+C)).filter(Boolean),b=["roll","dive","slam"].includes(h),x=h==="sweep",y=["slam","roll","ram"].includes(h),_=[...l.values()],M=pn[n];return{root:e,threshold:t,scale:u,pose({t:S,action:C,progress:P,facing:B,recoil:j=0,charged:H,look:X=0,tilt:V=0,style:$=null,hand:K=B,power:ie=.4}){let ne=C==="attack"?gl[$]??gl[h]??gl.core:null,oe=w=>ne?.[w]?.(P)??0,de=C==="attack"?da(P):0,ee=C==="wake"?kr(P,.57,.45):0,se=C==="enter"?Math.sin(Math.PI*P):0,ue=se&&M?Gf(M,P,B):null,fe=C==="fall"?P:0,ge=fe?Math.sin(Math.PI*Math.min(1,P*1.7)):0,A=C==="hit"?e0(P)*(.75+.9*ie):j,R=C==="cheer"?Math.sin(Math.PI*P)**.6:0,z=Math.sin(S*2.7*d),F=oe("shake")*Math.sin(P*190),L=oe("run");c.value=.29+ee*1.12+de*.35+Number(H)*.17+R*.25;let k=f?(f+z*.033)*(1-fe):Math.abs(Math.sin(P*22*d))*se*.064;r.position.y=v+k+z*.011-(ue?.fold??0)*.62+oe("y")+ee*.12-fe*.38-A*.03+L*Math.abs(Math.sin(P*58))*.035+F*.006,r.rotation.set(oe("bx")-ee*.14-A*.24-ge*.3-R*.2+(ue?.fold??0)*1.24+F*.012,K*oe("by")+(ue?.turn??0)*.41+B*A*.12,B*(z*.022+de*(h==="roll"?.49:0))+fe*.76+(ue?.rhythm??0)*.12+K*A*.1),a.rotation.set(oe("hx")-ee*.19-A*.34+fe*.5-R*.28-(ue?.head??0),Math.sin(S*1.41*d)*.046*(ne?0:1)+K*oe("hy")-B*A*.14-(ue?.turn??0)*.34+X+F*.05,A*.16+V);for(let w=0;w<2;w++){let U=w===0?-1:1,W=ue?ue.rhythm*U:Math.sin(P*24*d+w*Math.PI)*se,N=Math.sin(S*5.7*d+U*.4)*(f?.14:.052)*(ne?.4:1),I=ue?.open??0,O=oe(w===0==(K===1)?"fa":"fb"),D=L*Math.sin(P*58+w*Math.PI)*.5;if(b){let J=I*(M?.motion==="roll"?-.59:.34+W*.74);s[w].rotation.set(O*.25-I*.17+fe*.2,U*(I*.3-O*.12),U*(N+J+oe("fs")-O*.3+ee*.46+A*.4+fe*.5+R*.8))}else{let J=w===0==(B===1)?1:.4;s[w].rotation.set(-W*.54-I*.78*J+O+D-ee*.37+fe*.4-R*1.1+A*.25,U*(I*.26-O*.14),U*(I*.34+oe("fs")*.6+ee*.4+A*.32+fe*.45+R*.3)),s[w].rotation.x*=p}o[w].rotation.set(W*.38+oe("hd")-D*.8-fe*.3+A*.12,0,U*(.04+ee*.12+fe*.2))}m&&m.rotation.set(z*.055+oe("mn")+A*.25+(ue?.open??0)*.28,K*oe("by")*-.5+(ue?.turn??0)*.61,ee*.18);for(let[w,U]of g.entries())U.rotation.y=Math.sin(S*(3.24+R*9)*d-w*.61)*(.1+R*.2)+K*oe("ty")*(.5+w*.25)+F*.1+(ue?.rhythm??0)*.36*(w+1)/3,U.rotation.x=z*.043+ee*.14+oe("tx")+A*.2-fe*.3;for(let w of _)w.emissiveIntensity=.015+ee*.15+de*.033+Number(H)*.026}}}var Za={side:.42,top:.2},Dx=.13,Ux=.72,kx=1.2,Nx=.058,Ox={},t0=matchMedia("(prefers-reduced-motion: reduce)"),pa,fa,Ja,Qa,$a,xl=0,mn=null;function Fx(){$a=document.createElement("canvas"),$a.className="live-legend",$a.setAttribute("aria-hidden","true"),pa=new Xs({canvas:$a,antialias:!0,alpha:!0,powerPreference:"low-power"}),pa.outputColorSpace=Qe,pa.toneMapping=Js,pa.toneMappingExposure=1.02,fa=new Ua,fa.add(new sa(15134719,3811870,1));let n=new xi(16773336,2);n.position.set(1.6,3.2,4),fa.add(n),Qa=new xi(16777215,2.2),Qa.position.set(-2.5,2.2,-3),fa.add(Qa);let e=new Qn(16777215,0,6);e.position.set(0,.15,1.2),fa.add(e),Qa.userData.under=e,Ja=new Kt(22,1,.1,60)}function n0(){if(!mn)return;let n=mn.host.getBoundingClientRect();if(!n.width)return;let e=n.width*(1+Za.side*2),t=n.height*(1+Za.top);pa.setPixelRatio(Math.min(devicePixelRatio,2)),pa.setSize(e,t,!1);let i=1+Za.top,r=i/2/Math.tan(Et.degToRad(Ja.fov/2));Ja.aspect=e/t,Ja.position.set(0,i/2,r),Ja.lookAt(0,i/2,0),Ja.updateProjectionMatrix()}function i0(n){xl=0;let e=mn;if(!e||!e.host.isConnected)return ph();if(e.host.offsetParent!==null||e.host.getClientRects().length){let t=n/1e3-e.start;e.look+=(e.aim.x-e.look)*.08,e.lean+=(e.aim.y-e.lean)*.08,!t0.matches&&t>e.next&&(e.flourish=t,e.next=t+9+Math.random()*5);let i=t-e.flourish,r=i>=0&&i<2.2;e.rig.pose({t,action:r?"wake":"idle",progress:r?i/2.2:0,charged:r,facing:1,recoil:0,look:e.look*.5,tilt:e.look*-.06}),e.turn.rotation.y=e.face+e.look*.34,e.turn.rotation.x=.07+e.lean*.09,pa.render(fa,Ja)}(!t0.matches||!e.drawn)&&(xl=requestAnimationFrame(i0)),e.drawn=!0}function ph(){cancelAnimationFrame(xl),xl=0,mn&&(fa.remove(mn.turn),mn.host.classList.remove("is-alive"),mn.host.removeEventListener("pointermove",mn.move),mn.host.removeEventListener("pointerleave",mn.leave),mn.host.removeEventListener("pointerdown",mn.press),mn.sizes.disconnect(),$a.remove(),mn=null)}async function fh(n,e){if(mn?.host===n&&mn.id===e||(ph(),!Qt[e]))return;let t=fh.ticket=Symbol();try{await to([e])}catch{return}if(fh.ticket!==t||!n.isConnected)return;pa||Fx();let i=vl(e);i.threshold&&(i.threshold.constant=1e3),i.pose({t:0,action:"idle",progress:0,charged:!1,facing:1,recoil:0}),i.root.scale.setScalar(1),i.root.updateMatrixWorld(!0);let r=new Dt().setFromObject(i.root).getSize(new T),a=Math.min(Ux/r.y,2/3*kx/Math.max(r.x,.01));i.root.scale.setScalar(a);let s=new Ve;s.position.set(0,Dx,0),s.add(i.root),fa.add(s);let o=new pe(Qt[e].hue??16763274);Qa.color.copy(o).lerp(new pe(16777215),.25),Qa.userData.under.color.copy(o),Qa.userData.under.intensity=.7;let l=mn={host:n,id:e,rig:i,turn:s,start:performance.now()/1e3,flourish:-9,next:7,face:Ox[e]??0,look:0,lean:0,aim:{x:0,y:0},drawn:!1};l.move=c=>{let h=n.getBoundingClientRect();l.aim.x=Math.max(-1,Math.min(1,((c.clientX-h.left)/h.width-.5)*2)),l.aim.y=Math.max(-1,Math.min(1,((c.clientY-h.top)/h.height-.5)*2)),n.style.setProperty("--tilt-x",l.aim.x.toFixed(3)),n.style.setProperty("--tilt-y",l.aim.y.toFixed(3))},l.leave=()=>{l.aim.x=l.aim.y=0,n.style.setProperty("--tilt-x",0),n.style.setProperty("--tilt-y",0)},l.press=()=>{l.flourish=performance.now()/1e3-l.start},n.addEventListener("pointermove",l.move),n.addEventListener("pointerleave",l.leave),n.addEventListener("pointerdown",l.press),$a.style.cssText=`left:${-Za.side*100}%;right:${-Za.side*100}%;top:${-Za.top*100}%;bottom:0;clip-path:inset(0 0 ${(Nx/(1+Za.top)*100).toFixed(2)}% 0)`,n.append($a),l.sizes=new ResizeObserver(n0),l.sizes.observe(n),n0(),n.classList.add("is-alive"),xl=requestAnimationFrame(i0)}function qf(){let n=document.querySelector("[data-live]");n?fh(n,n.dataset.live):mn&&!mn.host.isConnected&&ph()}new MutationObserver(qf).observe(document.body,{childList:!0,subtree:!0});window.addEventListener("animyth:live-card",qf);qf();window.Animyth.liveCard={mount:fh,clear:ph,peek:()=>mn};var Bx=`
  varying vec2 field;
  void main() {
    field = (uv - .5) * 2.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
  }
`,zx=`
  varying vec2 field;
  uniform vec3 available;
  uniform vec3 aimed;
  uniform float focus;
  uniform float shadowed;
  uniform float wave;
  uniform float drift;

  float lineAt(vec2 p, vec2 a, vec2 b) {
    vec2 d = b-a;
    vec2 offset = p-a-d*clamp(dot(p-a,d)/dot(d,d),0.0,1.0);
    return exp(-72.0 * length(offset));
  }
  float outline(vec2 p) {
    vec2 q = abs(p);
    return max(max(q.x/.77,q.y/.62),dot(q,vec2(.90,1.12))/1.32);
  }

  float crest(vec2 p) {
    vec2 petal = vec2(abs(p.x),p.y);
    return lineAt(p,vec2(0.,-.28),vec2(0.,.20))
      +lineAt(petal,vec2(.16,.18),vec2(.30,.21))
      +lineAt(petal,vec2(.30,.21),vec2(.24,.065))
      +lineAt(petal,vec2(.24,.065),vec2(0.,-.10))
      +lineAt(petal,vec2(.035,.22),vec2(0.,.33))
      +lineAt(petal,vec2(.035,.22),vec2(0.,.13));
  }

  void main() {
    vec2 p = field;
    float distance = outline(p);
    float pixel = max(.004,fwidth(distance));
    float bright = 1.0-smoothstep(pixel*.40,pixel*1.72,abs(distance-1.0));
    float inner = exp(-114.0*abs(distance-.916));
    float inside = 1.0-smoothstep(.90,1.04,distance);
    float halo = exp(-10.5*abs(distance-1.0));
    float sweep = pow(.5+.5*sin(p.x*8.0+p.y*5.0-drift*2.7),15.0);
    float engraved = crest(p)*inside;
    float nearEdge = smoothstep(.44,.62,abs(p.y));
    float corner = exp(-10.0*length(abs(p)-vec2(.69,.60)));
    float impact = exp(-25.0*abs(distance-mix(.89,1.41,wave)))*(1.0-wave);

    vec3 tint = mix(available,aimed,focus);
    vec3 metal = tint*(halo*(.31+.31*focus)+inside*(.054+.045*focus)+inner*.36
      +engraved*(.54+.19*focus)+sweep*halo*.47*focus+corner*focus*(.64+.24*nearEdge)+impact*.83);
    vec3 edge = mix(tint,vec3(1.,.92,.74),focus*.62)*bright*(.75+.48*focus);
    float shade = mix(1.0,.73,shadowed);
    gl_FragColor = vec4((metal+edge)*shade,1.0);
  }
`,Gx=`
  attribute vec4 ember;
  uniform float drift;
  uniform float focus;
  uniform float wave;
  uniform float pixelRatio;
  varying float glow;
  varying float crossShape;
  void main() {
    float life = fract(ember.z+drift*(.29+ember.w*.46));
    float fade = smoothstep(0.,.14,life)*(1.-smoothstep(.42,.96,life));
    float flicker = .38+.62*pow(.5+.5*sin(drift*12.0+ember.z*104.0),2.6);
    float spread = .91+(1.-wave)*.36;
    vec3 p = vec3(ember.x*spread+sin(drift*1.8+ember.z*36.)*.10,
      .028+life*life*(.24+ember.w*.62),
      ember.y*spread+cos(ember.z*42.+drift*1.2)*.079);
    vec4 projected = modelViewMatrix*vec4(p,1.);
    gl_Position = projectionMatrix*projected;
    glow = fade*flicker*focus*(.71+ember.w*.91);
    crossShape = step(.67,ember.w);
    gl_PointSize = clamp((3.3+ember.w*9.+(1.-wave)*2.1)*12.0 / -projected.z,1.5,12.0)*pixelRatio;
  }
`,Vx=`
  varying float glow;
  varying float crossShape;
  void main() {
    vec2 p = abs(gl_PointCoord-.5)*2.;
    float radius = length(p);
    float star = max(exp(-p.x*16.)*(1.-p.y),exp(-p.y*16.)*(1.-p.x))*crossShape;
    float mist = exp(-4.4*radius)*(1.-smoothstep(.62,1.,radius));
    float core = 1.-smoothstep(.04,.31,radius);
    gl_FragColor = vec4(vec3(1.,.56,.18)*mist+vec3(1.,.78,.44)*star*.71+vec3(1.,.98,.83)*core,glow);
  }
`;function Hx(){let e=new Be,t=new Float32Array(210),i=new Float32Array(280);for(let r=0;r<70;r++){let a=r*.61803398875%1,s=(r+1)*.4718%1,o=(r+1)*.7236%1,l=r%4!==0,c=r%2===0,h=r%8<4?-1:1,u=c||!l?(a-.5)*2.68:h*(1.16+o*.2),d=!c||!l?(s-.5)*1.71:h*(.63+o*.16);i.set([u,d,s,o],r*4)}return e.setAttribute("position",new lt(t,3)),e.setAttribute("ember",new lt(i,4)),e}function r0(n){let e=new Jt(3.19,2.16).rotateX(-Math.PI/2),t=Hx(),i=new Qn(16755256,0,3.8,2);n.add(i);let r=Array.from({length:3},(l,c)=>{let h={available:{value:new T(.08,.77,.79)},aimed:{value:new T(1,.41,.047)},focus:{value:0},shadowed:{value:0},wave:{value:1},drift:{value:0},pixelRatio:{value:Math.min(devicePixelRatio||1,1.35)}},u=new Ve,d=new Ne(e,new ht({uniforms:h,vertexShader:Bx,fragmentShader:zx,transparent:!0,depthWrite:!1,blending:Rn,toneMapped:!1})),f=new Wn(t,new ht({uniforms:h,vertexShader:Gx,fragmentShader:Vx,transparent:!0,depthWrite:!1,blending:Rn,toneMapped:!1}));return d.renderOrder=2,f.renderOrder=3,f.frustumCulled=!1,u.add(d,f),u.visible=f.visible=!1,n.add(u),{lane:c,holder:u,stars:f,uniforms:h,button:null,landedAt:-1/0,aimedAt:-1/0,wasAiming:!1}});function a(l){for(let c of r){let h=l.find(u=>u.dropLane===c.lane);c.button=h?.element.firstElementChild??null,c.holder.visible=!!h,h?c.holder.position.copy(h.point):(c.wasAiming=!1,c.uniforms.focus.value=0)}}function s(l,c,h){let u=null;for(let f of r){let{button:p,uniforms:v}=f;if(!p)continue;let m=h===f.lane;m&&!f.wasAiming&&(f.aimedAt=l),f.wasAiming=m;let g=p.getAttribute("aria-pressed")==="true",b=c?1:.24,x=m?1:g&&h===null?.86:0;v.focus.value+=(x-v.focus.value)*b;let y=h!==null&&!m&&!g;v.shadowed.value+=(Number(y)-v.shadowed.value)*b;let _=Math.max(f.landedAt,f.aimedAt);v.wave.value=c?1:Math.min(1,Math.max(0,(l-_)/.62)),v.drift.value=c?0:l,f.stars.visible=!c&&v.focus.value>.025,(!u||x>u.brightness)&&(u={position:f.holder.position,brightness:x})}u?.brightness&&(i.position.copy(u.position),i.position.y+=.44);let d=(u?.brightness??0)*6.2;i.intensity+=(d-i.intensity)*(c?1:.22)}function o(l,c){let h=r[l];return h?.button?(h.landedAt=c,h.holder.position):null}return{sync:a,update:s,land:o}}var a0=`
  float hash(vec2 p) {
    vec3 n = fract(vec3(p.xyx)*.1031);
    n += dot(n,n.yzx + 33.33);
    return fract((n.x+n.y)*n.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),
               mix(hash(i+vec2(0.0,1.0)),hash(i+1.0),f.x),f.y);
  }
  float clouds(vec2 p) {
    return noise(p)*.55 + noise(p*2.08)*.28 + noise(p*4.29)*.12 + noise(p*9.17)*.05;
  }
`,hi={skyLow:{value:new pe(.045,.079,.123)},skyTop:{value:new pe(.012,.036,.076)},mist:{value:new pe(1,1,1)},skyline:{value:null},gain:{value:1.07}};function s0(n,e){let t=new Ne(new Ir(77,32,14),new ht({side:Yc,depthWrite:!1,uniforms:{skyLow:hi.skyLow,skyTop:hi.skyTop},vertexShader:`
      varying vec3 direction;
      void main() {
        direction = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
      }
    `,fragmentShader:`
      varying vec3 direction;
      uniform vec3 skyLow;
      uniform vec3 skyTop;
      void main() {
        float sky = smoothstep(-.05,.53,normalize(direction).y);
        vec3 color = mix(skyLow,skyTop,sky);
        gl_FragColor = vec4(color,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));if(t.renderOrder=-10,n.add(t),!e)return;e.colorSpace=Qe,e.anisotropy=4,hi.skyline.value=e;let i=new kn(56,56,30,44,1,!0,Math.PI*.61,Math.PI*.78),r=new Ne(i,new ht({side:Yc,transparent:!0,depthWrite:!1,uniforms:{skyline:hi.skyline,gain:hi.gain},vertexShader:`
      varying vec2 mural;
      void main() {
        mural = uv;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }
    `,fragmentShader:`
      uniform sampler2D skyline;
      uniform float gain;
      varying vec2 mural;
      void main() {
        vec3 distant = texture2D(skyline,mural).rgb;
        float vignette = smoothstep(0.0,.13,mural.x)*(1.0-smoothstep(.87,1.0,mural.x));
        float bottom = smoothstep(.045,.32,mural.y);
        float top = 1.0-smoothstep(.94,1.0,mural.y);
        gl_FragColor = vec4(distant*gain,vignette*bottom*top);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));r.position.y=-4.5,r.renderOrder=-9,n.add(r)}function Wx(n,e){let t=new Jt(1,1),i=[[-2.04,-1.44,.42,2.1,.69,.15],[-2.21,-.78,-3.96,2.6,.57,.17],[-2.29,-1.82,-5.43,2.9,.95,.2],[2.1,-1.61,-4.88,2.73,.86,.27],[2.2,-2.36,-3.71,2.52,1.02,.27],[2.03,-1.38,1.32,2.15,.84,.21],[6.61,-2.41,.4,2.62,1.03,.22],[6.49,-1.27,-1.96,1.75,.61,.16]];for(let[r,[a,s,o,l,c,h]]of i.entries()){let u=new Ne(t,new ht({transparent:!0,depthWrite:!1,uniforms:{time:e,breath:{value:h},tint:hi.mist,showSize:{value:new ae(l,c)},seed:{value:r*1.72}},vertexShader:`
        uniform vec2 showSize;
        uniform float time;
        uniform float seed;
        varying vec2 mist;
        void main() {
          mist = uv;
          vec4 center = modelViewMatrix * vec4(0.0,0.0,0.0,1.0);
          center.x += sin(time*.47+seed)*.24;
          center.y += sin(time*.62+seed)*.06;
          gl_Position = projectionMatrix * (center + vec4(position.xy*showSize,0.0,0.0));
        }
      `,fragmentShader:`
        uniform vec3 tint;
        uniform float time;
        uniform float seed;
        uniform float breath;
        varying vec2 mist;
        ${a0}
        void main() {
          vec2 stretch = (mist-.5)*vec2(2.0,2.0);
          vec2 wind = mist*vec2(5.1,2.9) + vec2(seed-time*.38,time*.075);
          float billow = clouds(wind+vec2(clouds(wind*.67),clouds(wind*.75+5.4)));
          float radial = clamp(1.0-dot(stretch,stretch),0.0,1.0);
          float alpha = pow(radial,1.7)*smoothstep(.15,.80,billow)*breath;
          vec3 spray = mix(vec3(.18,.36,.51),vec3(.46,.60,.71),billow)*tint;
          gl_FragColor = vec4(spray,alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}));u.position.set(a,s,o),u.frustumCulled=!1,u.renderOrder=-3,n.add(u)}}function o0(n){let e={value:0},t=new Jt(1,1),i=new Ve;n.add(i);let r=[{center:[-2.15,-2.57,.22],span:[2.68,16.3],depth:3.26,density:.43,count:10},{center:[2.23,-2.7,-.06],span:[2.81,15.8],depth:3.47,density:.54,count:11},{center:[6.64,-3.31,-.86],span:[4.14,16.2],depth:2.86,density:.38,count:8},{center:[-8.34,-3.35,-1.24],span:[3.92,16.2],depth:2.79,density:.32,count:7},{center:[-1.1,-3.82,-19.5],span:[34,21],depth:2.6,density:.24,count:7}];for(let[a,{center:s,span:o,depth:l,density:c,count:h}]of r.entries())for(let u=0;u<h;u++){let d=u/(h-1),f=new Ne(t,new ht({side:jn,transparent:!0,depthWrite:!1,uniforms:{time:e,seed:{value:a*1.41+u*.183},glow:{value:d},strength:{value:c*.67/h},tint:hi.mist},vertexShader:`
          varying vec2 mistUV;
          varying vec3 mistPosition;
          void main() {
            mistUV = uv;
            vec4 world = modelMatrix * vec4(position,1.0);
            mistPosition = world.xyz;
            gl_Position = projectionMatrix*viewMatrix*world;
          }
        `,fragmentShader:`
          uniform float time;
          uniform float seed;
          uniform float glow;
          uniform float strength;
          uniform vec3 tint;
          varying vec2 mistUV;
          varying vec3 mistPosition;
          ${a0}
          void main() {
            vec2 air = mistPosition.xz*vec2(.89,.51)+vec2(time*.23,-time*.40)+seed;
            vec2 curl = vec2(clouds(air*.58),clouds(air*.58+8.5))-.5;
            float billow = clouds(air+curl*2.35);
            float pockets = clouds(air*.45+vec2(-2.01,seed*.67));
            float cloud = smoothstep(.29,.72,billow)*(.34+smoothstep(.29,.66,pockets)*.86);
            vec2 edge = 1.0-abs(mistUV*2.0-1.0);
            float falloff = smoothstep(0.0,.27,edge.x)*smoothstep(0.0,.20,edge.y);
            float blue = smoothstep(-1.5,4.0,mistPosition.x);
            vec3 bottom = mix(vec3(.11,.18,.24),vec3(.073,.20,.31),blue);
            vec3 crest = mix(vec3(.32,.44,.55),vec3(.21,.41,.62),blue);
            vec3 color = mix(bottom,crest,cloud*.74+glow*.19)*tint;
            gl_FragColor = vec4(color,min(.33,cloud*falloff*strength*4.6));
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `}));f.rotation.set(-Math.PI/2+Math.sin(u*2.7+a)*.105,0,Math.sin(u*2.2+a)*.044),f.position.set(s[0]+Math.sin(u*1.93+a)*.18,s[1]+(d-.5)*l,s[2]),f.scale.set(o[0]*(.93+d*.09),o[1],1),f.renderOrder=-4+u*.06,i.add(f)}return Wx(i,e),e}var io=Bg(),jx=new Ce().multiplyMatrices(io.projectionMatrix,io.matrixWorldInverse),qx=new T(0,1,0);function c0(n,e,t){let i=new Ce().makeBasis(e,qx,t).setPosition(n),r=new mi().setFromNormalAndCoplanarPoint(t,n);return{transform:i,point([a,s]){let l=new T(a/Nn.width*2-1,1-s/Nn.height*2,.4).unproject(io).sub(io.position).normalize(),c=new Rr(io.position,l).intersectPlane(r,new T).sub(n);return[c.dot(e),c.y]}}}function ro(n){return c0(new T(0,0,n),new T(1,0,0),new T(0,0,1))}function Xx(n,e,t){let i=ro(t);return new T(...i.point([n,e]),0).applyMatrix4(i.transform)}function no(n){return c0(new T(n,0,0),new T(0,0,1),new T(-1,0,0))}function Kx(n,e){let t=n.clone();return t.onBeforeCompile=i=>{n.onBeforeCompile(i),i.uniforms.ruinSurface={value:e},i.uniforms.referenceView={value:jx},i.uniforms.referenceEye={value:io.position},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ruinSurface;
uniform mat4 referenceView;
uniform vec3 referenceEye;`).replace("#include <opaque_fragment>",`vec4 surveyed = referenceView*vec4(vStonePosition,1.0);
vec2 original = surveyed.xy/max(surveyed.w,.001)*.5+.5;
vec4 stoneInk = texture2D(ruinSurface,clamp(original,0.0,1.0));
float inside = step(0.0,original.x)*step(original.x,1.0)*step(0.0,original.y)*step(original.y,1.0);
float straightOn = 1.0-smoothstep(.22,4.2,distance(cameraPosition,referenceEye));
outgoingLight = mix(outgoingLight,stoneInk.rgb*1.04,stoneInk.a*inside*straightOn*.90);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"reference-masonry-v1",t}function fr(n,e,t,i,r,a=.024){let s=new Ii(i.map(c=>new ae(...t.point(c)))),o=new ra(s,{depth:r,bevelEnabled:a>0,bevelSize:a,bevelThickness:a*.63,bevelSegments:2});o.translate(0,0,-r),o.applyMatrix4(t.transform);let l=new Ne(o,e);return l.castShadow=!0,l.receiveShadow=!0,n.add(l),l}var Yx=[[-2.77,1.48,[[-24,79],[13,71],[41,75],[52,96],[28,132],[-24,153]]],[-2.84,1.46,[[49,75],[80,67],[112,71],[119,87],[104,109],[63,117],[46,107]]],[-2.95,1.62,[[105,72],[143,68],[174,76],[188,92],[170,110],[121,114],[115,94]]],[-2.91,1.46,[[165,78],[210,88],[236,99],[232,123],[208,124],[181,110]]],[-2.92,1.42,[[226,92],[254,92],[275,109],[279,134],[250,132],[230,121]]],[-3.06,1.42,[[276,111],[300,116],[310,140],[313,185],[284,176],[271,146]]],[-3.18,1.72,[[302,134],[329,140],[338,161],[335,200],[307,204],[299,181]]],[-3.35,1.68,[[330,146],[360,153],[372,174],[377,219],[350,235],[332,205]]],[-3.42,1.4,[[369,179],[381,185],[387,213],[392,235],[382,251],[360,250],[364,219]]],[-2.61,1.6,[[-24,148],[25,130],[51,137],[57,174],[40,194],[-24,208]]],[-2.54,1.53,[[43,123],[75,113],[106,113],[119,129],[116,163],[81,170],[61,160]]],[-2.55,1.44,[[70,166],[110,156],[126,174],[122,211],[106,225],[75,226],[62,203]]],[-2.49,1.55,[[-24,209],[32,194],[61,207],[68,243],[41,272],[-24,273]]],[-2.46,1.56,[[52,233],[72,219],[113,221],[125,247],[113,281],[76,290],[48,275]]],[-2.47,1.45,[[-28,272],[35,258],[61,278],[53,314],[24,344],[-28,349]]],[-2.38,1.45,[[39,294],[71,285],[106,288],[113,313],[105,350],[65,376],[33,356]]],[-2.4,1.56,[[-29,352],[34,331],[57,346],[66,380],[41,402],[3,407],[-28,417]]],[-2.35,1.54,[[49,371],[75,350],[115,352],[135,374],[134,402],[111,418],[62,423]]],[-2.31,1.4,[[106,347],[150,335],[180,353],[176,376],[153,393],[115,386]]],[-2.67,1.25,[[141,103],[167,106],[189,125],[174,153],[158,178],[132,178],[127,140]]],[-2.67,1.25,[[137,172],[174,168],[181,191],[178,222],[161,243],[133,234],[125,209]]],[-2.65,1.25,[[137,229],[175,221],[182,254],[174,286],[160,308],[128,300],[124,262]]],[-2.62,1.2,[[134,285],[175,278],[185,300],[201,312],[174,338],[151,350],[125,328]]],[-2.79,1.36,[[272,163],[297,157],[312,185],[318,208],[293,222],[270,205]]],[-2.71,1.32,[[276,204],[302,199],[318,221],[319,246],[301,264],[273,252]]],[-2.68,1.23,[[273,247],[302,241],[318,258],[316,281],[305,297],[273,292],[259,272]]],[-2.66,1.2,[[273,284],[305,278],[321,296],[303,321],[267,331],[243,314],[253,292]]],[-1.33,1.19,[[-29,449],[22,419],[69,413],[91,439],[78,473],[35,490],[-29,481]]],[-.63,1.03,[[-24,512],[36,484],[82,485],[109,511],[91,532],[45,559],[-27,564]]],[.25,1.03,[[48,529],[79,513],[105,511],[145,528],[152,551],[132,573],[91,579],[59,562]]],[.91,1.11,[[106,572],[141,557],[167,568],[184,590],[165,607],[127,616],[102,600]]],[1.32,1.1,[[-25,579],[27,557],[68,568],[79,602],[53,633],[-27,637]]],[2.91,1.4,[[-31,610],[-8,575],[27,570],[60,579],[75,593],[92,633],[74,670],[34,700],[-30,709]]],[3.91,1.3,[[-11,699],[35,668],[82,650],[123,640],[166,642],[201,659],[214,680],[191,703],[140,718],[71,727],[21,719]]],[4.23,1.1,[[189,672],[216,651],[253,651],[281,660],[304,684],[303,707],[273,724],[223,721],[195,705]]]];function l0(n){return new Ji(n.map(([e,t])=>new T(e,t,0)))}function yl(n,e,t,i,r,a,s){let o=l0(i),l=l0(r);for(let c=0;c<a;c++){let h=c/a+.003,u=(c+1)/a-.003,d=(h+u)*.5,f=[o.getPoint(h),o.getPoint(d),o.getPoint(u)],p=[l.getPoint(u),l.getPoint(d),l.getPoint(h)];fr(n,e,t,[...f,...p].map(v=>[v.x,v.y]),s,.021)}}function Jx(n,e,t){let i=new Ve;n.add(i);for(let[c,h,u]of Yx){let d=u[0][1]<252?.44:.66;fr(i,e,ro(c),u,h*d,.036)}let r=ro(-2.51);yl(i,e,r,[[158,207],[158,177],[169,147],[192,129],[224,125],[250,135],[271,153],[283,182],[287,237]],[[177,207],[178,183],[188,161],[206,149],[225,147],[245,153],[257,170],[265,191],[269,237]],13,.89);let a=ro(-2.84);for(let[c,h]of[182,196,211,226,240,254].entries()){let u=[176,157,150,149,157,169][c];fr(i,t,a,[[h-3,u],[h+2,u-1],[h+2,231],[h-1,248-c*1.35],[h-5,229]],.077,.009)}for(let c of[177,200,224])fr(i,t,a,[[179,c],[258,c+1],[260,c+7],[177,c+8]],.098,.01);let s=[[[9,522,.27],[43,499,.13],[60,474,-.12],[77,448,-.57],[90,433,-.67],[108,413,-1.14],[112,395,-1.29]],[[74,453,-.53],[68,434,-.85],[68,418,-1.04],[76,409,-1.29]],[[58,477,-.04],[87,470,.02],[111,454,-.19],[132,426,-.68],[161,411,-1.02]],[[10,553,.68],[40,537,.61],[58,533,.56],[95,525,.43],[123,510,.28]]],o=new Mt({color:3742480,emissive:16597774,emissiveIntensity:1.75,roughness:.83}),l=new Ut({color:16756262,toneMapped:!1});for(let c of s){let h=new Ji(c.map(u=>Xx(...u)));i.add(new Ne(new ci(h,22,.031,5,!1),o)),i.add(new Ne(new ci(h,22,.01,5,!1),l))}}var Zx=[{top:[[1380,177],[1404,170],[1413,182],[1411,190],[1380,200],[1375,192]],shaft:[[1381,198],[1407,187],[1404,234],[1397,259],[1380,265],[1378,247]],foot:[[1375,257],[1402,248],[1410,259],[1408,277],[1371,282],[1367,268]]},{top:[[1427,182],[1460,177],[1467,185],[1465,195],[1428,204],[1421,195]],shaft:[[1430,200],[1460,194],[1457,232],[1447,291],[1421,298],[1424,249]],foot:[[1416,286],[1451,282],[1463,292],[1457,311],[1418,317],[1409,303]]},{top:[[1495,180],[1541,170],[1553,179],[1550,192],[1517,201],[1489,198],[1487,188]],shaft:[[1496,194],[1537,191],[1531,247],[1525,280],[1514,320],[1484,335],[1481,311],[1489,254]],foot:[[1474,320],[1511,313],[1523,321],[1516,343],[1478,351],[1468,339]]},{top:[[1608,142],[1660,132],[1682,134],[1688,147],[1662,163],[1604,167],[1601,156]],shaft:[[1607,162],[1663,154],[1662,214],[1658,253],[1649,315],[1639,366],[1608,397],[1591,381],[1598,325],[1602,253]],foot:[[1580,371],[1633,362],[1648,371],[1649,393],[1634,411],[1591,416],[1576,402]]}];function Qx(n,e){let t=new Ve;n.add(t);let i=no(6.76);for(let s of Zx)fr(t,e,no(6.65),s.top,.63,.029),fr(t,e,no(6.76),s.shaft,.57,.031),fr(t,e,no(6.53),s.foot,.73,.027);yl(t,e,i,[[1372,186],[1377,165],[1387,147],[1402,139],[1420,139],[1435,147],[1446,161],[1455,187]],[[1386,188],[1390,170],[1400,157],[1411,153],[1423,153],[1435,163],[1441,173],[1444,190]],9,.44),yl(t,e,i,[[1422,195],[1426,165],[1441,137],[1457,121],[1476,116],[1491,124],[1504,144],[1517,182]],[[1438,196],[1442,173],[1451,153],[1464,140],[1476,136],[1488,145],[1499,163],[1504,188]],11,.54),yl(t,e,i,[[1482,198],[1487,158],[1504,114],[1530,78],[1553,63],[1577,58],[1600,66],[1621,90],[1635,151]],[[1507,197],[1515,170],[1537,136],[1556,115],[1577,103],[1595,105],[1606,115],[1616,129],[1621,153]],15,.64);let r=[[[1358,276],[1398,273],[1412,283],[1409,304],[1371,310],[1351,299]],[[1406,304],[1449,294],[1464,308],[1461,329],[1420,338],[1403,326]],[[1458,334],[1503,323],[1517,333],[1511,362],[1470,363],[1453,350]],[[1556,391],[1604,383],[1630,402],[1634,434],[1622,459],[1585,453],[1555,434]],[[1606,419],[1653,407],[1688,422],[1690,483],[1668,510],[1620,490],[1598,464]]];for(let s of r)fr(t,e,no(6.47),s,.78,.041);let a=[[[1518,348],[1535,340],[1571,338],[1592,348],[1597,363],[1576,372],[1530,372],[1515,363]],[[1515,367],[1544,372],[1576,368],[1590,375],[1583,395],[1568,406],[1531,400],[1514,387]],[[1507,393],[1537,396],[1567,404],[1574,428],[1545,439],[1512,425],[1500,409]]];for(let s of a)fr(t,e,no(6.04),s,.86,.036)}function $x(n,e){let t=new Ve;n.add(t),yl(t,e,ro(3.61),[[536,688],[559,646],[594,606],[644,577],[706,556],[777,546],[845,548],[913,554],[973,575],[1020,603],[1064,651],[1080,685]],[[567,687],[588,650],[623,618],[662,600],[722,583],[784,574],[845,575],[907,578],[961,595],[1e3,620],[1034,660],[1041,686]],20,.82);let i=[[[542,548],[551,528],[608,508],[627,522],[624,556],[606,576],[548,580]],[[547,574],[610,566],[616,588],[605,615],[554,622],[543,602]],[[551,610],[605,603],[608,631],[596,657],[551,659],[544,639]],[[1032,535],[1052,512],[1103,513],[1121,532],[1124,556],[1111,579],[1050,572]],[[1047,566],[1109,572],[1124,593],[1109,620],[1068,623],[1048,605]],[[1066,613],[1119,615],[1128,646],[1112,667],[1070,663],[1059,644]]];for(let[r,a]of i.entries())fr(t,e,ro(3.48+r%3*.06),a,.92,.037)}function h0(n,e,t){let i=Kx(e,t),r=new Mt({color:3221278,metalness:.61,roughness:.72});Jx(n,i,r),Qx(n,i),$x(n,i)}var pr=[{far:[-5.03,-5.14],near:[-4.62,3.74],width:3.52,elevation:.03,seats:[[2.03,3.13],[-3.94,-4.76]],offset:[[-.18,.39],[-.11,.12]]},{far:[-.43,-6.18],near:[-.11,3.3],width:4.24,elevation:.15,seats:[[.88,2.58],[-4.67,-5.61]],offset:[[-.35,-.07],[-.07,.21]]},{far:[4,-7.51],near:[4.76,2.31],width:3.44,elevation:-.14,seats:[[.52,1.66],[-4.96,-6.52]],offset:[[.29,-.25],[.12,.14]]}],Z=(n,e,t)=>new T(n,e,t);function ts(n,e){let t=(e-n.far[1])/(n.near[1]-n.far[1]);return Et.lerp(n.far[0],n.near[0],t)}var b0=[15245924,9619944],Zf=pr.map(n=>ts(n,0));function gh(n,e,t){let i=pr[e],r=i.seats[n][t];return Z(ts(i,r)+i.offset[n][t],i.elevation,r)}function v0(n,e){let t=pr[n],i=t.near[1]+e;return Z(ts(t,i),t.elevation,i)}function x0(){let n=document.createElement("canvas");n.width=n.height=96;let e=n.getContext("2d"),t=e.createRadialGradient(48,48,2,48,48,48);return t.addColorStop(0,"#fff"),t.addColorStop(.24,"#ffffffcf"),t.addColorStop(.52,"#fff5"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,96,96),new En(n)}function y0(){let n=document.createElement("canvas");n.width=n.height=96;let e=n.getContext("2d"),t=e.createRadialGradient(48,48,6,48,48,48);return t.addColorStop(0,"#040507e9"),t.addColorStop(.42,"#03050999"),t.addColorStop(1,"#0000"),e.fillStyle=t,e.fillRect(0,0,96,96),new En(n)}function Di(n,e,t=.08){let i=new Ii;for(let[a,[s,o]]of n.entries())a===0?i.moveTo(s,-o):i.lineTo(s,-o);i.closePath();let r=new ra(i,{depth:e,steps:1,bevelEnabled:t>0,bevelSize:t,bevelThickness:t*.62,bevelSegments:2});return r.rotateX(-Math.PI/2),r}function so(n,e,t=8,i=Math.PI/t){return Array.from({length:t},(r,a)=>{let s=a*Math.PI*2/t+i;return[Math.cos(s)*n,Math.sin(s)*e]})}function $e(n,e,t,i,r,a,s=!0){let o=new Ne(t,e);return o.position.set(i,r,a),o.castShadow=s,o.receiveShadow=!0,n.add(o),o}function pt(n,e,t,i){let r=new Na(new ea({map:n,color:e,transparent:!0,opacity:i,depthWrite:!1,blending:Rn,toneMapped:!1}));return r.scale.setScalar(t),r}function dt(n,e=0){let t=Math.sin(n*19.312+e*392.56)*7331.8293;return t-Math.floor(t)}async function _0(){let n=new Ka().setMeshoptDecoder(ml),e=n.loadAsync("assets/askekammeret-rampart-tripo.glb?v=4").then(l=>ua(l.scene),()=>null),[t,i,r,a,s,o]=await Promise.all([n.loadAsync("assets/askebroen-tripo.glb?v=4"),n.loadAsync("assets/askekammeret-gate-tripo.glb?v=4"),n.loadAsync("assets/world-tripo.glb?v=2"),new Zi().loadAsync("assets/askekammeret-skyline.webp").catch(()=>null),new Zi().loadAsync("assets/askekammeret-basalt.webp"),new Zi().loadAsync("assets/askekammeret-murvaerk.webp")]);for(let l of[t,i,r])l&&ua(l.scene);return{bridge:t.scene,gate:i.scene,world:r.scene,rampart:e,skyline:a,stoneDetail:s,masonry:o}}function M0(n,e,t){return n.onBeforeCompile=i=>{i.uniforms.stoneDetail={value:e},t&&(i.uniforms.ruinAtlas={value:t},Object.assign(i.uniforms,n.userData.growth)),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vStonePosition;
varying vec3 vStoneNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 localStone = vec4(position,1.0);
vec3 localNormal = objectNormal;
#ifdef USE_INSTANCING
localStone = instanceMatrix*localStone;
localNormal = mat3(instanceMatrix)*localNormal;
#endif
vStonePosition = (modelMatrix*localStone).xyz;
vStoneNormal = normalize(mat3(transpose(inverse(modelMatrix)))*localNormal);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D stoneDetail;
${t?`uniform sampler2D ruinAtlas;
uniform sampler2D growthAtlas;
uniform float growth;`:""}
varying vec3 vStonePosition;
varying vec3 vStoneNormal;

vec3 stoneSample(sampler2D surface,vec3 p,vec3 axis) {
  return texture2D(surface,p.zy).rgb*axis.x
       + texture2D(surface,p.xz).rgb*axis.y
       + texture2D(surface,p.xy).rgb*axis.z;
}

vec3 chipNormal(vec3 positionInView,vec3 surfaceNormal,float relief) {
  vec3 right = dFdx(positionInView);
  vec3 up = dFdy(positionInView);
  vec3 slopeX = cross(up,surfaceNormal);
  vec3 slopeY = cross(surfaceNormal,right);
  float area = dot(right,slopeX);
  vec3 gradient = sign(area)*(dFdx(relief)*slopeX+dFdy(relief)*slopeY);
  return normalize(max(abs(area),.00000006)*surfaceNormal-gradient);
}`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 axis = pow(abs(normalize(vStoneNormal)),vec3(4.0));
axis /= max(.001,axis.x+axis.y+axis.z);
vec3 grain = stoneSample(stoneDetail,vStonePosition*.73,axis);
float relief = dot(grain,vec3(.30,.59,.11));
${t?`
vec3 coarseRock = stoneSample(ruinAtlas,vStonePosition*.61,axis);
float seams = .87+.15*sin(vStonePosition.x*.81+vStonePosition.z*.73)+.08*sin(vStonePosition.y*1.22);
diffuseColor.rgb *= (coarseRock*.73+grain*.80+vec3(.025,.027,.032))*seams;
// A place can let the ground grow over: its own painted floor on everything that faces up, a green cast on the rest.
float lying = growth*smoothstep(.30,.72,normalize(vStoneNormal).y);
vec3 floorPaint = texture2D(growthAtlas,vStonePosition.xz*.19).rgb;
diffuseColor.rgb = mix(diffuseColor.rgb*mix(vec3(1.0),vec3(.66,.86,.52),growth),floorPaint*(.62+relief*.55),lying);
`:`
vec3 weather = clamp(grain*3.85+vec3(.55),.55,1.43);
diffuseColor.rgb *= mix(vec3(1.0),weather,.68);
`}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (0.13-relief)*1.10,.66,.97);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = chipNormal(-vViewPosition,normal,relief*${t?".056":".048"});`)},n.customProgramCacheKey=()=>t?"ruin-world-stone":"ruin-tripo-stone",n}function ey(n,e){let t=new Mt({color:11641750,roughness:.89,metalness:.035,side:jn});return t.userData.growth={growthAtlas:{value:n},growth:{value:0}},M0(t,e,n)}function w0(n,e,t=Z(0,0,0)){let i=new Ve;i.add(n);let r=new Dt().setFromObject(i),a=r.getSize(Z(0,0,0)),s=r.getCenter(Z(0,0,0));return i.scale.set(e.x/a.x,e.y/a.y,e.z/a.z),i.position.set(-s.x*i.scale.x,-r.min.y*i.scale.y,-s.z*i.scale.z).add(t),i.updateMatrixWorld(!0),i}var u0=-4.55;function Kf(n,e,t){n.traverse(i=>{i.isMesh&&(i.material=i.material.clone(),i.material.color.multiply(new pe(e)),i.material.roughnessMap=null,i.material.metalnessMap=null,i.material.roughness=.92,i.material.metalness=.02,i.material.map&&(i.material.map.anisotropy=8),i.material.normalMap&&i.material.normalScale.set(.91,.91),t&&M0(i.material,t),i.receiveShadow=!0,i.castShadow=!0)})}function d0(n,e,t,i=(r,a)=>Kf(r,[14400655,13156012,11387862][a],t)){let r=new Ve;r.add(e);let a=new Dt().setFromObject(e).getSize(new T);a.x>a.z&&(e.rotation.y+=Math.PI/2);let s=new qa(Z(0,5,0),Z(0,-1,0),0,7),o=18,l=[];return{profiles:pr.map((h,u)=>{let{far:d,near:f,width:p,elevation:v}=h,m=f[0]-d[0],g=f[1]-d[1],b=r.clone(!0);b.rotation.y=u===1?0:Math.PI,i(b,u);let x=new Ve;x.userData.live=!0,x.add(w0(b,Z(p,3.98,Math.hypot(m,g)),Z(0,-3.93,0))),x.position.set((f[0]+d[0])*.5,0,(f[1]+d[1])*.5),x.rotation.y=Math.atan2(m,g);function y(M){let S=ts(h,M),C=[-.52,0,.52].map(P=>(s.ray.origin.set(S+P,5,M),s.intersectObject(x,!0)[0]?.point.y)).filter(Number.isFinite).sort((P,B)=>P-B);return C[Math.floor(C.length/2)]??-.21}x.updateMatrixWorld(!0),x.position.y+=v-y((d[1]+f[1])*.5),x.updateMatrixWorld(!0);let _=Array.from({length:o+1},(M,S)=>{let C=Et.lerp(d[1]+.17,f[1]-.17,S/o);return Et.clamp(y(C),v-.24,v+.2)});return n.add(x),l.push(x),_}),foundations:l}}function ty(n,e,t){let i=n[0].length-1;{let r=0;for(let c=1;c<pr.length;c++)Math.abs(ts(pr[c],t)-e)<Math.abs(ts(pr[r],t)-e)&&(r=c);let{near:a,far:s}=pr[r],o=i*Et.clamp((t-s[1]-.17)/(a[1]-s[1]-.34),0,1),l=Math.floor(o);return Et.lerp(n[r][l],n[r][Math.min(i,l+1)],o-l)}}function ao(n,e=1,t=!0){return n.traverse(i=>{i.isMesh&&(i.castShadow=t,i.receiveShadow=!0,i.material.roughness=Math.max(i.material.roughness,.82),i.material.metalness=0,i.material.color.multiplyScalar(e),i.material.map&&(i.material.map.anisotropy=8))}),n}var es=(n,e)=>`assets/places/${n}-${e}.glb?v=2`,Yf={grove:{bridge:es("grove","bridge"),gate:es("grove","gate"),lantern:es("grove","lantern"),tall:es("grove","tree"),small:es("grove","mushrooms"),mid:es("grove","roots"),ground:"assets/places/grove-ground.webp?v=1"},...Object.fromEntries(["bastion","lumen","veil","tide"].map(n=>[n,{...Object.fromEntries(["bridge","gate","lantern","tall","mid","small"].map(e=>[e,es(n,e)])),ground:`assets/places/${n}-ground.webp?v=1`}]))},f0={grove:{glow:10479792,big:[1,1,1]},bastion:{glow:10474751,big:[1.05,1.7,1.15],bridge:.56},lumen:{glow:16765562,big:[.95,1.6,1.1],bridge:.5},veil:{glow:14263039,big:[.9,1.7,1.15],bridge:.8},tide:{glow:8384740,big:[.9,1.8,1.3],bridge:.56}},mh=new Map;function ny(n){if(!Yf[n])return null;if(!mh.has(n)){let e=new Ka().setMeshoptDecoder(ml);mh.set(n,Promise.all(Object.entries(Yf[n]).map(async([t,i])=>[t,await(i.includes(".glb")?e.loadAsync(i).then(r=>ua(r.scene)):new Zi().loadAsync(i)).catch(()=>null)])).then(Object.fromEntries,()=>(mh.delete(n),null)))}return mh.get(n)}function _l(n,e,t,i,r=0){let a=new Ve,s=new Dt().setFromObject(e),o=s.getSize(Z(0,0,0)),l=s.getCenter(Z(0,0,0)),c=t/o.y;return e.position.set(-l.x,-s.min.y,-l.z),a.add(e),a.scale.setScalar(c),a.position.copy(i),a.rotation.y=r,n.add(a),a}var S0={value:new pe(1,1,1)};function p0(n){return new ht({transparent:n,depthWrite:!n,side:jn,fog:!0,uniforms:{...ur.clone(xe.fog),time:{value:0},tint:S0},vertexShader:`
      varying vec2 surface;
      #include <fog_pars_vertex>
      void main() {
        surface = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position,1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float time;
      uniform vec3 tint;
      varying vec2 surface;
      float waterHash(vec2 p) {
        vec3 n=fract(vec3(p.xyx)*.1031);
        n+=dot(n,n.yzx+33.33);
        return fract((n.x+n.y)*n.z);
      }
      float waterNoise(vec2 p) {
        vec2 i=floor(p);
        vec2 f=fract(p);
        f=f*f*(3.0-2.0*f);
        return mix(mix(waterHash(i),waterHash(i+vec2(1.0,0.0)),f.x),
                   mix(waterHash(i+vec2(0.0,1.0)),waterHash(i+1.0),f.x),f.y);
      }
      void main() {
        vec2 uv = surface;
        float folds = sin(uv.x*59.0 + sin(uv.y*22.0 + time*.72)*1.7);
        float ripples = sin(uv.y*177.0 + folds*4.9 + time*2.4) * sin(uv.x*113.0+time*.82);
        vec3 base = vec3(.022,.055,.079);
        float alpha = 1.0;
        ${n?`
        float slide = uv.y + time*.63;
        float shear = waterNoise(vec2(uv.x*4.8,slide*9.6)) - .5;
        float rills = waterNoise(vec2(uv.x*46.0+shear*.52,slide*7.7));
        float sheets = waterNoise(vec2(uv.x*12.7+shear*.84,slide*4.2));
        float aeration = waterNoise(vec2(uv.x*96.0,slide*36.0))*.31;
        float shape = smoothstep(.04,.31,uv.x)*(1.0-smoothstep(.69,.98,uv.x));
        float foam = smoothstep(.35,.83,rills*.51+sheets*.41+aeration);
        base = mix(vec3(.027,.067,.095),vec3(.33,.56,.67),foam*.53 + sheets*.33);
        alpha = shape*smoothstep(.0,.17,uv.y)*(.24+sheets*.42+foam*.28);
        `:`
        base += vec3(.031,.080,.108)*(.32 + ripples*.23);
        base += vec3(.10,.17,.22)*pow(max(0.0,ripples),8.0)*.23;
        `}
        gl_FragColor = vec4(base*tint,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `})}function iy(n,e,t){let i=new Ii;i.moveTo(-.71,0),i.lineTo(-.71,1.52),i.quadraticCurveTo(-.71,2.14,0,2.65),i.quadraticCurveTo(.71,2.14,.71,1.52),i.lineTo(.71,0),i.closePath();let r=new ht({side:jn,uniforms:{deep:{value:new pe(.004,.105,.32)},bright:{value:new pe(.025,.31,.9)}},vertexShader:`
      varying vec2 surface;
      void main() {
        surface=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }
    `,fragmentShader:`
      uniform vec3 deep;
      uniform vec3 bright;
      varying vec2 surface;
      void main() {
        float beam=exp(-abs(surface.x)*2.8);
        float columns=pow(sin(surface.x*132.0+surface.y*2.3)*.5+.5,5.0)*.36;
        float pool=exp(-surface.y*1.72);
        vec3 blue=deep+bright*(beam+columns+pool*.83);
        gl_FragColor=vec4(blue,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});$e(n,r,new Va(i,28),t.x,.27,t.z+.47,!1).scale.set(.69,.46,1);let s=pt(e,2461439,4.4,.51);s.scale.y=3.1,s.position.set(t.x,1.02,t.z+.58),n.add(s);let o=new Qn(3647231,75,11,1.8);return o.position.set(t.x,.92,t.z+1.49),n.add(o),{veil:s,light:o,aperture:r}}var Jf={ember:{warm:["#361713","#78321c","#291211"],cold:["#173148","#304754","#152c43"],trim:"#b59159",mark:"#d7aa69",heart:["#672b1c","#304754"]},grove:{warm:["#12301a","#2f6a34","#0e2414"],cold:["#1c3324","#3f6048","#142a1c"],trim:"#c9b46a",mark:"#e4dd8a",heart:["#2f6a34","#3f6048"],leaf:!0},bastion:{warm:["#13264a","#2a4f93","#0e1c38"],cold:["#1a2c4c","#3a5a8c","#12203a"],trim:"#c8d2de",mark:"#e6eef8",heart:["#2a4f93","#3a5a8c"]},lumen:{warm:["#5a3d0c","#c08a1e","#3f2a08"],cold:["#4c3a18","#a8873a","#33260e"],trim:"#fff0c0",mark:"#fff6d6",heart:["#c08a1e","#a8873a"]},veil:{warm:["#2a1248","#6a2fa8","#1c0c33"],cold:["#24163f","#55388c","#170e2b"],trim:"#d8c4f0",mark:"#f0d8ff",heart:["#6a2fa8","#55388c"]},tide:{warm:["#0c3a40","#1c8c8c","#082a2e"],cold:["#103840","#2a7c84","#0a282e"],trim:"#f0d8b0",mark:"#d8fff6",heart:["#1c8c8c","#2a7c84"]}};function m0(n,e){let t=Jf[n]??Jf.ember,i=e?t.cold:t.warm,r=document.createElement("canvas");r.width=128,r.height=192;let a=r.getContext("2d"),s=a.createLinearGradient(0,0,128,20);if(i.forEach((l,c)=>s.addColorStop(c*.5,l)),a.fillStyle=s,a.fillRect(0,0,128,192),a.strokeStyle=t.trim,a.lineWidth=3,a.strokeRect(9,8,110,175),a.fillStyle=t.mark,a.beginPath(),t.leaf){a.moveTo(64,44),a.bezierCurveTo(104,72,100,122,64,150),a.bezierCurveTo(28,122,24,72,64,44),a.fill(),a.strokeStyle=t.heart[e?1:0],a.lineWidth=4,a.lineCap="round",a.beginPath(),a.moveTo(64,58),a.lineTo(64,160);for(let[l,c]of[[82,17],[102,21],[122,16]])a.moveTo(64,l+9),a.lineTo(64-c,l-5),a.moveTo(64,l+9),a.lineTo(64+c,l-5);a.stroke()}else a.moveTo(64,51),a.bezierCurveTo(93,92,95,118,64,142),a.bezierCurveTo(34,116,32,93,64,51),a.fill(),a.fillStyle=t.heart[e?1:0],a.beginPath(),a.moveTo(65,75),a.quadraticCurveTo(85,106,64,128),a.quadraticCurveTo(50,103,65,75),a.fill();let o=new En(r);return o.colorSpace=Qe,o}function Xf(n,e,t,i,r,a=!1){let s={ember:m0("ember",r)},o=s.ember,l=a?.66:.83,c=a?1.36:1.48,h=new Jt(l,c,10,16),u=new Mt({map:o,roughness:1,side:jn}),d=$e(n,u,h,e,t,i,!1);d.userData.live=!0,d.rotation.set(0,r?-.24:.24,a?-.18:0);let f=new Mt({color:6836799,metalness:.43,roughness:.74}),p=new Ve;n.add(p),p.position.copy(d.position),p.rotation.copy(d.rotation);let v=$e(p,f,new kn(.036,.036,l+.25,7),0,c*.52,0);v.rotation.z=Math.PI/2;let m=(r?1:-1)*(l*.5+.1);a||$e(p,f,new kn(.041,.077,t+.79,7),m,(.76-t)*.5,-.05),$e(p,f,new Ir(.068,8,6),m,c*.52,-.05);let g=h.attributes.position,b=x=>{for(let y=0;y<g.count;y++){let _=.5-g.getY(y)/c,M=Math.sin(x*2.3+g.getX(y)*3.1+_*2.8);g.setZ(y,_*.14*M)}g.needsUpdate=!0,h.computeVertexNormals()};return b.dye=x=>{let y=Jf[x]?x:"ember";u.map=s[y]??=m0(y,r)},b}var ry=new Jt(.89,1.075);function ay(n,e,t,i,r,a){let s={value:r},o=new ht({transparent:!0,depthWrite:!1,uniforms:{phase:s,size:{value:a}},vertexShader:`
      uniform float size;
      varying vec2 flameUV;
      void main() {
        flameUV = uv;
        vec4 center = modelViewMatrix * vec4(0.0,0.0,0.0,1.0);
        gl_Position = projectionMatrix * (center + vec4(position.xy*size,0.0,0.0));
      }
    `,fragmentShader:`
      uniform float phase;
      varying vec2 flameUV;

      float random(vec2 p) {
        vec3 h = fract(vec3(p.xyx) * .1031);
        h += dot(h,h.yzx + 33.33);
        return fract((h.x + h.y)*h.z);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f*f*(3.0-2.0*f);
        return mix(mix(random(i),random(i+vec2(1.0,0.0)),f.x),
          mix(random(i+vec2(0.0,1.0)),random(i+1.0),f.x),f.y);
      }

      float turbulence(vec2 p) {
        return noise(p)*.52+noise(p*2.13)*.27+noise(p*4.29)*.14+noise(p*8.15)*.07;
      }

      float tongue(float x,float y,float origin,float length,float width,float seed) {
        float rise = y / length;
        float sway = sin(rise*6.4 + phase*3.1 + seed)*.093*rise;
        sway += (noise(vec2(seed,rise*2.7-phase*2.9))-.50)*rise*.25;
        float cross = abs(x-origin*(1.0+rise*.55)-sway);
        float taper = width * pow(max(0.0,1.0-rise),.71);
        return (taper-cross) / width;
      }

      void main() {
        vec2 uv = flameUV;
        float y = uv.y;
        float x = uv.x-.5;
        float swirl = turbulence(vec2(x*13.0,y*10.0-phase*3.6));
        float folds = turbulence(vec2(x*21.0 + swirl*.84,y*15.0-phase*5.0));
        float middle = tongue(x,y,-.02,.92+sin(phase*4.2)*.07,.232,1.8);
        float left = tongue(x,y,-.12,.66+cos(phase*4.9)*.13,.124,7.3);
        float right = tongue(x,y,.10,.72+sin(phase*5.1+1.3)*.10,.145,4.1);
        float shape = max(middle,max(left,right));
        float edge = shape + (swirl-.54)*(.46+y*.84) + (folds-.51)*.22;
        float alpha = smoothstep(-.075,.042,edge)*smoothstep(.0,.075,y)*(1.0-smoothstep(.91,1.0,y));
        float heat = smoothstep(.028,.37,edge)*(.59+folds*.94)*(1.0-y*.81);
        vec3 red = vec3(.92,.094,.008);
        vec3 gold = vec3(1.62,.45,.025);
        vec3 core = vec3(2.36,1.02,.12);
        vec3 fire = mix(red,gold,smoothstep(.035,.55,heat));
        fire = mix(fire,core,smoothstep(.41,.90,heat));
        gl_FragColor = vec4(fire,alpha*(.78+folds*.22));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),l=$e(n,o,ry,e,t+.52*a,i,!1);return l.receiveShadow=!1,l.frustumCulled=!1,s}function Ml(n,e,t,i,r=0){let a=new Ve;return a.add(w0(e,t)),a.position.copy(i),a.rotation.y=r,n.add(a),a}function sy(n,e,t){let i=Di([[-.59,-.41],[.36,-.45],[.56,-.3],[.53,.39],[.19,.47],[-.51,.43]],.13,.027),r=new Ci(i,e,76),a=new vt,s=0;for(let l=0;l<76;l++){let c=Math.floor(l/14),h=(l%14-6.5)*.995+c%2*.34,u=-5.15-c*.72+(dt(l,7)-.5)*.15,d=h<-2.45?0:h>2?2:1;u>pr[d].far[1]-.31||(a.position.set(h,-.239+dt(l,6)*.035,u),a.rotation.set((dt(l,8)-.5)*.05,dt(l,9)*.26-.13,(dt(l,10)-.5)*.058),a.scale.set(.73+dt(l,11)*.36,.71+dt(l,12)*.36,.7+dt(l,13)*.38),a.updateMatrix(),r.setMatrixAt(s++,a.matrix))}r.count=s,r.castShadow=!0,r.receiveShadow=!0,n.add(r);let o=Di([[-1.42,-.22],[1.37,-.23],[1.32,.29],[-1.34,.26]],.16,.045);for(let l=0;l<4;l++)$e(n,e,o,t-.17,-.27+l*.055,-6.46-l*.34)}function oy(n,e,t,i,r,a){for(let o=0;o<15;o++){let l=o*Math.PI/15+.011,c=(o+1)*Math.PI/15-.011,h=1.18+dt(o,23)*.035,u=new Ii;u.moveTo(i*Math.cos(l),r+t*Math.sin(l)),u.lineTo(i*h*Math.cos(l),r+t*h*Math.sin(l)),u.lineTo(i*h*Math.cos(c),r+t*h*Math.sin(c)),u.lineTo(i*Math.cos(c),r+t*Math.sin(c)),u.closePath();let d=new ra(u,{depth:a,bevelEnabled:!0,bevelSize:.038,bevelThickness:.033,bevelSegments:2});$e(n,e,d,0,0,0)}}function ly(n,e){let t=new Ve;t.position.set(1.95,-.16,-4.04),oy(t,e,.7,.72,-1.36,.36),n.add(t)}function cy(n,e,t){let r=new Ga(1,0),a=new Ci(r,e,108),s=new Ci(r,new Mt({roughness:.98}),108),o=[6517051,5463858,9533242].map(d=>new pe(d)),l=new vt,c=new qa(Z(0,5,0),Z(0,-1,0),0,7),h=0,u=0;for(let[d,f]of pr.entries())for(let p of[-1,1])for(let v=0;v<18;v++){let m=v+d*37+p*5,g=dt(m,34),b=Et.lerp(f.far[1]+.3,f.near[1]-.26,g),x=ts(f,b)+p*(f.width*.45+dt(m,18)*.14);c.ray.origin.set(x,5,b);let y=c.intersectObject(t[d],!0)[0];if(!y||y.point.y<f.elevation-.15)continue;let _=.046+dt(m,12)*.095;l.position.copy(y.point),l.position.y+=_*.15,l.scale.set(_*(.8+dt(m,5)*1.5),_*.69,_*(1+dt(m,9))),l.rotation.set(dt(m,14)*3.1,dt(m,15)*6.26,dt(m,19)*3.8),l.updateMatrix(),a.setMatrixAt(h++,l.matrix),dt(m,31)<.47&&(l.position.y+=_*.44,l.scale.set(_*1.41,_*.36,_*1.55),l.updateMatrix(),s.setMatrixAt(u,l.matrix),s.setColorAt(u++,o[Math.floor(dt(m,16)*o.length)]))}a.count=h,s.count=u,a.receiveShadow=!0,a.castShadow=!0,s.receiveShadow=!0,n.add(a,s)}function hy(n){let e=new Mt({color:4797480,roughness:.72,metalness:.64}),t=new Ha(.075,.018,7,12),i=new vt,r=new Lt,a=Z(1,0,0),s=[[Z(-9.24,1.97,-2.21),Z(-10.19,.81,-2.15),Z(-10.15,-.05,-1.11)],[Z(-8.02,1.67,-2.23),Z(-7.29,1.3,-1.5),Z(-6.57,1.14,-1.06),Z(-5.89,.9,-.8)]];for(let o of s){let l=new Ji(o),c=Math.ceil(l.getLength()/.088),h=new Ci(t,e,c);for(let u=0;u<c;u++){let d=u/(c-1);i.position.copy(l.getPointAt(d)),i.quaternion.setFromUnitVectors(a,l.getTangentAt(d)),r.setFromAxisAngle(a,u%2?1.28:.23),i.quaternion.multiply(r),i.scale.set(1.18,.81,1),i.updateMatrix(),h.setMatrixAt(u,i.matrix)}h.castShadow=!0,n.add(h)}}function uy(n,e,t,i,r,a){$e(n,e,new kn(.123,.15,.09,6),i,r+.055,a),$e(n,t,new kn(.103,.118,.275,5),i,r+.228,a,!1);let s=new kn(.017,.015,.313,5);for(let o=0;o<5;o++){let l=o*Math.PI*2/5;$e(n,e,s,i+Math.sin(l)*.118,r+.225,a+Math.cos(l)*.118)}$e(n,e,new ia(.184,.19,5),i,r+.423,a),$e(n,e,new Ha(.044,.014,6,9),i,r+.543,a)}function dy(n,e,t){let i=[],r=new Ut({color:16751143,toneMapped:!1}),a=new Mt({color:4205090,emissive:16726304,emissiveIntensity:1.55,roughness:.72}),s=Di([[-1,-.38],[-.59,-.76],[.71,-.68],[.98,-.25],[.64,.63],[-.55,.6]],.18,.081);for(let[l,[c,h]]of[[4.7,-.49],[3.36,-.56],[2.12,-.7],[.85,-.76]].entries()){let u=-6.42-l*.06;$e(n,t,s,u,h-.22,c).rotation.y=.26+l*.17;let d=new Ji([Z(u-.56,h,c+.48),Z(u-.24,h+.006,c+.22),Z(u-.35,h+.009,c),Z(u-.11,h+.014,c-.22),Z(u-.2,h+.009,c-.43)]);$e(n,a,new ci(d,10,.031,5,!1),0,0,0,!1),$e(n,r,new ci(d,10,.012,4,!1),0,0,0,!1);let f=pt(e,16738338,1.1,.29);f.scale.y=.46,f.position.copy(d.getPoint(.55)),n.add(f),i.push(f)}let o=new Qn(16739869,40,6.6,1.83);return o.position.set(-6.07,-.49,2.4),n.add(o),{hot:r,crust:a,streaks:i,bounce:o}}function g0(n){try{if(new URLSearchParams(location.search).get("bake")==="0")return 0}catch{}n.updateMatrixWorld(!0);let e=new Map;n.traverse(i=>{if(!i.isMesh||i.isSkinnedMesh||i.isInstancedMesh||i.isBatchedMesh)return;let r=i.material,a=i.geometry;if(Array.isArray(r)||!r.isMeshStandardMaterial||r.transparent||r.alphaTest>0||!a?.attributes.position||!a.attributes.normal||a.morphAttributes.position||a.attributes.color||(a.index?a.index.count:a.attributes.position.count)>3e4||i.children.length||i.renderOrder||i.onBeforeRender!==vt.prototype.onBeforeRender)return;for(let l=i;l;l=l.parent)if(l.userData.live||!l.visible)return;let s=!!a.attributes.uv,o=[r.uuid,i.castShadow,i.receiveShadow,s,i.layers.mask].join("|");e.has(o)||e.set(o,{material:r,cast:i.castShadow,receive:i.receiveShadow,uv:s,parts:[]}),e.get(o).parts.push(i)});let t=0;for(let i of e.values()){if(i.parts.length<2)continue;let r=i.parts.map(o=>{let l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone(),c=new Be;if(c.setAttribute("position",l.attributes.position),c.setAttribute("normal",l.attributes.normal),i.uv&&c.setAttribute("uv",l.attributes.uv),c.applyMatrix4(o.matrixWorld),o.matrixWorld.determinant()<0)for(let h of Object.values(c.attributes)){let{array:u,itemSize:d}=h;for(let f=0;f<u.length;f+=d*3)for(let p=0;p<d;p++){let v=f+d+p,m=f+d*2+p,g=u[v];u[v]=u[m],u[m]=g}}return c}),a=Gg(r,!1);if(!a)continue;let s=new Ne(a,i.material);s.name="welded",s.castShadow=i.cast,s.receiveShadow=i.receive,s.layers.mask=i.parts[0].layers.mask,s.matrixAutoUpdate=!1,n.add(s);for(let o of i.parts)o.removeFromParent();for(let o of r)o.dispose();t+=i.parts.length-1}return t}var oo={ember:{id:"ember",name:"The Ash Chamber",horizon:"assets/askekammeret-skyline.webp",gain:1.07,back:1716814,fog:[4218490,.023],sky:[726047,198931],mist:16777215,water:16777215,ambient:[12111343,9200455,1.51],sun:[16766372,3.45],rim:[8567551,2.05],gate:[3647231,72530,413670],seam:[16751143,16726304],motes:[16172172,1,.075]},grove:{id:"grove",name:"The Rootway",horizon:"assets/skyline-grove.webp?v=1",gain:.92,back:1388575,fog:[4677711,.021],sky:[860182,266507],mist:12185780,water:10479266,ambient:[14083784,8020536,1.5],sun:[16769952,3.5],rim:[10479754,2],gate:[5234826,210970,2086492],seam:[14221178,5824570],motes:[14221210,.45,.09],lamp:15335306},bastion:{id:"bastion",name:"The High Wall",horizon:"assets/skyline-bastion.webp?v=1",gain:.62,back:2767436,fog:[7308440,.024],sky:[1779766,659997],mist:15134975,water:14214902,ambient:[14083832,7106424,1.55],sun:[15922687,3.3],rim:[12575743,2.3],gate:[9425151,666706,6272255],seam:[14086399,4892927],motes:[16777215,-1.6,.07],lamp:11065599},lumen:{id:"lumen",name:"The Sun Stair",horizon:"assets/skyline-lumen.webp?v=1",gain:.6,back:1909064,fog:[7038064,.021],sky:[1710908,526882],mist:16771512,water:15264968,ambient:[16773320,8219464,1.55],sun:[16770982,3.7],rim:[16774082,2.1],gate:[16767082,4860932,16758842],seam:[16774064,16761402],motes:[16774857,.7,.085],lamp:16767096},veil:{id:"veil",name:"The Moon Court",horizon:"assets/skyline-veil.webp?v=1",gain:.85,back:1906486,fog:[5194360,.025],sky:[1380393,459796],mist:14271743,water:13215999,ambient:[13352178,6046048,1.5],sun:[15390463,3.15],rim:[16751317,2.2],gate:[11561727,2229838,10108144],seam:[15774975,10501375],motes:[16751317,.3,.085],lamp:14199039},tide:{id:"tide",name:"The Reef Gate",horizon:"assets/skyline-tide.webp?v=1",gain:.9,back:997698,fog:[3635072,.023],sky:[666161,201498],mist:11859182,water:10482406,ambient:[12121324,5598818,1.52],sun:[16773330,3.4],rim:[10479336,2.1],gate:[3135708,80448,1365724],seam:[11927540,2082752],motes:[13172726,-.9,.07],lamp:9433830}};function T0(n,e,t){n.background=new pe(1716814),n.fog=new Ic(4218490,.023),s0(n,t.skyline);let i=o0(n),r={ember:t.skyline},a=new Zi().load("assets/battle-terrain.webp");a.colorSpace=Qe,a.wrapS=a.wrapT=bi,a.anisotropy=6;let s=t.stoneDetail;s.colorSpace=Qe,s.wrapS=s.wrapT=bi,s.anisotropy=8;let o=ey(a,s),{profiles:l,foundations:c}=d0(n,t.bridge,s),h=l,u=(O,D)=>ty(h,O,D),d=[...c],f=new Ve;f.userData.live=!0,n.add(f),d.push(f),t.world.traverse(O=>{O.isMesh&&(O.material=o,O.receiveShadow=!0)});let p=[[Z(21,8,12),Z(-17,-5.85,-23),.27],[Z(21,7.92,12),Z(16,-5.65,-25),-.38],[Z(35,9.5,17),Z(-8,-8,-38),.39]],v=new Ve;n.add(v);for(let[O,D,J]of p)Ml(v,t.world.clone(!0),O,D,J);Kf(t.gate,11123405,s),t.gate.rotation.y=-Math.PI/2;let m=Z(3.64,-.19,-8.74),g=Ml(n,t.gate,Z(7.46,5.08,3.79),m);g.userData.live=!0,d.push(g),t.masonry.colorSpace=Qe,h0(v,o,t.masonry),t.rampart?.then(O=>{if(!O)return;let D=new Dt().setFromObject(O).getSize(new T);D.z>D.x&&(O.rotation.y=-Math.PI/2),Kf(O,11577755,s),Ml(v,O.clone(!0),Z(12.1,5.6,3.4),Z(-5.4,-3.3,-22.2),-.24),Ml(v,O.clone(!0),Z(10.9,5.1,3.7),Z(15.1,-2.22,-14.5),.76),Ml(v,O,Z(15.1,6.45,3.8),Z(-19.1,-3.69,-28.1),.34)});let b=iy(n,e,m),x=b.veil,y=[[-8,-2.14],[7.81,-2.14],[8.65,-.31],[7.51,2.18],[-7.35,2.1],[-8.23,.54]];for(let[O,D,J]of[[-8.35,-1.23,1.47],[6.06,-2.08,.88]]){let le=$e(n,o,Di(y,1,.12),0,D,O);le.scale.z=J}sy(n,o,m.x),ly(v,o),cy(n,o,c),hy(v);for(let O of[-1,1]){let D=Di(so(.49,.31,7),.23,.1);for(let J=0;J<11;J++){let le=O*(4.78+dt(J,6+O)*2.66),ce=J<6?-6.32-dt(J,3)*2.85:-9.9-dt(J,9)*2.35,be=$e(n,o,D,le,-.06,ce);be.rotation.y=dt(J,7)*6,be.scale.setScalar(.52+dt(J,11)*.72)}}for(let[O,D]of[-7.8,7.8].entries())for(let J=0;J<13;J++){let le=J*1.24-8,ce=1.3+dt(J,6+O)*2.1,be=J+O*23,De=Di(so(ce,.8+dt(be,2)*.62,6),2.1+dt(be,4)*2.6,.21),Se=$e(n,o,De,D+(O?1:-1)*dt(be,8)*2.18,-4.6,le);Se.rotation.y=dt(be,9)*1.4}let _=p0(!1),M=$e(n,_,new Jt(34,43),0,u0,-3,!1);M.rotation.x=-Math.PI/2;let S=p0(!0);for(let[O,D,J,le,ce,be]of[[2.12,-2.52,-5.8,.84,4.04,.18],[6.82,-2.51,.21,1.21,4.1,-.58],[-6.42,-2.66,-7.7,.62,3.85,.9],[-9.1,-1.47,-17.2,1.51,6,-.24]]){let De=$e(n,S,new Jt(le,ce),O,D,J,!1);De.rotation.y=be,De.rotation.x=-.085;let Se=pt(e,8240330,2.35,.17);Se.position.set(O,u0+.2,J+.31),Se.scale.y=.48,n.add(Se)}let C=dy(n,e,o),P=new sa(12111343,9200455,1.51);n.add(P);let B=new xi(16766372,3.45);B.position.set(-7.3,7.7,4.27),B.castShadow=!0,Object.assign(B.shadow.camera,{left:-12,right:12,top:11,bottom:-11,near:.4,far:34}),B.shadow.mapSize.set(eo?1024:1536,eo?1024:1536),B.shadow.bias=-25e-5,B.shadow.normalBias=.044,n.add(B);let j=new xi(8567551,2.05);j.position.set(6,6,-8),n.add(j);let H=new Qn(3710975,52,9.3,1.84);H.position.set(5.85,1.11,-1.76),n.add(H);let X=new Mt({color:10254673,metalness:.53,roughness:.71}),V=[Xf(n,-8.97,1.16,-2.22,!1,!0),Xf(n,-4.3,1.66,-8.95,!1),Xf(n,5.65,1.77,-9.6,!0)],$=[],K=new kn(.275,.16,.13,12),ie=new Ha(.267,.02,8,18),ne=Di(so(.33,.31,8),.29,.047),oe=Di(so(.255,.24,8),.11,.029),de=Di([[-.62,-.48],[.54,-.58],[.72,-.27],[.63,.43],[.37,.59],[-.64,.5],[-.73,.11]],.64,.079),ee=new rl(.253,18),se=new Mt({color:6171156,emissive:16738846,emissiveIntensity:1.04,roughness:.89}),ue=new Mt({color:1789539,emissive:1489151,emissiveIntensity:1.1,roughness:.61}),fe=new Mt({color:1452084,metalness:.61,roughness:.64}),ge=[[-8.05,.27,.12],[6.26,-.21,.66,!0],[-5.56,-4.04,.24],[5.66,-3.8,.12,!0],[-3.32,-8.22,.13],[6.35,-8.2,.25]];for(let[O,[D,J,le,ce=!1]]of ge.entries()){let be=ce?6273791:16751170,De=O*1.57;if(O===0)for(let Ue=0;Ue<3;Ue++){let je=$e(n,o,de,D-.075*Ue,le-(Ue+1)*.31,J+.09*Ue);je.rotation.y=Math.sin(Ue*6.9)*.19,je.scale.set(.55+.16*Ue,.52,.52+.11*Ue)}$e(f,o,ne,D,le,J),$e(f,X,oe,D,le+.24,J);let Se=new Qn(be,ce?12:23,ce?4.1:7,1.73);Se.position.set(D,le+(ce?.64:.77),J),n.add(Se),ce?uy(f,fe,ue,D,le+.38,J):($e(f,X,K,D,le+.34,J),$e(f,X,ie,D,le+.397,J).rotation.x=-Math.PI/2,$e(f,se,ee,D,le+.392,J,!1).rotation.x=-Math.PI/2);let _e=pt(e,be,ce?.56:1.16,ce?.22:.25);_e.position.copy(Se.position),n.add(_e);let Te=ce?void 0:ay(f,D,le+.38,J,De,[1,.9,.96,1,.79,.79][O]);$.push({lantern:Se,aura:_e,flame:Te,seed:De,cold:ce,hue:be,at:Z(D,le,J)})}let A=95,R=new Be;R.setAttribute("position",new lt(new Float32Array(A*3),3));let z=Array.from({length:A},(O,D)=>Z((dt(D,4)-.5)*20,dt(D,2)*4.5,(dt(D,5)-.57)*26)),F=new Wn(R,new Pr({size:.075,color:16172172,map:e,transparent:!0,opacity:.73,depthWrite:!1,blending:Rn,toneMapped:!1}));F.frustumCulled=!1,n.add(F);let L=g0(v);v.userData.live=!0,d.push(v),g0(n);let k=1,w=null,U={};function W(O,D){let J=new Ve;J.userData.live=!0;let{glow:le,big:ce,bridge:be=.62}=f0[O]??f0.grove,De=d0(J,ao(D.bridge,be),s,Se=>Se);_l(J,ao(D.gate,.9,!1),5.7,Z(m.x,-.62,m.z-.35),Math.PI/2);for(let[Se,{at:_e}]of $.entries())_l(J,ao(Se?D.lantern.clone(!0):D.lantern,1,!1),1.55,_e,Se*2.1+.4);if(D.tall)for(let[Se,[_e,Te,Ue,je,we]]of[[-17,-6.4,-23,17,.4],[16,-6.2,-25,16,2.3],[-10.6,-.9,-3.4,8.6,1.2],[10.4,-1.2,-4.6,9.4,3.5]].entries())_l(J,ao(Se?D.tall.clone(!0):D.tall,.92,!1),je*ce[0],Z(_e,Te,Ue),we);if(D.mid)for(let[Se,[_e,Te,Ue,je,we]]of[[.1,-2.3,4.45,2.5,0],[8.7,-.5,-.9,2.1,1.4],[-8.9,-.4,1.3,1.9,2.6]].entries())_l(J,ao(Se?D.mid.clone(!0):D.mid,.85,!1),je*(Se?ce[1]:1),Z(_e,Te,Ue),we);if(D.small)for(let[Se,[_e,Te,Ue,je,we]]of[[-7.6,.1,-4.6,1.5,0],[7.3,-.1,-6.3,1.7,2],[-3,.05,-9,1.3,4],[7.7,-.25,2.1,1.2,1],[-6.9,-.5,3.6,1.1,3.3]].entries()){let Ae=je*ce[2];_l(J,ao(Se?D.small.clone(!0):D.small,.8,!1),Ae,Z(_e,Te,Ue),we);let ft=pt(e,le,Ae*1.1,.11);ft.position.set(_e,Te+Ae*.62,Ue),J.add(ft)}return D.ground&&(D.ground.colorSpace=Qe,D.ground.wrapS=D.ground.wrapT=bi,D.ground.anisotropy=8),n.add(J),U[O]={group:J,profiles:De.profiles,ground:D.ground}}function N(){let O=U[G];for(let D of d)D.visible=!O;for(let[D,{group:J}]of Object.entries(U))J.visible=D===G;h=O?.profiles??l,o.userData.growth.growth.value=O?.ground?1:0,O?.ground&&(o.userData.growth.growthAtlas.value=O.ground);for(let D of V)D.dye(O?G:"ember");w=O?oo[G].lamp??null:null;for(let{lantern:D,aura:J,hue:le}of $)D.color.set(w??le),J.material.color.set(w??le)}function I(O){let D=oo[O]??oo.ember;n.background.set(D.back),n.fog.color.set(D.fog[0]),n.fog.density=D.fog[1],hi.skyLow.value.setHex(D.sky[0],Zt),hi.skyTop.value.setHex(D.sky[1],Zt),hi.mist.value.setHex(D.mist,Zt),hi.gain.value=D.gain,S0.value.setHex(D.water,Zt),P.color.set(D.ambient[0]),P.groundColor.set(D.ambient[1]),P.intensity=D.ambient[2],B.color.set(D.sun[0]),B.intensity=D.sun[1],j.color.set(D.rim[0]),j.intensity=D.rim[1],H.color.set(D.gate[0]),b.aperture.uniforms.deep.value.setHex(D.gate[1],Zt),b.aperture.uniforms.bright.value.setHex(D.gate[2],Zt),b.veil.material.color.set(D.gate[0]),b.light.color.set(D.gate[0]),C.hot.color.set(D.seam[0]),C.crust.emissive.set(D.seam[1]),C.bounce.color.set(D.seam[1]);for(let J of C.streaks)J.material.color.set(D.seam[1]);if(F.material.color.set(D.motes[0]),F.material.size=D.motes[2],k=D.motes[1],G=D.id,N(),Yf[D.id]&&!U[D.id]&&ny(D.id)?.then(J=>{!J?.bridge||!J.gate||!J.lantern||U[D.id]||(W(D.id,J),N())}),r[D.id]){hi.skyline.value=r[D.id];return}new Zi().load(D.horizon,J=>{J.colorSpace=Qe,J.anisotropy=4,r[D.id]=J,G===D.id&&(hi.skyline.value=J)})}let G="ember";return{heightAt:u,welded:L,setPlace:I,get place(){return G},update(O,D){if(F.visible=!D,!D){_.uniforms.time.value=O,S.uniforms.time.value=O,i.value=O,x.material.opacity=.36+Math.sin(O*1.6)*.056;for(let J of V)J(O);z.forEach((J,le)=>{let ce=O*(.043+dt(le,2)*.24),be=(J.y+ce*.56*Math.abs(k))%5.1;R.attributes.position.setXYZ(le,J.x+Math.sin(ce+le)*.59,k<0?5.1-be:be,J.z+Math.cos(ce*.32)*1.07)}),R.attributes.position.needsUpdate=!0;for(let{lantern:J,aura:le,flame:ce,seed:be,cold:De}of $){ce&&(ce.value=O+be);let Se=Math.sin(O*7.7+be)*1.8+Math.cos(O*10.2+be)*.86;J.intensity=w?15+Math.sin(O*1.3+be)*2.4:De?12:23+Se,le.material.opacity=w?.34+Math.sin(O*1.3+be)*.05:De?.29:.26+Se*.026}}}}}var A0=null,Mp,fy=new Promise(n=>{Mp=n});setTimeout(()=>Mp(),15e3);var yt=document.getElementById("arenaStage"),Or=document.getElementById("arenaCanvas"),Qf=document.getElementById("boardStatus"),H0=document.querySelector(".player-panel"),yo=document.getElementById("orbitCamera"),wp=document.getElementById("cameraAngle"),{cards:ri,factions:Eh}=window.Animyth,{t:ga,move:fp,card:py}=window.AnimythLocale,me=matchMedia("(prefers-reduced-motion: reduce)"),Oi=Wf,Gn=n=>Qt[n]?.hue??Eh[ri[n].faction].color,et=n=>Et.clamp(n,0,1),Ee=n=>Et.smootherstep(et(n),0,1),cn=()=>performance.now()/1e3,Ih=1.25,po=cn(),pp=po,Rl=0,Sp=0,W0=1,mp=!1;function mo(){if(mp)return po;let n=cn();return n>=Rl&&(po+=(n-pp)*Ih*(n<Sp?W0:1)),pp=n,po}function E0(n){me.matches||(Rl=Math.max(Rl,cn()+n))}function co(n,e=.3){me.matches||(Sp=cn()+n,W0=e)}var br=eo||(navigator.deviceMemory??8)<=4||(navigator.hardwareConcurrency??8)<=4,bh=0,$f=0,qt=n=>br?Math.ceil(n*.5):n,ho=0,uo=0,R0=cn(),os=0;function gt(n,e=n*.6){me.matches||(ho=Math.min(1,ho+n),uo=Math.min(1,uo+e))}var Lh=mo(),j0={reveal:580,awaken:820,call:2300,clash:820,score:510},my={guard:"#ffd76a",twin:"#ff9a4d",restore:"#7dffa8",gale:"#9fd8ff",crest:"#5fe6e0"},gy={reveal:1850,awaken:1480,call:2300,clash:1340,score:510},q0=!1,X0=[["ombi","tuffel"],["skifer","mossum"]],K0=n=>n&&X0.find(e=>e.every(t=>n.ids.includes(t)));function Y0(n){let e=0,t=n.events.filter(i=>i.type==="play"&&Object.hasOwn(pn,i.id)&&Oi(i.id));return t.map(i=>{let r=e;return e+=t.length>2?1.15:pn[i.id].seconds-.15,{event:i,offset:r}})}var ep=[{yaw:.88,label:"sideAngle"},{yaw:2.08,label:"rearAngle"},{yaw:3.47,label:"backAngle"},{yaw:4.96,label:"otherAngle"}],tp=new Map,np=new Map,ip=new Map,tn=new Map,_h=[],Le=new Ua,Tp=r0(Le),nn=new Kt(42,1,.12,100),Tl=new ja(16770758,0,12,.62,.75,2),Al=new ja(12175583,0,12,.73,.77,2),El=new xi(16771535,0);Le.add(Tl,Tl.target,Al,Al.target,El,El.target);var lo=Z(0,0,0),$i=Z(0,0,0),In=x0(),J0=y0(),by=new Ut({map:J0,transparent:!0,opacity:.73,depthWrite:!1}),vy=new Mt({color:8743245,metalness:.69,roughness:.48}),C0=new Mt({color:2959400,metalness:.2,roughness:.78}),xy=Di(so(.68,.095,6),.076,.035),yy=Di([[-.21,-.19],[.15,-.21],[.23,-.09],[.19,.18],[-.16,.19],[-.24,.11]],.71,.052),Z0=new Ga(.1,0),_y=new Mt({color:6583937,roughness:.88,metalness:.16}),My=new ll(.69,1,80),cs=new Pr({size:.1,map:In,transparent:!0,depthWrite:!1,blending:Rn,toneMapped:!1}),St,fo,kt,Q0,gp=[],P0,er,ni,ln=1,ii=1,$0=1,e1=Nn.yaw,rp=0,ei=e1,ap=Nn.lookDepth,qn=0,zn=null;var Mh=0,wh=0,Ie=Lh,_o=!1,Fr=-1,Dh=0,Mo=0,go=null;function t1(n){return n?.events.some(e=>e.id&&Oi(e.id)||e.ids?.some(Oi))??!1}function bp(n){if(me.matches)return 80;let e=Ap(n).reduce((t,i)=>t+(i.fallen.some(Boolean)?620:0)+i.damage.filter(Boolean).length*150,0);return wy(n)/Ih+e+(n.name==="clash"?n.events.length*60:0)}function wy(n){let e=Ap(n);if(e.length)return(e.reduce((t,i)=>t+Ep(i).length,0)+.55*di)*1e3;if(n.name==="reveal"){let t=Y0(n).at(-1);if(t)return(t.offset+pn[t.event.id].seconds+.23)*1e3}return(t1(n)?gy:j0)[n.name]}function Ap(n){if(n.name!=="clash")return[];function e(t){let i=X0.indexOf(K0(t));return i>=0?i:t.lane===Mo?2:3}return n.events.filter(t=>t.ids.every(Oi)&&t.damage.some(Boolean)).sort((t,i)=>e(t)-e(i))}function Ao(){return!zn||Ie>=zn.until||me.matches?null:zn.duels.findLast(n=>Ie>=n.start)}function n1(n){let e="clash-"+(K0(n)??n.ids).join("-");yt.dataset.shot!==e&&(yt.dataset.shot=e,ss(n.ids.filter(Oi).map(t=>fp(t,"strike")).join(" \xB7 ")))}function Cl(n,e){return[...tn.values()].find(t=>t.side===n&&t.lane===e&&t.row===0)}function wo(){let e=[Cl(0,Mo),...tn.values()];for(let t of e){if(!t?.rig||t.side!==0||t.row!==0)continue;let i=Cl(1,t.lane);if(i?.rig)return[t,i]}return null}function Sy(n){n!==Mo&&(Mo=n,Ll())}function Ll(){Fr=-1,Dh=0,go=null,yt.removeAttribute("data-orbit"),yo.setAttribute("aria-pressed","false"),wp.textContent=""}yo.addEventListener("click",()=>{if(!wo())return;if(Fr+=1,Fr>=ep.length){Ll();return}yt.dataset.orbit=String(Fr+1),Dh=ep[Fr].yaw,yo.setAttribute("aria-pressed","true");let n=new Intl.ListFormat(document.documentElement.lang).format(wo().map(e=>ri[e.id].name));wp.textContent=ga(ep[Fr].label)+" \xB7 "+n});yt.addEventListener("pointerdown",n=>{Fr<0||n.button!==0||n.target.closest("button")||(go={pointer:n.pointerId,x:n.clientX},yt.setPointerCapture(n.pointerId))});yt.addEventListener("pointermove",n=>{if(go?.pointer!==n.pointerId)return;let e=n.clientX-go.x;e!==0&&(Dh-=e*.014,go.x=n.clientX,wp.textContent=ga("freeAngle"))});yt.addEventListener("lostpointercapture",()=>{go=null});function ss(n){document.getElementById("cinemaLabel").textContent=n,yt.classList.toggle("cinematic",!!n)}function Ty(n){if(!St||_o||!t1(n)||n.name==="score")return!1;let e=n.events.filter(t=>!Oi(t.id)&&!t.ids?.some(Oi));return window.Animyth.soundscape?.play({name:n.name,events:e}),!0}function I0(n){return new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src="assets/"+n})}function Ay(n){if(np.has(n))return np.get(n);let e=ri[n],t=document.createElement("canvas");t.width=528,t.height=792;let i=t.getContext("2d");i.scale(1.5,1.5),i.fillStyle="#171616",i.fillRect(0,0,352,528);let r=new En(t);r.colorSpace=Qe,r.anisotropy=4,np.set(n,r);let a=Eh[e.faction].color,s=I0(e.faction==="ember"?"duel-frame-ombi.webp":"duel-frame-tuffel.webp");return Promise.all([s,I0(e.art)]).then(([o,l])=>{o?i.drawImage(o,0,0,352,528):(i.fillStyle="#332d28",i.fillRect(5,5,342,518),i.strokeStyle=a,i.lineWidth=2.8,i.strokeRect(10,10,332,508),i.strokeStyle="#171614",i.strokeRect(17,17,318,493)),i.save();let c=[23,78,306,293];if(i.beginPath(),i.moveTo(40,78),i.lineTo(312,78),i.lineTo(329,94),i.lineTo(329,350),i.lineTo(312,367),i.lineTo(40,367),i.lineTo(23,350),i.lineTo(23,96),i.closePath(),i.clip(),l){let{x:f,y:p,zoom:v}=e.portrait,m=c[2]/c[3],g=Math.min(l.width,l.height*m)/v,b=g/m;i.drawImage(l,(l.width-g)*f,(l.height-b)*p,g,b,...c)}let h=i.createLinearGradient(0,76,0,373);h.addColorStop(0,"#1a131145"),h.addColorStop(.21,"#06050400"),h.addColorStop(.82,"#06050400"),h.addColorStop(1,"#0e0a09b8"),i.fillStyle=h,i.fillRect(...c),i.restore();let u=(f,p,v,m,g)=>{i.beginPath(),i.moveTo(f+g,p),i.lineTo(f+v-g,p),i.lineTo(f+v,p+g),i.lineTo(f+v,p+m-g),i.lineTo(f+v-g,p+m),i.lineTo(f+g,p+m),i.lineTo(f,p+m-g),i.lineTo(f,p+g),i.closePath(),i.fillStyle="#241e1b",i.strokeStyle="#a38063",i.lineWidth=1.7,i.fill(),i.stroke()};u(26,21,49,48,8),u(271,412,49,68,8),i.fillStyle="#f3e5d0",i.font="bold 41px Georgia",i.textAlign="center",i.fillText(e.cost,50,59),i.fillText(e.power,296,461),i.textAlign="left",i.font="bold 34px Georgia",i.fillText(e.name.toUpperCase(),85,57,222),i.fillStyle=a,i.font="bold 13px system-ui",i.fillText(Eh[e.faction].name.toUpperCase(),41,410),i.fillStyle="#f3e5d0",i.font="bold 24px Georgia";let d=py(n).ability;if(i.fillText((d?.name??ga("baseCard")).toLocaleUpperCase(document.documentElement.lang),40,441,221),d){i.font="14px Georgia";let f=d.text.split(" "),p="",v=461;for(let m of f)i.measureText(p+" "+m).width>220&&(i.fillText(p,40,v),p="",v+=16),p=p?p+" "+m:m;p&&v<514&&i.fillText(p,40,v)}r.needsUpdate=!0}),r}var Ey=new Jt(1.37,2.06),Ry=new or(1.38,2.08,.12),Cy=new or(1.405,2.102,.045);function Py(n,e,t){let i={value:0},r={value:0};return n.onBeforeCompile=a=>{a.uniforms.gateOpening=i,a.uniforms.gateFlow=r,a.uniforms.gateColor={value:new pe(e)},a.uniforms.gatePattern={value:t},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec2 gateUV;`).replace("#include <uv_vertex>",`#include <uv_vertex>
gateUV = uv;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 gateUV;
uniform float gateOpening;
uniform float gateFlow;
uniform vec3 gateColor;
uniform int gatePattern;`).replace("#include <map_fragment>",`#include <map_fragment>
vec2 well = (gateUV - vec2(.50,.579)) / vec2(.42,.266);
float shape = length(well / vec2(1.0,1.19));
float windowMask = (1.0-smoothstep(.88,1.0,abs(well.x))) * (1.0-smoothstep(.87,1.0,abs(well.y)));
float time = gateFlow;
float rip = abs(well.x + .028 * sin(well.y*17.0 + time*18.0) + .018 * sin(well.y*31.0 - time*11.0));
float radius = gateOpening * .89;
float voidMask = (1.0-smoothstep(radius*.75,radius+.06,shape)) * windowMask * smoothstep(.10,.43,gateOpening);
float seam = exp(-24.0*rip) * exp(-pow(abs(well.y)*1.2,4.0)) * (1.0-smoothstep(.24,.69,gateOpening));
float edge = exp(-22.0*abs(shape-radius+.022*sin(atan(well.y,well.x)*8.0-time*8.0))) * smoothstep(.16,.42,gateOpening);
float filament = .5+.5*sin(shape*52.0-time*13.0 + atan(well.y,well.x)*4.0);
if (gatePattern == 1) {
  vec2 stone = well + vec2(.036*sin(well.y*22.0),.026*sin(well.x*19.0));
  float fracture = min(abs(stone.x+.39*stone.y),min(abs(stone.y-.19-.80*stone.x),abs(stone.y+.32+.41*stone.x)));
  float edges = exp(-48.0*fracture);
  seam = max(seam*.37, edges * smoothstep(.10,.31,gateOpening));
  filament = max(edges*.82, filament*.36);
}
if (gatePattern == 2) {
  vec2 stem = well;
  float branches = abs(stem.x + .26*sin(stem.y*3.4+time*2.7)) - .19 - .10*sin(stem.y*13.5);
  float exposed = smoothstep(-1.0, -.26 + gateOpening, -stem.y);
  float vein = exp(-32.0*abs(branches))*exposed;
  seam = max(seam*.29,vein*.86);
  filament = max(filament*.42,vein);
}
float ray = atan(well.y,well.x);
if (gatePattern == 3) {
  float cinder = .5+.5*sin(well.y*32.0+time*19.0+4.0*sin(well.x*7.0));
  seam = max(seam*.38,pow(cinder,13.0)*exp(-9.0*abs(well.x))*.89);
  filament = max(filament*.42,pow(cinder,10.0));
}
if (gatePattern == 4) {
  float surf = abs(well.y + .27*sin(well.x*4.6-time*6.0) + .24*cos(well.x*3.3+time*5.2));
  seam = max(seam*.16,exp(-22.0*surf)*.83);
  filament = .5+.5*sin(well.y*38.0+sin(well.x*7.0+time*9.0)*3.2);
}
if (gatePattern == 5) {
  float shard = abs(abs(well.x)-.27-.13*sin(well.y*9.0+time*2.7));
  seam = max(seam*.18,exp(-36.0*shard));
  filament = max(filament*.37,pow(.5+.5*sin(ray*4.0+shape*29.0-time*8.0),11.0));
}
if (gatePattern == 6) {
  float swell = abs(sin(log(max(.10,shape))*6.2 + ray*1.9 - time*12.0));
  seam *= .13;
  filament = 1.0-smoothstep(.03,.24,swell);
  edge += exp(-42.0*abs(shape-radius*.66))*.45;
}
if (gatePattern == 7) {
  float starlight = pow(max(0.0,cos(ray*5.0+time*.55)),13.0)*smoothstep(.17,.48,gateOpening);
  seam = max(seam*.2,starlight*.97*(1.0-smoothstep(.48,1.10,shape)));
  filament = max(filament*.21,starlight);
}
if (gatePattern == 8) {
  float wood = abs(well.x + .21*sin(well.y*3.15 + time*.7) + .028*sin(well.y*23.0));
  float root = exp(-37.0*abs(wood - .32 * (1.0-smoothstep(-.35,.5,well.y))));
  seam = max(seam*.08,root*.94);
  filament = root;
}
if (gatePattern == 9) {
  float crossing = min(abs(well.x-well.y*.78+.11*sin(well.y*13.0+time*4.2)),
    abs(well.x+well.y*.61+.09*cos(well.y*15.0-time*5.1)));
  seam = max(seam*.19,exp(-34.0*crossing)*.94);
  filament = max(filament*.27,pow(.5+.5*sin(ray*5.0+shape*13.0-time*8.0),15.0));
}
if (gatePattern == 10) {
  float crown = abs(well.y - .16 - .44*abs(well.x) + .08*sin(well.x*28.0+time*19.0));
  float crack = exp(-28.0*crown);
  seam = max(seam*.45,crack);
  filament = max(pow(.5+.5*sin(well.y*38.0+well.x*12.0-time*21.0),11.0)*.71,crack*.82);
}
vec3 depth = gateColor*(.058+pow(filament,8.0)*.20)+vec3(.014,.019,.027);
diffuseColor.rgb = mix(diffuseColor.rgb,depth,voidMask*.94);
diffuseColor.rgb += (gateColor*(seam*1.6+edge*.69) + vec3(1.,.79,.52)*seam*.38) * windowMask * gateOpening;`)},n.customProgramCacheKey=()=>"animyth-solid-card-threshold",{opening:i,flow:r}}function Iy(n){let e=new Ve;Le.add(e);let t=$e(e,vy,Cy,0,1.076,.023),i=$e(e,C0,Ry,0,1.072,-.02),r=new Ut({map:Ay(n),toneMapped:!1,transparent:!0}),a=pn[n]?Py(r,Gn(n),pn[n].pattern):null,s=$e(e,r,Ey,0,1.075,.061,!1);s.receiveShadow=!1;let o=$e(e,C0,xy,0,.033,.02),l=pt(In,Gn(n),1.82,.14);return l.position.set(0,1.08,.111),l.scale.y=2.34,e.add(l),{group:e,front:s,glowFace:l,rear:i,trim:t,base:o,gate:a}}function Ly(n,e){let t=e+"-"+n;if(!tp.has(t)){let i=vl(n);Le.add(i.root),tp.set(t,i)}return tp.get(t)}function bo(n,e,t){let i=gh(n,e,t);return i.y=kt.heightAt(i.x,i.z)+.018,i}function i1(n,e){let t=bo(0,n,e);return e===0&&(t.x+=[-.02,.23,-.26][n],t.z-=[.79,.52,.79][n],t.y=kt.heightAt(t.x,t.z)+.018),t.add(Z(0,.064,0))}function Dy(n,e){let t=Iy(n),i=Oi(n)?Ly(n,e):null,r=new Ne(new Jt(1.66,1.38),by.clone());return r.rotation.x=-Math.PI/2,Le.add(r),{id:n,side:e,card:t,rig:i,contact:r,wanted:Z(0,0,0),home:Z(0,0,0),current:Z(0,0,0),unit:null,motion:null,hit:null}}function L0(n){n.card.group.removeFromParent(),n.card.front.material.dispose(),n.card.glowFace.material.dispose(),n.contact.removeFromParent(),n.contact.geometry.dispose(),n.contact.material.dispose(),n.rig&&(n.rig.root.visible=!1),n.rig?.threshold&&(n.rig.threshold.constant=1e3)}function Ye(n){_h.push({start:Ie,...n})}function ye(n,e,t=1.4,i=.75){let r={hue:{value:new pe(e)},opacity:{value:.67},age:{value:0}},a=new ht({uniforms:r,transparent:!0,depthWrite:!1,blending:Rn,side:jn,vertexShader:`
      varying vec2 floorUV;
      void main() {
        floorUV = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
      }
    `,fragmentShader:`
      uniform vec3 hue;
      uniform float opacity;
      uniform float age;
      varying vec2 floorUV;
      void main() {
        float radius = length(floorUV);
        float angle = atan(floorUV.y, floorUV.x);
        float filament = .884 + sin(11.0*angle+age*.9)*.020 + cos(angle*27.0-age*1.1)*.008;
        float core = exp(-65.0 * abs(radius-filament));
        float glow = exp(-16.0 * abs(radius-filament))*.26;
        float edge = smoothstep(.69,.78,radius)*(1.0-smoothstep(.945,1.0,radius));
        float uneven = .51+.29*sin(angle*7.0-age*3.0)+.20*cos(angle*15.0+age*5.0);
        gl_FragColor = vec4(hue,opacity * (core+glow) * edge * uneven);
      }
    `}),s=$e(Le,a,My,n.x,Math.max(.055,n.y+.041),n.z,!1);s.receiveShadow=!1,s.rotation.x=-Math.PI/2,Ye({duration:i,render(o){s.scale.setScalar(.095+(1-(1-o)**2.4)*t),r.opacity.value=.89*(1-o)**1.2,r.age.value=o},clear(){s.removeFromParent(),a.dispose()}})}function wt(n){if(me.matches)return;let e=_y.clone();e.transparent=!0;let t=Array.from({length:9},(i,r)=>{let a=r*2.39,s=.68+Math.random()*.83,o=$e(Le,e,Z0,n.x,.08,n.z,!1);return o.scale.setScalar(.38+Math.random()*.62),{object:o,x:Math.cos(a)*s,z:Math.sin(a)*s,apex:.24+Math.random()*.53}});Ye({duration:.76,render(i){for(let{object:r,x:a,z:s,apex:o}of t)r.position.set(n.x+a*i,.075+Math.max(0,4*i*(.86-i)*o),n.z+s*i),r.rotation.set(i*8+a,i*5+s,i*9);e.opacity=Math.min(1,(1-i)*4)},clear(){for(let{object:i}of t)i.removeFromParent();e.dispose()}})}var Uy=[0,1].map(()=>{let n=new Qn(16777215,0,4.2,1.7);return Le.add(n),n});function ky(n,e,t){let i=pt(In,16777215,.5,.95),r=pt(In,t,1.1,.6),a=n.wanted.clone().add(Z(0,1.7,n.side?-1.6:1.6)),s=e.clone().lerp(a,.5).add(Z(0,1.5,0));Le.add(i,r);let o=0;Ye({duration:1.05*di,render(l){let c=Ee(l),h=e.clone().lerp(s,c),u=s.clone().lerp(a,c);i.position.copy(h.lerp(u,c)),r.position.copy(i.position);let d=Math.sin(et(l/.2)*Math.PI/2)*(1-Ee((l-.82)/.18));i.scale.setScalar(.5*d),r.scale.setScalar(1.25*d),i.material.opacity=.95*d,r.material.opacity=.55*d,l-o>.07&&l<.9&&(o=l,Fe(i.position.clone(),t,3,.55,{spread:.12,rise:.1,gravity:.5,size:.07}))},clear(){i.removeFromParent(),r.removeFromParent(),i.material.dispose(),r.material.dispose(),ut(a,t,.8,.3)}})}function Kn(n,e,t,i){let r=pt(In,e,t,.83);r.position.copy(n),Le.add(r);let a=Uy.reduce((s,o)=>o.intensity<s.intensity?o:s);a.color.set(e),a.position.copy(n),Ye({duration:i,render(s){r.scale.setScalar(t*(.36+.64*s)),r.material.opacity=.74*(1-s)**2,a.intensity=14*(1-s)**2},clear(){r.removeFromParent(),a.intensity=0,r.material.dispose()}})}function wn(n,e,t,i,r){if(me.matches)return;let a=Array.from({length:t},()=>Z((Math.random()-.5)*i*1.65,.27+Math.random()*i,(Math.random()-.5)*i*1.48)),s=new lt(new Float32Array(t*3),3),o=new Be().setAttribute("position",s),l=cs.clone();l.color.set(e);let c=new Wn(o,l);c.frustumCulled=!1,Le.add(c),Ye({duration:r,render(h){a.forEach((u,d)=>s.setXYZ(d,n.x+u.x*h,Math.max(.06,n.y+u.y*h-1.6*h*h),n.z+u.z*h)),s.needsUpdate=!0,l.opacity=.94*(1-h)**.8},clear(){c.removeFromParent(),o.dispose(),l.dispose()}})}var Uh=new Ii;Uh.moveTo(-.056,0);Uh.quadraticCurveTo(-.03,.04,.066,.015);Uh.quadraticCurveTo(.019,-.044,-.056,0);var Ny=new Va(Uh,5),Oy=new Ut({color:16777215,side:jn});function on(n,e,t=!1){if(me.matches)return;let i=18,r=new Ci(Ny,Oy,i),a=(t?[16770723,15244097,15318873,16767865]:[10602845,12627274,5733689,12046716]).map(l=>new pe(l)),s=Array.from({length:i},(l,c)=>(r.setColorAt(c,a[c%a.length]),Et.randFloat(.38,1.1))),o=new vt;r.frustumCulled=!1,Le.add(r),Ye({duration:.83,render(l){for(let c=0;c<i;c++){let h=c*2.39996+l*1.6,u=(1-Math.pow(1-l,2))*s[c]*e;o.position.copy(n).add(Z(Math.cos(h)*u,Math.sin(l*Math.PI)*s[c]*.52-l*.43,Math.sin(h)*u)),o.rotation.set(h+l*4,c+l*8,h-l*3),o.scale.setScalar((.8+s[c]*.53)*(1-Ee((l-.64)/.36))),o.updateMatrix(),r.setMatrixAt(c,o.matrix)}r.instanceMatrix.needsUpdate=!0},clear(){r.removeFromParent(),r.dispose()}})}function Wt(n,e,t,i,r,a,s=0){if(me.matches)return;let o=n.clone().lerp(e,.49).add(Z(s,i,0)),l=new na(n,o,e),c=new ht({uniforms:{ink:{value:new pe(t)},travel:{value:0}},transparent:!0,depthWrite:!1,blending:Rn,toneMapped:!1,vertexShader:`
      varying vec2 fiber;
      void main() {
        fiber = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
      }
    `,fragmentShader:`
      uniform vec3 ink;
      uniform float travel;
      varying vec2 fiber;
      void main() {
        float head = min(1.07,travel*2.05);
        float tail = smoothstep(head-.61,head-.19,fiber.x);
        float run = 1.0-smoothstep(head-.07,head+.11,fiber.x);
        float band = .51+.49*sin(fiber.y*18.85+fiber.x*23.0);
        gl_FragColor = vec4(ink*(.76+band*.66),tail*run*(1.0-travel)*(.27+band*.68));
      }
    `}),h=new Ne(new ci(l,24,r,7,!1),c);Le.add(h),Ye({duration:a,render(u){c.uniforms.travel.value=u},clear(){h.removeFromParent(),h.geometry.dispose(),c.dispose()}})}function Fy(n,e,t,i){let{motion:r,accent:a,echo:s}=pn[n.id],o=c=>e.clone().addScaledVector(t,c),l=c=>e.clone().addScaledVector(i,c);switch(r){case"hop":wn(e,a,37,1.13,.61),Wt(o(-.35),l(.77),s,.65,.025,.62);break;case"swim":Wt(o(-.66),l(1.06),a,.16,.054,.77,-.32),Wt(o(.72),l(.84),s,-.2,.039,.86,.27);break;case"unfurl":Wt(o(-.58),o(.59),s,.75,.052,.74,.36),wn(e,a,18,.64,.9);break;case"roll":Wt(o(-.61),o(.66),a,-.56,.079,.81,.21),ye(n.home,s,1.17,.73);break;case"glide":Wt(o(-.86),l(.88),a,.49,.032,.87),Wt(o(.84),l(.88),s,.49,.032,.86),wn(e,a,42,1.03,.82);break;case"root":Wt(n.home.clone(),e,s,.32,.034,.79,-.56),Wt(l(.37).setY(n.home.y+.045),e,a,.19,.027,.91,.41),on(e,.72);break;case"veil":Wt(o(-.82),o(.75),s,.28,.039,.82,.39),Wt(l(.53),o(-.57),a,-.34,.027,.71,-.25);break;case"stomp":Wt(o(-.98),o(.91),a,.92,.075,.68),wn(e,s,48,1.53,.81),wt(n.home);break}}function va(n,e,t){if(me.matches)return;let i=new na(n,n.clone().lerp(e,.5).add(Z(0,.6,0)),e),r=new Be().setFromPoints(i.getPoints(25)),a=new Cr({color:t,transparent:!0,opacity:1,depthWrite:!1,blending:Rn}),s=new ta(r,a),o=pt(In,t,.45,.91);Le.add(s,o),Ye({duration:.54,render(l){let c=et(l*1.7),h=Math.max(1,Math.floor(c*25));r.setDrawRange(Math.max(0,h-7),Math.min(7,h)+1),i.getPoint(c,o.position),a.opacity=Math.min(1,(1-l)*2.1),o.material.opacity=a.opacity},clear(){s.removeFromParent(),o.removeFromParent(),r.dispose(),a.dispose(),o.material.dispose()}})}function vo(n,e,t=.82){if(me.matches)return;let i=new Ve,r=new Mt({color:4543325,emissive:5403276,emissiveIntensity:.12,transparent:!0,depthWrite:!1,roughness:.72});i.position.copy(n).add(Z(0,0,e?.51:-.51)),Le.add(i);for(let a=-2;a<=2;a++){let s=$e(i,r,yy,a*.34,0,Math.abs(a)*.068,!1);s.rotation.y=a*.22,s.scale.set(1,.62+Math.cos(a*.81)*.3,.85+(a+2)*.057)}Ye({duration:t,render(a){i.scale.y=Math.max(.02,Ee(a*3.8)),r.opacity=.91*Math.min(1,(1-a)*2.15)},clear(){i.removeFromParent(),r.dispose()}})}function Ft(n,e){window.Animyth.soundscape?.duelCue?.(n,e)}var Rh=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.translate(64,64);for(let i=0;i<10;i++){let r=i%2===0,a=r?62:36,s=r?5.5:4;e.rotate(Math.PI/5+i%3*.07);let o=e.createLinearGradient(0,0,a,0);o.addColorStop(0,"#fff"),o.addColorStop(.35,"#ffffffb0"),o.addColorStop(1,"#fff0"),e.fillStyle=o,e.beginPath(),e.moveTo(0,-s),e.lineTo(a,0),e.lineTo(0,s),e.closePath(),e.fill()}let t=e.createRadialGradient(0,0,0,0,0,26);return t.addColorStop(0,"#fff"),t.addColorStop(.5,"#ffffffd0"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.beginPath(),e.arc(0,0,26,0,Math.PI*2),e.fill(),new En(n)})();function ut(n,e,t,i){let r=pt(Rh,e,t,1),a=pt(Rh,16777215,t*.5,1);r.material.rotation=Math.random()*Math.PI,a.material.rotation=r.material.rotation+.4;for(let s of[r,a])s.position.copy(n),s.renderOrder=6,Le.add(s);Ye({duration:i,render(s){let o=1-(1-s)**4;r.scale.setScalar(t*(.22+.78*o)),a.scale.setScalar(t*.5*(.3+.7*o)*(1-s*.5)),r.material.opacity=(1-s)**1.6,a.material.opacity=(1-s)**3},clear(){for(let s of[r,a])s.removeFromParent(),s.material.dispose()}})}function Ot(n,e,t,i,r,a=.35){if(me.matches)return;t=qt(t);let s=Array.from({length:t},()=>{let u=Math.random()*Math.PI*2,d=(Math.random()-.5+a)*1.3;return Z(Math.cos(u)*Math.cos(d),Math.sin(d),Math.sin(u)*Math.cos(d)).multiplyScalar(i*(.55+Math.random()*.6))}),o=new lt(new Float32Array(t*6),3),l=new Be().setAttribute("position",o),c=new Cr({color:e,transparent:!0,depthWrite:!1,blending:Rn,toneMapped:!1}),h=new Fa(l,c);h.frustumCulled=!1,Le.add(h),Ye({duration:r,render(u){let d=1-(1-u)**3,f=1-(1-Math.max(0,u-.22))**3;s.forEach((p,v)=>{o.setXYZ(v*2,n.x+p.x*f,n.y+p.y*f,n.z+p.z*f),o.setXYZ(v*2+1,n.x+p.x*d,n.y+p.y*d,n.z+p.z*d)}),o.needsUpdate=!0,c.opacity=(1-u)**1.3},clear(){h.removeFromParent(),l.dispose(),c.dispose()}})}function Fe(n,e,t,i,{spread:r=.6,rise:a=1,gravity:s=3,size:o=.1}={}){if(me.matches)return;t=qt(t);let l=Array.from({length:t},()=>Z((Math.random()-.5)*r*2,a*(.4+Math.random()*.6),(Math.random()-.5)*r*2)),c=l.map(()=>Math.random()*6.28),h=new lt(new Float32Array(t*3),3),u=new Be().setAttribute("position",h),d=cs.clone();d.color.set(e),d.size=o;let f=new Wn(u,d);f.frustumCulled=!1,Le.add(f),Ye({duration:i,render(p){let v=p*i;l.forEach((m,g)=>h.setXYZ(g,n.x+m.x*v+Math.sin(c[g]+v*5)*.03,Math.max(.06,n.y+m.y*v-.5*s*v*v),n.z+m.z*v+Math.cos(c[g]+v*4)*.03)),h.needsUpdate=!0,d.opacity=Math.min(1,p*12)*(1-p)**1.1},clear(){f.removeFromParent(),u.dispose(),d.dispose()}})}function Vt(n,e,t,i,r=.7){if(me.matches||br)return;let a=Array.from({length:t},(s,o)=>{let l=pt(In,e,.5,0),c=o/t*Math.PI*2+Math.random();return Le.add(l),{sprite:l,drift:Z(Math.cos(c)*r,.35+Math.random()*.5,Math.sin(c)*r),size:.45+Math.random()*.4}});Ye({duration:i,render(s){let o=1-(1-s)**2;for(let{sprite:l,drift:c,size:h}of a)l.position.copy(n).addScaledVector(c,o),l.scale.setScalar(h*(.5+o)),l.material.opacity=.5*Math.sin(Math.min(1,s*5)*Math.PI/2)*(1-s)},clear(){for(let{sprite:s}of a)s.removeFromParent(),s.material.dispose()}})}function dn(n,e,t){if(me.matches)return;let i=pt(In,e,1,0),r=pt(In,16777215,1,0);for(let a of[i,r])Le.add(a);Ye({duration:t,render(a){let s=1-(1-Math.min(1,a*3.2))**3,o=(1-a)**1.4;i.scale.set(1.1-.5*a,5.6*s,1),r.scale.set(.34-.2*a,5.2*s,1),i.position.copy(n).add(Z(0,2.5*s,0)),r.position.copy(i.position),i.material.opacity=.62*o,r.material.opacity=.8*o},clear(){for(let a of[i,r])a.removeFromParent(),a.material.dispose()}})}var D0=new Jt(1,1);function Xn(n,e,t){let i=new Ne(D0,new Ut({map:J0,transparent:!0,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-2})),r=new Ne(D0,new Ut({map:In,color:e,transparent:!0,depthWrite:!1,opacity:0,blending:Rn,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3}));for(let a of[i,r])a.rotation.x=-Math.PI/2,a.rotation.z=Math.random()*6.28,a.position.set(n.x,kt.heightAt(n.x,n.z)+.03,n.z),Le.add(a);i.scale.setScalar(t*1.5),r.scale.setScalar(t*1.1),Ye({duration:7,render(a){i.material.opacity=.62*Math.min(1,a*40)*(1-Ee((a-.6)/.4)),r.material.opacity=.5*(1-et(a/.3))**2},clear(){for(let a of[i,r])a.removeFromParent(),a.material.dispose()}})}var Ch=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.translate(128,128),e.shadowColor="#fff",e.shadowBlur=16,e.fillStyle="#fff",e.beginPath(),e.arc(0,44,104,Math.PI*1.16,Math.PI*1.84),e.arc(0,70,118,Math.PI*1.79,Math.PI*1.21,!0),e.closePath(),e.fill();let t=new En(n);return t.colorSpace=Qe,t})(),vp=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.shadowColor="#fff",e.shadowBlur=14,e.strokeStyle="#fff",e.lineWidth=9,e.beginPath(),e.arc(128,128,96,0,Math.PI*2),e.stroke();let t=new En(n);return t.colorSpace=Qe,t})();function Ht(n,e,t,i,r=.26,a=.8){if(me.matches)return;let s=pt(Ch,e,t,1),o=pt(Ch,16777215,t*.84,1);for(let l of[s,o])l.position.copy(n),l.renderOrder=7,Le.add(l);Ye({duration:r,render(l){let c=1-(1-l)**3;s.scale.setScalar(t*(.55+.62*c)),o.scale.setScalar(t*.84*(.55+.55*c)),s.material.rotation=o.material.rotation=i+a*(c-.5),s.material.opacity=(1-l)**1.5,o.material.opacity=(1-l)**3},clear(){for(let l of[s,o])l.removeFromParent(),l.material.dispose()}})}function ze(n,e,t,i=.34){if(me.matches)return;let r=pt(vp,e,t,1),a=pt(vp,16777215,t,1);for(let s of[r,a])s.position.copy(n),s.renderOrder=7,Le.add(s);Ye({duration:i,render(s){let o=1-(1-s)**3;r.scale.setScalar(t*(.2+.8*o)),a.scale.setScalar(t*(.14+.7*o)),r.material.opacity=(1-s)**1.4,a.material.opacity=.8*(1-s)**3},clear(){for(let s of[r,a])s.removeFromParent(),s.material.dispose()}})}function Pn(n,e,t,i=.9){if(me.matches)return;let r=qt(22),a=Array.from({length:r},(u,d)=>{let f=d*2.4,p=(Math.random()-.3)*i;return Z(Math.cos(f)*i,p,Math.sin(f)*i)}),s=new lt(new Float32Array(r*3),3),o=new Be().setAttribute("position",s),l=cs.clone();l.color.set(e),l.size=.085;let c=new Wn(o,l);c.frustumCulled=!1;let h=pt(In,e,.3,0);Le.add(c,h),Ye({duration:t,render(u){a.forEach((d,f)=>{let p=1-((u*1.6+f/r)%1)**.7;s.setXYZ(f,n.x+d.x*p,n.y+d.y*p,n.z+d.z*p)}),s.needsUpdate=!0,l.opacity=Math.min(1,u*6)*(1-u**4),h.position.copy(n),h.scale.setScalar(.25+.75*u),h.material.opacity=.85*u*(1-u**6)},clear(){c.removeFromParent(),h.removeFromParent(),o.dispose(),l.dispose(),h.material.dispose()}})}var By=new Mt({color:9279654,roughness:.86,metalness:.12,flatShading:!0});function Ni(n,e,t,i,{arc:r=.5,bend:a=0,wobble:s=0,size:o=.5,delay:l=0,rock:c=!1,tail:h=18}={}){if(me.matches)return;let u=pt(In,t,o,0),d=pt(Rh,16777215,o*.75,0),f=Z(e.z-n.z,0,-(e.x-n.x)).normalize(),p=new lt(new Float32Array(h*3),3),v=new Be().setAttribute("position",p),m=cs.clone();m.color.set(t),m.size=o*.36,m.opacity=0;let g=new Wn(v,m);g.frustumCulled=!1;let b=c?new Ne(Z0,By):null;b&&(b.scale.setScalar(o*3.2),b.castShadow=!1),u.renderOrder=d.renderOrder=7,Le.add(u,d,g),b&&Le.add(b);let x=Ie+l,y=Z(),_=!1;Ye({start:x,duration:i,render(M){if(Ie<x)return;let S=M*M*(1.6-.6*M),C=Math.sin(S*Math.PI);if(y.copy(n).lerp(e,S),y.y+=C*r,y.addScaledVector(f,C*a+Math.sin(S*Math.PI*3)*s*(1-S)),!_){_=!0;for(let P=0;P<h;P++)p.setXYZ(P,y.x,y.y,y.z)}p.array.copyWithin(3,0,(h-1)*3),p.setXYZ(0,y.x,y.y,y.z),p.needsUpdate=!0,u.position.copy(y),d.position.copy(y),d.material.rotation+=.35,u.scale.setScalar(o*(1+.25*C)),d.scale.setScalar(o*.75*(.8+.4*C)),u.material.opacity=.95,d.material.opacity=c?.35:.9,m.opacity=.85,b&&(b.position.copy(y),b.rotation.set(M*9,M*7,M*5))},clear(){for(let M of[u,d,g,b])M?.removeFromParent();v.dispose(),m.dispose(),u.material.dispose(),d.material.dispose()}})}function xp(n,e,t,i,r){if(me.matches)return;let a=qt(70),s=Array.from({length:a},()=>({phase:Math.random(),side:(Math.random()-.5)*2,lift:(Math.random()-.5)*2})),o=Z(e.z-n.z,0,-(e.x-n.x)).normalize(),l=new lt(new Float32Array(a*3),3),c=new Be().setAttribute("position",l),h=cs.clone();h.color.set(t),h.size=.22;let u=new Wn(c,h);u.frustumCulled=!1,Le.add(u),Wt(n,e,i,.12,.12,r+.25,.12),Wt(n,e,t,.05,.08,r+.2,-.14),Wt(n,e,16777215,.08,.035,r+.15),ut(n,t,1.1,r+.2),Ye({duration:r+.25,render(d){let f=Math.min(1,d*(r+.25)/r);s.forEach((p,v)=>{let m=(d*2.4+p.phase)%1*f,g=.06+.34*m;l.setXYZ(v,n.x+(e.x-n.x)*m+o.x*p.side*g,n.y+(e.y-n.y)*m+p.lift*g*.7,n.z+(e.z-n.z)*m+o.z*p.side*g)}),l.needsUpdate=!0,h.opacity=Math.min(1,d*8)*(1-Ee((d-.8)/.2))},clear(){u.removeFromParent(),c.dispose(),h.dispose()}})}var r1=new ia(.15,1,5);r1.translate(0,.5,0);var U0={grove:[5061154,3103260],bastion:[8359065,1845814],ember:[3809304,12072972],tide:[10476786,2060179],lumen:[15983536,11041300],veil:[3811932,4860576]};function as(n,e,t=1.15){if(me.matches)return;let[i,r]=U0[e]??U0.bastion,a=new Mt({color:i,emissive:r,emissiveIntensity:.9,roughness:.7,flatShading:!0}),s=kt.heightAt(n.x,n.z),o=Array.from({length:6},(l,c)=>{let h=c*1.05+Math.random()*.5,u=c?.22+Math.random()*.36:0,d=new Ne(r1,a);return d.position.set(n.x+Math.cos(h)*u,s-.02,n.z+Math.sin(h)*u),d.rotation.set(Math.sin(h)*u*.9,h,-Math.cos(h)*u*.9),d.castShadow=!1,Le.add(d),{object:d,tall:c?.55+Math.random()*.5:1.25,wait:c*.035}});Ye({duration:t,render(l){let c=l*t;for(let{object:h,tall:u,wait:d}of o){let f=et((c-d)/.11),p=1+.22*Math.sin(f*Math.PI),v=Ee((l-.62)/.38);h.scale.set(1+.3*(1-f),Math.max(.001,u*f*p*(1-v)),1+.3*(1-f))}},clear(){for(let{object:l}of o)l.removeFromParent();a.dispose()}})}function yp(n,e,t,i,r){if(me.matches)return;let a=5,s=0;Ye({duration:i,render(o){for(;s<a&&o>=s/a;){let l=n.clone().lerp(e,(s+.5)/a);l.y=kt.heightAt(l.x,l.z)+.04,ye(l,t,.5+.08*s,.4),r==="grove"?on(l.clone().add(Z(0,.2,0)),.35):s%2===0&&wt(l),s+=1}},clear(){}})}var ve=(n,e)=>n.clone().add(Z(0,e,0)),rs=(n,e,t)=>n.clone().add(Z(Math.cos(t)*e,0,Math.sin(t)*e)),Rt=(n,e,t)=>n.clone().addScaledVector(e,t);function He(n,e){Ye({duration:Math.max(.001,n),render(){},clear:e})}var sp={};function ls(n){if(sp[n])return sp[n];let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.translate(128,128),t.strokeStyle=t.fillStyle="#fff",t.shadowColor="#fff",t.shadowBlur=9,t.lineCap=t.lineJoin="round";let i=(o,l)=>{t.lineWidth=l,t.beginPath(),t.arc(0,0,o,0,Math.PI*2),t.stroke()},r=(o,l,c,h,u=0)=>{t.lineWidth=h;for(let d=0;d<o;d++){let f=u+d/o*Math.PI*2;t.beginPath(),t.moveTo(Math.cos(f)*l,Math.sin(f)*l),t.lineTo(Math.cos(f)*c,Math.sin(f)*c),t.stroke()}},a=(o,l,c=0)=>{t.beginPath();for(let h=0;h<o;h++){let u=c+h/o*Math.PI*2;t[h?"lineTo":"moveTo"](Math.cos(u)*l,Math.sin(u)*l)}t.closePath()};switch(n){case"gear":t.lineCap="butt",i(72,16),r(12,78,108,21),r(4,24,66,10,.4),i(22,9);break;case"rune":i(112,5),i(88,3),r(24,92,108,3),t.lineWidth=4,a(3,84,-Math.PI/2),t.stroke(),a(3,84,Math.PI/2),t.stroke(),i(34,4);for(let o=0;o<6;o++)t.save(),t.rotate(o/6*Math.PI*2+.52),t.translate(0,-62),t.lineWidth=3.5,t.beginPath(),t.moveTo(-7,8),t.lineTo(0,-9),t.lineTo(7,8),t.moveTo(-4,1),t.lineTo(o%2?9:4,1),t.stroke(),t.restore();break;case"clock":i(110,7),i(96,2.5),r(12,78,92,7),r(60,86,92,2),t.lineWidth=8,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-70),t.stroke(),t.lineWidth=10,t.beginPath(),t.moveTo(0,0),t.lineTo(42,14),t.stroke(),t.beginPath(),t.arc(0,0,10,0,Math.PI*2),t.fill();break;case"keyhole":i(108,8),r(8,84,98,6,.39),t.beginPath(),t.arc(0,-24,30,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(-15,-6),t.lineTo(-29,62),t.lineTo(29,62),t.lineTo(15,-6),t.closePath(),t.fill();break;case"snow":r(6,0,108,7),i(18,5);for(let o=0;o<6;o++){t.save(),t.rotate(o/6*Math.PI*2),t.lineWidth=5;for(let[l,c]of[[48,24],[78,18]])t.beginPath(),t.moveTo(l+c*.7,-c),t.lineTo(l,0),t.lineTo(l+c*.7,c),t.stroke();t.restore()}break;case"sun":t.beginPath(),t.arc(0,0,44,0,Math.PI*2),t.fill(),i(60,5);for(let o=0;o<16;o++)t.save(),t.rotate(o/16*Math.PI*2),t.beginPath(),t.moveTo(70,-9),t.lineTo(o%2?98:122,0),t.lineTo(70,9),t.closePath(),t.fill(),t.restore();break;case"moon":t.beginPath(),t.arc(0,0,96,0,Math.PI*2),t.fill(),t.globalCompositeOperation="destination-out",t.shadowBlur=0,t.beginPath(),t.arc(40,-14,82,0,Math.PI*2),t.fill(),t.globalCompositeOperation="source-over",t.shadowBlur=9;for(let[o,l,c]of[[58,-52,9],[88,20,6],[40,56,7]]){t.beginPath();for(let h=0;h<8;h++){let u=h/8*Math.PI*2,d=h%2?c*.35:c;t[h?"lineTo":"moveTo"](o+Math.cos(u)*d,l+Math.sin(u)*d)}t.closePath(),t.fill()}break;case"eye":t.lineWidth=8,t.beginPath(),t.moveTo(-116,0),t.quadraticCurveTo(0,-98,116,0),t.quadraticCurveTo(0,98,-116,0),t.closePath(),t.stroke(),t.lineWidth=9,t.beginPath(),t.arc(0,0,40,0,Math.PI*2),t.stroke(),t.beginPath(),t.ellipse(0,0,10,33,0,0,Math.PI*2),t.fill(),r(7,64,84,4,Math.PI+.3);break;case"rose":for(let[o,l,c,h,u]of[[8,70,24,42,0],[6,40,20,30,.4],[5,16,13,19,.9]])for(let d=0;d<o;d++)t.save(),t.rotate(u+d/o*Math.PI*2),t.lineWidth=5,t.beginPath(),t.ellipse(l,0,h,c,0,0,Math.PI*2),t.stroke(),t.globalAlpha=.1,t.fill(),t.restore();break;case"stars":{let o=[[-86,-36],[-44,-74],[2,-30],[52,-64],[90,-8],[42,34],[-8,66],[-62,30]];t.lineWidth=2.5,t.globalAlpha=.8,t.beginPath(),o.forEach(([l,c],h)=>t[h?"lineTo":"moveTo"](l,c)),t.lineTo(o[2][0],o[2][1]),t.stroke(),t.globalAlpha=1;for(let[l,[c,h]]of o.entries()){let u=l%3?11:17;t.beginPath();for(let d=0;d<8;d++){let f=d/8*Math.PI*2,p=d%2?u*.3:u;t[d?"lineTo":"moveTo"](c+Math.cos(f)*p,h+Math.sin(f)*p)}t.closePath(),t.fill()}t.setLineDash([3,11]),i(116,3);break}case"hex":t.lineWidth=9,a(6,112,Math.PI/6),t.stroke(),t.lineWidth=4,a(6,34,Math.PI/6),t.stroke();for(let o=0;o<6;o++){let l=o/6*Math.PI*2;t.save(),t.translate(Math.cos(l)*60,Math.sin(l)*60),a(6,34,Math.PI/6),t.stroke(),t.restore()}break;case"disc":t.shadowBlur=5,t.beginPath(),t.arc(0,0,100,0,Math.PI*2),t.fill();break;case"pane":t.lineWidth=7,t.beginPath(),t.ellipse(0,0,74,112,0,0,Math.PI*2),t.stroke(),t.globalAlpha=.16,t.fill(),t.globalAlpha=.7,t.lineWidth=5;for(let[o,l,c]of[[-30,-46,34],[-6,-30,54],[22,-4,30]])t.beginPath(),t.moveTo(o-c*.5,l+c*.5),t.lineTo(o+c*.5,l-c*.5),t.stroke();break;case"fangs":t.lineWidth=4,t.globalAlpha=.7,t.beginPath(),t.arc(0,150,172,Math.PI*1.31,Math.PI*1.69),t.stroke(),t.globalAlpha=1;for(let o=0;o<6;o++){let l=Math.PI*(1.335+o*.066),c=o===1||o===4?96:52,h=(o===1||o===4?.02:.015)*Math.PI,u=(o-2.5)*5,d=Math.cos(l-h)*172,f=150+Math.sin(l-h)*172,p=Math.cos(l+h)*172,v=150+Math.sin(l+h)*172,m=Math.cos(l)*(172-c)-u,g=150+Math.sin(l)*(172-c);t.beginPath(),t.moveTo(d,f),t.quadraticCurveTo(d-u*.2,(f+g)*.5,m,g),t.quadraticCurveTo(p-u*.6,(v+g)*.5,p,v),t.closePath(),t.fill()}break;case"wave":{let o=h=>-34-26*Math.sin(h*.049)-15*Math.sin(h*.113+1.1),l=t.createLinearGradient(0,-80,0,128);l.addColorStop(0,"#ffffffe0"),l.addColorStop(.28,"#ffffff78"),l.addColorStop(.8,"#ffffff2a"),l.addColorStop(1,"#ffffff00"),t.shadowBlur=0,t.fillStyle=l,t.beginPath(),t.moveTo(-128,128);for(let h=-128;h<=128;h+=4)t.lineTo(h,o(h)*(1-(h/128)**6)+70*(h/128)**6);t.lineTo(128,128),t.closePath(),t.fill(),t.shadowBlur=12,t.lineWidth=8,t.beginPath();for(let h=-120;h<=120;h+=4)t[h===-120?"moveTo":"lineTo"](h,o(h)*(1-(h/128)**6)+70*(h/128)**6);t.stroke(),t.globalAlpha=.35,t.lineWidth=3;for(let h=-100;h<=100;h+=25)t.beginPath(),t.moveTo(h,o(h)+16),t.quadraticCurveTo(h+9,40,h-4,104),t.stroke();let c=t.createLinearGradient(-128,0,128,0);c.addColorStop(0,"#fff0"),c.addColorStop(.2,"#fff"),c.addColorStop(.8,"#fff"),c.addColorStop(1,"#fff0"),t.globalAlpha=1,t.shadowBlur=0,t.globalCompositeOperation="destination-in",t.fillStyle=c,t.fillRect(-128,-128,256,256);break}}let s=new En(e);return s.colorSpace=Qe,sp[n]=s}var zy=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,64,0);t.addColorStop(0,"#fff0"),t.addColorStop(.32,"#ffffff70"),t.addColorStop(.5,"#fff"),t.addColorStop(.68,"#ffffff70"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=e.createLinearGradient(0,0,0,64);i.addColorStop(0,"#fff0"),i.addColorStop(.12,"#fff"),i.addColorStop(.88,"#fff"),i.addColorStop(1,"#fff0"),e.globalCompositeOperation="destination-in",e.fillStyle=i,e.fillRect(0,0,64,64);let r=new En(n);return r.colorSpace=Qe,r})(),Gy=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.strokeStyle="#fff",e.lineWidth=3,e.shadowColor="#fff",e.shadowBlur=4;for(let i=-4;i<=8;i++)e.beginPath(),e.moveTo(i*32,0),e.lineTo(i*32+64,128),e.stroke(),e.beginPath(),e.moveTo(i*32,0),e.lineTo(i*32-64,128),e.stroke();for(let i of[0,64,128])e.beginPath(),e.moveTo(0,i),e.lineTo(128,i),e.stroke();let t=new En(n);return t.wrapS=t.wrapT=bi,t.repeat.set(9,3),t.colorSpace=Qe,t})(),Pl=(n,e)=>new Ut({map:n,color:e,transparent:!0,depthWrite:!1,opacity:0,blending:Rn,toneMapped:!1,side:jn}),Vy=new Jt(1,1);function at(n,e,t,i,r,{flat:a=!0,spin:s=1,grow:o=.3,rise:l=0,dark:c=!1,on:h=null}={}){if(me.matches)return;let u;a?(u=new Ne(Vy,Pl(ls(n),t)),u.material.polygonOffset=!0,u.material.polygonOffsetFactor=-4,u.rotation.x=-Math.PI/2,u.position.set(e.x,kt.heightAt(e.x,e.z)+.05,e.z)):(u=pt(ls(n),t,i,0),c&&(u.material.blending=Yd),u.position.copy(e),u.renderOrder=c?8:6);let d=u.material,f=a&&s?Math.random()*6.28:0,p=h?.current.clone();Le.add(u),Ye({duration:r,render(v){let m=1-(1-et(v/o))**3,g=1-Ee((v-.72)/.28),b=i*(.2+.8*m);u.scale.set(b,b,1),a?u.rotation.z=f+s*v*r:(d.rotation=s*v*r,u.position.copy(e),h&&u.position.add(h.current).sub(p),u.position.y+=l*v),d.opacity=(c?1:.92)*Math.min(1,m*1.4)*g},clear(){u.removeFromParent(),d.dispose()}})}function On(n,e,t,i,r,{map:a=In,size:s=.3,close:o=1,turns:l=1,tilt:c=0,rise:h=0,face:u=!1,upright:d=!1,on:f=null}={}){if(me.matches)return;t=qt(t);let p=Array.from({length:t},()=>{let b=pt(a,e,s,0);return b.renderOrder=6,Le.add(b),b}),v=Math.random()*6.28,m=f?.current.clone(),g=n.clone();Ye({duration:r,render(b){let x=i*(1+(o-1)*b*b),y=Math.min(1,b*8)*(1-b**3);f&&g.copy(n).add(f.current).sub(m),p.forEach((_,M)=>{let S=v+M/t*Math.PI*2+l*Math.PI*2*b,C=Math.cos(S)*x,P=Math.sin(S)*x;d?_.position.set(g.x+C,g.y+P,g.z):_.position.set(g.x+C,g.y+h*b+P*c,g.z+P),u&&(_.material.rotation=d?S+Math.PI/2:-S),_.material.opacity=y})},clear(){for(let b of p)b.removeFromParent(),b.material.dispose()}})}function So(n,e,t,i=!1){let r=[],a=[],s=[],o=Z(),l=Z(),c=Z(0,1,0),h=Z(),u=Math.max(...n.map(f=>f.length-1));for(let f=0;f<u;f++)for(let p of n){if(f>=p.length-1)continue;let v=p[f],m=p[f+1];l.subVectors(m,v),o.crossVectors(l,t?c:h.subVectors(nn.position,v)).normalize().multiplyScalar(e*.5*(t?1-.55*f/u:1));let g=r.length/3;r.push(v.x-o.x,v.y-o.y,v.z-o.z,v.x+o.x,v.y+o.y,v.z+o.z,m.x-o.x,m.y-o.y,m.z-o.z,m.x+o.x,m.y+o.y,m.z+o.z),a.push(0,i?0:.5,1,i?0:.5,0,i?1:.5,1,i?1:.5),s.push(g,g+1,g+2,g+1,g+3,g+2)}let d=new Be;return d.setAttribute("position",new Pe(r,3)),d.setAttribute("uv",new Pe(a,2)),d.setIndex(s),d}function To(n,e){let t=new Ne(n,Pl(zy,e));return t.frustumCulled=!1,t.renderOrder=6,Le.add(t),t}function ma(n,e,t,i,r){if(me.matches)return;let a=To(So([[n,e]],i,!1,!0),t),s=To(So([[n,e]],i*.38,!1,!0),16777215);Ye({duration:r,render(o){let l=Math.min(1,o*9)*(1-o)**1.2*(.86+.14*Math.sin(o*70));a.material.opacity=l,s.material.opacity=Math.min(1,o*9)*(1-o)**2},clear(){for(let o of[a,s])o.removeFromParent(),o.geometry.dispose(),o.material.dispose()}})}function vh(n,e,t,i=.28,r=2,a=!1,s=null){if(me.matches)return;let o=n.distanceTo(e),l=br?6:9,c=o*.075,h=Array.from({length:l+1},(m,g)=>{let b=n.clone().lerp(e,g/l);return g&&g<l&&b.add(Z((Math.random()-.5)*c*2,(Math.random()-.5)*c,(Math.random()-.5)*c)),b}),u=[h];for(let m=0;m<(br?Math.min(1,r):r);m++){let g=h[2+Math.floor(Math.random()*(l-3))],b=Z(Math.random()-.5,Math.random()*.5-.1,(Math.random()-.5)*.4).normalize();u.push(Array.from({length:4},(x,y)=>g.clone().addScaledVector(b,y*o*.11).add(y?Z((Math.random()-.5)*c,(Math.random()-.5)*c,0):Z())))}let d=To(So(u,.2,!1),t),f=To(So(u,.07,!1),16777215),p=d.geometry.index.count,v=s?.current.clone();Ye({duration:i,render(m){if(s)for(let b of[d,f])b.position.copy(s.current).sub(v);let g=a?Math.min(1,m*5)*(1-m**4):(1-m)*(.55+.45*Math.sin(m*61));if(a)for(let b of[d,f])b.geometry.setDrawRange(0,Math.ceil(et(m*3.2)*p/6)*6);d.material.opacity=g,f.material.opacity=g},clear(){for(let m of[d,f])m.removeFromParent(),m.geometry.dispose(),m.material.dispose()}})}function yn(n,e,t,i,r=1.8){if(me.matches)return;t=qt(t);let a=Math.random()*6.28,s=Array.from({length:t},(h,u)=>{let d=a+u/t*6.28+(Math.random()-.5)*.5,f=n.x,p=n.z;return Array.from({length:6},()=>{let v=Z(f,kt.heightAt(f,p)+.05,p),m=i/5*(.7+Math.random()*.6);return d+=(Math.random()-.5)*.95,f+=Math.cos(d)*m,p+=Math.sin(d)*m,v})}),o=To(So(s,.3,!0),e),l=To(So(s,.07,!0),new pe(e).lerp(Lp,.55));for(let h of[o,l])h.renderOrder=2,h.material.polygonOffset=!0,h.material.polygonOffsetFactor=-4;let c=o.geometry.index.count;Ye({duration:r,render(h){let u=Math.ceil(et(h*r/.2)*c/6)*6,d=1-Ee((h-.2)/.8);o.geometry.setDrawRange(0,u),l.geometry.setDrawRange(0,u),o.material.opacity=d*(.86+.14*Math.sin(h*45)),l.material.opacity=d**2.5},clear(){for(let h of[o,l])h.removeFromParent(),h.geometry.dispose(),h.material.dispose()}})}function _i(n,e,t,i,{radius:r=1,height:a=3,speed:s=1,length:o=.32}={}){if(me.matches)return;t=qt(t);let l=Array.from({length:t},()=>{let x=Math.random()*6.28,y=Math.sqrt(Math.random())*r;return{x:n.x+Math.cos(x)*y,z:n.z+Math.sin(x)*y,phase:Math.random(),pace:.8+Math.random()*.5}}),c=new lt(new Float32Array(t*6),3),h=new lt(new Float32Array(t*3),3),u=new Be().setAttribute("position",c),d=new Be().setAttribute("position",h),f=new Cr({color:e,transparent:!0,depthWrite:!1,blending:Rn,toneMapped:!1}),p=cs.clone();p.color.set(e),p.size=.1;let v=new Fa(u,f),m=new Wn(d,p);v.frustumCulled=m.frustumCulled=!1,Le.add(v,m);let g=Math.max(1,i*1.5*s),b=n.y+.06;Ye({duration:i,render(x){l.forEach((y,_)=>{let M=b+a*(1-(x*g*y.pace+y.phase)%1);c.setXYZ(_*2,y.x,M+o*s,y.z),c.setXYZ(_*2+1,y.x,M,y.z),h.setXYZ(_,y.x,M,y.z)}),c.needsUpdate=h.needsUpdate=!0,f.opacity=p.opacity=Math.min(1,x*6)*(1-x**3)},clear(){v.removeFromParent(),m.removeFromParent(),u.dispose(),d.dispose(),f.dispose(),p.dispose()}})}function ui(n,e,t,i,{radius:r=.8,height:a=1.6,turns:s=2,inward:o=!1,size:l=.1,flare:c=1.5}={}){if(me.matches)return;t=qt(t);let h=Array.from({length:t},()=>({turn:Math.random()*6.28,level:Math.random(),far:.5+Math.random()*.5})),u=new lt(new Float32Array(t*3),3),d=new Be().setAttribute("position",u),f=cs.clone();f.color.set(e),f.size=l;let p=new Wn(d,f);p.frustumCulled=!1,Le.add(p),Ye({duration:i,render(v){h.forEach((m,g)=>{let b=o?m.level:(m.level+v*1.3)%1,x=o?r*m.far*(1-v)**1.4+.04:r*m.far*(.3+(c-.3)*b),y=m.turn+s*6.28*(o?v*(1+v):v+b*.5);u.setXYZ(g,n.x+Math.cos(y)*x,n.y+a*b*(o?1-v*.7:1),n.z+Math.sin(y)*x)}),u.needsUpdate=!0,f.opacity=Math.min(1,v*8)*(o?1-v**6:1-v**3)},clear(){p.removeFromParent(),d.dispose(),f.dispose()}})}var Hy=new Be().setAttribute("position",new Pe([0,.17,0,-.05,-.08,0,.065,-.06,0],3));function xh(n,e,t,i,r=1.6){if(me.matches)return;t=qt(t);let a=new Ut({color:e,side:jn,transparent:!0,depthWrite:!1,blending:Rn,toneMapped:!1}),s=new Ci(Hy,a,t);s.frustumCulled=!1,Le.add(s);let o=Array.from({length:t},()=>({fly:Z((Math.random()-.5)*2,.2+Math.random()*1.3,(Math.random()-.5)*2).multiplyScalar(r*(.5+Math.random()*.6)),axis:Z(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),spin:6+Math.random()*10,size:.8+Math.random()*1.3})),l=new Ce,c=new Lt,h=Z(),u=Z();Ye({duration:i,render(d){let f=d*i;o.forEach((p,v)=>{u.copy(n).addScaledVector(p.fly,f),u.y=Math.max(.07,u.y-2.6*f*f),c.setFromAxisAngle(p.axis,p.spin*f),h.setScalar(p.size*(1-d*.5)),s.setMatrixAt(v,l.compose(u,c,h))}),s.instanceMatrix.needsUpdate=!0,a.opacity=(1-d)**.8},clear(){s.removeFromParent(),a.dispose(),s.dispose()}})}var Ph=new Jt(1,1,14,4);Ph.translate(0,.5,0);for(let n=0,e=Ph.attributes.position;n<e.count;n++)e.setZ(n,-1.15*e.getX(n)**2+.26*e.getY(n)**2);function op(n,e,t,i,r=1.8){if(me.matches)return;let a=new Ne(Ph,Pl(ls("wave"),t)),s=new Ne(Ph,Pl(ls("wave"),16777215)),o=Math.atan2(e.x-n.x,e.z-n.z),l=i+.28;for(let c of[a,s])c.rotation.y=o,c.renderOrder=5,Le.add(c);Ye({duration:l,render(c){let h=c*l,u=et(h/i),d=Ee(h/(i*.45)),f=Ee((h-i)/.28),p=n.x+(e.x-n.x)*u,v=n.z+(e.z-n.z)*u,m=kt.heightAt(p,v),g=r*.78*d*(1-f)*(1+.06*Math.sin(h*14));a.position.set(p,m,v),s.position.set(p,m+.02,v),a.scale.set(r*1.5*(1+.3*f),Math.max(.001,g),1),s.scale.set(r*1.38*(1+.3*f),Math.max(.001,g*.86),1),a.material.opacity=.9*d*(1-f),s.material.opacity=.42*d*(1-f)},clear(){for(let c of[a,s])c.removeFromParent(),c.material.dispose()}})}function k0(n,e,t=1.6,i=1){if(me.matches)return;let r=new Mt({color:3811864,emissive:e,emissiveIntensity:.32,roughness:.85,flatShading:!0}),a=new Ve,s=br?4:7,o=Math.random()*6.28;a.position.set(n.x,kt.heightAt(n.x,n.z)-.02,n.z);let l=Array.from({length:s},(c,h)=>{let u=o+h/s*6.28,d=u+.9,f=.62*i,p=(1.35+Math.random()*.25)*i,v=new Ji([Z(Math.cos(u)*f,0,Math.sin(u)*f),Z(Math.cos(u+.25)*f*1.22,p*.38,Math.sin(u+.25)*f*1.22),Z(Math.cos(d)*f*.82,p*.78,Math.sin(d)*f*.82),Z(Math.cos(d+.5)*f*.16,p,Math.sin(d+.5)*f*.16)]),m=new ci(v,12,(.085+Math.random()*.03)*i,5,!1);for(let b=0,x=m.attributes.position,y=Z();b<=12;b++){v.getPointAt(b/12,y);let _=1-.82*b/12;for(let M=0;M<=5;M++){let S=b*6+M;x.setXYZ(S,y.x+(x.getX(S)-y.x)*_,y.y+(x.getY(S)-y.y)*_,y.z+(x.getZ(S)-y.z)*_)}}let g=new Ne(m,r);return g.castShadow=!1,a.add(g),{geometry:m,wait:h*.03}});Le.add(a),Ye({duration:t,render(c){let h=c*t;for(let{geometry:u,wait:d}of l)u.setDrawRange(0,Math.ceil(et((h-d)/.2)**.7*12)*30);a.scale.y=Math.max(.001,1-Ee((c-.72)/.28))},clear(){a.removeFromParent(),r.dispose();for(let{geometry:c}of l)c.dispose()}})}function Wy(n,e,t,i){if(me.matches)return;let r=pt(In,e,t*2.3,0),a=pt(vp,16777215,t*1.07,0),s=pt(ls("disc"),328458,t,0);s.material.blending=Yd,r.renderOrder=6,a.renderOrder=7,s.renderOrder=8;for(let o of[r,a,s])o.position.copy(n),Le.add(o);Ye({duration:i,render(o){let l=1-(1-et(o/.28))**3,c=1-Ee((o-.78)/.22);r.scale.setScalar(t*(1.5+.9*l)*(1+.05*Math.sin(o*30))),a.scale.setScalar(t*1.07*(.6+.4*l)),s.scale.setScalar(t*(.6+.4*l)),r.material.opacity=.85*l*c,a.material.opacity=l*c,s.material.opacity=Math.min(1,l*1.5)*c},clear(){for(let o of[r,a,s])o.removeFromParent(),o.material.dispose()}})}var jy=new Ir(1,24,10,0,Math.PI*2,0,Math.PI/2);function lp(n,e,t,i){if(me.matches)return;let r=new Ne(jy,Pl(Gy,e));r.position.set(n.x,kt.heightAt(n.x,n.z),n.z),r.renderOrder=5,Le.add(r),Ye({duration:i,render(a){let s=1-(1-et(a/.22))**3;r.scale.setScalar(t*(.3+.7*s)*(1+.06*Math.sin(s*Math.PI))),r.rotation.y=a*i*.7,r.material.opacity=.7*s*(1-Ee((a-.7)/.3))*(.82+.18*Math.sin(a*38))},clear(){r.removeFromParent(),r.material.dispose()}})}var a1=new kn(.47,.3,.62,4);a1.rotateY(Math.PI/4);function N0(n,e,t=1,i=5403276){if(me.matches)return;let r=new Mt({color:1909803,emissive:i,emissiveIntensity:.035,roughness:.95,flatShading:!0}),a=new Ne(a1,r),s=pt(In,i,t*1.2,0),o=kt.heightAt(n.x,n.z)+.31*t,l=e+.24;a.castShadow=!0,Le.add(a,s),Ye({duration:l,render(c){let h=c*l,u=et(h/e),d=Math.max(0,h-e),f=1-.16*Math.exp(-d*11)*Math.cos(d*26)*(u>=1?1:0),p=Ee((d-.04)/.18);a.position.set(n.x,o+5.2*(1-u*u)-.3*t*p,n.z),a.rotation.y=(1-u)*2.4,a.scale.set(t*(2-f)*(1-p),Math.max(.001,t*f*(1-p)),t*(2-f)*(1-p)),s.position.copy(a.position).add(Z(0,.5*t,0)),s.scale.set(t*.8,t*(1+2.4*u),1),s.material.opacity=.75*Math.min(1,u*4)*(u>=1?Math.max(0,1-d*6):1)},clear(){a.removeFromParent(),s.removeFromParent(),r.dispose(),s.material.dispose()}})}var s1=new kn(.15,.21,1,8);s1.translate(0,.5,0);var o1=new kn(.25,.19,.2,8);o1.translate(0,1.06,0);var qy=new or(.1,.13,.1),O0=()=>br?4:6,l1=(n,e)=>Array.from({length:O0()},(t,i)=>rs(n,e,i/O0()*6.28+.52)),Xy=(n,e)=>l1(n,e).map(t=>Z(t.x,kt.heightAt(t.x,t.z)+1.3,t.z));function Ky(n,e,t,i){if(me.matches)return;let r=new Mt({color:2765628,emissive:e,emissiveIntensity:.04,roughness:.95,flatShading:!0}),a=l1(n,t).map((s,o)=>{let l=new Ve,c=pt(In,e,.36,0);for(let h of[s1,o1]){let u=new Ne(h,r);u.castShadow=!1,l.add(u)}for(let h=0;h<4;h++){let u=new Ne(qy,r);u.castShadow=!1,u.position.set(Math.cos(h*Math.PI/2)*.2,1.22,Math.sin(h*Math.PI/2)*.2),l.add(u)}return l.position.set(s.x,kt.heightAt(s.x,s.z)-.02,s.z),l.rotation.y=o*1.3,Le.add(l,c),{tower:l,lamp:c,wait:o*.05,tall:1+o%2*.14}});Ye({duration:i,render(s){let o=s*i,l=Ee((s-.8)/.2);for(let{tower:c,lamp:h,wait:u,tall:d}of a){let f=et((o-u)/.16),p=d*f*(1+.16*Math.sin(f*Math.PI))*(1-l);c.scale.set(1,Math.max(.001,p),1),h.position.copy(c.position).add(Z(0,.74*p,0)),h.material.opacity=.85*f*(1-l)*(.8+.2*Math.sin(o*9+u*40))}},clear(){for(let{tower:s,lamp:o}of a)s.removeFromParent(),o.removeFromParent(),o.material.dispose();r.dispose()}})}function F0(n,e,t,i=.3){if(me.matches)return;let r=pt(ls("fangs"),e,t,0),a=pt(ls("fangs"),e,t,0);a.material.rotation=Math.PI;for(let s of[r,a])s.renderOrder=7,Le.add(s);Ye({duration:i,render(s){let o=et(s/.4)**3,l=t*(.6-.46*o),c=Math.min(1,s*12)*(1-Ee((s-.55)/.45));r.position.copy(n).add(Z(0,l,0)),a.position.copy(n).add(Z(0,-l,0)),r.material.opacity=a.material.opacity=c},clear(){for(let s of[r,a])s.removeFromParent(),s.material.dispose()}})}function cp(n,e,t,{size:i=.7,lean:r=Z(-1.2,4.6,-.6),rock:a=!1,delay:s=0}={}){Ni(n.clone().add(r),n,e,t,{arc:0,size:i,tail:24,rock:a,delay:s})}var Yy=new Set(["cast","volley","breath","erupt"]),Jy={jab:.9,dash:.86,ram:.78,sweep:.94,roll:.74,dive:.76,slam:.84,blink:.86,pounce:.8,core:.88},B0=(n,e="")=>{let t=2166136261;for(let i of n+e)t=Math.imul(t^i.charCodeAt(0),16777619);return(t>>>0)/4294967296},hp=new Map;function gr(n){if(hp.has(n))return hp.get(n);let e=ri[n],t=Qt[n]??{},i=B0(n),r=B0(n,"*"),a=!!(pn[n]?.motion&&!pn[n].auto),s=t.pace??1,o=t.profile??"core";!a&&!Sl[n]&&(e.archetype==="rooted"?o="erupt":e.archetype==="serpent"&&i<.56?o="breath":e.archetype==="floater"&&o!=="dive"?o=r<.45?"volley":"cast":o==="ram"&&e.archetype==="quad"&&i<.42?o="pounce":o==="ram"&&e.archetype==="biped"&&i<.5?o="slam":e.faction==="veil"&&(o==="dash"||o==="jab")&&(o="blink"));let l=new pe(Gn(n)).offsetHSL((i-.5)*.07,0,(r-.5)*.08),c={kind:o,staged:a,ranged:Yy.has(o),side:i<.5?-1:1,roll:(r-.5)*2.2,combo:!a&&(o==="jab"||o==="dash")&&s>=1.28,heavy:o==="ram"||o==="slam"||o==="roll",gap:Jy[o]??.88,grade:{common:1,rare:1.1,epic:1.25,legendary:1.42}[e.rarity]??1,hue:l.getHex(),echo:l.clone().lerp(Lp,.55).getHex()};return hp.set(n,c),c}var di=1.25,Zy=(n,e)=>{let t=gr(n),i=(e?.72:.58)+(t.heavy?.06:0),r=t.ranged?.34:.14,a=e?1:.85;return{windUp:i,travel:r,after:a,seconds:(i+r+a)*di}};function Qy(n,e){let t=gr(n),i=t.ranged,r=i?.5:t.heavy?.36:.46,a=i?.74:.59,s=e.windUp+e.travel+e.after,o=e.windUp/s,l=(e.windUp+e.travel)/s;return{a:o,b:l,from:r,hitAt:a,at:c=>c<o?c/o*r:c<l?r+(c-o)/(l-o)*(a-r):a+(c-l)/(1-l)*(1-a)}}var $y=(n,e)=>Oi(n)?gr(n).ranged?1.7:e?1.5:1.14:.73;var Il=.62*di,e_=.5*di;function Ep(n){let e=[0,1].filter(h=>n.damage[1-h]>0);if(e.length===2){let h=d=>Qt[n.ids[d]]?.pace??1;(n.fallen[0]!==n.fallen[1]?n.fallen[0]?0:1:h(1)>h(0)?1:0)===1&&e.reverse()}let t=n.fallen[0]&&n.fallen[1]&&e.length===2,i=[],r=[],a=Il+.1*di,s=a;for(let h of e){let u=Zy(n.ids[h],n.fallen[1-h]);r[h]=u,i[h]=a,s=Math.max(s,a+u.seconds),t||(a+=u.seconds)}let o=n.fallen.some(Boolean),l=n.fallen[0]!==n.fallen[1]&&n.ids.every(Oi),c=(o?l?1.4:1.1:.2)*di;return{order:e,starts:i,beats:r,together:t,close:s,length:s+c}}function t_(n,e,t,i){n.beginPath(),n.moveTo(e,t+i*.9),n.bezierCurveTo(e-i*1.5,t-i*.05,e-i*.75,t-i*1.15,e,t-i*.42),n.bezierCurveTo(e+i*.75,t-i*1.15,e+i*1.5,t-i*.05,e,t+i*.9),n.closePath()}function n_(){let n=document.createElement("canvas");n.width=512,n.height=128;let e=new En(n);e.colorSpace=Qe;let t=new Na(new ea({map:e,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return t.renderOrder=40,{canvas:n,map:e,sprite:t,ink:n.getContext("2d")}}function Rp(n,e,t,i=0){let{ink:r,canvas:a}=n;r.clearRect(0,0,a.width,a.height),r.lineJoin="round";let s=(o,l,c,h,u)=>{if(t_(r,o,l,c),r.lineWidth=c*.34,r.strokeStyle="#1b0d10",r.stroke(),h){let d=r.createLinearGradient(0,l-c,0,l+c);d.addColorStop(0,"#ff8a8f"),d.addColorStop(.55,"#f0344b"),d.addColorStop(1,"#b3152f"),r.fillStyle=d,r.fill(),r.fillStyle="#ffffffcc",r.beginPath(),r.ellipse(o-c*.42,l-c*.34,c*.2,c*.13,-.6,0,Math.PI*2),r.fill()}else r.fillStyle=u?"#fff4d6":"#2b2430",r.fill()};if(e<=6){let c=a.width/2-(e-1)*74/2;for(let h=0;h<e;h++)s(c+h*74,64,30,h<t,h>=t&&h<t+i)}else s(190,64,38,t>0,i>0&&t===0),r.font="900 84px Cinzel, Georgia, serif",r.textAlign="left",r.textBaseline="middle",r.lineWidth=14,r.strokeStyle="#1b0d10",r.strokeText(String(t),250,70),r.fillStyle=i?"#fff4d6":"#ffffff",r.fillText(String(t),250,70);n.map.needsUpdate=!0}var wi=null;function i_(n){if(r_(),!n||n.pieces.length!==2||me.matches)return;let e=n.hit.lifeBefore??n.pieces.map((t,i)=>(t.unit?.life??0)+n.hit.damage[i]);wi={duel:n,boards:n.pieces.map((t,i)=>{let r=n_();return r.full=Math.max(1,e[i]),r.left=e[i],r.piece=t,r.pulse=-9,Rp(r,r.full,r.left),Le.add(r.sprite),r})}}function r_(){if(wi){for(let n of wi.boards)n.sprite.removeFromParent(),n.map.dispose(),n.sprite.material.dispose();wi=null}}function a_(){let n=Ao();if(n!==(wi?.duel??null)&&i_(n),!wi)return;let e=Ie-wi.duel.start,t=wi.duel.start+wi.duel.length-Ie,i=Ee((e-Il*.5)/(Il*.5))*Ee(t/(.3*di));for(let r of wi.boards){let a=r.piece,s=.92+.7*(a.rig?.bulk??1),o=et((cn()-r.pulse)/.45),l=1+.32*Math.sin(o*Math.PI)*(1-o),c=a.hit?.fallen?Ee((Ie-a.hit.start-.5)/.4):0;if(r.sprite.position.copy(a.current).add(Z(0,s,0)),ln/ii<.85&&a.side===0){let d=Z(nn.matrixWorld.elements[0],0,nn.matrixWorld.elements[2]).normalize();r.sprite.position.copy(a.current).addScaledVector(d,(wi.duel.side??1)*(.55+.4*(a.rig?.bulk??1))).add(Z(0,.75,0))}let h=nn.position.distanceTo(r.sprite.position),u=h*Math.tan(Et.degToRad(nn.fov)/2)*(ln<700?.5:.56);r.sprite.scale.set(u*l,u*l/4,1),r.sprite.material.opacity=i*(1-c),r.crackUntil&&cn()>r.crackUntil&&(r.crackUntil=0,Rp(r,r.full,r.left))}}function c1(n,e,t=!1){let i=wi?.boards.find(a=>a.piece===n);if(i&&t){i.pulse=cn();return}if(!i||!e)return;let r=Math.min(i.left,e);i.left-=r,i.pulse=cn(),i.crackUntil=cn()+.3,Rp(i,i.full,i.left,r)}function s_(n,e,t){if(!e||me.matches)return;let i=document.createElement("canvas");i.width=256,i.height=192;let r=i.getContext("2d");r.font="900 150px Cinzel, Georgia, serif",r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.lineWidth=26,r.strokeStyle="#2a0a08",r.strokeText("\u2212"+e,128,100);let a=r.createLinearGradient(0,30,0,170);a.addColorStop(0,"#fff6c9"),a.addColorStop(.5,t?"#ff9a3a":"#ffd25a"),a.addColorStop(1,t?"#ff4d2e":"#ff8a2e"),r.fillStyle=a,r.fillText("\u2212"+e,128,100);let s=new En(i);s.colorSpace=Qe;let o=new Na(new ea({map:s,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));o.renderOrder=41;let l=ln/ii<.85,c=n.home.clone().add(Z(0,l?.3+.2*(n.rig?.bulk??1):.55+.3*(n.rig?.bulk??1),0)),h=Z(nn.matrixWorld.elements[0],0,nn.matrixWorld.elements[2]).normalize().multiplyScalar((n.side?-1:1)*(wi?.duel.side??1)*-.7);l&&h.set(0,0,0),Le.add(o);let u=cn(),d=Ie,f=1.35;Ye({duration:f*di*1.6,render(){let p=Math.max((cn()-u)/f,(Ie-d)/(f*di)),v=1-Math.pow(1-et(p/.16),3),m=1+.5*Math.sin(et(p/.22)*Math.PI)*(1-et(p/.22));o.position.copy(c).addScaledVector(h,v).add(Z(0,(l?.22:.5)*v+.25*Ee((p-.75)/.25),0));let g=nn.position.distanceTo(o.position),b=g*Math.tan(Et.degToRad(nn.fov)/2)*(ln<700,.3)*(t?1.15:1);o.scale.set(b*m,b*m*.75,1),o.material.opacity=et(p/.05)*(1-Ee((p-.8)/.2)),o.visible=p<1},clear(){o.removeFromParent(),s.dispose(),o.material.dispose()}})}function o_(n,e,t,i){let r=Ge(e),a=(1.25+i*.7)*t.grade,s=r.clone().lerp(Ge(n),t.ranged?.08:.22);switch(t.kind){case"jab":Ot(s,t.echo,qt(12),1.5*t.grade,.26,.15),Ht(s,t.hue,a*.8,t.roll+1.57,.2,.3);break;case"dash":case"blink":Ht(s,t.hue,a,t.roll+.8,.24),Ht(s,t.echo,a*.92,t.roll-.8,.3,-.8);break;case"pounce":for(let o of[-.16,0,.16])Ht(s.clone().add(Z(0,o,0)),o?t.hue:t.echo,a*.9,t.roll+.5,.24,.5);break;case"sweep":Ht(s,t.hue,a*1.35,t.roll*.25,.32,1.5*t.side),ze(s,t.echo,a*.9,.3);break;case"ram":case"roll":ze(s,t.hue,a*1.25,.34),ze(s,16777215,a*.8,.24),Fe(e.home.clone().add(Z(0,.12,0)),14208960,14,.7,{spread:.7,rise:.7,gravity:2.2,size:.12});break;case"slam":case"dive":ye(e.home,t.hue,1.5*t.grade,.5),ye(e.home,16777215,2.1*t.grade,.42),ze(s,t.echo,a,.3),wt(e.home);break;case"erupt":as(e.home,ri[n.id].faction),dn(e.home,t.hue,.5);break;case"cast":case"volley":case"breath":ze(s,t.hue,a*1.1,.36),Ot(s,t.echo,qt(14),1.6*t.grade,.32,.4);break;default:Ht(s,t.hue,a,t.roll,.26)}t.grade>1.2&&(Ht(s,16777215,a*1.5,t.roll+2.2,.36,-1.1),Ot(s,t.hue,qt(16),2.2,.4,.3))}function l_(n,e,t,i){let r=ri[n.id].faction,a=Ge(n).add(Z(0,.18,0)).lerp(Ge(e),.12),s=Ge(e);if(Kn(a,t.hue,.8*t.grade,.25),t.kind==="breath")return xp(a,s,t.hue,t.echo,i);if(t.kind==="erupt")return ye(n.home,t.hue,1.3,.5),yp(n.home,e.home,t.hue,i,r);let o={ember:{arc:.42},tide:{arc:.95},grove:{arc:.3,bend:.55*t.side},bastion:{arc:.7,rock:!0},lumen:{arc:.04},veil:{arc:.2,wobble:.42}}[r]??{};if(t.kind==="volley"){for(let[l,c]of[-1,1,0].entries())Ni(a,s,l===2?t.hue:t.echo,i-l*.07-(2-l)*.02,{...o,bend:(o.bend??0)+c*.6,size:.34,delay:l*.07,tail:12});return}Ni(a,s,t.hue,i,{...o,size:.5*t.grade}),r==="lumen"&&Wt(a,s,t.echo,.04,.03,i+.1)}function Cp(n,e,t,i,r){switch(n){case"ember":Fe(e,16757575,18+Math.round(i*16),1.5,{spread:.5,rise:1.1,gravity:-.9,size:.085}),Fe(e,16734751,10,1,{spread:.9,rise:1.6,gravity:2.4,size:.12});break;case"tide":Fe(e,12578815,22+Math.round(i*14),.8,{spread:1.1,rise:2.3,gravity:7.5,size:.09}),ye(t,13169919,1.5+i*.6,.7),Vt(e,9428223,3,.6,.5);break;case"grove":on(e,.8+i*.5),Fe(e,14284186,10,1.2,{spread:.6,rise:.9,gravity:.6,size:.07});break;case"bastion":wt(t),Vt(e.clone().setY(t.y+.25),10335432,4,.75,.9);break;case"lumen":Ot(e,16773826,9,2+i,.42,.5),dn(t,r,.45);break;case"veil":Vt(e,8015830,6,1,.85),Fe(e,14137599,12,1.1,{spread:.7,rise:.5,gravity:-.4,size:.075});break}}function c_(n,e,t,i,r=.3){let a=Gn(n.id),s=et((t+(i?2:0))/5),o=Ge(e).lerp(Ge(n),r);ut(o,a,1+s*1.1,.2+s*.08),Kn(o,a,1+s*.5,.3),Ot(o,a,10+Math.round(s*10),1.1+s*.9,.3),wn(o,a,14+Math.round(s*14),1.06,.61),ye(e.home,a,.84+s*.6,.55),s>.5&&ye(e.home,16777215,1.3+s*.5,.38),Cp(ri[n.id].faction,o,e.home,s,a),Xn(e.home,a,.7+s*.5)}function Pp(n,e,t=!1){let i=yt.querySelector('[data-pawn="'+e+"-"+n.ids[e]+'"]');if(!i)return;let r=i.querySelector("[data-hp]");r&&(r.textContent=r.dataset.hp);let a=i.querySelector(".damage-flag");a&&(a.hidden=!1),i.classList.toggle("unit-hit",n.damage[e]>0),i.classList.toggle("unit-lost",n.fallen[e]&&!t)}function sn(n,e,t,i){!t||n.events.has(e)||(n.events.add(e),i())}function Sh(n,e,t=0,i=null,r=null){n.motion={type:e,start:Ie+t,events:new Set,target:i,hit:r}}function Ge(n){return n.current.clone().add(Z(0,.67,0))}function h_(n,e,t){let i=n.side===0?1:-1,r=n.home.clone().add(Z(-.53,0,i*.94));r.y=kt.heightAt(r.x,r.z)+.025;let a=Ee((t-.16)/.65),s=r.clone().lerp(n.home,a);if(s.x+=Math.sin(a*Math.PI)*.23,s.z+=(1-a)*.14,s.y=kt.heightAt(s.x,s.z)+.023,n.card.group.position.copy(r),n.card.group.rotation.y=ei*.72+.18,n.card.group.scale.setScalar(1.1-.25*a),n.card.glowFace.material.opacity=.24+.48*Math.sin(Math.PI*t),n.card.front.material.color.setScalar(1-a*.4),n.card.group.visible=t<.935,t>.16){let o=.35+.65*Ee((t-.16)/.55),c=me.matches?0:Math.max(0,Math.sin(a*Math.PI*4))*.105;ba(n,s,"enter",et((t-.16)/.76),o,.72+i*.2,c+(1-o)*.24)}sn(e,"portal",t>.11,()=>{Kn(r.clone().add(Z(0,.84,.18)),Gn(n.id),1.25,.47),Ft("portal",n.id)}),sn(e,"steps",t>.52,()=>Ft("land",n.id)),sn(e,"land",t>.79,()=>{ye(n.home,Gn(n.id),.95,.58),wn(n.home,Gn(n.id),19,.89,.64),Ft("land",n.id),d1(n)})}function h1(n,e){return(n===2?-.43:.56)+(e?-.19:.06)}function u1(n){let e=h1(n.lane,n.side),t=Z(Math.sin(e),0,Math.cos(e)),i=Z(t.z,0,-t.x),r=n.home.clone().addScaledVector(t,-.97).addScaledVector(i,n.side?.46:-.36);return r.y=kt.heightAt(r.x,r.z)+.037,{angle:e,forward:t,across:i,origin:r,profile:pn[n.id]}}function u_(n,e,t){let{angle:i,forward:r,across:a,origin:s,profile:o}=e.entrance,{card:l,rig:c,home:h}=n,u=n.id==="skifer",d=n.id==="mossum",f=n.id==="tuffel"||u||o.motion==="stomp",p=o.motion;if(me.matches){l.group.visible=!1,ba(n,h,"idle",0);return}let v=Ee(t/(u?.33:.3)),m=Ee((t-o.crossing)/(u?.58:.54)),g=Ee((t-.76)/.22),b=Ee((t-.16)/.27)*(1-Ee((t-.71)/.27));l.group.position.copy(h).lerp(s,v),l.group.rotation.set(-1.43*(1-v)+Math.sin(t*(d?13:19))*.025*(1-v),i+(d?-.35:.24)*g,(d?.085:-.04)*Math.sin(v*Math.PI)-.17*g),l.group.scale.setScalar(.85+.26*v-.91*g),l.group.visible=t<.975,l.base.visible=!1,l.gate.opening.value=b,l.gate.flow.value=Ie-e.start,l.glowFace.material.opacity=.08+b*.3;let x=s.clone().add(Z(0,.92,0)).addScaledVector(r,.14),y=Gn(n.id);if(t>=o.crossing){let _=s.clone().addScaledVector(r,-o.reach).lerp(h,m),M=Math.sin(m*Math.PI);_.addScaledVector(a,M*o.sway),p==="swim"&&_.addScaledVector(a,Math.sin(m*Math.PI*2)*M*.31),p==="veil"&&_.addScaledVector(a,-Math.sin(m*Math.PI*2)*M*.32),_.y=kt.heightAt(_.x,_.z)+.023;let S=s.clone().addScaledVector(r,.105-2*Ee((t-.59)/.22));c.threshold.setFromNormalAndCoplanarPoint(r,S);let C=Ee((t-.7)/.27),P=Ip(n),B=i+Math.atan2(Math.sin(P-i),Math.cos(P-i))*C,j=Math.max(0,Math.sin(m*Math.PI*(o.beats??(f?2:3))))*o.stride,H=p?M*o.bank:0,X=p==="roll"?M*.65:p==="glide"?-M*.29:M*.11*+!!p;ba(n,_,"enter",et((t-o.crossing)/.63),1,B,j+M*(o.trail??0),X,H)}sn(e,"inscription",t>.11,()=>{ye(h,y,.76,.55),Ft(u||d||p?"entrance-charge":"charge",n.id)}),sn(e,"split",t>.32,()=>{Kn(x,y,u?.86:.98,.44),p?Fy(n,x,a,r):d?on(x,1.12):wn(x,y,f?23:36,.91,.72),Ft(u||d||p?"entrance-open":"portal",n.id)}),sn(e,"first-foot",t>(u?.66:.6),()=>{let _=n.current.clone().addScaledVector(r,.46);_.y=kt.heightAt(_.x,_.z)+.028,ye(_,y,f?.9:.63,.48),u||p==="stomp"?wt(_):d||p==="root"||p==="glide"?on(_,.68,p==="glide"):wn(_,y,f?11:17,.73,.59),(p==="hop"||p==="swim")&&ye(_,o.echo,.59,.55),Ft(u||d||p?"entrance-step":"land",n.id)}),sn(e,"settled",t>.84,()=>{ye(h,y,f?1.15:.88,.58),d||p==="root"?on(h.clone().add(Z(0,.35,0)),1.02):f?wt(h):wn(h,o.accent??y,25,p==="unfurl"||p==="veil"?.74:1.15,.7),Ft(u||d||p?"entrance-settle":"land",n.id),d1(n)}),t>=1&&(c.threshold.constant=1e3)}function Ip(n){if(n.row===0){let t=Cl(1-n.side,n.lane);if(t){let i=Ao()?.hit.lane===n.lane;if(!i&&n.side===0&&n.id!=="mossum")return n.lane===2?-.91:1.04;if(i||n.side===0)return Math.atan2(t.home.x-n.home.x,t.home.z-n.home.z)}}let e=n.lane===0?.5:n.lane===2?-.51:.36;return n.side===0?e:-e}var Lp=new pe(16777215);function d_(n,e){if(n.skin||(n.skin=[],n.root.traverse(t=>{for(let i of[].concat(t.material??[]))i.emissive&&!n.skin.some(r=>r.material===i)&&n.skin.push({material:i,color:i.emissive.clone(),strength:i.emissiveIntensity})})),!(!e&&!n.glaring)){n.glaring=e>0;for(let{material:t,color:i,strength:r}of n.skin)t.emissive.copy(i).lerp(Lp,e),t.emissiveIntensity=r+e*1.5}}function ba(n,e,t,i,r=1,a=Ip(n),s=0,o=0,l=0){let c=n.rig;if(!c)return;c.root.visible=!0,c.root.position.copy(e).add(Z(0,s,0));let[h,u,d]=n.stretch??[1,1,1],f=0;if(t==="idle"&&!me.matches){let _=Ie*2.3+n.home.x*3.1+n.side*1.7,M=Math.sin(_),S=Math.sin(_*.41);u*=1+.014*M,h*=1-.007*M,d*=1-.007*M,l+=S*.018,n.row===0&&Cl(1-n.side,n.lane)&&(o+=.045+.012*M)}if(n.hit&&!me.matches){let _=(Ie-n.hit.start)/.5;if(_>=0&&_<1){let M=n.hit.soft?.4:1,S=Math.exp(-6*_)*Math.cos(17*_)*M;if(d*=1-.2*S,u*=1+.11*S,h*=1+.07*S,f=(1-et(_/.17))*M,n.hit.from){let C=e.clone().sub(n.hit.from).setY(0).normalize();c.root.position.addScaledVector(C,(n.hit.soft?.07:.18+.34*(n.hit.power??0))*Math.exp(-5.5*_)*Math.sin(Math.min(1,_*9)*Math.PI/2))}if(cn()<Rl){let C=cn();c.root.position.x+=Math.sin(C*211)*.022,c.root.position.z+=Math.cos(C*173)*.018}}}d_(c,f);let p=ln<900&&ln/ii<.85?1+ti("stature",.5)*(1-qn):1;c.root.scale.set(h,u,d).multiplyScalar(c.scale*.82*r*p);let v=n.heading??a,m=Math.atan2(Math.sin(a-v),Math.cos(a-v));n.heading=v+m*(me.matches?1:.22),c.root.rotation.set(o,n.heading+(n.spin??0),l,"YXZ"),n.current.copy(e).add(Z(0,s,0));let g=t==="attack"&&n.hit&&!me.matches?Math.sin(et((Ie-n.hit.start)/.27)*Math.PI):0,b=0,x=0;if(t==="idle"&&!me.matches){let _=Cl(1-n.side,n.lane)??wo()?.find(S=>S.side!==n.side);if(_&&_!==n){let S=Math.atan2(_.current.x-e.x,_.current.z-e.z);b=Et.clamp(Math.atan2(Math.sin(S-n.heading),Math.cos(S-n.heading)),-.55,.55)}let M=Math.sin(Ie*.37+n.home.x*5.3+n.side*2.1);x=M>.93?(M-.93)*2.4:0}n.look=(n.look??0)+(b-(n.look??0))*.08;let y=gr(n.id);c.pose({t:me.matches?0:Ie-Lh,action:t,progress:i,recoil:g,charged:n.unit.awake,facing:n.side?-1:1,look:n.look,tilt:x,style:y.kind+(y.combo?"+":""),hand:y.side,power:n.hit?.power??.4}),n.contact.position.copy(e).add(Z(0,.016,0)),n.contact.scale.setScalar(r),n.contact.material.opacity=.75*(1-Math.min(.6,s*1.58)),n.contact.visible=!0}function f_(n,e){let{motion:t,accent:i,echo:r}=pn[n.id],a=Ge(n),s=Ge(e),o=(l,c,h,u,d,f=0,p=i)=>Wt(l,c,p,h,u,d,f);switch(t){case"hop":o(a,s,.23,.041,.44,.17),o(a,s,.46,.026,.55,-.24,r),wn(a,r,26,.76,.47);break;case"swim":o(a,s,-.64,.073,.58,-.34),o(a,s,-.27,.028,.65,.36,r);break;case"unfurl":o(a,s,1.03,.064,.66,.54),wn(s,r,29,.92,.72);break;case"roll":o(a,s,-.48,.093,.65),ye(n.current,r,1.27,.6),ye(e.current,i,1.49,.72);break;case"glide":o(a,s,1.15,.048,.58,-.32),o(a,s,.78,.027,.69,.32,r),on(s,.79,!0);break;case"root":o(n.current.clone(),s,-.33,.047,.69,.51),o(n.current.clone(),s,-.22,.037,.77,-.49,r),on(s,1.09);break;case"veil":o(a,s,.62,.05,.6,-.72),o(a,s,.12,.038,.66,.72,r),Kn(a,r,.65,.3);break;case"stomp":o(a,s,.58,.087,.59),ye(n.current,r,1.84,.77),wt(n.current),wn(a,i,43,1.42,.71),gt(.55);break}Ft("strike-accent",n.id)}var up={core:{pull:.17},jab:{pull:.09},dash:{pull:.14,side:.36},ram:{pull:.3,pitch:.34},sweep:{pull:.15,side:-.3,spin:!0},roll:{pull:.2,tumble:!0},dive:{pull:.12,lift:2.3,pitch:.7},blink:{pull:.1},pounce:{pull:.24,lift:1.5,pitch:.52},slam:{pull:.22,lift:2.7,pitch:.38}},Sl={kazrith(n,e,t){dn(e.home,16742954,1),Ot(Ge(e),16757575,qt(30),2.6,.6,.6),Xn(e.home,t,1.6),Fe(Ge(e),16765562,qt(40),1.2,{rise:1.7,spread:.8})},cindervale(n,e,t){on(Ge(e),1.8,!0),Fe(Ge(e),16769162,qt(34),1.4,{rise:1.2,gravity:1.4,spread:.9}),ye(e.home,10216314,2,.7),va(Ge(n),Ge(e),16769162)},aegisaur(n,e,t){vo(e.home,n.side),wt(e.home),ye(e.home,t,2.2,.7),ye(e.home,16777215,1.5,.5),gt(.4)},prismane(n,e){let t=Ge(e);for(let[i,r]of[16739179,16765286,8054146,7329535,12165375].entries())va(t.clone().add(Z((i-2)*.5,2.4,-.3)),t,r);Kn(t,16777215,2.2,.5),Ot(t,16774084,qt(28),2.4,.5,.2)},lunessa(n,e){let t=Ge(e);Vt(t,12165375,qt(26),1.2,1.5),ut(t,15129855,2,.55),ye(e.home,7032790,2.2,.8),dn(e.home,12165375,.9)},bulo(n,e){for(let t of[1.4,2.1,2.9])ye(e.home,7329535,t,.5+t*.12);Fe(Ge(e),13234687,qt(44),1.1,{rise:2.2,gravity:5,spread:1,size:.08}),ut(Ge(e),10479359,1.9,.45)}},mt=16742954,$t=16757575,ns=16726804,tr=16769696,Ui=5232895,xt=12578815,dp=2068432,Fn=8058336,_n=9429082,Cn=16769162,z0=4168250,wl=16751304,Mn=11565823,At=15129855,ki=7028694,Mi=16743129,is=11125980,Gt=16762218,an=8376575,en=16769930,Bn=16774872,mr=16758062,Nr=10475775,p_=[16739179,16765286,8054146,7329535,12165375],m_={scoriax:{wind(n){ui(ve(n.ground,.14),mt,44,n.lead+.08,{radius:1.25,height:.3,turns:1.5,inward:!0,size:.13}),yn(n.home,ns,3,1,1.4),Pn(n.at,$t,n.lead,.5),On(ve(n.ground,.16),mt,10,1.2,n.lead+.05,{close:.4,turns:1.2,size:.4})},hit(n){On(n.to,$t,9,.9,.32,{close:.1,turns:.8,size:.4}),yn(n.ground,mt,7,1.2,2.2),dn(n.ground,ns,.55),Xn(n.ground,mt,1.3),ze(n.to,mt,1.5,.3),Fe(n.to,tr,26,1.1,{rise:1.6,gravity:-.6,spread:.4})}},vulkit:{wind(n){let e=ve(n.at,.5);ut(e,mt,.9,.3),Vt(e,6969938,4,.9,.5),Fe(e,$t,18,.8,{rise:2.4,spread:.3,gravity:4}),[-.55,0,.5].forEach((t,i)=>Ni(e,ve(Rt(n.ground,n.across,t),.2),i===1?$t:mt,n.lead+i*.12,{arc:2.3,bend:t*.6,size:.5,tail:20}))},hit(n){[-.55,0,.5].forEach((e,t)=>He(t*.12,()=>{let i=Rt(n.ground,n.across,e);ut(ve(i,.25),$t,1.2,.3),Xn(i,mt,.8),wt(i),Fe(ve(i,.2),mt,12,.8,{rise:1.8,spread:.5,gravity:5}),gt(.12,.1)})),Vt(n.to,6969938,5,1.2,.9),yn(n.ground,ns,4,.9,1.8)}},coalossus:{wind(n){Pn(ve(n.at,.2),tr,n.lead,.75),yn(n.home,mt,5,.8,1.2),Kn(ve(n.at,.2),mt,1.3,n.lead)},hit(n){yn(n.ground,mt,9,1.5,2.4),wt(n.ground),ze(n.to,tr,2,.36),gt(.25,.2),[0,1,2,3].forEach(e=>He(e*.07,()=>{let t=Rt(n.ground,n.dir,(e-.8)*.55);dn(t,e%2?$t:mt,.6),Xn(t,ns,.7)})),Fe(n.to,$t,22,1.2,{rise:1.5,spread:.7,gravity:1.5})}},ignarok:{wind(n){On(ve(n.at,.15),mt,12,.32,n.lead,{close:2.8,turns:.5,size:.5,upright:!0,on:n.me}),Pn(ve(n.at,.1),$t,n.lead,.6),Ot(n.at,$t,10,1.2,n.lead,.2)},hit(n){xp(n.at,n.to,mt,$t,.3),Xn(n.ground,mt,1.4),[0,1,2].forEach(e=>He(e*.08,()=>ze(n.at.clone().lerp(n.to,.3+e*.5),e?mt:tr,1.1+e*.75,.34))),Fe(n.to,$t,20,1,{rise:1.2,spread:.8,gravity:-.5})}},solfurn:{wind(n){ui(n.home,mt,60,n.lead+.2,{radius:.5,height:2.2,turns:2.5,size:.13}),Fe(n.at,tr,16,n.lead,{rise:2.2,gravity:-1,spread:.3,size:.07})},hit(n){Ht(n.to,mt,2.7,.5,.34,-1.2),Ht(n.to,$t,2.7,Math.PI-.5,.34,1.2),dn(n.ground,$t,.7),ut(n.to,tr,1.6,.4),Xn(n.ground,mt,1.2),_i(n.ground,$t,26,1.1,{radius:1.1,height:2.6})}},kazrith:{wind(n){let e=ve(n.at,.4);Ht(e,mt,3.3,.55,n.lead,-.9),Ht(e,mt,3.3,Math.PI-.55,n.lead,.9),Pn(ve(n.at,.25),tr,n.lead,1.1),yn(n.home,mt,8,1.3,1.8),ui(n.home,$t,50,n.lead+.2,{radius:.7,height:2.4,turns:1.5})},hit(n){xp(ve(n.at,.2),n.to,mt,tr,.4),yn(n.ground,ns,12,1.9,3),ze(n.to,tr,2.8,.42),_i(n.ground,$t,34,1.6,{radius:1.5,height:3}),[0,1,2,3].forEach(e=>{let t=rs(n.ground,.9,e*1.7+.4);cp(ve(t,.1),e%2?$t:mt,.34,{size:.8,delay:.1+e*.11,lean:Z(-1.4+e*.5,4.6,-.6)}),He(.44+e*.11,()=>{ut(ve(t,.2),$t,1.3,.3),Xn(t,mt,.8),wt(t),gt(.14,.1)})})}},calderon:{wind(n){let e=ve(n.at,.7);dn(n.home,ns,n.lead+.3),Vt(e,6969938,8,1.4,1.2),yn(n.home,mt,9,1.4,2),Ot(e,$t,18,2.2,.6,.9);for(let t=0;t<5;t++)Ni(e,e.clone().add(Z((t-2)*.55,4.4,(t%2-.5)*.6)),t%2?$t:mt,n.lead*.9,{arc:0,size:.5,delay:t*.04,tail:16})},hit(n){vh(n.to.clone().add(Z(-1.3,3.4,0)),n.to,tr,.3,2),He(.2,()=>vh(n.to.clone().add(Z(1.1,3.2,.2)),ve(n.ground,.1),$t,.28,2)),yn(n.ground,mt,14,2.1,3.2),Xn(n.ground,ns,2.1),ze(n.to,tr,2.8,.42),Vt(n.to,6969938,8,1.6,1.3),gt(.3,.25);for(let e=0;e<6;e++){let t=e?rs(n.ground,.75+.25*(e%2),e*1.26):n.ground.clone();cp(ve(t,.1),e%2?$t:mt,.3,{size:.9,delay:e*.1,lean:Z((e-2.5)*.3,4.8,-.4)}),He(.3+e*.1,()=>{ut(ve(t,.2),$t,1.4,.3),Xn(t,mt,.9),wt(t),Fe(ve(t,.2),mt,10,.8,{rise:1.8,spread:.5,gravity:5}),gt(.16,.12)})}}},ondeel:{wind(n){Wt(n.at,n.to,Ui,.9,.09,n.lead+.1,.8),Wt(n.at,n.to,xt,.5,.06,n.lead+.1,-.8),Fe(n.at,xt,14,n.lead,{spread:.5,rise:1.2,gravity:4,size:.07})},hit(n){Ht(n.to,Ui,3,.1,.3,1.6),Fe(n.to,xt,30,.8,{spread:1.2,rise:2,gravity:7,size:.08}),ye(n.ground,Ui,1.9,.7),He(.12,()=>{Wt(n.to,n.at,Fn,.7,.07,.5,.3),Ni(n.to,n.at,Fn,.45,{arc:.6,size:.3}),Ni(n.to,n.at,xt,.5,{arc:.9,bend:.4,size:.24,delay:.06})})}},pearlback:{wind(n){lp(n.home,Fn,.95,n.lead+.25),Pn(ve(n.at,.2),xt,n.lead,.8),ye(n.home,Ui,1.6,n.lead)},hit(n){ma(ve(n.at,.15),Rt(n.to,n.dir,2.2),Fn,.5,.42),ze(n.to,xt,2,.36),ut(n.to,xt,1.5,.35),ye(n.ground,Fn,1.9,.7),ye(n.ground,16777215,1.2,.5),Fe(n.to,xt,26,1.5,{spread:.7,rise:1.3,gravity:-1.2,size:.09})}},glacielle:{wind(n){at("snow",n.ground,xt,2.3,n.lead+.6,{spin:.6}),_i(n.ground,xt,22,n.lead+.3,{radius:1,height:2.4,speed:.5,length:.1}),Vt(n.to,14218495,4,n.lead+.2,.7)},hit(n){as(n.ground,"tide",1.3),xh(n.to,15268863,22,1,1.6),ze(n.to,16777215,2.2,.4),ut(n.to,xt,1.4,.3),Fe(n.to,15268863,18,1.6,{spread:.8,rise:.5,gravity:.3,size:.06})}},marrowave:{wind(n){op(Rt(n.home,n.dir,-.8),Rt(n.ground,n.dir,.3),Ui,n.lead,2),ye(n.home,Ui,1.8,.6),Fe(n.at,xt,16,n.lead,{spread:.7,rise:1.6,gravity:5,size:.08})},hit(n){Fe(n.to,xt,44,1,{spread:1.4,rise:2.6,gravity:7}),ye(n.ground,xt,2.4,.8),ye(n.ground,Ui,1.6,.6),Vt(n.to,9428223,5,.9,.9),ze(n.to,xt,1.8,.3),He(.22,()=>_i(n.ground,xt,20,.8,{radius:1.2,height:1.8}))}},abyssoth:{wind(n){let e=ve(n.to,.75);Kn(e,Fn,.9,n.lead),On(e,Fn,3,.16,n.lead,{turns:1.5,size:.22}),Pn(e,Fn,n.lead,.5),Vt(n.to,2051962,6,n.lead+.3,.9)},hit(n){F0(n.to,Fn,2.7,.34),He(.15,()=>{ut(n.to,xt,1.7,.35),ze(n.to,Fn,1.9,.34),Fe(n.to,xt,22,1.4,{spread:.6,rise:1.2,gravity:-1,size:.08}),Wt(n.to,n.at,Fn,.5,.06,.5),gt(.2,.2)})}},thalmora:{wind(n){ui(n.home,Ui,60,n.lead+.3,{radius:.6,height:2.4,turns:2}),ui(n.home,Fn,40,n.lead+.3,{radius:.9,height:1.8,turns:-1.6}),at("rune",n.ground,Fn,2.8,n.lead+1.3,{spin:-1.2}),_i(n.ground,xt,24,n.lead+.6,{radius:1.5,height:3})},hit(n){dn(n.ground,xt,1),ui(n.ground,Ui,80,1.2,{radius:.5,height:3,turns:3,flare:2.2,size:.12}),On(n.to,xt,8,1.6,.4,{close:.1,turns:1,size:.36}),Fe(n.to,xt,50,1.1,{spread:1.3,rise:3,gravity:7});for(let e of[1.5,2.3,3.1])ye(n.ground,e>2?Ui:xt,e,.5+e*.12);ze(n.to,xt,2.6,.4),He(.3,()=>{ye(n.home,Fn,1.6,.9),Fe(n.at,Fn,14,1.2,{rise:1,gravity:-.5,spread:.4,size:.07})})}},leviarch:{wind(n){let e=ve(n.at,.9);Pn(e,xt,n.lead,.6),[0,1,2].forEach(t=>He(t*n.lead/3.2,()=>{ze(e,t===2?xt:Fn,2.2+t*.7,.5),ye(n.home,Ui,1.6+t*.5,.6),gt(.06,.05)})),op(Rt(n.ground,n.dir,-2.6),n.ground,Ui,n.lead,2.3),op(Rt(n.ground,n.dir,2.2),n.ground,dp,n.lead,2)},hit(n){dn(n.ground,xt,1.1),Fe(n.to,xt,60,1.3,{spread:1.5,rise:3.4,gravity:7});for(let e of[1.6,2.5,3.3])ye(n.ground,e>2?dp:xt,e,.5+e*.12);ze(n.to,xt,2.6,.4),He(.12,()=>ze(n.to,Fn,3.4,.5)),Xn(n.ground,dp,1.8),Vt(n.to,9428223,7,1.2,1.2),gt(.35,.3),He(.5,()=>_i(n.ground,xt,40,1.4,{radius:1.7,height:3.4}))}},cindervale:{wind(n){for(let e of[-.55,.55])at("eye",ve(Rt(n.at,n.across,e),.2),Cn,.95,n.lead+.1,{flat:!1,spin:0,on:n.me});On(n.at,Cn,10,.3,n.lead,{close:3.2,turns:1,size:.2,on:n.me})},hit(n){ui(n.to,Cn,50,.9,{radius:1.3,height:1,turns:1.5,inward:!0,size:.09}),ze(n.to,Cn,1.8,.36),He(.25,()=>Fe(n.to,16774084,20,1.4,{rise:.5,gravity:.5,spread:.6,size:.06}))}},petalynx:{wind(n){ui(n.home,wl,40,n.lead+.2,{radius:.7,height:.9,turns:2,size:.11}),on(n.at,.5)},hit(n){[0,1,2].forEach(e=>He(e*.07,()=>Ht(n.to.clone().add(Z((e-1)*.22,(1-e)*.12,0)),e===1?16777215:wl,1.9,-.9+e*.25,.2,.9))),at("rose",n.ground,wl,2.2,1.5,{spin:.5}),Fe(n.to,wl,28,1.2,{spread:.9,rise:1.4,gravity:2,size:.09}),on(n.to,1.1)}},verdantler:{wind(n){let e=ve(n.at,.45);for(let t of[-1,1])vh(e,e.clone().add(Z(t*.8,1.3,0)),_n,n.lead+.15,2,!0,n.me);Fe(e,Cn,12,n.lead,{rise:1.2,gravity:-.3,spread:.4,size:.07})},hit(n){Ot(n.to,_n,16,2.2,.4,.1),on(n.to,1.3),ze(n.to,Cn,1.8,.32),ye(n.ground,_n,1.9,.7),[0,1,2,3].forEach(e=>He(e*.06,()=>as(Rt(n.ground,n.dir,(e-.5)*.5),"grove",.9)))}},oldbough:{wind(n){yp(n.home,n.ground,z0,n.lead,"grove"),_i(n.ground,_n,18,n.lead+.6,{radius:1.2,height:2.6,speed:.5,length:.12}),ye(n.home,z0,1.7,.7)},hit(n){k0(n.ground,3103260,1.7,1),on(n.to,1.4),ye(n.ground,_n,2,.8),wt(n.ground),Fe(n.to,Cn,14,1.4,{rise:.8,gravity:.4,spread:.7,size:.07})}},sylvara:{wind(n){at("rose",n.home,Cn,2,n.lead+.4,{spin:.4}),Pn(ve(n.at,.4),_n,n.lead,.7),Fe(n.at,Cn,12,n.lead+.2,{rise:.9,gravity:-.2,spread:.6,size:.06})},hit(n){ma(ve(n.at,.4),Rt(n.to,n.dir,1.6),Cn,.26,.36),ut(n.to,Cn,1.5,.35),ye(n.ground,_n,1.8,.7),on(n.to,.9,!0),[0,1,2].forEach(e=>He(.08+e*.1,()=>{let t=rs(n.ground,.85,e*2.1+.4);at("rose",t,e===1?wl:_n,.95,1.3,{spin:.8}),Fe(ve(t,.1),Cn,6,.9,{rise:.9,gravity:.3,spread:.2,size:.06})}))}},heartwood:{wind(n){at("rose",n.home,_n,2.8,n.lead+.8,{spin:.3}),Fe(n.at,Cn,30,n.lead+.3,{rise:2,gravity:-.4,spread:.5,size:.08}),ui(n.home,_n,40,n.lead+.2,{radius:.9,height:1.6,turns:1})},hit(n){let e=ve(n.ground,2.05);ma(n.ground,ve(n.ground,2.2),_n,.75,1.1),as(n.ground,"grove",1.5),On(e,Cn,12,.3,1.1,{close:4.2,turns:.4,size:.75,tilt:.25}),On(e,_n,9,.2,1.1,{close:4.4,turns:-.3,size:.6,rise:.25,tilt:.25}),on(e,2.2,!0),ze(n.to,Cn,2.4,.4),ye(n.ground,_n,2.6,.8),He(.35,()=>_i(n.ground,Cn,34,1.5,{radius:1.6,height:3,speed:.7,length:.14})),He(.3,()=>{ye(n.home,_n,1.8,.9),ye(n.home,16777215,1.1,.6)})}},yggrum:{wind(n){yn(n.home,_n,10,1.4,1.8),ui(n.home,_n,50,n.lead+.2,{radius:1,height:2,turns:1.2}),Pn(ve(n.at,.5),Cn,n.lead,1),on(n.at,1.2)},hit(n){yn(n.ground,_n,12,1.8,3),wt(n.ground),ze(n.to,Cn,2.4,.38),as(n.ground,"grove",1.2),on(n.to,1.5),He(.3,()=>{gt(.5,.45),Ft("slam",n.me.id),k0(n.ground,3103260,1.9,1.35),ye(n.ground,_n,3.1,.9),ye(n.ground,16777215,2.2,.6),ze(n.to,_n,3.2,.45),wt(n.ground),on(ve(n.to,.4),2,!0)})}},vexara:{wind(n){Wt(n.at,n.to,Mn,1.2,.1,n.lead+.15,1.1),Wt(n.at,n.to,Mi,.4,.07,n.lead+.15,-1.1),Vt(n.at,ki,5,n.lead+.2,.8)},hit(n){On(n.to,Mn,8,.8,.7,{map:Ch,size:1.1,turns:1.6,face:!0,close:.55,tilt:.35}),On(n.to,At,5,.5,.6,{map:Ch,size:.8,turns:-1.2,face:!0,tilt:-.3}),ut(n.to,At,1.6,.4),Vt(n.to,ki,6,1,.9)}},mirrow:{wind(n){let e=Rt(n.to,n.dir,-.45);at("pane",e,At,1.8,n.lead+.03,{flat:!1,spin:0,grow:.5}),Kn(e,At,1.2,n.lead*.6)},hit(n){xh(n.to,At,26,1,1.9),ut(n.to,16777215,1.9,.3),ze(n.to,Mn,1.7,.3),Ht(n.to,At,2.2,2.2,.22),[0,1,2].forEach(e=>He(e*.06,()=>va(n.to.clone().add(Z((e-1)*1.3,1.5-.3*e,.4)),n.to,e%2?Mi:At)))}},somnol:{wind(n){at("moon",ve(n.to,1.35),At,1.1,n.lead+.9,{flat:!1,spin:0,rise:.25}),_i(n.ground,At,16,n.lead+.8,{radius:1.1,height:2.4,speed:.35,length:.08}),Vt(n.to,Mn,4,n.lead+.3,.6)},hit(n){[0,1].forEach(e=>He(e*.16,()=>ze(n.to,e?Mn:At,1.6+e*1.2,.6))),Xn(n.ground,ki,1.5),ye(n.ground,Mn,2.1,.9),at("stars",n.ground,At,2,1.6,{spin:.3}),Fe(n.to,At,22,1.8,{rise:.7,gravity:-.3,spread:.5,size:.07}),Vt(n.to,ki,6,1.4,.9)}},revenor:{wind(n){let e=ve(n.at,.75);at("eye",e,Mi,1.3,n.lead+.2,{flat:!1,spin:0,on:n.me}),ze(e,Mn,1.6,n.lead)},hit(n){for(let e of[-.22,.22])Ht(Rt(n.to,n.across,e),At,2,Math.PI/2+e,.22,.5);ut(n.to,Mi,1.4,.3),Vt(n.to,ki,5,1,.8),He(.14,()=>{for(let e=0;e<4;e++)Ni(n.to,ve(n.at,.2),e%2?Mi:Mn,.5,{arc:.5+e*.25,bend:(e-1.5)*.5,size:.26,delay:e*.05})}),He(.7,()=>ut(ve(n.at,.2),Mi,1,.3))}},noctilus:{wind(n){On(n.at,At,10,1.5,n.lead+.2,{map:Rh,size:.3,turns:.6,tilt:.3}),Vt(n.at,ki,5,n.lead+.2,1)},hit(n){Ht(n.to,Mn,3.6,0,.32,2.2),Ot(n.to,At,14,2,.4,.1),He(.2,()=>{Ht(n.to,At,3.9,Math.PI,.34,-2.2),ze(n.to,At,2.2,.36),Fe(n.to,At,24,1.2,{spread:1.2,rise:.8,gravity:.6,size:.08}),gt(.2,.2),Ft("impact",n.me.id)})}},umbralisk:{wind(n){[-1,1,0].forEach((e,t)=>He(t*n.lead/4,()=>at("eye",ve(Rt(n.at,n.across,e*.7),e?.55:.95),e?Mn:Mi,1,n.lead+.3,{flat:!1,spin:0,on:n.me}))),Vt(n.at,ki,8,n.lead+.3,1.2),yn(n.home,ki,6,1.2,1.6)},hit(n){[-1,1,0].forEach((e,t)=>He(t*.13,()=>{va(ve(Rt(n.at,n.across,e*.9),e?.5:1),n.to,e?Mn:Mi),F0(Rt(n.to,n.across,e*.25),e?Mn:Mi,e?1.7:2.7,.28),He(.12,()=>{ut(n.to,At,e?1.2:2.1,.3),gt(e?.14:.4,e?.12:.4),e||Ft("impact",n.me.id)})})),He(.42,()=>{dn(n.ground,Mn,.9),ze(n.to,Mn,2.8,.42),Xn(n.ground,ki,2),Vt(n.to,ki,8,1.4,1.2),Fe(n.to,At,24,1.4,{rise:.8,gravity:-.4,spread:.8,size:.075})})}},lunessa:{wind(n){at("moon",ve(Rt(n.at,n.dir,-.3),.85),At,1.5,n.lead+.3,{flat:!1,spin:0,rise:.3,on:n.me}),On(ve(n.at,.2),Mi,8,.9,n.lead+.3,{turns:.8,size:.22,tilt:.5,on:n.me}),at("stars",n.home,Mn,2.4,n.lead+.6,{spin:.3}),Ni(ve(n.at,1.7),n.to,At,n.lead,{arc:1.5,size:.8,tail:26})},hit(n){Ht(n.to,At,3.4,.9,.34,1.4),at("moon",ve(n.to,.2),At,2,.5,{flat:!1,spin:0,grow:.2}),at("rune",n.ground,Mn,2.8,1.8,{spin:-.8}),_i(n.ground,At,30,1.4,{radius:1.5,height:3,speed:.8}),ze(n.to,At,2.6,.42),Fe(n.to,Mi,18,1.5,{rise:.9,gravity:-.3,spread:.9,size:.08})}},nihilune:{wind(n){let e=ve(n.to,1.12);at("eye",e,Mn,2.2,n.lead+.8,{flat:!1,spin:0,grow:.5}),Pn(e,Mi,n.lead,1.2),ui(n.to,At,60,n.lead,{radius:1.8,height:1.4,turns:1.2,inward:!0,size:.08})},hit(n){let e=ve(n.to,1.12);ma(e,n.ground,Mn,.9,.55),at("disc",n.to,525327,1.9,.5,{flat:!1,dark:!0,spin:0,grow:.6}),Xn(n.ground,ki,2.2),Vt(n.to,ki,8,1.4,1.2),He(.34,()=>{ze(n.to,At,3.4,.5),Ot(n.to,Mn,26,2.8,.5,.1),xh(n.to,Mi,18,1,1.8),Kn(n.to,At,2.4,.4),gt(.45,.4),Ft("impact",n.me.id)})}},tuffel:{wind(n){vo(n.home,n.dir.z<0,n.lead+.5),wt(n.home),at("keyhole",ve(n.at,.1),Gt,.8,n.lead+.1,{flat:!1,spin:0,on:n.me}),Pn(n.at,Gt,n.lead,.5)},hit(n){vo(n.ground,n.dir.z>0,1.1),ze(n.to,is,1.9,.32),wt(n.ground),Ot(n.to,Gt,10,1.5,.35,.2),Vt(ve(n.ground,.25),10335432,5,.9,.9),He(.1,()=>wt(Rt(n.ground,n.dir,.4)))}},keystone:{wind(n){N0(n.ground,n.lead,1,an),at("keyhole",n.ground,an,1.7,n.lead+.6,{spin:0}),ye(n.home,an,1.4,.6)},hit(n){wt(n.ground),ze(n.to,is,2,.34),ye(n.ground,an,2,.7),dn(n.ground,an,.5),Vt(ve(n.ground,.25),10335432,5,.9,.9),gt(.25,.2)}},gearling:{wind(n){at("gear",ve(Rt(n.at,n.across,.5),.25),Gt,1,n.lead+.1,{flat:!1,spin:7,on:n.me}),at("gear",ve(Rt(n.at,n.across,-.45),.55),Gt,.7,n.lead+.1,{flat:!1,spin:-10,on:n.me}),at("clock",n.ground,Gt,2.3,n.lead+1,{spin:5})},hit(n){at("gear",n.to,16769704,2.2,.55,{flat:!1,spin:16,grow:.15}),Ot(n.to,Gt,14,1.9,.4,.2),[0,1,2].forEach(e=>He(e*.09,()=>{wn(n.to,Gt,qt(20),1.3,.5),Ht(n.to,Gt,1.6,e*2.1,.16,1.2),gt(.1,.08)}))}},wardstone:{wind(n){at("rune",n.home,an,2.2,n.lead+.6,{spin:.8}),lp(n.home,an,.9,n.lead+.3)},hit(n){at("rune",n.ground,an,2.5,1.6,{spin:-1}),ze(n.to,is,2,.36),ut(n.to,an,1.4,.3),wt(n.ground),[0,1,2,3].forEach(e=>He(e*.06,()=>dn(rs(n.ground,.7,e*Math.PI/2+.6),an,.7)))}},colossum:{wind(n){wt(n.home),ye(n.home,is,2,.6),gt(.15,.1),Pn(ve(n.at,.5),an,n.lead,.8),yn(n.home,an,5,1,1.4)},hit(n){yn(n.ground,an,9,1.5,2.4),wt(n.ground),ze(n.to,is,2,.34),yp(n.ground,Rt(n.ground,n.dir,2.2),an,.45,"bastion"),He(.26,()=>{gt(.4,.35),Ft("slam",n.me.id),ye(n.ground,16777215,2.6,.6),ye(n.ground,an,3.2,.8),ze(n.to,an,2.8,.4),wt(Rt(n.ground,n.dir,.5))})}},bastior:{wind(n){at("hex",ve(Rt(n.at,n.dir,.45),.2),an,2.1,n.lead+.05,{flat:!1,spin:0,grow:.6}),lp(n.home,an,1.15,n.lead+.3);for(let e of[-.9,.9])dn(Rt(n.home,n.across,e),Gt,n.lead+.5)},hit(n){at("hex",n.to,16777215,3.4,.4,{flat:!1,spin:0,grow:.25}),ze(n.to,an,2.8,.4),He(.1,()=>ze(n.to,is,3.6,.45)),Ot(n.to,an,24,2.6,.5,.15),vo(n.ground,n.dir.z>0,1.2),wt(n.ground),yn(n.ground,an,8,1.5,2.2),He(.2,()=>{ye(n.home,Gt,2,.9),ye(n.home,16777215,1.2,.6)})}},aegisaur:{wind(n){at("keyhole",ve(n.at,.45),Gt,1.5,n.lead+.2,{flat:!1,spin:0,on:n.me}),yn(n.home,Gt,8,1.3,1.8),Pn(ve(n.at,.3),Gt,n.lead,1)},hit(n){for(let e of[-.5,0,.5])ma(ve(Rt(n.at,n.across,e),.3),Rt(n.to,n.dir,1.2),e?an:Gt,.2,.4);at("keyhole",n.ground,Gt,2.8,1.8,{spin:-1.5}),as(n.ground,"bastion",1.3),ze(n.to,Gt,2.6,.4),He(.25,()=>{ye(n.ground,Gt,2.6,.7),wt(n.ground)})}},citadrel:{wind(n){Ky(n.ground,Gt,1.25,n.lead+1.7),N0(n.ground,n.lead,1.3,Gt),yn(n.home,Gt,6,1.1,1.6)},hit(n){wt(n.ground),yn(n.ground,Gt,12,1.9,3),ze(n.to,is,3,.42),Vt(ve(n.ground,.3),10335432,8,1.2,1.3),gt(.3,.25),Xy(n.ground,1.25).forEach((e,t)=>{Ni(e,n.to,Gt,.24,{arc:.5,size:.3,rock:!0,delay:t*.05,tail:10}),He(.24+t*.05,()=>{ut(n.to,Gt,.9,.25),wn(n.to,Gt,qt(10),1,.4),gt(.08,.06)})})}},solette:{wind(n){let e=ve(n.at,.1);Fe(e,en,26,n.lead+.3,{rise:1.6,gravity:-.5,spread:.35,size:.08}),Pn(e,Bn,n.lead,.6),Kn(e,mr,1.2,n.lead)},hit(n){at("sun",n.to,en,2.3,.55,{flat:!1,spin:1.5}),On(n.to,Bn,12,.2,.6,{close:7,turns:.3,size:.26}),dn(n.ground,en,.6),ut(n.to,Bn,1.7,.35),Fe(n.to,en,20,1.3,{rise:1.2,gravity:2.2,spread:.9,size:.08})}},auroram:{wind(n){for(let[e,t,i]of[[8058304,1.9,.9],[7329535,2.3,0],[12165375,2,-.9]])Wt(n.home,n.ground,e,t,.16,n.lead+.6,i);Fe(n.at,8058304,12,n.lead+.2,{rise:1.4,gravity:-.3,spread:.5,size:.07})},hit(n){ui(n.to,Nr,44,.7,{radius:.9,height:.2,turns:2,inward:!0}),_i(n.ground,8058304,22,1.2,{radius:1.2,height:3,speed:.8,length:.6}),_i(n.ground,12165375,16,1.2,{radius:1.4,height:3,speed:.6,length:.6}),ze(n.to,Nr,2,.36),ye(n.ground,8058304,2,.8),ut(n.to,Bn,1.4,.3)}},prismane:{wind(n){let e=ve(n.at,.5);Pn(e,16777215,n.lead,1),ma(ve(n.at,3.4),e,16777215,.22,n.lead+.05)},hit(n){p_.forEach((e,t)=>{He(t*.05,()=>ze(n.to,e,1.2+t*.45,.4)),ye(n.ground,e,1.2+t*.35,.7)}),xh(n.to,16777215,20,.9,1.7)}},heliora:{wind(n){let e=ve(n.at,.3);at("sun",Rt(e,n.dir,-.3),mr,2,n.lead+.3,{flat:!1,spin:.8});for(let t=0;t<7;t++)Ni(e,n.to,t%2?en:mr,n.lead,{arc:.5+Math.abs(t-3)*.12,bend:(t-3)*.42,size:.26,tail:12})},hit(n){for(let e=0;e<7;e++)He(e*.02,()=>ut(n.to.clone().add(Z((e-3)*.1,(e%3-1)*.14,0)),e%2?en:Bn,.8,.25));Ot(n.to,en,12,1.8,.4,.3),on(n.to,1,!0),He(.25,()=>{ye(n.home,mr,1.7,.9),Fe(n.at,en,14,1.2,{rise:.9,gravity:-.4,spread:.4,size:.07})})}},zenithar:{wind(n){let e=ve(n.to,1.02);Wy(e,mr,1.05,n.lead+.6),Ot(e,en,10,1.3,n.lead,0)},hit(n){ma(ve(n.to,1.02),n.ground,en,.4,.36),Ht(n.to,Bn,2.6,.8,.24,1.1),Ht(n.to,en,2.6,Math.PI-.8,.24,-1.1),Ot(n.to,en,18,2.2,.45,.2),ze(n.to,mr,2,.34),Xn(n.ground,mr,1.2)}},astralon:{wind(n){at("stars",ve(Rt(n.at,n.dir,-.4),1.1),Nr,2.8,n.lead+.4,{flat:!1,spin:.15,grow:.7,on:n.me}),On(ve(n.at,.3),en,3,.75,n.lead+.2,{turns:1.2,size:.34,tilt:.4,on:n.me}),On(ve(n.at,.3),Nr,2,1.05,n.lead+.2,{turns:-.9,size:.24,tilt:-.3,on:n.me}),Pn(ve(n.at,.3),Nr,n.lead,.9)},hit(n){let e=ve(n.ground,.5);ui(e,Nr,90,1.1,{radius:1.9,height:.15,turns:1.3,inward:!0,size:.09}),ui(e,12165375,50,1.1,{radius:1.5,height:.1,turns:1.6,inward:!0}),at("stars",n.ground,Nr,3,1.8,{spin:.6}),ut(n.to,Bn,2.2,.45),ze(n.to,en,2.8,.42),[0,1,2].forEach(t=>{let i=rs(n.ground,.7,t*2.1);cp(ve(i,.2),t?Nr:en,.3,{size:.6,delay:.08+t*.12,lean:Z(-1+t,4.6,-.5)}),He(.38+t*.12,()=>{ut(ve(i,.3),Bn,1.4,.3),ze(ve(i,.3),Nr,1.4,.3),gt(.14,.1)})})}},solarch:{wind(n){at("sun",n.home,mr,3,n.lead+.8,{spin:1.2}),at("sun",ve(n.to,.85),en,1.3,n.lead+.2,{flat:!1,spin:.6,rise:.45,grow:.8}),On(ve(n.at,.1),en,10,.4,n.lead,{close:2.5,upright:!0,size:.3,turns:.3,on:n.me})},hit(n){ma(ve(n.to,3.2),n.ground,en,1.3,.7),at("sun",n.ground,en,3.2,1.6,{spin:2}),yn(n.ground,mr,12,1.8,2.6),dn(n.ground,Bn,.9),Ot(n.to,en,28,2.8,.5,.4),On(n.to,Bn,14,.3,.6,{close:7,size:.3,turns:.2}),Xn(n.ground,mr,1.9)}},novaryn:{wind(n){let e=ve(n.at,.35);ze(ve(n.at,.75),Bn,1.5,n.lead),Ht(e,Bn,3,.5,n.lead,-.8),Ht(e,Bn,3,Math.PI-.5,n.lead,.8),Fe(n.at,Bn,24,n.lead+.3,{rise:1.8,gravity:-.6,spread:.6,size:.07})},hit(n){[0,1,2,3].forEach(e=>He(e*.09,()=>{let t=e===3,i=t?n.ground:rs(n.ground,.8,e*2.1+.5);vh(ve(i,4).add(Z((e-1.5)*.5,0,0)),ve(i,.1),t?16777215:en,.26,t?3:1),ut(ve(i,.25),Bn,t?2.2:1,.3),gt(t?.35:.1,t?.3:.08)})),He(.3,()=>{Kn(n.to,Bn,3,.5),[0,1,2].forEach(e=>He(e*.07,()=>ze(n.to,e%2?en:16777215,2+e,.45))),Ot(n.to,Bn,30,3,.55,.2),_i(n.ground,en,30,1.3,{radius:1.7,height:3.2})})}}};function G0(n,e,t,i){let r=Z(e.home.x-n.home.x,0,e.home.z-n.home.z).normalize();return{me:n,foe:e,hue:t,lead:i,at:Ge(n),to:Ge(e),home:n.home.clone(),ground:e.home.clone(),dir:r,across:Z(r.z,0,-r.x)}}function d1(n){let e=ri[n.id].rarity,t=Gn(n.id);e==="legendary"?(me.matches||(yt.dataset.awakening="",os=cn()+1.1),co(.3,.35),gt(.5,.6),dn(n.home,t,1.2),ut(Ge(n),t,2.3,.5),Ot(Ge(n),t,qt(24),2.2,.55),ye(n.home,16777215,2.2,.55),Cp(ri[n.id].faction,Ge(n),n.home,1,t)):e==="epic"?(gt(.25,.3),dn(n.home,t,.9),ye(n.home,t,1.7,.6),Ot(Ge(n),t,qt(12),1.5,.45)):e==="rare"&&ye(n.home,t,1.35,.55)}function g_(n,e,t){let i=e.target,r=n.id,a=gr(r),s=Gn(r),o=a.ranged&&!!n.rig,l=o?.74:.59,c=Math.max(.01,n.home.distanceTo(i.home)),h=Math.max(0,(n.rig?.nose??.5)-.5)*.8+Math.max(0,(i.rig?.nose??.5)-.5)*.5,u=o?.07:e.close?1-(a.gap*(a.staged?1.12:1)+(Qt[r]?.scale??1)*.12+h)/c:r==="ombi"?.4:r==="tuffel"?.11:(Qt[r]?.reach??.24)*.81,d=up[a.kind]??up[Qt[r]?.profile]??up.core,f=o?.4:a.heavy?.36:.46,p=Ee(t/.3),v=et((t-f)/(l-.59+.59-f)),m=v*v*(3-2*v)*v;if(a.combo&&e.close){let K=Ee((t-.33)/.09),ie=Ee((t-.43)/.06),ne=Ee((t-.5)/.09);m=K*.95-ie*.15+ne*.2}let g=Math.sin(et((t-l)/.09)*Math.PI),b=Ee((t-l-.09)/.3),x=(m*(1+.06*g)-d.pull*p*(1-m))*(1-b),y=me.matches?0:u*x*(e.together?.52:1),_=Math.sin(v*Math.PI);n.stretch=me.matches?null:[1+.07*p*(1-v)-.09*_+.05*g,1-.12*p*(1-v)-.07*_+.07*g,1+.05*p*(1-v)+.24*_-.15*g];let M=n.home.clone().lerp(i.home,y),S=Math.atan2(i.home.x-n.home.x,i.home.z-n.home.z);if(r==="ombi"&&!me.matches&&(M.x+=Math.cos(S)*x*.27,M.z-=Math.sin(S)*x*.27),d.side&&!me.matches){let K=Math.sin(et((t-.4)/.22)*Math.PI)*d.side*(a.staged?n.side?-1:1:a.side);M.x+=Math.cos(S)*K,M.z-=Math.sin(S)*K}let C=1,P=S;if(a.kind==="blink"&&e.close&&!me.matches){let K=Ee((t-.28)/.1)*(1-Ee((t-.46)/.07)),ie=Ee((t-.7)/.08)*(1-Ee((t-.84)/.09));C=Math.max(.001,1-Math.max(K,ie)),t>.4&&t<.8?(M.copy(n.home).lerp(i.home,u),M.x+=Math.cos(S)*.42*a.side,M.z-=Math.sin(S)*.42*a.side,P=Math.atan2(i.home.x-M.x,i.home.z-M.z)):M.copy(n.home)}M.y=kt.heightAt(M.x,M.z)+.023;let B=Ip(n),j=Ee(t/.3)*(1-Ee((t-l-.08)/.33)),H=Math.atan2(Math.sin(P-B),Math.cos(P-B)),X=B+H*j;if(n.rig){let K=o?t<.5?t*1.18:.59+(t-.5)*.82:t,ie=o?.22*Ee(t/.42)*(1-Ee((t-.5)/.12)):0,ne=me.matches?0:ie+(o?0:Math.sin(et((t-.43)/.24)*Math.PI)*Math.max(Qt[r].leap,d.lift?.16:0)*(d.lift??1)),oe=Ee(v);n.spin=me.matches||!d.spin||o?0:Math.PI*2*oe*(a.staged?n.side?-1:1:a.side);let de=me.matches?0:o?-.16*Ee(t/.4)*(1-Ee((t-.47)/.06))+.2*Math.sin(et((t-.47)/.2)*Math.PI):(d.pitch??0)*_-.1*p*(1-v)+(d.tumble?Math.PI*2*oe:0);ba(n,M,"attack",K,C,X,ne,de)}else n.card.group.position.copy(M),n.card.group.rotation.x=.03+x*.46*(n.side?1:-1);sn(e,"gather",e.close&&!!n.rig&&t>=.03,()=>Ft("charge",r)),sn(e,"swing",t>=(e.warp&&!o?e.warp.from-.03:.24),()=>{n.rig&&Ft("swing",r),r!=="tuffel"&&r!=="skifer"&&!e.close&&va(Ge(n),Ge(i),s),o&&Pn(Ge(n).add(Z(0,.2,0)),a.hue,e.beats?e.beats.windUp*.5*di:(.5-.24)*e.seconds)}),sn(e,"loose",o&&t>=.5,()=>{l_(n,i,a,e.beats?e.beats.travel*di:(l-.5)*e.seconds),Ft("strike-accent",r)}),sn(e,"vanish",a.kind==="blink"&&e.close&&t>=.3,()=>{Vt(Ge(n),a.hue,5,.6,.6),ut(Ge(n),a.echo,.9,.25)}),sn(e,"appear",a.kind==="blink"&&e.close&&t>=.46,()=>{ut(Ge(n),a.hue,1.1,.25),Fe(Ge(n),a.echo,14,.6,{spread:.5,rise:.6,gravity:-.4,size:.08})}),sn(e,"touch",a.combo&&e.close&&t>=.41,()=>{i.hit={start:Ie,fallen:!1,from:n.home.clone(),soft:!0},Ht(Ge(i).lerp(Ge(n),.25),a.echo,.9*a.grade,a.roll-1.2,.18,.5),E0(.03),Ft("swing",r)}),sn(e,"slam",t>=.56&&r==="tuffel",()=>{ye(M,s,1.77,.63),ye(M,12642047,2.12,.7),wn(M,s,31,1.52,.72),wt(M),gt(.55),Ft("slam",r)}),sn(e,"shale",t>=.53&&r==="skifer",()=>{ye(M,s,1.22,.45),wt(M),Ft("slam",r)}),sn(e,"branches",t>=.42&&r==="mossum",()=>{let K=M.clone().lerp(i.current,.45).add(Z(0,.64,0));on(K,1.04)}),sn(e,"signature",t>=.49&&a.staged,()=>f_(n,i));let V=me.matches?null:m_[r],$=ri[r].rarity==="legendary";sn(e,"grand",t>=.3&&!!(V||Sl[r]&&n.rig),()=>{if(co(V&&$?.52:.34,V&&$?.3:.4),(!V||Sl[r])&&dn(n.home,s,.9),ye(n.home,s,V&&$?1.9:1.5,.6),!V)return;$&&!me.matches&&(yt.dataset.awakening="",os=cn()+1.05,gt(.1,.5),ye(n.home,16777215,1.3,.45));let K=n.rig?e.seconds??(e.close?1.5:1.14):.73,ie=Et.clamp(((e.warp?e.warp.b:l)-et((Ie-e.start)/K))*K,.2,1.3);V.wind(G0(n,i,s,ie))}),sn(e,"contact",t>=l,()=>{let K=e.hit.damage[i.side],ie=et((K+(e.hit.fallen[i.side]?2:0))/5),ne=e.close&&i.motion?.type==="attack"&&i.motion.target===n&&!i.motion.events.has("contact"),oe=e.hit.fallen[i.side]&&!ne;i.hit={start:Ie,fallen:oe,from:n.home.clone(),power:et(K/4)},e.hit.fallen[i.side]&&ne&&(i.doomed={from:n.home.clone(),hit:e.hit}),Sl[r]&&n.rig&&(Sl[r](n,i,s),gt(.45,.5)),V&&(V.hit(G0(n,i,s,0)),gt($?.5:.3,$?.6:.35),$&&(Kn(Ge(i),s,2.6,.45),e.finale||co(.42,.34))),e.finale&&(co(.95,.18),gt(.9,1),ut(Ge(i),16777215,2.2,.45),Ot(Ge(i),s,qt(26),2.4,.55),ye(i.home,16777215,2.6,.6)),E0(e.close?oe?.25:K>=3?.17:.12:oe?.13:K>=3?.09:.06),e.close&&oe&&!e.finale&&co(.25+.32,.3),gt(oe?.8:.22+K*.13,oe?.9:.25+K*.12),c_(n,i,K,oe,o?.08:.3),n.rig&&!me.matches&&o_(n,i,a,ie),window.Animyth.soundscape?.impactLayer?.(et((K+(oe?2:0))/5)),d.lift>2.5&&(gt(.35),wt(i.home)),n.rig&&Ft(a.heavy||a.kind==="erupt"?"slam":"impact",r),i.rig&&oe&&Ft("fall",i.id),e.hit.fallen[i.side]&&!e.hit.fallen[n.side]&&(n.cheer=Ie+(e.beats?.55*di:(1-l)*(e.seconds??1.5)+.12)),Pp(e.hit,i.side,ne),e.close&&(c1(i,K),s_(i,K,e.hit.fallen[i.side]||K>=3))})}function b_(n,e,t){let i=Gn(n.id);if(n.rig?ba(n,n.home,"wake",t):n.card.glowFace.material.opacity=.1+Math.sin(Math.PI*t)*.52,sn(e,"charge",t>.11,()=>{ye(n.home,i,1.17,.73),n.rig&&Ft("charge",n.id)}),sn(e,"dim",t>.05,()=>{me.matches||(yt.dataset.awakening="",os=cn()+1.25)}),!me.matches&&t>.11&&t<.53){let r=Ee((t-.11)/.42);n.stretch=[1+.05*r,1-.07*r,1+.05*r],ba(n,n.home.clone().add(Z(Math.sin(Ie*83)*.012*r,0,0)),"wake",t)}else if(!me.matches&&t>=.53){let r=Math.exp(-7*(t-.53))*Math.cos(28*(t-.53));n.stretch=[1-.1*r,1+.22*r,1-.1*r],ba(n,n.home,"wake",t)}sn(e,"awake",t>.53,()=>{let r=Ge(n);co(.42,.22),gt(.7,1),ut(r,i,2.6,.5),dn(n.home,i,1.1),Ot(r,i,22,2.2,.5),Cp(ri[n.id].faction,r,n.home,1,i),ye(n.home,16777215,2.3,.5),ye(n.home,i,1.65,.69),Kn(r,i,1.75,.65),wn(r,i,37,1.36,.74),n.id==="tuffel"&&vo(n.home,n.side),n.id==="mossum"&&on(Ge(n),1.42),n.rig&&Ft("awake",n.id);for(let a of e.neighbours??[])va(Ge(n),Ge(a),i)})}function v_(n){n.home.lerp(n.wanted,me.matches?1:.22),n.stride=0;let e=n.stance;if(e&&!me.matches){let u=Ee((Ie-e.start)/e.walk),d=Ee((Ie-e.out)/e.back),f=u*(1-d);n.home.copy(n.wanted).lerp(e.mark,f),n.home.y=kt.heightAt(n.home.x,n.home.z)+.018;let p=u<1?u:d>0&&d<1?d:0;n.stride=p?Math.abs(Math.sin(p*Math.PI*3))*Math.sin(p*Math.PI):0,d>=1&&(n.stance=null)}else e&&(n.stance=null);n.current.copy(n.home),n.stretch=null,n.spin=0;let{card:t,contact:i,rig:r,motion:a,unit:s}=n;if(t.group.position.copy(n.home),t.group.scale.setScalar(r?1:.7),t.group.rotation.set(.025,n.side===0?.1:-.095,0),t.glowFace.material.opacity=s.awake?.22:.057,t.front.material.color.setScalar(1),t.group.visible=!r,r?.threshold&&!a?.entrance&&(r.threshold.constant=1e3),r&&a?.type==="enter")t.group.visible=Ie>=a.start,r.root.visible=!1,i.visible=!1;else if(r){let u=n.hit?et((Ie-n.hit.start)/.48):0,d=n.hit?.fallen?Ee((Ie-n.hit.start)/(n.stance?1.05:.47)):0,f=n.cheer&&!n.hit?.fallen&&!n.doomed&&!me.matches?(Ie-n.cheer)/1:-1,p=f>0&&f<1&&!(u>0&&u<1),v=n.hit?.fallen?"fall":u>0&&u<1?"hit":p?"cheer":"idle",m=v==="fall"&&!me.matches?Ee((d-.45)/.55):0;if(m>0&&!n.hit.released){n.hit.released=!0;let g=Gn(n.id),b=Ge(n);ut(b,g,1.5,.42),Fe(b,g,34,1.25,{spread:.55,rise:1.5,gravity:-.5}),Fe(b,16777215,12,.9,{spread:.3,rise:2.1,gravity:-.8,size:.07}),n.stance&&ky(n,b,g)}if(ba(n,n.home,v,v==="fall"?d:p?f:u,1-m,void 0,m*.5+n.stride*.11+(p?Math.abs(Math.sin(f*Math.PI*2))*.34*(1-f*.45):0)),p&&!n.cheered){n.cheered=!0;let g=gr(n.id).hue;ye(n.home,g,1.4,.6),Fe(Ge(n),gr(n.id).echo,26,1.1,{spread:.7,rise:1.8,gravity:2.2,size:.09}),Ot(Ge(n),g,qt(10),1.4,.4,.6),Ft("awake",n.id),n.stance&&(window.Animyth.soundscape?.cry?.(n.id,{volume:.7}),c1(n,0,!0))}}else i.position.copy(n.home).add(Z(0,.013,0)),i.scale.setScalar(.77),i.visible=!0;if(!a||Ie<a.start)return;let o=Ie-a.start,l=a.type==="enter"?a.entrance?a.entrance.profile.seconds:1.63:a.type==="attack"?r?a.seconds??(a.close?1.5:1.14):.73:r?1.28:.7,c=me.matches?1:et(o/l),h=a.warp&&c<1?a.warp.at(c):c;a.entrance?u_(n,a,h):a.type==="enter"&&h_(n,a,h),a.type==="attack"&&g_(n,a,h),a.type==="wake"&&b_(n,a,h),h>=1&&(n.motion=null,n.doomed&&(n.hit={start:Ie,fallen:!0,from:n.doomed.from,power:1},Pp(n.doomed.hit,n.side),n.rig&&Ft("fall",n.id),n.doomed=null))}function x_(n,e){let t=null,i=null,r=[],a=[];if(ss(""),n.name==="reveal"){let o=Y0(n);for(let l of n.events.filter(c=>c.type==="play")){let c=tn.get(l.side+"-"+l.id);if(c)if(c.rig){let h=o.find(u=>u.event===l);Sh(c,"enter",me.matches?0:h?.offset??l.side*.09),h&&(c.motion.entrance=u1(c),a.push({piece:c,entrance:c.motion.entrance,start:c.motion.start})),(!t||c.lane===Mo)&&(t=c)}else ye(c.home,Gn(c.id),.68,.54),wn(Ge(c),Gn(c.id),12,.59,.55)}t&&ss(ga("stepsOut",{card:ri[a[0]?.piece.id??t.id].name}));for(let l of n.events.filter(c=>c.type==="ability")){let c=tn.get(l.side+"-"+l.id);if(c){if(l.id==="tuffel"){let h=c.motion?.entrance,u=h?c.motion.start-Ie+2.1:.89;Ye({duration:u,render(){},clear(){let d=h?c.home.clone().addScaledVector(h.across,1.04):c.home;vo(d,c.side,.72),Ft("guard",c.id)}})}if(l.id==="bulo"&&ye(c.home,Gn(c.id),1.22,.72),l.id==="brontik"&&ye(c.home,Gn(c.id),1.25,.78),l.id==="rillik"||l.id==="cindervale"){let h=tn.get(l.side+"-"+l.target);h&&Ye({duration:1.17,render(){},clear(){let u=Gn(c.id);va(Ge(c),Ge(h),u),ye(h.home,u,1.16,.65)}})}}}}else if(n.name==="awaken"){for(let o of n.events.filter(l=>l.type==="wake")){let l=tn.get(o.side+"-"+o.id);l&&(Sh(l,"wake",.025),l.motion.neighbours=n.events.filter(c=>c.id===o.id&&c.side===o.side&&c.target).map(c=>tn.get(o.side+"-"+c.target)).filter(Boolean),l.rig&&(!t||l.lane===Mo)&&(t=l))}t&&ss(ri[t.id].name+" \xB7 "+fp(t.id,"wake"))}else if(n.name==="call")for(let[o,l]of n.events.entries()){let c=l.kind==="gale"?1-l.side:l.side;for(let h of l.ids??[]){let u=tn.get(c+"-"+h);if(u)for(let[d,f]of[[1.1,1.1],[1.7,1.6],[2.3,2.1]])ye(u.home,my[l.kind],d,f+o*2.3)}}else if(n.name==="clash"){let o=Ie;r=(me.matches?[]:Ap(n)).map(c=>{let h=Ep(c),u={hit:c,plan:h,start:o,length:h.length,pieces:c.ids.map((d,f)=>tn.get(f+"-"+d)).filter(Boolean)};if(o+=h.length,u.pieces.length===2){let[d,f]=u.pieces.map(g=>g.wanted),p=d.clone().lerp(f,.5),v=f.clone().sub(d).setY(0).normalize(),m=.92+((Qt[c.ids[0]]?.scale??1)+(Qt[c.ids[1]]?.scale??1))*.2;u.middle=p,u.pieces.forEach((g,b)=>{if(g.rig&&!g.rig.bulk){let y=new Dt().setFromObject(g.rig.root).getSize(Z(0,0,0));g.rig.bulk=Et.clamp(Math.max(y.x,y.y,y.z)/1.25,1,2.2)||1}let x=p.clone().addScaledVector(v,(b?1:-1)*m);g.stance={mark:x,start:u.start,walk:Il,out:u.start+h.length-.15*di,back:e_}}),u.middle.y=kt.heightAt(p.x,p.z)}return u});let l=r[0]?.hit??n.events.find(c=>c.ids.some(Oi));l&&(i=l.lane,ss(l.ids.filter(Oi).map(c=>fp(c,"strike")).join(" \xB7 ")));for(let c of n.events){let h=c.ids.map((u,d)=>tn.get(d+"-"+u));for(let[u,d]of h.entries()){let f=h[1-u];if((me.matches||!c.damage[1-u])&&Pp(c,1-u),!d||!f||!c.damage[1-u])continue;let p=r.find(m=>m.hit===c),v=me.matches?0:(p?p.start-Ie+p.plan.starts[u]:0)+(d.rig&&d.id==="ombi"?.04:0);Sh(d,"attack",v,f,c),d.motion.close=!!p,d.motion.seconds=p?p.plan.beats[u].seconds:$y(d.id,!1),d.motion.warp=p&&d.rig?Qy(d.id,p.plan.beats[u]):null,d.motion.beats=p?p.plan.beats[u]:null,d.motion.together=!!p?.plan.together,d.doomed=null,d.cheer=null,d.cheered=!1,d.motion.finale=q0&&!!p&&p===r.at(-1)&&u===p.plan.order.at(-1)}}}else if(n.name==="score")for(let[o,l]of(e?.lanes??[]).entries()){let c=Zf[o];l.winner&&ye(Z(c,kt.heightAt(c,0)+.04,0),b0[l.winner===1?0:1],1.28,.63)}a=a.sort((o,l)=>o.start-l.start);let s=i===null?0:(gh(0,i,0).z+gh(1,i,0).z)*.5;r.length&&!me.matches?n1(r[0].hit):a.length||delete yt.dataset.shot,zn=t||i!==null?{lane:t?.lane??i,depth:t?t.home.z+(n.name==="reveal"?t.side?-.31:.31:0):s,phase:n.name,duels:r,arrivals:a,began:Ie,until:r.length?r.at(-1).start+r.at(-1).length+.25:Ie+bp(n)/1e3*Ih-.2}:null}function y_(n){if(ip.has(n))return ip.get(n);let e=document.createElement("canvas");e.width=200,e.height=300;let t=e.getContext("2d"),i=Eh[ri[n].faction].color,r=t.createLinearGradient(0,0,180,270);r.addColorStop(0,"#705a3c"),r.addColorStop(.24,"#171b21"),r.addColorStop(.74,"#131822"),r.addColorStop(1,"#695137"),t.fillStyle=r,t.fillRect(0,0,200,300);for(let[s,o,l]of[[4,7,"#705130"],[10,3,"#f1bc72"],[20,2,i]])t.lineWidth=o,t.strokeStyle=l,t.beginPath(),t.roundRect(s,s,200-s*2,300-s*2,9),t.stroke();t.save(),t.translate(100,150);for(let s of[0,Math.PI/4])t.save(),t.rotate(s),t.strokeStyle=i,t.lineWidth=2,t.strokeRect(-33,-33,66,66),t.restore();t.strokeStyle="#ffdda3",t.lineWidth=4,t.beginPath(),t.moveTo(0,-29),t.quadraticCurveTo(22,-6,0,26),t.quadraticCurveTo(-30,9,0,-29),t.moveTo(0,-10),t.quadraticCurveTo(10,4,0,21),t.quadraticCurveTo(-12,10,0,-10),t.stroke(),t.restore();let a=new En(e);return a.colorSpace=Qe,ip.set(n,a),a}function __(n,e){if(er&&(er.removeFromParent(),er.traverse(m=>{m.geometry?.dispose(),m.material?.map!==In&&!m.userData.sharedMap&&m.material?.map?.dispose(),m.material?.dispose()}),er=null),!e||!pn[e.id]&&e.id!=="bulo")return;let{id:t,lane:i}=e,r=i1(i,n.sides[0].board[i].length),a=2617853;er=new Ve,Le.add(er);let s=(m,g)=>new Ut({color:m,opacity:g,transparent:!0,side:jn,depthWrite:!1,toneMapped:!1});if(pn[t]){let m=$e(er,new Ut({map:y_(t),toneMapped:!1}),new Jt(.69,1.04),r.x,r.y+.011,r.z,!1);m.rotation.set(-Math.PI/2,0,h1(i,0)),m.userData.sharedMap=!0}if(t!=="bulo")return;let o=document.createElement("canvas");o.width=o.height=96;let l=o.getContext("2d");l.strokeStyle="#9ffff4",l.lineWidth=6,l.lineCap="round",l.beginPath(),l.moveTo(10,55),l.bezierCurveTo(32,61,24,24,50,24),l.bezierCurveTo(70,24,62,54,86,52),l.moveTo(10,71),l.bezierCurveTo(30,77,30,58,47,63),l.bezierCurveTo(63,68,70,78,87,68),l.stroke();let c=new En(o);c.colorSpace=Qe;let h=$e(er,new Ut({map:c,transparent:!0,depthWrite:!1,toneMapped:!1}),new Jt(.79,.71),r.x,r.y+.057,r.z,!1);h.rotation.x=-Math.PI/2;let u=Animyth.battle.waveDestination(n.sides[1].board,i);if(u===void 0)return;let d=bo(1,i,0).add(Z(0,.62,0)),f=bo(1,u,0).add(Z(0,.15,0)),p=new na(d,d.clone().lerp(f,.5).add(Z(0,1.08,-.35)),f);$e(er,s(a,.21),new ci(p,32,.057,6,!1),0,0,0,!1),$e(er,s(a,.89),new ci(p,32,.021,6,!1),0,0,0,!1),$e(er,s(a,.87),new ia(.115,.3,4),f.x,f.y,f.z,!1).quaternion.setFromUnitVectors(Z(0,1,0),p.getTangent(1))}function xo(n,e,t,i=null){if(ni={view:n,phase:e,score:t,planned:i},q0=n.round>=(n.rounds??6),!St)return;Ie=mo();let r=new Set;for(let[a,s]of n.sides.entries())for(let[o,l]of s.board.entries())for(let[c,h]of l.entries()){let u=a+"-"+h.id;if(r.add(u),!tn.has(u)){let f=Dy(h.id,a);f.home.copy(bo(a,o,c)),f.rig&&(f.rig.root.visible=!1),tn.set(u,f),!f.rig&&Object.hasOwn(Qt,h.id)&&to([h.id]).then(function p(){let v=tn.get(u);if(!v||v.rig||v!==f)return;if(v.motion||ni.phase){setTimeout(p,900);return}L0(v),tn.delete(u),xo(ni.view,ni.phase,ni.score,ni.planned);let m=tn.get(u);m?.rig&&(Sh(m,"enter",.1),pn[m.id]&&(m.motion.entrance=u1(m)))}).catch(()=>{})}let d=tn.get(u);d.unit=h,d.lane=o,d.row=c,d.wanted.copy(bo(a,o,c))}for(let[a,s]of tn)r.has(a)||(L0(s),tn.delete(a));gp=[...yt.querySelectorAll("[data-anchor]")].map(a=>{let[s,o,l,c]=a.dataset.anchor.split("-"),h=s==="drop",u=h?i1(Number(o),Number(l)):s==="seat"?bo(Number(o),Number(l),Number(c)).add(Z(0,.05,o==="0"?.43:.37)):v0(Number(o),[-.02,.12,.46][Number(o)]);return s==="lane"&&(u.y=kt.heightAt(u.x,u.z)+.065),{element:a,point:u,clearance:h?61:s==="lane"?27:o==="0"?79:0,kind:s,far:s==="seat"&&o!=="0",dropLane:h?Number(o):null,piece:tn.get(a.dataset.pawn),gutter:a.offsetWidth/2+8,half:a.offsetHeight/2,own:s==="seat"&&o==="0"?Number(l):s==="lane"?Number(o):null,rank:s==="lane"?-1:Number(c)}}),Tp.sync(gp),yt.dataset.phase=e?.name??"idle",yt.dataset.legends=[...tn.values()].filter(a=>a.rig).map(a=>a.side+"-"+a.id).join(" "),yo.disabled=!!e||n.outcome!==null||!wo(),yo.disabled&&Ll(),yt.toggleAttribute("data-plan",!!i),(!e||e.name==="score")&&(ss(""),delete yt.dataset.shot),e&&e!==P0&&x_(e,t),P0=e,__(n,i),Dp()}function Th(){let n=yt.getBoundingClientRect();!n.width||!n.height||(ln=n.width,ii=n.height,St.setSize(ln,ii,!1),fo.setSize(ln,ii),f1(),Dp())}function f1(){$0=H0.getBoundingClientRect().top}function p1(){if(Fr>=0)return wo()?.[0].lane;if(!zn||Ie>=zn.until||me.matches)return;let n=Ao();return n?n.hit.lane:zn.arrivals.findLast(e=>Ie>=e.start)?.piece.lane}function Dp(n=p1()){let e=[];for(let t of gp){let{element:i,point:r,clearance:a,piece:s,gutter:o}=t,l=Ao()??(n===void 0&&yt.dataset.phase==="clash"&&!me.matches?zn?.duels.at(-1):null),c=!s||(l?l.pieces.includes(s):n===void 0||s.lane===n);if(i.toggleAttribute("data-off-camera",!c),!c)continue;lo.copy(r),n!==void 0&&s?.rig&&lo.copy(s.current).add(Z(0,.05,.33));let h=l&&s?.rig&&n!==void 0&&ln/ii<.85,u=0;if(h){let g=-(l.side??1),b=s.rig.bulk??1,x=Z(nn.matrixWorld.elements[0],0,nn.matrixWorld.elements[2]).normalize();lo.copy(s.current).addScaledVector(x,g*(.3+.22*b)).add(Z(0,.42,0)),u=g*(o-4)}lo.project(nn);let d=Et.clamp((lo.x+1)*ln*.5+u,o,ln-o),p=n===void 0&&ln<900&&ln/ii<.85?t.kind==="lane"?ti("label",70):t.kind==="seat"?t.far?ti("farplate",24):ti("plate",30):0:0,v=(1-lo.y)*ii*.5+p,m=a&&n===void 0?Math.min(v,$0-a):v;e.push({entry:t,x:d,y:m})}if(n===void 0)for(let t of[0,1,2]){let i=e.filter(a=>a.entry.own===t&&a.entry.half).sort((a,s)=>a.entry.rank<0?-1:s.entry.rank<0?1:s.entry.rank-a.entry.rank),r=1/0;for(let a of i)a.entry.rank>=0&&(a.y=Math.min(a.y,r-a.entry.half-3)),r=Math.min(r,a.y-a.entry.half)}for(let{entry:t,x:i,y:r}of e)t.element.style.setProperty("--pin-x",i.toFixed(1)+"px"),t.element.style.setProperty("--pin-y",r.toFixed(1)+"px")}var V0=new URLSearchParams(location.search),ti=(n,e)=>V0.has(n)?Number(V0.get(n)):e,_p=0,yh=new qa;function M_(n,e,t,i){if(n.side)return n.side;let r=new Set(n.pieces.flatMap(c=>[c.rig?.root,c.card.group,c.contact]).filter(Boolean)),a=c=>{for(let h=c;h;h=h.parent)if(r.has(h))return!0;return!1},s=c=>{let h=Z(n.middle.x+Math.sin(e*c)*t,n.middle.y+i,n.middle.z+Math.cos(e*c)*t),u=0;for(let d of n.pieces)for(let f of[.25,.9]){let p=d.stance.mark.clone().add(Z(0,f,0)),v=p.clone().sub(h);yh.set(h,v.clone().normalize()),yh.far=v.length()-.35,yh.camera=nn,u+=yh.intersectObjects(Le.children,!0).filter(m=>m.object.isMesh&&m.object.visible&&!m.object.material?.transparent&&!a(m.object)).length?1:0}return u},o=n.hit.lane===0?-1:1,l=o;try{let c=s(o);c&&s(-o)<c&&(l=-o)}catch{}return n.side=l}function w_(){let n=ln/ii,e=ln<900||n<.85,t=Fr<0?null:wo(),i=!me.matches&&zn&&zn.until>Ie,r=i&&zn.arrivals.findLast(ce=>Ie>=ce.start),a=Ao(),s=t||a,o=!t&&a?a.pieces:[],l=a?.hit.lane===1,c=r&&(r.piece.lane===1||r.piece.id==="kazrith"),h=i?Ie-(a?.start??zn.began):0,u=t?t[0].lane:r?r.piece.lane:a?.hit.lane??zn?.lane,d=i?1:0,f=cn(),p=Et.clamp((f-_p)*60,.25,12);_p=f;let v=me.matches?1:r?.15:e?.13:.092,m=1-Math.pow(1-v,p);if(qn+=((t?1:d)-qn)*m,r){let ce="entry-"+r.piece.id;yt.dataset.shot!==ce&&(yt.dataset.shot=ce,ss(ga("stepsOut",{card:ri[r.piece.id].name})))}a&&n1(a.hit);let g=r?r.entrance.origin.clone().lerp(r.piece.home,.52+.29*Ee((Ie-r.start-.97)/.69)):null,b=null,x=o.find(ce=>ce.cheer&&!ce.hit?.fallen&&!ce.doomed&&Ie>=ce.cheer-.2)??null,y=x?Ee((Ie-x.cheer+.2)/.5):0,_=o.length===2&&a.middle?a.middle.clone():null;_&&x&&_.lerp(x.current,.45*y).setY(a.middle.y);let M=_?Ee((Ie-a.start)/(Il*1.15)):1,S=g?.x??_?.x??(t||i?Zf[u]*(e?.99:.94):0);rp+=(S-rp)*m;let C=e&&n<.85,P=et((n-1)/.8),B=ti("dyaw",C?.36:.7+.28*P),j=_?Math.max(1,...o.map(ce=>ce.rig?.bulk??1)):1,H=ti("drise",C?6.6:5-.75*P)*(.75+.25*j),X=ti("dreach",C?8.4:9)*(.75+.25*j),V=s&&!t?Ee(h/(a?.length??2.62)):0,$=t?Dh:r?r.entrance.angle-.25+.3*Ee((Ie-r.start)/1.9):_?B*M_(a,B,X,H):s?l?-1.39-.16*V:u===2?-1.01-.32*V:.8+.69*V:i&&zn.phase==="clash"?u===2?-.53:.58:i?.56:e1;ei+=Math.atan2(Math.sin($-ei),Math.cos($-ei))*m;let K=cn(),ie=Math.min(.1,K-R0);R0=K,ho=Math.max(0,ho-ie*1.7),uo=Math.max(0,uo-ie*3.4);let ne=me.matches?0:ho*ho;ap+=((t?.02:g?.z??_?.z??(i?zn.depth:e?n<.85?ti("z",.6):.6:Nn.lookDepth))-ap)*m;let oe=e?0:et((1.72-n)/.36),de=(e?n<.85?ti("w",15.1):13.45:n>2.05?16.3:Nn.fieldWidth)*(1+.3*oe),ee=0,se=_&&!b?o[0].current.clone().sub(o[1].current):null,ue=se?Math.abs(se.x*Math.cos(ei)-se.z*Math.sin(ei)):0,fe=0;if(_)for(let ce of tn.values()){if(ce.lane!==a.hit.lane)continue;let be=ce.current??ce.home;fe=Math.max(fe,Math.abs((be.x-_.x)*Math.cos(ei)-(be.z-_.z)*Math.sin(ei)))}let ge=Math.max(e?5.85-2.25*ee:6.75-2.3*ee,ue+(e?2.3:3),(1-ee)*(fe*2+(e?1.5:1.9))),A=_?Math.max(ti("dw",C?3.1:4),ti("dh",C?2.6:3.9-.6*P)*n)*(.62+.38*j)*(1+.42*(1-M))*(1-.16*y):0,F=(de-qn*(de-(r?e?4.65:5.5:_?A:s?ge:e?6.7:8)))*(1-.055*uo*uo)/n,L=me.matches?0:Math.sin((Ie-Lh)*.29)*.09,k=rp,w=ap,U=e?n<.85?ti("h",15.5):9.75:Nn.elevation,W=(e?9.75:Nn.elevation)-(r?e?6:2.74:s?e?5.15+ee*.48:2.08+ee*1:e?3.45:1.98),N=U+qn*((_?_.y+H:W)-U),I=_?X+(1-qn)*(Nn.distance-X):l?6.12+(1-qn)*5.68:Nn.distance;nn.position.set(k+Math.sin(ei)*I+L+(Math.sin(K*61)+Math.sin(K*97.3+1.3))*.05*ne,N+(l&&!_?.35*qn:0)+(Math.sin(K*73+2.1)+Math.sin(K*113.7))*.055*ne,w+Math.cos(ei)*I),$i.set(k,_?(e?.58:Nn.lookHeight)*(1-qn)+qn*(_.y+ti("dlook",.9)):(e?.58:Nn.lookHeight)+qn*(c?.9:r?.61:.48),w),nn.aspect=n,nn.fov=Et.radToDeg(2*Math.atan(F/(2*nn.position.distanceTo($i)))),nn.lookAt($i);let G=e?0:1-qn,O=e&&n<.85?ti("lift",.035)*(1-qn):0;nn.setViewOffset(ln,ii,ln*Nn.shiftX*G,ii*(Nn.shiftY*G+O),ln,ii),nn.updateMatrixWorld();let D=ei+.4,J=$i.x;Tl.position.set(J+Math.sin(D)*3.7,3.8,$i.z+Math.cos(D)*4.4),Tl.target.position.set(J,.93,$i.z+.18),Tl.intensity=24+60*qn,Al.position.set(J-Math.sin(D)*3.3,3.4,$i.z-Math.cos(D)*3.4),Al.target.position.set(J,1.12,$i.z-.28),Al.intensity=8+30*qn;let le=et(.5-.5*(Math.sin(ei)*-.863+Math.cos(ei)*.505));El.position.set($i.x+Math.sin(ei)*8,6.5,$i.z+Math.cos(ei)*8),El.target.position.copy($i),El.intensity=qn*ti("fill",2.1)*le}function m1(n){wh=requestAnimationFrame(m1),Ah(n)}function Ah(n){if(!St||_o||document.hidden&&!Mh||document.body.classList.contains("world-open"))return;if(!br&&$f){let t=n-$f;bh=t>30&&t<1500?bh+1:t>=1500?bh:0,bh>=20&&(br=!0,St.setPixelRatio(1),Th())}$f=n,Ie=mo(),os&&cn()>os&&(os=0,delete yt.dataset.awakening),w_(),a_();let e=p1();for(let t of tn.values())v_(t),e===void 0||t.lane===e||Ao()||(t.rig&&(t.rig.root.visible=!1),t.contact.visible=!1,t.card.group.visible=!1);for(let t=_h.length-1;t>=0;t--){let i=_h[t],r=et((Ie-i.start)/i.duration);i.render(r),r>=1&&(_h.splice(t,1),i.clear())}Tp.update(Ie,me.matches,Animyth.placement?.aimedLane()??null),kt.update(Ie-Lh,me.matches),Dp(e),St.info.reset(),ln<790||me.matches?St.render(Le,nn):fo.render(),yt.dataset.live||(yt.dataset.live="1")}async function S_(){try{let n=await _0();St=new Xs({canvas:Or,antialias:!0,alpha:!1,powerPreference:"high-performance"}),St.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35)),St.localClippingEnabled=!0,St.info.autoReset=!1,St.toneMapping=Js,St.toneMappingExposure=1.28,St.shadowMap.enabled=!0,St.shadowMap.type=ag,fo=new ah(St),fo.addPass(new sh(Le,nn)),fo.addPass(new Qs(new ae(320,180),.29,.5,.92)),fo.addPass(new oh),kt=T0(Le,In,n),kt.setPlace(Q0??window.Animyth.place??"ember"),Mp(),window.Animyth.bodies&&setTimeout(()=>{window.Animyth.arena.warm(window.Animyth.bodies)},0),document.body.classList.add("battle-live"),yt.dataset.renderer="ready",Or.addEventListener("webglcontextlost",e=>{e.preventDefault(),_o=!0,delete yt.dataset.renderer,document.body.classList.remove("battle-live"),yo.disabled=!0,Ll(),Qf.textContent=ga("flatBoard")}),Or.addEventListener("webglcontextrestored",()=>{_o=!1,document.body.classList.add("battle-live"),yt.dataset.renderer="ready",Qf.textContent=ga("frontFight"),ni&&xo(ni.view,void 0,ni.score,ni.planned),Th()}),new ResizeObserver(Th).observe(yt),new ResizeObserver(f1).observe(H0),Th(),ni&&xo(ni.view,ni.phase,ni.score,ni.planned);try{let e=Z(0,-60,0),t=Z(1.5,-60,0);ye(e,16777215,1,.1),Kn(e,16777215,1,.1),wn(e,16777215,4,1,.1),ut(e,16777215,1,.1),Ot(e,16777215,4,1,.1),Fe(e,16777215,4,.1),dn(e,16777215,.1),Wt(e,t,16777215,.2,.04,.1),Ht(e,16777215,1,0,.1),ze(e,16777215,1,.1),Pn(e,16777215,.1),Ni(e,t,16777215,.1,{rock:!0}),as(e,"grove",.1),wt(e),on(e,.5),va(e,t,16777215),St.compile(Le,nn)}catch(e){console.warn("Effects could not be prepared ahead.",e)}wh=requestAnimationFrame(m1)}catch(n){St=void 0,wh&&cancelAnimationFrame(wh),Qf.textContent=ga("flatBoard"),console.warn("The 3D arena could not start.",n)}}window.Animyth.arena={sync:xo,skip(){po+=1.6,Sp=0,Rl=0,os=0,delete yt.dataset.awakening},resetOrbit:Ll,preferLane:Sy,placeAt(n){let e=Tp.land(n,mo());!St||!e||me.matches||(wn(e.clone().add(Z(0,.09,0)),16761708,24,1.05,.59),Kn(e.clone().add(Z(0,.075,0)),16760167,1.47,.38))},async prepare(n){let e=await Promise.allSettled([...new Set(n.filter(Boolean))].map(t=>to([t])));for(let t of e)t.status==="rejected"&&console.warn("Could not load a combat model.",t.reason)},duration:n=>St&&!_o?bp(n):j0[n.name],async rehearse(n,e,{lane:t=1,damage:i=[2,2],fallen:r=[!1,!1]}={}){await this.prepare([n,e]);let a=l=>[0,1,2].map(c=>c===t?[{id:l,awake:!1,life:3,power:2}]:[]),s={round:1,rounds:4,outcome:null,sides:[{board:a(n)},{board:a(e)}]};xo(s),await new Promise(l=>setTimeout(l,700));let o={name:"clash",events:[{lane:t,ids:[n,e],damage:i,fallen:r}]};return xo(s,o),{seconds:bp(o)/1e3,plan:Ep(o.events[0]),styles:[n,e].map(l=>gr(l).kind)}},style:n=>gr(n),async poses(n,e=["attack","hit","fall","cheer","idle"],{frames:t=8,classic:i=!1,turn:r=Math.PI/2,from:a=0,to:s=1}={}){await this.prepare([n]);let o=vl(n,{classic:i}),l=new Ua;l.background=new pe(2764602),l.add(new sa(16777215,9080729,6));let c=new xi(16777215,7);c.position.set(2,4,3),l.add(c),l.add(o.root),o.root.rotation.y=r;let h=new lr(-1.5,1.5,1.55,-.45,.1,30);h.position.set(0,.6,8),h.lookAt(0,.6,0);let u=240,d=document.createElement("canvas");d.width=u*t,d.height=u*e.length;let f=d.getContext("2d"),p=gr(n),v=p.kind+(p.combo?"+":""),m=new Un(u*2,u*2),g=new Uint8Array(u*u*16),b=f.createImageData(u*2,u*2),x=document.createElement("canvas");x.width=x.height=u*2;for(let[_,M]of e.entries())for(let S=0;S<t;S++){let C=M==="idle"?0:a+(s-a)*S/(t-1);o.pose({t:M==="idle"?S*.9:1,action:M,progress:C,charged:!1,facing:1,style:v,hand:p.side,power:.7}),St.setRenderTarget(m),St.render(l,h),St.readRenderTargetPixels(m,0,0,u*2,u*2,g),St.setRenderTarget(null);for(let P=0;P<u*2;P++)b.data.set(g.subarray((u*2-1-P)*u*8,(u*2-P)*u*8),P*u*8);x.getContext("2d").putImageData(b,0,0),f.drawImage(x,S*u,_*u,u,u),f.fillStyle="#fff",f.font="12px sans-serif",f.fillText(M+" "+C.toFixed(2),S*u+5,_*u+14)}m.dispose(),document.getElementById("filmSheet")?.remove();let y=new Image;return y.id="filmSheet",y.src=d.toDataURL("image/jpeg",.9),y.style.cssText="position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:99999",y.onclick=()=>y.remove(),document.body.append(y),{kind:v,bones:!!o.bones,about:o.about}},async film(n,e,{frames:t=12,cols:i=4,from:r=.3,to:a=null,crop:s=1,...o}={}){let l=await this.rehearse(n,e,o),c=mo(),h=a??l.plan.length+.5,u=[Math.round(ln/i),Math.round(ii/i)],d=document.createElement("canvas");d.width=u[0]*i,d.height=u[1]*Math.ceil(t/i);let f=d.getContext("2d");mp=!0;try{for(let v=0;v<t;v++){let m=r+(h-r)*v/(t-1);for(let g=0;g<5;g++)po=c+m-(4-g)*.004,_p=cn()-.1,Ah(performance.now());f.drawImage(Or,Or.width*(1-s)/2,Or.height*(1-s)*.62,Or.width*s,Or.height*s,v%i*u[0],Math.floor(v/i)*u[1],u[0],u[1]),f.fillStyle="#fff",f.font="14px sans-serif",f.fillText(m.toFixed(2),v%i*u[0]+6,Math.floor(v/i)*u[1]+16)}}finally{mp=!1,pp=cn()}document.getElementById("filmSheet")?.remove();let p=new Image;return p.id="filmSheet",p.src=d.toDataURL("image/jpeg",.85),p.style.cssText="position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:99999",p.onclick=()=>p.remove(),document.body.append(p),l},setSpeed(n){Ih=1.25*n},snap(n=240){Ah(performance.now());let e=document.createElement("canvas");return e.width=n,e.height=Math.round(n*ii/ln),e.getContext("2d").drawImage(Or,0,0,e.width,e.height),e.toDataURL("image/jpeg",.7)},drive(n=!0){return clearInterval(Mh),Mh=n?setInterval(()=>Ah(performance.now()),16):0,!!Mh},settled(){return new Promise(n=>{let e=()=>!zn?.duels.length||mo()>=zn.until?n():setTimeout(e,50);e()})},tier:()=>br?"light":"full",stats:()=>St?{calls:St.info.render.calls,triangles:St.info.render.triangles,textures:St.info.memory.textures,geometries:St.info.memory.geometries,tier:br?"light":"full"}:null,bloom(n=12185738){if(St&&!_o)for(let e of tn.values())e.home&&(ye(e.home,n,1.25,.9),ye(e.home,16777215,.7,.5))},setPlace(n){return Q0=n,kt?.setPlace(n),oo[n]?.name??oo.ember.name},rest(n){Qg(n)},async warm(n){let e=A0=Symbol("warm");await fy;for(let t of new Set(n)){if(e!==A0)return;try{await to([t]),window.Animyth.trail?.mark("model",t)}catch(i){console.warn("Could not load a combat model.",i),window.Animyth.trail?.mark("model-failed",t)}}},census(){let n={};return Le?.traverseVisible(e=>{if(!e.isMesh&&!e.isPoints&&!e.isSprite&&!e.isLine)return;let t=e;for(;t.parent&&t.parent!==Le;)t=t.parent;let i=e,r=[];for(;i&&i!==Le&&r.length<3;)i.name&&r.unshift(i.name),i=i.parent;let a=(t.name||t.type)+" / "+(r[0]??""),s=n[a]??={meshes:0,shadow:0,tris:0,materials:new Set,geometries:new Set,instanced:0},o=e.geometry,l=o?(o.index?o.index.count:o.attributes.position?.count??0)/3:0;s.meshes++,e.castShadow&&s.shadow++,s.tris+=l*(e.isInstancedMesh?e.count:1),e.isInstancedMesh&&s.instanced++;for(let c of[].concat(e.material??[]))s.materials.add(c.uuid);o&&s.geometries.add(o.uuid)}),Object.entries(n).map(([e,t])=>({name:e,meshes:t.meshes,shadow:t.shadow,tris:Math.round(t.tris),materials:t.materials.size,geometries:t.geometries.size,instanced:t.instanced})).sort((e,t)=>t.meshes-e.meshes)},audio:Ty};S_();})();
