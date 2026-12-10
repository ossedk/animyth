(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var om=1;var id=0,lc=1,Cn=2,lm=0;var bn=2;var Yr=100,b0=101,v0=102;var x0=200,y0=201,_0=202,M0=203,Nh=204,kh=205,w0=206,S0=207,T0=208,A0=209,E0=210,R0=211,C0=212,P0=213,I0=214,L0=0,D0=1,U0=2,N0=3,k0=4,O0=5,F0=6,B0=7;var cm=1,hm=2,um=3,cs=4;var dm=6,pm=7,Bp="attached",z0="detached",fm=300,Ya=301,Ja=302,Oh=303,Fh=304,cc=306,gi=1e3,Zr=1001,oo=1002,Tn=1003,rd=1004;var Va=1005;var On=1006,no=1007;var Hi=1008;var xr=1009,mm=1010,gm=1011,lo=1012,ad=1013,Qr=1014,fi=1015,xi=1016,sd=1017,od=1018,Za=1020,bm=35902,vm=1021,xm=1022,mi=1023,ym=1024,_m=1025,co=1026,Qa=1027,ld=1028,cd=1029,Mm=1030,hd=1031;var ud=1033,Pl=33776,Il=33777,Ll=33778,Dl=33779,Bh=35840,zh=35841,Gh=35842,Vh=35843,Hh=36196,Wh=37492,jh=37496,qh=37808,Xh=37809,Kh=37810,Yh=37811,Jh=37812,Zh=37813,Qh=37814,$h=37815,eu=37816,tu=37817,nu=37818,iu=37819,ru=37820,au=37821,Ul=36492,su=36494,ou=36495,wm=36283,lu=36284,cu=36285,hu=36286;var $a=2300,es=2301,Zc=2302,Ha=2400,Wa=2401,Nl=2402,G0=2500,hc=2501,Sm=0,uc=1,To=2;var Ga="",Ze="srgb",Ct="srgb-linear",dc="linear",lt="srgb";var wa=7680;var V0=512,H0=513,W0=514,j0=515,q0=516,X0=517,K0=518,Y0=519,uu=35044;var zp="300 es",ts=2e3,kl=2001,ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gp=1234567,qa=Math.PI/180,ns=180/Math.PI;function Kn(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(cn[255&i]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[255&e]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[63&t|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[255&n]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function qt(i,e,t){return Math.max(e,Math.min(t,i))}function du(i,e){return(i%e+e)%e}function io(i,e,t){return(1-t)*i+t*e}function pi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var vt={DEG2RAD:qa,RAD2DEG:ns,generateUUID:Kn,clamp:qt,euclideanModulo:du,mapLinear:function(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:io,damp:function(i,e,t,n){return io(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(du(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(Gp=i);let e=Gp+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*qa},radToDeg:function(i){return i*ns},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,n,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),h=s((e+n)/2),u=a((e-n)/2),d=s((e-n)/2),p=a((n-e)/2),f=s((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*f,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*f,o*c);break;case"ZYZ":i.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:ut,denormalize:pi},re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class i{constructor(e,t,n,r,a,s,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],v=r[0],m=r[3],g=r[6],b=r[1],x=r[4],y=r[7],_=r[2],M=r[5],T=r[8];return a[0]=s*v+o*b+l*_,a[3]=s*m+o*x+l*M,a[6]=s*g+o*y+l*T,a[1]=c*v+h*b+u*_,a[4]=c*m+h*x+u*M,a[7]=c*g+h*y+u*T,a[2]=d*v+p*b+f*_,a[5]=d*m+p*x+f*M,a[8]=d*g+p*y+f*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-n*a*h+n*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,p=c*a-s*l,f=t*u+n*d+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=u*v,e[1]=(r*c-h*n)*v,e[2]=(o*n-r*s)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(s*t-n*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new Ve;function Tm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function J0(){let i=ho("canvas");return i.style.display="block",i}var Vp={};function to(i){i in Vp||(Vp[i]=!0,console.warn(i))}var Ye={enabled:!0,workingColorSpace:Ct,spaces:{},convert:function(i,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===lt&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===lt&&(i.r=Xa(i.r),i.g=Xa(i.g),i.b=Xa(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ga?dc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Wi(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Xa(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Hp=[.64,.33,.3,.6,.15,.06],Wp=[.2126,.7152,.0722],jp=[.3127,.329],qp=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xp=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Sa;Ye.define({[Ct]:{primaries:Hp,whitePoint:jp,transfer:dc,toXYZ:qp,fromXYZ:Xp,luminanceCoefficients:Wp,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:Hp,whitePoint:jp,transfer:lt,toXYZ:qp,fromXYZ:Xp,luminanceCoefficients:Wp,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}});var pu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Sa===void 0&&(Sa=ho("canvas")),Sa.width=e.width,Sa.height=e.height;let n=Sa.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Sa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Wi(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Wi(t[n]/255)):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Z0=0,Ol=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push($c(r[s].image)):a.push($c(r[s]))}else a=$c(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function $c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Q0=0,Qt=class i extends ji{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Kn(),this.name="",this.source=new Ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case Zr:e.x=e.x<0?0:1;break;case oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case Zr:e.y=e.y<0?0:1;break;case oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null,Qt.DEFAULT_MAPPING=fm,Qt.DEFAULT_ANISOTROPY=1;var st=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(p+1)/2,_=(g+1)/2,M=(h+d)/4,T=(u+v)/4,C=(f+m)/4;return x>y&&x>_?x<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(x),r=M/n,a=T/n):y>_?y<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),n=M/r,a=C/r):_<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(_),n=T/a,r=C/a),this.set(n,r,a,t),this}let b=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-f)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fu=class extends ji{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let a=new Qt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ol(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends fu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fl=class extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mu=class extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=a[s+0],p=a[s+1],f=a[s+2],v=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=v);if(u!==v||l!==d||c!==p||h!==f){let m=1-o,g=l*d+c*p+h*f+u*v,b=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let _=Math.sqrt(x),M=Math.atan2(_,g*b);m=Math.sin(m*M)/_,o=Math.sin(o*M)/_}let y=o*b;if(l=l*m+d*y,c=c*m+p*y,h=h*m+f*y,u=u*m+v*y,m===1-o){let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,a,s){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=a[s],d=a[s+1],p=a[s+2],f=a[s+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(a/2),d=l(n/2),p=l(r/2),f=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-n*c,this._z=a*h+s*c+n*l-r*o,this._w=s*h-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+n*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),h=2*(o*t-a*r),u=2*(a*n-s*t);return this.x=t+l*c+s*u-o*h,this.y=n+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eh.copy(this).projectOnVector(e),this.sub(eh)}reflect(e){return this.sub(eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eh=new S,Kp=new Mt,gt=class{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,hi):hi.fromBufferAttribute(a,s),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(e.matrixWorld),this.union(Yo)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vs),Jo.subVectors(this.max,Vs),Ta.subVectors(e.a,Vs),Aa.subVectors(e.b,Vs),Ea.subVectors(e.c,Vs),cr.subVectors(Aa,Ta),hr.subVectors(Ea,Aa),Vr.subVectors(Ta,Ea);let t=[0,-cr.z,cr.y,0,-hr.z,hr.y,0,-Vr.z,Vr.y,cr.z,0,-cr.x,hr.z,0,-hr.x,Vr.z,0,-Vr.x,-cr.y,cr.x,0,-hr.y,hr.x,0,-Vr.y,Vr.x,0];return!!th(t,Ta,Aa,Ea,Jo)&&(t=[1,0,0,0,1,0,0,0,1],!!th(t,Ta,Aa,Ea,Jo)&&(Zo.crossVectors(cr,hr),t=[Zo.x,Zo.y,Zo.z],th(t,Ta,Aa,Ea,Jo)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(hi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ki=[new S,new S,new S,new S,new S,new S,new S,new S],hi=new S,Yo=new gt,Ta=new S,Aa=new S,Ea=new S,cr=new S,hr=new S,Vr=new S,Vs=new S,Jo=new S,Zo=new S,Hr=new S;function th(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){Hr.fromArray(i,a);let o=r.x*Math.abs(Hr.x)+r.y*Math.abs(Hr.y)+r.z*Math.abs(Hr.z),l=e.dot(Hr),c=t.dot(Hr),h=n.dot(Hr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $0=new gt,Hs=new S,nh=new S,An=class{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$0.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hs.subVectors(e,this.center);let t=Hs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Hs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hs.copy(e.center).add(nh)),this.expandByPoint(Hs.copy(e.center).sub(nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Oi=new S,ih=new S,Qo=new S,ur=new S,rh=new S,$o=new S,ah=new S,qi=class{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ih.copy(e).add(t).multiplyScalar(.5),Qo.copy(t).sub(e).normalize(),ur.copy(this.origin).sub(ih);let a=.5*e.distanceTo(t),s=-this.direction.dot(Qo),o=ur.dot(this.direction),l=-ur.dot(Qo),c=ur.lengthSq(),h=Math.abs(1-s*s),u,d,p,f;if(h>0)if(u=s*l-o,d=s*o-l,f=a*h,u>=0)if(d>=-f)if(d<=f){let v=1/h;u*=v,d*=v,p=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ih).addScaledVector(Qo,d),p}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),r=Oi.dot(Oi)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,r,a){rh.subVectors(t,e),$o.subVectors(n,e),ah.crossVectors(rh,$o);let s,o=this.direction.dot(ah);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}ur.subVectors(this.origin,e);let l=s*this.direction.dot($o.crossVectors(ur,$o));if(l<0)return null;let c=s*this.direction.dot(rh.cross(ur));if(c<0||l+c>o)return null;let h=-s*ur.dot(ah);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class i{constructor(e,t,n,r,a,s,o,l,c,h,u,d,p,f,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,h,u,d,p,f,v,m)}set(e,t,n,r,a,s,o,l,c,h,u,d,p,f,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ra.setFromMatrixColumn(e,0).length(),a=1/Ra.setFromMatrixColumn(e,1).length(),s=1/Ra.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,f=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=f+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,v=c*u;t[0]=d+v*o,t[4]=f*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-f,t[6]=v+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,v=c*u;t[0]=d-v*o,t[4]=-s*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,f=o*h,v=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=f*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,p=s*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=s*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(e1,e,t1)}lookAt(e,t,n){let r=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),dr.crossVectors(n,Un),dr.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),dr.crossVectors(n,Un)),dr.normalize(),el.crossVectors(Un,dr),r[0]=dr.x,r[4]=el.x,r[8]=Un.x,r[1]=dr.y,r[5]=el.y,r[9]=Un.y,r[2]=dr.z,r[6]=el.z,r[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],v=n[6],m=n[10],g=n[14],b=n[3],x=n[7],y=n[11],_=n[15],M=r[0],T=r[4],C=r[8],P=r[12],B=r[1],j=r[5],H=r[9],X=r[13],G=r[2],Q=r[6],Z=r[10],te=r[14],ne=r[3],ce=r[7],de=r[11],$=r[15];return a[0]=s*M+o*B+l*G+c*ne,a[4]=s*T+o*j+l*Q+c*ce,a[8]=s*C+o*H+l*Z+c*de,a[12]=s*P+o*X+l*te+c*$,a[1]=h*M+u*B+d*G+p*ne,a[5]=h*T+u*j+d*Q+p*ce,a[9]=h*C+u*H+d*Z+p*de,a[13]=h*P+u*X+d*te+p*$,a[2]=f*M+v*B+m*G+g*ne,a[6]=f*T+v*j+m*Q+g*ce,a[10]=f*C+v*H+m*Z+g*de,a[14]=f*P+v*X+m*te+g*$,a[3]=b*M+x*B+y*G+_*ne,a[7]=b*T+x*j+y*Q+_*ce,a[11]=b*C+x*H+y*Z+_*de,a[15]=b*P+x*X+y*te+_*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*l*u-r*c*u-a*o*d+n*c*d+r*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+a*s*d-r*s*p+r*c*h-a*l*h)+e[11]*(+t*c*u-t*o*p-a*s*u+n*s*p+a*o*h-n*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*s*u-n*s*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],v=e[13],m=e[14],g=e[15],b=u*m*c-v*d*c+v*l*p-o*m*p-u*l*g+o*d*g,x=f*d*c-h*m*c-f*l*p+s*m*p+h*l*g-s*d*g,y=h*v*c-f*u*c+f*o*p-s*v*p-h*o*g+s*u*g,_=f*u*l-h*v*l-f*o*d+s*v*d+h*o*m-s*u*m,M=t*b+n*x+r*y+a*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=b*T,e[1]=(v*d*a-u*m*a-v*r*p+n*m*p+u*r*g-n*d*g)*T,e[2]=(o*m*a-v*l*a+v*r*c-n*m*c-o*r*g+n*l*g)*T,e[3]=(u*l*a-o*d*a-u*r*c+n*d*c+o*r*p-n*l*p)*T,e[4]=x*T,e[5]=(h*m*a-f*d*a+f*r*p-t*m*p-h*r*g+t*d*g)*T,e[6]=(f*l*a-s*m*a-f*r*c+t*m*c+s*r*g-t*l*g)*T,e[7]=(s*d*a-h*l*a+h*r*c-t*d*c-s*r*p+t*l*p)*T,e[8]=y*T,e[9]=(f*u*a-h*v*a-f*n*p+t*v*p+h*n*g-t*u*g)*T,e[10]=(s*v*a-f*o*a+f*n*c-t*v*c-s*n*g+t*o*g)*T,e[11]=(h*o*a-s*u*a-h*n*c+t*u*c+s*n*p-t*o*p)*T,e[12]=_*T,e[13]=(h*v*r-f*u*r+f*n*d-t*v*d-h*n*m+t*u*m)*T,e[14]=(f*o*r-s*v*r-f*n*l+t*v*l+s*n*m-t*o*m)*T,e[15]=(s*u*r-h*o*r+h*n*l-t*u*l-s*n*d+t*o*d)*T,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,p=a*h,f=a*u,v=s*h,m=s*u,g=o*u,b=l*c,x=l*h,y=l*u,_=n.x,M=n.y,T=n.z;return r[0]=(1-(v+g))*_,r[1]=(p+y)*_,r[2]=(f-x)*_,r[3]=0,r[4]=(p-y)*M,r[5]=(1-(d+g))*M,r[6]=(m+b)*M,r[7]=0,r[8]=(f+x)*T,r[9]=(m-b)*T,r[10]=(1-(d+v))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,a=Ra.set(r[0],r[1],r[2]).length(),s=Ra.set(r[4],r[5],r[6]).length(),o=Ra.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],ui.copy(this);let l=1/a,c=1/s,h=1/o;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=c,ui.elements[5]*=c,ui.elements[6]*=c,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,t.setFromRotationMatrix(ui),n.x=a,n.y=s,n.z=o,this}makePerspective(e,t,n,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),p,f;if(o===ts)p=-(s+a)/(s-a),f=-2*s*a/(s-a);else{if(o!==kl)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),f=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(s-a),d=(t+e)*c,p=(n+r)*h,f,v;if(o===ts)f=(s+a)*u,v=-2*u;else{if(o!==kl)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=a*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ra=new S,ui=new Ae,e1=new S(0,0,0),t1=new S(1,1,1),dr=new S,el=new S,Un=new S,Yp=new Ae,Jp=new Mt,Ai=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jp.setFromEuler(this),this.setFromQuaternion(Jp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},n1=0,Zp=new S,Ca=new Mt,Fi=new Ae,tl=new S,Ws=new S,i1=new S,r1=new Mt,Qp=new S(1,0,0),$p=new S(0,1,0),ef=new S(0,0,1),tf={type:"added"},a1={type:"removed"},Pa={type:"childadded",child:null},sh={type:"childremoved",child:null},ot=class i extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new S,t=new Ai,n=new Mt,r=new S(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Ve}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.multiply(Ca),this}rotateOnWorldAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.premultiply(Ca),this}rotateX(e){return this.rotateOnAxis(Qp,e)}rotateY(e){return this.rotateOnAxis($p,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return Zp.copy(e).applyQuaternion(this.quaternion),this.position.add(Zp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qp,e)}translateY(e){return this.translateOnAxis($p,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tl.copy(e):tl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Ws,tl,this.up):Fi.lookAt(tl,Ws,this.up),this.quaternion.setFromRotationMatrix(Fi),r&&(Fi.extractRotation(r.matrixWorld),Ca.setFromRotationMatrix(Fi),this.quaternion.premultiply(Ca.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a1),sh.child=e,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,i1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,r1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),f=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=r,n;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};ot.DEFAULT_UP=new S(0,1,0),ot.DEFAULT_MATRIX_AUTO_UPDATE=!0,ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new S,Bi=new S,oh=new S,zi=new S,Ia=new S,La=new S,nf=new S,lh=new S,ch=new S,hh=new S,uh=new st,dh=new st,ph=new st,Vi=class i{constructor(e=new S,t=new S,n=new S){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),di.subVectors(e,t),r.cross(di);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){di.subVectors(r,t),Bi.subVectors(n,t),oh.subVectors(e,t);let s=di.dot(di),o=di.dot(Bi),l=di.dot(oh),c=Bi.dot(Bi),h=Bi.dot(oh),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(s*h-o*l)*d;return a.set(1-p-f,f,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zi)!==null&&zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,zi.x),l.addScaledVector(s,zi.y),l.addScaledVector(o,zi.z),l)}static getInterpolatedAttribute(e,t,n,r,a,s){return uh.setScalar(0),dh.setScalar(0),ph.setScalar(0),uh.fromBufferAttribute(e,t),dh.fromBufferAttribute(e,n),ph.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(uh,a.x),s.addScaledVector(dh,a.y),s.addScaledVector(ph,a.z),s}static isFrontFacing(e,t,n,r){return di.subVectors(n,t),Bi.subVectors(e,t),di.cross(Bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),.5*di.cross(Bi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,o;Ia.subVectors(r,n),La.subVectors(a,n),lh.subVectors(e,n);let l=Ia.dot(lh),c=La.dot(lh);if(l<=0&&c<=0)return t.copy(n);ch.subVectors(e,r);let h=Ia.dot(ch),u=La.dot(ch);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(n).addScaledVector(Ia,s);hh.subVectors(e,a);let p=Ia.dot(hh),f=La.dot(hh);if(f>=0&&p<=f)return t.copy(a);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(La,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return nf.subVectors(a,r),o=(u-h)/(u-h+(p-f)),t.copy(r).addScaledVector(nf,o);let g=1/(m+v+d);return s=v*g,o=d*g,t.copy(n).addScaledVector(Ia,s).addScaledVector(La,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},nl={h:0,s:0,l:0};function fh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ye.workingColorSpace){if(e=du(e,1),t=qt(t,0,1),n=qt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=fh(s,a,e+1/3),this.g=fh(s,a,e),this.b=fh(s,a,e-1/3)}return Ye.toWorkingColorSpace(this,r),this}setStyle(e,t=Ze){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ze){let n=Am[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Xa(e.r),this.g=Xa(e.g),this.b=Xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ze){return Ye.fromWorkingColorSpace(hn.copy(this),e),65536*Math.round(qt(255*hn.r,0,255))+256*Math.round(qt(255*hn.g,0,255))+Math.round(qt(255*hn.b,0,255))}getHexString(e=Ze){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(hn.copy(this),t);let n=hn.r,r=hn.g,a=hn.b,s=Math.max(n,r,a),o=Math.min(n,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case n:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-n)/u+2;break;case a:l=(n-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Ze){Ye.fromWorkingColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,r=hn.b;return e!==Ze?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+t,pr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pr),e.getHSL(nl);let n=io(pr.h,nl.h,t),r=io(pr.s,nl.s,t),a=io(pr.l,nl.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new fe;fe.NAMES=Am;var s1=0,En=class extends ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Kn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=kh,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nh&&(n.blendSrc=this.blendSrc),this.blendDst!==kh&&(n.blendDst=this.blendDst),this.blendEquation!==Yr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wa&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wa&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wa&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wt=class extends En{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fy=o1();function o1(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var Vt=new S,il=new re,at=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uu,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)il.fromBufferAttribute(this,t),il.applyMatrix3(e),this.setXY(t,il.x,il.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array),a=ut(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uu&&(e.usage=this.usage),e}};var Bl=class extends at{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zl=class extends at{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ie=class extends at{constructor(e,t,n){super(new Float32Array(e),t,n)}},l1=0,Xn=new Ae,mh=new ot,Da=new S,Nn=new gt,js=new gt,Zt=new S,Be=class i extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tm(e)?zl:Bl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Ve().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return mh.lookAt(e),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Da).negate(),this.translate(Da.x,Da.y,Da.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ie(n,3))}else{for(let n=0,r=t.count;n<r;n++){let a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Nn.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new S,1/0);if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];js.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(Nn.min,js.min),Nn.expandByPoint(Zt),Zt.addVectors(Nn.max,js.max),Nn.expandByPoint(Zt)):(Nn.expandByPoint(js.min),Nn.expandByPoint(js.max))}Nn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Zt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Zt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zt.fromBufferAttribute(o,c),l&&(Da.fromBufferAttribute(e,c),Zt.add(Da)),r=Math.max(r,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new at(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new S,l[C]=new S;let c=new S,h=new S,u=new S,d=new re,p=new re,f=new re,v=new S,m=new S;function g(C,P,B){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,B),d.fromBufferAttribute(a,C),p.fromBufferAttribute(a,P),f.fromBufferAttribute(a,B),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let j=1/(p.x*f.y-f.x*p.y);isFinite(j)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(j),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(j),o[C].add(v),o[P].add(v),o[B].add(v),l[C].add(m),l[P].add(m),l[B].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,P=b.length;C<P;++C){let B=b[C],j=B.start;for(let H=j,X=j+B.count;H<X;H+=3)g(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let x=new S,y=new S,_=new S,M=new S;function T(C){_.fromBufferAttribute(r,C),M.copy(_);let P=o[C];x.copy(P),x.sub(_.multiplyScalar(_.dot(P))).normalize(),y.crossVectors(M,P);let B=y.dot(l[C])<0?-1:1;s.setXYZW(C,x.x,x.y,x.z,B)}for(let C=0,P=b.length;C<P;++C){let B=b[C],j=B.start;for(let H=j,X=j+B.count;H<X;H+=3)T(e.getX(H+0)),T(e.getX(H+1)),T(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new at(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new S,a=new S,s=new S,o=new S,l=new S,c=new S,h=new S,u=new S;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,m),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new at(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rf=new Ae,Wr=new qi,rl=new An,af=new S,al=new S,sl=new S,ol=new S,gh=new S,ll=new S,sf=new S,cl=new S,je=class extends ot{constructor(e=new Be,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){ll.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(gh.fromBufferAttribute(u,e),s?ll.addScaledVector(gh,h):ll.addScaledVector(gh.sub(t),h))}t.add(ll)}return t}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(a),Wr.copy(e.ray).recast(e.near),rl.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(rl,af)===null||Wr.origin.distanceToSquared(af)>(e.far-e.near)**2))return;rf.copy(a).invert(),Wr.copy(e.ray).applyMatrix4(rf),n.boundingBox!==null&&Wr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Wr)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=s[m.materialIndex];for(let b=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));b<x;b+=3)r=hl(this,g,e,n,c,h,u,o.getX(b),o.getX(b+1),o.getX(b+2)),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);f<v;f+=3)r=hl(this,s,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=s[m.materialIndex];for(let b=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));b<x;b+=3)r=hl(this,g,e,n,c,h,u,b,b+1,b+2),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);f<v;f+=3)r=hl(this,s,e,n,c,h,u,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function hl(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,al),i.getVertexPosition(l,sl),i.getVertexPosition(c,ol);let h=(function(u,d,p,f,v,m,g,b){let x;if(x=d.side===1?f.intersectTriangle(g,m,v,!0,b):f.intersectTriangle(v,m,g,d.side===0,b),x===null)return null;cl.copy(b),cl.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(cl);return y<p.near||y>p.far?null:{distance:y,point:cl.clone(),object:u}})(i,e,t,n,al,sl,ol,sf);if(h){let u=new S;Vi.getBarycoord(sf,al,sl,ol,u),r&&(h.uv=Vi.getInterpolatedAttribute(r,o,l,c,u,new re)),a&&(h.uv1=Vi.getInterpolatedAttribute(a,o,l,c,u,new re)),s&&(h.normal=Vi.getInterpolatedAttribute(s,o,l,c,u,new S),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new S,materialIndex:0};Vi.getNormal(al,sl,ol,d.normal),h.face=d,h.barycoord=u}return h}var Xi=class i extends Be{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;function f(v,m,g,b,x,y,_,M,T,C,P){let B=y/T,j=_/C,H=y/2,X=_/2,G=M/2,Q=T+1,Z=C+1,te=0,ne=0,ce=new S;for(let de=0;de<Z;de++){let $=de*j-X;for(let ae=0;ae<Q;ae++){let ue=ae*B-H;ce[v]=ue*b,ce[m]=$*x,ce[g]=G,c.push(ce.x,ce.y,ce.z),ce[v]=0,ce[m]=0,ce[g]=M>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(ae/T),u.push(1-de/C),te+=1}}for(let de=0;de<C;de++)for(let $=0;$<T;$++){let ae=d+$+Q*de,ue=d+$+Q*(de+1),pe=d+($+1)+Q*(de+1),me=d+($+1)+Q*de;l.push(ae,ue,me),l.push(ue,pe,me),ne+=6}o.addGroup(p,ne,P),p+=ne,d+=te}f("z","y","x",-1,-1,n,t,e,s,a,0),f("z","y","x",1,-1,n,t,-e,s,a,1),f("x","z","y",1,1,e,n,t,r,s,2),f("x","z","y",1,-1,e,n,-t,r,s,3),f("x","y","z",1,-1,e,t,n,r,a,4),f("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=is(i[t]);for(let r in n)e[r]=n[r]}return e}function Em(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var Pi={clone:is,merge:fn},nt=class extends En{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},po=class extends ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=ts}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fr=new S,of=new re,lf=new re,Et=class extends po{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ns*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*qa*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ns*Math.atan(Math.tan(.5*qa*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fr.x,fr.y).multiplyScalar(-e/fr.z),fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fr.x,fr.y).multiplyScalar(-e/fr.z)}getViewSize(e,t){return this.getViewBounds(e,of,lf),t.subVectors(lf,of)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*qa*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ua=-90,gu=class extends ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Et(Ua,1,e,t);r.layers=this.layers,this.add(r);let a=new Et(Ua,1,e,t);a.layers=this.layers,this.add(a);let s=new Et(Ua,1,e,t);s.layers=this.layers,this.add(s);let o=new Et(Ua,1,e,t);o.layers=this.layers,this.add(o);let l=new Et(Ua,1,e,t);l.layers=this.layers,this.add(l);let c=new Et(Ua,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===ts)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==kl)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,a),e.setRenderTarget(n,1,r),e.render(t,s),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Gl=class extends Qt{constructor(e,t,n,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Ya,n,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bu=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Gl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:On}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xi(5,5,5),a=new nt({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new je(r,a),o=t.minFilter;return t.minFilter===Hi&&(t.minFilter=On),new gu(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}},bh=new S,c1=new S,h1=new Ve,kn=class{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bh.subVectors(n,t).cross(c1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(bh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||h1.getNormalMatrix(e),r=this.coplanarPoint(bh).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},jr=new An,ul=new S,rs=class{constructor(e=new kn,t=new kn,n=new kn,r=new kn,a=new kn,s=new kn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],f=r[9],v=r[10],m=r[11],g=r[12],b=r[13],x=r[14],y=r[15];if(n[0].setComponents(l-a,d-c,m-p,y-g).normalize(),n[1].setComponents(l+a,d+c,m+p,y+g).normalize(),n[2].setComponents(l+s,d+h,m+f,y+b).normalize(),n[3].setComponents(l-s,d-h,m-f,y-b).normalize(),n[4].setComponents(l-o,d-u,m-v,y-x).normalize(),t===ts)n[5].setComponents(l+o,d+u,m+v,y+x).normalize();else{if(t!==kl)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){return jr.center.set(0,0,0),jr.radius=.7071067811865476,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ul.x=r.normal.x>0?e.max.x:e.min.x,ul.y=r.normal.y>0?e.max.y:e.min.y,ul.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rm(){let i=null,e=!1,t=null,n=null;function r(a,s){t(a,s),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function u1(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(s,h),i.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(i.bindBuffer(o,a),c.length===0)i.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];i.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var Bt=class i extends Be{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let b=g*d-s;for(let x=0;x<c;x++){let y=x*u-a;f.push(y,-b,0),v.push(0,0,1),m.push(x/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let x=b+c*g,y=b+c*(g+1),_=b+1+c*(g+1),M=b+1+c*g;p.push(x,y,M),p.push(y,_,M)}this.setIndex(p),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(v,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},We={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},be={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Ti={basic:{uniforms:fn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:fn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new fe(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:fn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:fn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:fn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new fe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:fn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:fn([be.points,be.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:fn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:fn([be.common,be.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:fn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:fn([be.sprite,be.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:fn([be.common,be.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:fn([be.lights,be.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Ti.physical={uniforms:fn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var dl={r:0,b:0,g:0},qr=new Ai,d1=new Ae;function p1(i,e,t,n,r,a,s){let o=new fe(0),l,c,h=a===!0?0:1,u=null,d=0,p=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB(dl,Em(i)),n.buffers.color.setClear(dl.r,dl.g,dl.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let g=!1,b=f(m);b===null?v(o,h):b&&b.isColor&&(v(b,1),g=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(m,g){let b=f(g);b&&(b.isCubeTexture||b.mapping===cc)?(c===void 0&&(c=new je(new Xi(1,1,1),new nt({name:"BackgroundCubeMaterial",uniforms:is(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,y,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),qr.copy(g.backgroundRotation),qr.x*=-1,qr.y*=-1,qr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(d1.makeRotationFromEuler(qr)),c.material.toneMapped=Ye.getTransfer(b.colorSpace)!==lt,u===b&&d===b.version&&p===i.toneMapping||(c.material.needsUpdate=!0,u=b,d=b.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new je(new Bt(2,2),new nt({name:"BackgroundMaterial",uniforms:is(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(b.colorSpace)!==lt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),u===b&&d===b.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=b,d=b.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function f1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),a=r,s=!1;function o(g){return i.bindVertexArray(g)}function l(g){return i.deleteVertexArray(g)}function c(g){let b=[],x=[],y=[];for(let _=0;_<t;_++)b[_]=0,x[_]=0,y[_]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:x,attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let b=0,x=g.length;b<x;b++)g[b]=0}function u(g){d(g,0)}function d(g,b){let x=a.newAttributes,y=a.enabledAttributes,_=a.attributeDivisors;x[g]=1,y[g]===0&&(i.enableVertexAttribArray(g),y[g]=1),_[g]!==b&&(i.vertexAttribDivisor(g,b),_[g]=b)}function p(){let g=a.newAttributes,b=a.enabledAttributes;for(let x=0,y=b.length;x<y;x++)b[x]!==g[x]&&(i.disableVertexAttribArray(x),b[x]=0)}function f(g,b,x,y,_,M,T){T===!0?i.vertexAttribIPointer(g,b,x,_,M):i.vertexAttribPointer(g,b,x,y,_,M)}function v(){m(),s=!0,a!==r&&(a=r,o(a.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,b,x,y,_){let M=!1,T=(function(C,P,B){let j=B.wireframe===!0,H=n[C.id];H===void 0&&(H={},n[C.id]=H);let X=H[P.id];X===void 0&&(X={},H[P.id]=X);let G=X[j];return G===void 0&&(G=c(i.createVertexArray()),X[j]=G),G})(y,x,b);a!==T&&(a=T,o(a.object)),M=(function(C,P,B,j){let H=a.attributes,X=P.attributes,G=0,Q=B.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let te=H[Z],ne=X[Z];if(ne===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(ne=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(ne=C.instanceColor)),te===void 0||te.attribute!==ne||ne&&te.data!==ne.data)return!0;G++}return a.attributesNum!==G||a.index!==j})(g,y,x,_),M&&(function(C,P,B,j){let H={},X=P.attributes,G=0,Q=B.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let te=X[Z];te===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(te=C.instanceColor));let ne={};ne.attribute=te,te&&te.data&&(ne.data=te.data),H[Z]=ne,G++}a.attributes=H,a.attributesNum=G,a.index=j})(g,y,x,_),_!==null&&e.update(_,i.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(C,P,B,j){h();let H=j.attributes,X=B.getAttributes(),G=P.defaultAttributeValues;for(let Q in X){let Z=X[Q];if(Z.location>=0){let te=H[Q];if(te===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(te=C.instanceColor)),te!==void 0){let ne=te.normalized,ce=te.itemSize,de=e.get(te);if(de===void 0)continue;let $=de.buffer,ae=de.type,ue=de.bytesPerElement,pe=ae===i.INT||ae===i.UNSIGNED_INT||te.gpuType===ad;if(te.isInterleavedBufferAttribute){let me=te.data,A=me.stride,R=te.offset;if(me.isInstancedInterleavedBuffer){for(let z=0;z<Z.locationSize;z++)d(Z.location+z,me.meshPerAttribute);C.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let z=0;z<Z.locationSize;z++)u(Z.location+z);i.bindBuffer(i.ARRAY_BUFFER,$);for(let z=0;z<Z.locationSize;z++)f(Z.location+z,ce/Z.locationSize,ae,ne,A*ue,(R+ce/Z.locationSize*z)*ue,pe)}else{if(te.isInstancedBufferAttribute){for(let me=0;me<Z.locationSize;me++)d(Z.location+me,te.meshPerAttribute);C.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let me=0;me<Z.locationSize;me++)u(Z.location+me);i.bindBuffer(i.ARRAY_BUFFER,$);for(let me=0;me<Z.locationSize;me++)f(Z.location+me,ce/Z.locationSize,ae,ne,ce*ue,ce/Z.locationSize*me*ue,pe)}}else if(G!==void 0){let ne=G[Q];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(Z.location,ne);break;case 3:i.vertexAttrib3fv(Z.location,ne);break;case 4:i.vertexAttrib4fv(Z.location,ne);break;default:i.vertexAttrib1fv(Z.location,ne)}}}}p()})(g,b,x,y),_!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(_).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in n){let b=n[g];for(let x in b){let y=b[x];for(let _ in y)l(y[_].object),delete y[_];delete b[x]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let b=n[g.id];for(let x in b){let y=b[x];for(let _ in y)l(y[_].object),delete y[_];delete b[x]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let b in n){let x=n[b];if(x[g.id]===void 0)continue;let y=x[g.id];for(let _ in y)l(y[_].object),delete y[_];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function m1(i,e,t){let n;function r(a,s,o){o!==0&&(i.drawArraysInstanced(n,a,s,o),t.update(s,n,o))}this.setMode=function(a){n=a},this.render=function(a,s){i.drawArrays(n,a,s),t.update(s,n,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,n,1)}}}function g1(i,e,t,n){let r;function a(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===mi||n.convert(d)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==xr&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==fi&&!p)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function b1(i){let e=this,t=null,n=0,r=!1,a=!1,s=new kn,o=new Ve,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,p!==!0||v===null){let m=d+4*f,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let b=0,x=d;b!==f;++b,x+=4)s.copy(h[b]).applyMatrix4(g,o),s.normal.toArray(v,x),v[x+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=i.get(h);if(!r||p===null||p.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=a?0:n,b=4*g,x=m.clippingState||null;l.value=x,x=c(p,u,b,d);for(let y=0;y!==b;++y)x[y]=t[y];m.clippingState=x,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function v1(i){let e=new WeakMap;function t(r,a){return a===Oh?r.mapping=Ya:a===Fh&&(r.mapping=Ja),r}function n(r){let a=r.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===Oh||a===Fh){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new bu(s.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var Ei=class extends po{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cf=[.125,.215,.35,.446,.526,.582],qs=20,vh=new Ei,hf=new fe,xh=null,yh=0,_h=0,Mh=!1,Kr=(1+Math.sqrt(5))/2,Na=1/Kr,uf=[new S(-Kr,Na,0),new S(Kr,Na,0),new S(-Na,0,Kr),new S(Na,0,Kr),new S(0,Kr,-Na),new S(0,Kr,Na),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)],Vl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){xh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xh,yh,_h),this._renderer.xr.enabled=Mh,e.scissorTest=!1,pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ya||e.mapping===Ja?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:xi,format:mi,colorSpace:Ct,depthBuffer:!1},r=df(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(e,t,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+cf.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>s-4?f=cf[d-s+4-1]:d===0&&(f=0),c.push(f);let v=1/(p-2),m=-v,g=1+v,b=[m,m,g,m,g,g,m,m,g,g,m,g],x=6,y=6,_=3,M=2,T=1,C=new Float32Array(_*y*x),P=new Float32Array(M*y*x),B=new Float32Array(T*y*x);for(let H=0;H<x;H++){let X=H%3*2/3-1,G=H>2?0:-1,Q=[X,G,0,X+2/3,G,0,X+2/3,G+1,0,X,G,0,X+2/3,G+1,0,X,G+1,0];C.set(Q,_*y*H),P.set(b,M*y*H);let Z=[H,H,H,H,H,H];B.set(Z,T*y*H)}let j=new Be;j.setAttribute("position",new at(C,_)),j.setAttribute("uv",new at(P,M)),j.setAttribute("faceIndex",new at(B,T)),o.push(j),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(qs),h=new S(0,1,0);return new nt({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:dd(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,vh)}_sceneToCubeUV(e,t,n,r){let a=new Et(90,1,t,n),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(hf),l.toneMapping=0,l.autoClear=!1;let u=new wt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new je(new Xi,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(hf),p=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):m===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let g=this._cubeSize;pl(r,m*g,v>2?g:0,g,g),l.setRenderTarget(r),p&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ya||e.mapping===Ja;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pf());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new je(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;pl(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(s,vh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=uf[(r-a-1)%uf.length];this._blur(e,a-1,a,s,o)}t.autoClear=n}_blur(e,t,n,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,r,"latitudinal",a),this._halfBlur(s,e,n,n,r,"longitudinal",a)}_halfBlur(e,t,n,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new je(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,f=a/p,v=isFinite(a)?1+Math.floor(3*f):qs;v>qs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let y=0;y<qs;++y){let _=y/f,M=Math.exp(-_*_/2);m.push(M),y===0?g+=M:y<v&&(g+=2*M)}for(let y=0;y<m.length;y++)m[y]=m[y]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=p,u.mipInt.value=b-n;let x=this._sizeLods[r];pl(t,3*x*(r>b-4?r-b+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,vh)}};function df(i,e,t){let n=new nn(i,e,t);return n.texture.mapping=cc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function pf(){return new nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dd(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ff(){return new nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function dd(){return`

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
	`}function x1(i){let e=new WeakMap,t=null;function n(r){let a=r.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===Oh||a===Fh,o=a===Ya||a===Ja;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Vl(i)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Vl(i)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",n),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function y1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&to("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function _1(i,e,t,n){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let m=0,g=v.length;m<g;m+=3){let b=v[m+0],x=v[m+1],y=v[m+2];c.push(b,x,x,y,y,b)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let b=m+0,x=m+1,y=m+2;c.push(b,x,x,y,y,b)}}}let p=new(Tm(c)?zl:Bl)(c,1);p.version=d;let f=a.get(l);f&&e.remove(f),a.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],i.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],i.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function M1(i,e,t){let n,r,a;function s(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*a,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*a),t.update(l,n,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function w1(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function S1(i,e,t){let n=new WeakMap,r=new st;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(s);if(u===void 0||u.count!==h){let C=function(){M.dispose(),n.delete(s),s.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,f=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],m=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),f===!0&&(b=3);let x=s.attributes.position.count*b,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let _=new Float32Array(x*y*4*h),M=new Fl(_,x,y,h);M.type=fi,M.needsUpdate=!0;let T=4*b;for(let P=0;P<h;P++){let B=v[P],j=m[P],H=g[P],X=x*y*4*P;for(let G=0;G<B.count;G++){let Q=G*T;d===!0&&(r.fromBufferAttribute(B,G),_[X+Q+0]=r.x,_[X+Q+1]=r.y,_[X+Q+2]=r.z,_[X+Q+3]=0),p===!0&&(r.fromBufferAttribute(j,G),_[X+Q+4]=r.x,_[X+Q+5]=r.y,_[X+Q+6]=r.z,_[X+Q+7]=0),f===!0&&(r.fromBufferAttribute(H,G),_[X+Q+8]=r.x,_[X+Q+9]=r.y,_[X+Q+10]=r.z,_[X+Q+11]=H.itemSize===4?r.w:1)}}u={count:h,texture:M,size:new re(x,y)},n.set(s,u),s.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function T1(i,e,t,n){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=n.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,i.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,i.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Hl=class extends Qt{constructor(e,t,n,r,a,s,o,l,c,h=1026){if(h!==co&&h!==Qa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===co&&(n=Qr),n===void 0&&h===Qa&&(n=Za),super(null,r,a,s,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cm=new Qt,mf=new Hl(1,1),Pm=new Fl,Im=new mu,Lm=new Gl,gf=[],bf=[],vf=new Float32Array(16),xf=new Float32Array(9),yf=new Float32Array(4);function hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=gf[r];if(a===void 0&&(a=new Float32Array(r),gf[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function pc(i,e){let t=bf[e];t===void 0&&(t=new Int32Array(e),bf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function A1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function E1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function R1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function C1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function P1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Xt(t,n))return;yf.set(n),i.uniformMatrix2fv(this.addr,!1,yf),Kt(t,n)}}function I1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Xt(t,n))return;xf.set(n),i.uniformMatrix3fv(this.addr,!1,xf),Kt(t,n)}}function L1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Xt(t,n))return;vf.set(n),i.uniformMatrix4fv(this.addr,!1,vf),Kt(t,n)}}function D1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function U1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function k1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function O1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function F1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function B1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function z1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function G1(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(mf.compareFunction=515,a=mf):a=Cm,t.setTexture2D(e||a,r)}function V1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Im,r)}function H1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Lm,r)}function W1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Pm,r)}function j1(i,e){i.uniform1fv(this.addr,e)}function q1(i,e){let t=hs(e,this.size,2);i.uniform2fv(this.addr,t)}function X1(i,e){let t=hs(e,this.size,3);i.uniform3fv(this.addr,t)}function K1(i,e){let t=hs(e,this.size,4);i.uniform4fv(this.addr,t)}function Y1(i,e){let t=hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function J1(i,e){let t=hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Z1(i,e){let t=hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q1(i,e){i.uniform1iv(this.addr,e)}function $1(i,e){i.uniform2iv(this.addr,e)}function eb(i,e){i.uniform3iv(this.addr,e)}function tb(i,e){i.uniform4iv(this.addr,e)}function nb(i,e){i.uniform1uiv(this.addr,e)}function ib(i,e){i.uniform2uiv(this.addr,e)}function rb(i,e){i.uniform3uiv(this.addr,e)}function ab(i,e){i.uniform4uiv(this.addr,e)}function sb(i,e,t){let n=this.cache,r=e.length,a=pc(t,r);Xt(n,a)||(i.uniform1iv(this.addr,a),Kt(n,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Cm,a[s])}function ob(i,e,t){let n=this.cache,r=e.length,a=pc(t,r);Xt(n,a)||(i.uniform1iv(this.addr,a),Kt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Im,a[s])}function lb(i,e,t){let n=this.cache,r=e.length,a=pc(t,r);Xt(n,a)||(i.uniform1iv(this.addr,a),Kt(n,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Lm,a[s])}function cb(i,e,t){let n=this.cache,r=e.length,a=pc(t,r);Xt(n,a)||(i.uniform1iv(this.addr,a),Kt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Pm,a[s])}var vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return A1;case 35664:return E1;case 35665:return R1;case 35666:return C1;case 35674:return P1;case 35675:return I1;case 35676:return L1;case 5124:case 35670:return D1;case 35667:case 35671:return U1;case 35668:case 35672:return N1;case 35669:case 35673:return k1;case 5125:return O1;case 36294:return F1;case 36295:return B1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return W1}})(t.type)}},xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return j1;case 35664:return q1;case 35665:return X1;case 35666:return K1;case 35674:return Y1;case 35675:return J1;case 35676:return Z1;case 5124:case 35670:return Q1;case 35667:case 35671:return $1;case 35668:case 35672:return eb;case 35669:case 35673:return tb;case 5125:return nb;case 36294:return ib;case 36295:return rb;case 36296:return ab;case 35678:case 36198:case 36298:case 36306:case 35682:return sb;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return cb}})(t.type)}},yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],n)}}},wh=/(\w+)(\])?(\[|\.)?/g;function _f(i,e){i.seq.push(e),i.map[e.id]=e}function hb(i,e,t){let n=i.name,r=n.length;for(wh.lastIndex=0;;){let a=wh.exec(n),s=wh.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){_f(t,c===void 0?new vu(o,i,e):new xu(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new yu(o),_f(t,h)),t=h}}}var Ka=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r);hb(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Mf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ub=0,wf=new Ve;function Sf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(i.getShaderSource(e),s)}return r}function db(i,e){let t=(function(n){Ye._getMatrix(wf,Ye.workingColorSpace,n);let r=`mat3( ${wf.elements.map((a=>a.toFixed(4)))} )`;switch(Ye.getTransfer(n)){case dc:return[r,"LinearTransferOETF"];case lt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function pb(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fl=new S;function fb(){return Ye.getLuminanceCoefficients(fl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${fl.x.toFixed(4)}, ${fl.y.toFixed(4)}, ${fl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xs(i){return i!==""}function Tf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Af(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(i){return i.replace(mb,bb)}var gb=new Map;function bb(i,e){let t=We[e];if(t===void 0){let n=gb.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return _u(t)}var vb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(i){return i.replace(vb,xb)}function xb(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Rf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function yb(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(j){let H="SHADOWMAP_TYPE_BASIC";return j.shadowMapType===1?H="SHADOWMAP_TYPE_PCF":j.shadowMapType===2?H="SHADOWMAP_TYPE_PCF_SOFT":j.shadowMapType===3&&(H="SHADOWMAP_TYPE_VSM"),H})(t),c=(function(j){let H="ENVMAP_TYPE_CUBE";if(j.envMap)switch(j.envMapMode){case Ya:case Ja:H="ENVMAP_TYPE_CUBE";break;case cc:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),h=(function(j){let H="ENVMAP_MODE_REFLECTION";return j.envMap&&j.envMapMode===Ja&&(H="ENVMAP_MODE_REFRACTION"),H})(t),u=(function(j){let H="ENVMAP_BLENDING_NONE";if(j.envMap)switch(j.combine){case 0:H="ENVMAP_BLENDING_MULTIPLY";break;case 1:H="ENVMAP_BLENDING_MIX";break;case 2:H="ENVMAP_BLENDING_ADD"}return H})(t),d=(function(j){let H=j.envMapCubeUVHeight;if(H===null)return null;let X=Math.log2(H)-2,G=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,X),112)),texelHeight:G,maxMip:X}})(t),p=(function(j){return[j.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",j.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)})(t),f=(function(j){let H=[];for(let X in j){let G=j[X];G!==!1&&H.push("#define "+X+" "+G)}return H.join(`
`)})(a),v=r.createProgram(),m,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xs).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xs).join(`
`),g.length>0&&(g+=`
`)):(m=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),g=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?We.tonemapping_pars_fragment:"",t.toneMapping!==0?pb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,db("linearToOutputTexel",t.outputColorSpace),fb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xs).join(`
`)),s=_u(s),s=Tf(s,t),s=Af(s,t),o=_u(o),o=Tf(o,t),o=Af(o,t),s=Ef(s),o=Ef(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===zp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=b+m+s,y=b+g+o,_=Mf(r,r.VERTEX_SHADER,x),M=Mf(r,r.FRAGMENT_SHADER,y);function T(j){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(v).trim(),X=r.getShaderInfoLog(_).trim(),G=r.getShaderInfoLog(M).trim(),Q=!0,Z=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,_,M);else{let te=Sf(r,_,"vertex"),ne=Sf(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+H+`
`+te+`
`+ne)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):X!==""&&G!==""||(Z=!1);Z&&(j.diagnostics={runnable:Q,programLog:H,vertexShader:{log:X,prefix:m},fragmentShader:{log:G,prefix:g}})}r.deleteShader(_),r.deleteShader(M),C=new Ka(r,v),P=(function(H,X){let G={},Q=H.getProgramParameter(X,H.ACTIVE_ATTRIBUTES);for(let Z=0;Z<Q;Z++){let te=H.getActiveAttrib(X,Z),ne=te.name,ce=1;te.type===H.FLOAT_MAT2&&(ce=2),te.type===H.FLOAT_MAT3&&(ce=3),te.type===H.FLOAT_MAT4&&(ce=4),G[ne]={type:te.type,location:H.getAttribLocation(X,ne),locationSize:ce}}return G})(r,v)}let C,P;r.attachShader(v,_),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return C===void 0&&T(this),C},this.getAttributes=function(){return P===void 0&&T(this),P};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(v,37297)),B},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ub++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=M,this}var _b=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wu(e),t.set(e,n)),n}},wu=class{constructor(e){this.id=_b++,this.code=e,this.usedTimes=0}};function Mb(i,e,t,n,r,a,s){let o=new uo,l=new Mu,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,b,x,y){let _=x.fog,M=y.geometry,T=m.isMeshStandardMaterial?x.environment:null,C=(m.isMeshStandardMaterial?t:e).get(m.envMap||T),P=C&&C.mapping===cc?C.image.height:null,B=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let j=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,H=j!==void 0?j.length:0,X,G,Q,Z,te=0;if(M.morphAttributes.position!==void 0&&(te=1),M.morphAttributes.normal!==void 0&&(te=2),M.morphAttributes.color!==void 0&&(te=3),B){let Mi=Ti[B];X=Mi.vertexShader,G=Mi.fragmentShader}else X=m.vertexShader,G=m.fragmentShader,l.update(m),Q=l.getVertexShaderID(m),Z=l.getFragmentShaderID(m);let ne=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),de=y.isInstancedMesh===!0,$=y.isBatchedMesh===!0,ae=!!m.map,ue=!!m.matcap,pe=!!C,me=!!m.aoMap,A=!!m.lightMap,R=!!m.bumpMap,z=!!m.normalMap,F=!!m.displacementMap,L=!!m.emissiveMap,N=!!m.metalnessMap,w=!!m.roughnessMap,U=m.anisotropy>0,W=m.clearcoat>0,k=m.dispersion>0,I=m.iridescence>0,V=m.sheen>0,O=m.transmission>0,D=U&&!!m.anisotropyMap,Y=W&&!!m.clearcoatMap,oe=W&&!!m.clearcoatNormalMap,le=W&&!!m.clearcoatRoughnessMap,ge=I&&!!m.iridescenceMap,Re=I&&!!m.iridescenceThicknessMap,_e=V&&!!m.sheenColorMap,ve=V&&!!m.sheenRoughnessMap,we=!!m.specularMap,Ce=!!m.specularColorMap,Oe=!!m.specularIntensityMap,ye=O&&!!m.transmissionMap,Se=O&&!!m.thicknessMap,rt=!!m.gradientMap,yt=!!m.alphaMap,Ot=m.alphaTest>0,en=!!m.alphaHash,Sn=!!m.extensions,ri=0;m.toneMapped&&(ne!==null&&ne.isXRRenderTarget!==!0||(ri=i.toneMapping));let q={shaderID:B,shaderType:m.type,shaderName:m.name,vertexShader:X,fragmentShader:G,defines:m.defines,customVertexShaderID:Q,customFragmentShaderID:Z,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:$,batchingColor:$&&y._colorsTexture!==null,instancing:de,instancingColor:de&&y.instanceColor!==null,instancingMorph:de&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Ct,alphaToCoverage:!!m.alphaToCoverage,map:ae,matcap:ue,envMap:pe,envMapMode:pe&&C.mapping,envMapCubeUVHeight:P,aoMap:me,lightMap:A,bumpMap:R,normalMap:z,displacementMap:d&&F,emissiveMap:L,normalMapObjectSpace:z&&m.normalMapType===1,normalMapTangentSpace:z&&m.normalMapType===0,metalnessMap:N,roughnessMap:w,anisotropy:U,anisotropyMap:D,clearcoat:W,clearcoatMap:Y,clearcoatNormalMap:oe,clearcoatRoughnessMap:le,dispersion:k,iridescence:I,iridescenceMap:ge,iridescenceThicknessMap:Re,sheen:V,sheenColorMap:_e,sheenRoughnessMap:ve,specularMap:we,specularColorMap:Ce,specularIntensityMap:Oe,transmission:O,transmissionMap:ye,thicknessMap:Se,gradientMap:rt,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:yt,alphaTest:Ot,alphaHash:en,combine:m.combine,mapUv:ae&&v(m.map.channel),aoMapUv:me&&v(m.aoMap.channel),lightMapUv:A&&v(m.lightMap.channel),bumpMapUv:R&&v(m.bumpMap.channel),normalMapUv:z&&v(m.normalMap.channel),displacementMapUv:F&&v(m.displacementMap.channel),emissiveMapUv:L&&v(m.emissiveMap.channel),metalnessMapUv:N&&v(m.metalnessMap.channel),roughnessMapUv:w&&v(m.roughnessMap.channel),anisotropyMapUv:D&&v(m.anisotropyMap.channel),clearcoatMapUv:Y&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:ve&&v(m.sheenRoughnessMap.channel),specularMapUv:we&&v(m.specularMap.channel),specularColorMapUv:Ce&&v(m.specularColorMap.channel),specularIntensityMapUv:Oe&&v(m.specularIntensityMap.channel),transmissionMapUv:ye&&v(m.transmissionMap.channel),thicknessMapUv:Se&&v(m.thicknessMap.channel),alphaMapUv:yt&&v(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(z||U),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!M.attributes.uv&&(ae||yt),fog:!!_,useFog:m.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ce,skinning:y.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:te,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:ri,decodeVideoTexture:ae&&m.map.isVideoTexture===!0&&Ye.getTransfer(m.map.colorSpace)===lt,decodeVideoTextureEmissive:L&&m.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(m.emissiveMap.colorSpace)===lt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Sn&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Sn&&m.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return q.vertexUv1s=c.has(1),q.vertexUv2s=c.has(2),q.vertexUv3s=c.has(3),c.clear(),q},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let b in m.defines)g.push(b),g.push(m.defines[b]);return m.isRawShaderMaterial===!1&&((function(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)})(g,m),(function(b,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),b.push(o.mask)})(g,m),g.push(i.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],b;if(g){let x=Ti[g];b=Pi.clone(x.uniforms)}else b=m.uniforms;return b},acquireProgram:function(m,g){let b;for(let x=0,y=h.length;x<y;x++){let _=h[x];if(_.cacheKey===g){b=_,++b.usedTimes;break}}return b===void 0&&(b=new yb(i,g,m,a),h.push(b)),b},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function wb(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function Sb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Cf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pf(){let i=[],e=0,t=[],n=[],r=[];function a(s,o,l,c,h,u){let d=i[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},i[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=i.length;s<o;s++){let l=i[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||Sb),n.length>1&&n.sort(o||Cf),r.length>1&&r.sort(o||Cf)}}}function Tb(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Pf,i.set(e,[r])):t>=n.length?(r=new Pf,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function Ab(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new fe};break;case"SpotLight":t={position:new S,direction:new S,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":t={color:new fe,position:new S,halfWidth:new S,halfHeight:new S}}return i[e.id]=t,t}}}var Eb=0;function Rb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Cb(i){let e=new Ab,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new S);let r=new S,a=new Ae,s=new Ae;return{setup:function(o){let l=0,c=0,h=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let u=0,d=0,p=0,f=0,v=0,m=0,g=0,b=0,x=0,y=0,_=0;o.sort(Rb);for(let T=0,C=o.length;T<C;T++){let P=o[T],B=P.color,j=P.intensity,H=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=B.r*j,c+=B.g*j,h+=B.b*j;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],j);_++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,Z=t.get(P);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,n.directionalShadow[u]=Z,n.directionalShadowMap[u]=X,n.directionalShadowMatrix[u]=P.shadow.matrix,m++}n.directional[u]=G,u++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(B).multiplyScalar(j),G.distance=H,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[p]=G;let Q=P.shadow;if(P.map&&(n.spotLightMap[x]=P.map,x++,Q.updateMatrices(P),P.castShadow&&y++),n.spotLightMatrix[p]=Q.matrix,P.castShadow){let Z=t.get(P);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,n.spotShadow[p]=Z,n.spotShadowMap[p]=X,b++}p++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(B).multiplyScalar(j),G.halfWidth.set(.5*P.width,0,0),G.halfHeight.set(0,.5*P.height,0),n.rectArea[f]=G,f++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let Q=P.shadow,Z=t.get(P);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,Z.shadowCameraNear=Q.camera.near,Z.shadowCameraFar=Q.camera.far,n.pointShadow[d]=Z,n.pointShadowMap[d]=X,n.pointShadowMatrix[d]=P.shadow.matrix,g++}n.point[d]=G,d++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(j),G.groundColor.copy(P.groundColor).multiplyScalar(j),n.hemi[v]=G,v++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let M=n.hash;M.directionalLength===u&&M.pointLength===d&&M.spotLength===p&&M.rectAreaLength===f&&M.hemiLength===v&&M.numDirectionalShadows===m&&M.numPointShadows===g&&M.numSpotShadows===b&&M.numSpotMaps===x&&M.numLightProbes===_||(n.directional.length=u,n.spot.length=p,n.rectArea.length=f,n.point.length=d,n.hemi.length=v,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=b+x-y,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=_,M.directionalLength=u,M.pointLength=d,M.spotLength=p,M.rectAreaLength=f,M.hemiLength=v,M.numDirectionalShadows=m,M.numPointShadows=g,M.numSpotShadows=b,M.numSpotMaps=x,M.numLightProbes=_,n.version=Eb++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let g=o[v];if(g.isDirectionalLight){let b=n.directional[c];b.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(f),c++}else if(g.isSpotLight){let b=n.spot[u];b.position.setFromMatrixPosition(g.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(f),u++}else if(g.isRectAreaLight){let b=n.rectArea[d];b.position.setFromMatrixPosition(g.matrixWorld),b.position.applyMatrix4(f),s.identity(),a.copy(g.matrixWorld),a.premultiply(f),s.extractRotation(a),b.halfWidth.set(.5*g.width,0,0),b.halfHeight.set(0,.5*g.height,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(g.matrixWorld),b.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(g.matrixWorld),b.direction.transformDirection(f),p++}}},state:n}}function If(i){let e=new Cb(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,n.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){n.push(a)}}}function Pb(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),a;return r===void 0?(a=new If(i),e.set(t,[a])):n>=r.length?(a=new If(i),r.push(a)):a=r[n],a},dispose:function(){e=new WeakMap}}}var Su=class extends En{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tu=class extends En{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ib(i,e,t){let n=new rs,r=new re,a=new re,s=new st,o=new Su({depthPacking:3201}),l=new Tu,c={},h=t.maxTextureSize,u={[id]:1,[lc]:0,[Cn]:2},d=new nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Be;f.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new je(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function b(M,T){let C=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new nn(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,C,d,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,C,p,v,null)}function x(M,T,C,P){let B=null,j=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(j!==void 0)B=j;else if(B=C.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let H=B.uuid,X=T.uuid,G=c[H];G===void 0&&(G={},c[H]=G);let Q=G[X];Q===void 0&&(Q=B.clone(),G[X]=Q,T.addEventListener("dispose",_)),B=Q}return B.visible=T.visible,B.wireframe=T.wireframe,B.side=P===3?T.shadowSide!==null?T.shadowSide:T.side:T.shadowSide!==null?T.shadowSide:u[T.side],B.alphaMap=T.alphaMap,B.alphaTest=T.alphaTest,B.map=T.map,B.clipShadows=T.clipShadows,B.clippingPlanes=T.clippingPlanes,B.clipIntersection=T.clipIntersection,B.displacementMap=T.displacementMap,B.displacementScale=T.displacementScale,B.displacementBias=T.displacementBias,B.wireframeLinewidth=T.wireframeLinewidth,B.linewidth=T.linewidth,C.isPointLight===!0&&B.isMeshDistanceMaterial===!0&&(i.properties.get(B).light=C),B}function y(M,T,C,P,B){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===3)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let H=e.update(M),X=M.material;if(Array.isArray(X)){let G=H.groups;for(let Q=0,Z=G.length;Q<Z;Q++){let te=G[Q],ne=X[te.materialIndex];if(ne&&ne.visible){let ce=x(M,ne,P,B);M.onBeforeShadow(i,M,T,C,H,ce,te),i.renderBufferDirect(C,null,H,ce,M,te),M.onAfterShadow(i,M,T,C,H,ce,te)}}}else if(X.visible){let G=x(M,X,P,B);M.onBeforeShadow(i,M,T,C,H,G,null),i.renderBufferDirect(C,null,H,G,M,null),M.onAfterShadow(i,M,T,C,H,G,null)}}let j=M.children;for(let H=0,X=j.length;H<X;H++)y(j[H],T,C,P,B)}function _(M){M.target.removeEventListener("dispose",_);for(let T in c){let C=c[T],P=M.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}this.render=function(M,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let P=i.getRenderTarget(),B=i.getActiveCubeFace(),j=i.getActiveMipmapLevel(),H=i.state;H.setBlending(0),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let X=g!==3&&this.type===3,G=g===3&&this.type!==3;for(let Q=0,Z=M.length;Q<Z;Q++){let te=M[Q],ne=te.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;r.copy(ne.mapSize);let ce=ne.getFrameExtents();if(r.multiply(ce),a.copy(ne.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/ce.x),r.x=a.x*ce.x,ne.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/ce.y),r.y=a.y*ce.y,ne.mapSize.y=a.y)),ne.map===null||X===!0||G===!0){let $=this.type!==3?{minFilter:Tn,magFilter:Tn}:{};ne.map!==null&&ne.map.dispose(),ne.map=new nn(r.x,r.y,$),ne.map.texture.name=te.name+".shadowMap",ne.camera.updateProjectionMatrix()}i.setRenderTarget(ne.map),i.clear();let de=ne.getViewportCount();for(let $=0;$<de;$++){let ae=ne.getViewport($);s.set(a.x*ae.x,a.y*ae.y,a.x*ae.z,a.y*ae.w),H.viewport(s),ne.updateMatrices(te,$),n=ne.getFrustum(),y(T,C,ne.camera,te,this.type)}ne.isPointLightShadow!==!0&&this.type===3&&b(ne,C),ne.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,B,j)}}var Lb={[L0]:1,[U0]:6,[k0]:7,[N0]:5,[D0]:0,[F0]:2,[B0]:4,[O0]:3};function Db(i,e){let t=new function(){let w=!1,U=new st,W=null,k=new st(0,0,0,0);return{setMask:function(I){W===I||w||(i.colorMask(I,I,I,I),W=I)},setLocked:function(I){w=I},setClear:function(I,V,O,D,Y){Y===!0&&(I*=D,V*=D,O*=D),U.set(I,V,O,D),k.equals(U)===!1&&(i.clearColor(I,V,O,D),k.copy(U))},reset:function(){w=!1,W=null,k.set(-1,0,0,0)}}},n=new function(){let w=!1,U=!1,W=null,k=null,I=null;return{setReversed:function(V){if(U!==V){let O=e.get("EXT_clip_control");U?O.clipControlEXT(O.LOWER_LEFT_EXT,O.ZERO_TO_ONE_EXT):O.clipControlEXT(O.LOWER_LEFT_EXT,O.NEGATIVE_ONE_TO_ONE_EXT);let D=I;I=null,this.setClear(D)}U=V},getReversed:function(){return U},setTest:function(V){V?pe(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(V){W===V||w||(i.depthMask(V),W=V)},setFunc:function(V){if(U&&(V=Lb[V]),k!==V){switch(V){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}k=V}},setLocked:function(V){w=V},setClear:function(V){I!==V&&(U&&(V=1-V),i.clearDepth(V),I=V)},reset:function(){w=!1,W=null,k=null,I=null,U=!1}}},r=new function(){let w=!1,U=null,W=null,k=null,I=null,V=null,O=null,D=null,Y=null;return{setTest:function(oe){w||(oe?pe(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(oe){U===oe||w||(i.stencilMask(oe),U=oe)},setFunc:function(oe,le,ge){W===oe&&k===le&&I===ge||(i.stencilFunc(oe,le,ge),W=oe,k=le,I=ge)},setOp:function(oe,le,ge){V===oe&&O===le&&D===ge||(i.stencilOp(oe,le,ge),V=oe,O=le,D=ge)},setLocked:function(oe){w=oe},setClear:function(oe){Y!==oe&&(i.clearStencil(oe),Y=oe)},reset:function(){w=!1,U=null,W=null,k=null,I=null,V=null,O=null,D=null,Y=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,v=null,m=null,g=null,b=null,x=null,y=new fe(0,0,0),_=0,M=!1,T=null,C=null,P=null,B=null,j=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,G=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Q)[1]),X=G>=1):Q.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),X=G>=2);let Z=null,te={},ne=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),de=new st().fromArray(ne),$=new st().fromArray(ce);function ae(w,U,W,k){let I=new Uint8Array(4),V=i.createTexture();i.bindTexture(w,V),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let O=0;O<W;O++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(U,0,i.RGBA,1,1,k,0,i.RGBA,i.UNSIGNED_BYTE,I):i.texImage2D(U+O,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,I);return V}let ue={};function pe(w){o[w]!==!0&&(i.enable(w),o[w]=!0)}function me(w){o[w]!==!1&&(i.disable(w),o[w]=!1)}ue[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),pe(i.DEPTH_TEST),n.setFunc(3),F(!1),L(1),pe(i.CULL_FACE),z(0);let A={[Yr]:i.FUNC_ADD,[b0]:i.FUNC_SUBTRACT,[v0]:i.FUNC_REVERSE_SUBTRACT};A[103]=i.MIN,A[104]=i.MAX;let R={[x0]:i.ZERO,[y0]:i.ONE,[_0]:i.SRC_COLOR,[Nh]:i.SRC_ALPHA,[E0]:i.SRC_ALPHA_SATURATE,[T0]:i.DST_COLOR,[w0]:i.DST_ALPHA,[M0]:i.ONE_MINUS_SRC_COLOR,[kh]:i.ONE_MINUS_SRC_ALPHA,[A0]:i.ONE_MINUS_DST_COLOR,[S0]:i.ONE_MINUS_DST_ALPHA,[R0]:i.CONSTANT_COLOR,[C0]:i.ONE_MINUS_CONSTANT_COLOR,[P0]:i.CONSTANT_ALPHA,[I0]:i.ONE_MINUS_CONSTANT_ALPHA};function z(w,U,W,k,I,V,O,D,Y,oe){if(w!==0){if(d===!1&&(pe(i.BLEND),d=!0),w===5)I=I||U,V=V||W,O=O||k,U===f&&I===g||(i.blendEquationSeparate(A[U],A[I]),f=U,g=I),W===v&&k===m&&V===b&&O===x||(i.blendFuncSeparate(R[W],R[k],R[V],R[O]),v=W,m=k,b=V,x=O),D.equals(y)!==!1&&Y===_||(i.blendColor(D.r,D.g,D.b,Y),y.copy(D),_=Y),p=w,M=!1;else if(w!==p||oe!==M){if(f===Yr&&g===Yr||(i.blendEquation(i.FUNC_ADD),f=Yr,g=Yr),oe)switch(w){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}v=null,m=null,b=null,x=null,y.set(0,0,0),_=0,p=w,M=oe}}else d===!0&&(me(i.BLEND),d=!1)}function F(w){T!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),T=w)}function L(w){w!==0?(pe(i.CULL_FACE),w!==C&&(w===1?i.cullFace(i.BACK):w===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),C=w}function N(w,U,W){w?(pe(i.POLYGON_OFFSET_FILL),B===U&&j===W||(i.polygonOffset(U,W),B=U,j=W)):me(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:pe,disable:me,bindFramebuffer:function(w,U){return l[w]!==U&&(i.bindFramebuffer(w,U),l[w]=U,w===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=U),w===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=U),!0)},drawBuffers:function(w,U){let W=h,k=!1;if(w){W=c.get(U),W===void 0&&(W=[],c.set(U,W));let I=w.textures;if(W.length!==I.length||W[0]!==i.COLOR_ATTACHMENT0){for(let V=0,O=I.length;V<O;V++)W[V]=i.COLOR_ATTACHMENT0+V;W.length=I.length,k=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,k=!0);k&&i.drawBuffers(W)},useProgram:function(w){return u!==w&&(i.useProgram(w),u=w,!0)},setBlending:z,setMaterial:function(w,U){w.side===2?me(i.CULL_FACE):pe(i.CULL_FACE);let W=w.side===1;U&&(W=!W),F(W),w.blending===1&&w.transparent===!1?z(0):z(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),n.setFunc(w.depthFunc),n.setTest(w.depthTest),n.setMask(w.depthWrite),t.setMask(w.colorWrite);let k=w.stencilWrite;r.setTest(k),k&&(r.setMask(w.stencilWriteMask),r.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),r.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),N(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:F,setCullFace:L,setLineWidth:function(w){w!==P&&(X&&i.lineWidth(w),P=w)},setPolygonOffset:N,setScissorTest:function(w){w?pe(i.SCISSOR_TEST):me(i.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=i.TEXTURE0+H-1),Z!==w&&(i.activeTexture(w),Z=w)},bindTexture:function(w,U,W){W===void 0&&(W=Z===null?i.TEXTURE0+H-1:Z);let k=te[W];k===void 0&&(k={type:void 0,texture:void 0},te[W]=k),k.type===w&&k.texture===U||(Z!==W&&(i.activeTexture(W),Z=W),i.bindTexture(w,U||ue[w]),k.type=w,k.texture=U)},unbindTexture:function(){let w=te[Z];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,U){let W=s.get(U);W===void 0&&(W=new WeakMap,s.set(U,W));let k=W.get(w);k===void 0&&(k=i.getUniformBlockIndex(U,w.name),W.set(w,k))},uniformBlockBinding:function(w,U){let W=s.get(U).get(w);a.get(U)!==W&&(i.uniformBlockBinding(U,W,w.__bindingPointIndex),a.set(U,W))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){de.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),de.copy(w))},viewport:function(w){$.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),$.copy(w))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},Z=null,te={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,v=null,m=null,g=null,b=null,x=null,y=new fe(0,0,0),_=0,M=!1,T=null,C=null,P=null,B=null,j=null,de.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function Lf(i,e,t,n){let r=(function(a){switch(a){case xr:case mm:return{byteLength:1,components:1};case lo:case gm:case xi:return{byteLength:2,components:1};case sd:case od:return{byteLength:2,components:4};case Qr:case ad:case fi:return{byteLength:4,components:1};case bm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(n);switch(t){case vm:case ym:return i*e;case _m:return i*e*2;case ld:case cd:return i*e/r.components*r.byteLength;case Mm:case hd:return i*e*2/r.components*r.byteLength;case xm:return i*e*3/r.components*r.byteLength;case mi:case ud:return i*e*4/r.components*r.byteLength;case Pl:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zh:case Vh:return Math.max(i,16)*Math.max(e,8)/4;case Bh:case Gh:return Math.max(i,8)*Math.max(e,8)/2;case Hh:case Wh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jh:case qh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $h:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case eu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case iu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ru:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case au:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ul:case su:case ou:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wm:case lu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cu:case hu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ub(i,e,t,n,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,R){return p?new OffscreenCanvas(A,R):ho("canvas")}function v(A,R,z){let F=1,L=me(A);if((L.width>z||L.height>z)&&(F=z/Math.max(L.width,L.height)),F<1){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let N=Math.floor(F*L.width),w=Math.floor(F*L.height);u===void 0&&(u=f(N,w));let U=R?f(N,w):u;return U.width=N,U.height=w,U.getContext("2d").drawImage(A,0,0,N,w),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+N+"x"+w+")."),U}return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),A}return A}function m(A){return A.generateMipmaps}function g(A){i.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(A,R,z,F,L=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let N=R;if(R===i.RED&&(z===i.FLOAT&&(N=i.R32F),z===i.HALF_FLOAT&&(N=i.R16F),z===i.UNSIGNED_BYTE&&(N=i.R8)),R===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(N=i.R8UI),z===i.UNSIGNED_SHORT&&(N=i.R16UI),z===i.UNSIGNED_INT&&(N=i.R32UI),z===i.BYTE&&(N=i.R8I),z===i.SHORT&&(N=i.R16I),z===i.INT&&(N=i.R32I)),R===i.RG&&(z===i.FLOAT&&(N=i.RG32F),z===i.HALF_FLOAT&&(N=i.RG16F),z===i.UNSIGNED_BYTE&&(N=i.RG8)),R===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(N=i.RG8UI),z===i.UNSIGNED_SHORT&&(N=i.RG16UI),z===i.UNSIGNED_INT&&(N=i.RG32UI),z===i.BYTE&&(N=i.RG8I),z===i.SHORT&&(N=i.RG16I),z===i.INT&&(N=i.RG32I)),R===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(N=i.RGB8UI),z===i.UNSIGNED_SHORT&&(N=i.RGB16UI),z===i.UNSIGNED_INT&&(N=i.RGB32UI),z===i.BYTE&&(N=i.RGB8I),z===i.SHORT&&(N=i.RGB16I),z===i.INT&&(N=i.RGB32I)),R===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),z===i.UNSIGNED_INT&&(N=i.RGBA32UI),z===i.BYTE&&(N=i.RGBA8I),z===i.SHORT&&(N=i.RGBA16I),z===i.INT&&(N=i.RGBA32I)),R===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),R===i.RGBA){let w=L?dc:Ye.getTransfer(F);z===i.FLOAT&&(N=i.RGBA32F),z===i.HALF_FLOAT&&(N=i.RGBA16F),z===i.UNSIGNED_BYTE&&(N=w===lt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return N!==i.R16F&&N!==i.R32F&&N!==i.RG16F&&N!==i.RG32F&&N!==i.RGBA16F&&N!==i.RGBA32F||e.get("EXT_color_buffer_float"),N}function y(A,R){let z;return A?R===null||R===Qr||R===Za?z=i.DEPTH24_STENCIL8:R===fi?z=i.DEPTH32F_STENCIL8:R===lo&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Qr||R===Za?z=i.DEPTH_COMPONENT24:R===fi?z=i.DEPTH_COMPONENT32F:R===lo&&(z=i.DEPTH_COMPONENT16),z}function _(A,R){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Tn&&A.minFilter!==On?Math.log2(Math.max(R.width,R.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?R.mipmaps.length:1}function M(A){let R=A.target;R.removeEventListener("dispose",M),(function(z){let F=n.get(z);if(F.__webglInit===void 0)return;let L=z.source,N=d.get(L);if(N){let w=N[F.__cacheKey];w.usedTimes--,w.usedTimes===0&&C(z),Object.keys(N).length===0&&d.delete(L)}n.remove(z)})(R),R.isVideoTexture&&h.delete(R)}function T(A){let R=A.target;R.removeEventListener("dispose",T),(function(z){let F=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(F.__webglFramebuffer[N]))for(let w=0;w<F.__webglFramebuffer[N].length;w++)i.deleteFramebuffer(F.__webglFramebuffer[N][w]);else i.deleteFramebuffer(F.__webglFramebuffer[N]);F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer[N])}else{if(Array.isArray(F.__webglFramebuffer))for(let N=0;N<F.__webglFramebuffer.length;N++)i.deleteFramebuffer(F.__webglFramebuffer[N]);else i.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&i.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let N=0;N<F.__webglColorRenderbuffer.length;N++)F.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(F.__webglColorRenderbuffer[N]);F.__webglDepthRenderbuffer&&i.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let L=z.textures;for(let N=0,w=L.length;N<w;N++){let U=n.get(L[N]);U.__webglTexture&&(i.deleteTexture(U.__webglTexture),s.memory.textures--),n.remove(L[N])}n.remove(z)})(R)}function C(A){let R=n.get(A);i.deleteTexture(R.__webglTexture);let z=A.source;delete d.get(z)[R.__cacheKey],s.memory.textures--}let P=0;function B(A,R){let z=n.get(A);if(A.isVideoTexture&&(function(F){let L=s.render.frame;h.get(F)!==L&&(h.set(F,L),F.update())})(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){let F=A.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(F.complete!==!1)return void Z(z,A,R);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+R)}let j={[gi]:i.REPEAT,[Zr]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},H={[Tn]:i.NEAREST,[rd]:i.NEAREST_MIPMAP_NEAREST,[Va]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[no]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},X={[V0]:i.NEVER,[Y0]:i.ALWAYS,[H0]:i.LESS,[j0]:i.LEQUAL,[W0]:i.EQUAL,[K0]:i.GEQUAL,[q0]:i.GREATER,[X0]:i.NOTEQUAL};function G(A,R){if(R.type!==fi||e.has("OES_texture_float_linear")!==!1||R.magFilter!==On&&R.magFilter!==no&&R.magFilter!==Va&&R.magFilter!==Hi&&R.minFilter!==On&&R.minFilter!==no&&R.minFilter!==Va&&R.minFilter!==Hi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,j[R.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,j[R.wrapT]),A!==i.TEXTURE_3D&&A!==i.TEXTURE_2D_ARRAY||i.texParameteri(A,i.TEXTURE_WRAP_R,j[R.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,H[R.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,H[R.minFilter]),R.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,X[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Tn||R.minFilter!==Va&&R.minFilter!==Hi||R.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Q(A,R){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,R.addEventListener("dispose",M));let F=R.source,L=d.get(F);L===void 0&&(L={},d.set(F,L));let N=(function(w){let U=[];return U.push(w.wrapS),U.push(w.wrapT),U.push(w.wrapR||0),U.push(w.magFilter),U.push(w.minFilter),U.push(w.anisotropy),U.push(w.internalFormat),U.push(w.format),U.push(w.type),U.push(w.generateMipmaps),U.push(w.premultiplyAlpha),U.push(w.flipY),U.push(w.unpackAlignment),U.push(w.colorSpace),U.join()})(R);if(N!==A.__cacheKey){L[N]===void 0&&(L[N]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,z=!0),L[N].usedTimes++;let w=L[A.__cacheKey];w!==void 0&&(L[A.__cacheKey].usedTimes--,w.usedTimes===0&&C(R)),A.__cacheKey=N,A.__webglTexture=L[N].texture}return z}function Z(A,R,z){let F=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(F=i.TEXTURE_3D);let L=Q(A,R),N=R.source;t.bindTexture(F,A.__webglTexture,i.TEXTURE0+z);let w=n.get(N);if(N.version!==w.__version||L===!0){t.activeTexture(i.TEXTURE0+z);let U=Ye.getPrimaries(Ye.workingColorSpace),W=R.colorSpace===Ga?null:Ye.getPrimaries(R.colorSpace),k=R.colorSpace===Ga||U===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let I=v(R.image,!1,r.maxTextureSize);I=pe(R,I);let V=a.convert(R.format,R.colorSpace),O=a.convert(R.type),D,Y=x(R.internalFormat,V,O,R.colorSpace,R.isVideoTexture);G(F,R);let oe=R.mipmaps,le=R.isVideoTexture!==!0,ge=w.__version===void 0||L===!0,Re=N.dataReady,_e=_(R,I);if(R.isDepthTexture)Y=y(R.format===Qa,R.type),ge&&(le?t.texStorage2D(i.TEXTURE_2D,1,Y,I.width,I.height):t.texImage2D(i.TEXTURE_2D,0,Y,I.width,I.height,0,V,O,null));else if(R.isDataTexture)if(oe.length>0){le&&ge&&t.texStorage2D(i.TEXTURE_2D,_e,Y,oe[0].width,oe[0].height);for(let ve=0,we=oe.length;ve<we;ve++)D=oe[ve],le?Re&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,D.width,D.height,V,O,D.data):t.texImage2D(i.TEXTURE_2D,ve,Y,D.width,D.height,0,V,O,D.data);R.generateMipmaps=!1}else le?(ge&&t.texStorage2D(i.TEXTURE_2D,_e,Y,I.width,I.height),Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,V,O,I.data)):t.texImage2D(i.TEXTURE_2D,0,Y,I.width,I.height,0,V,O,I.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){le&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Y,oe[0].width,oe[0].height,I.depth);for(let ve=0,we=oe.length;ve<we;ve++)if(D=oe[ve],R.format!==mi)if(V!==null)if(le){if(Re)if(R.layerUpdates.size>0){let Ce=Lf(D.width,D.height,R.format,R.type);for(let Oe of R.layerUpdates){let ye=D.data.subarray(Oe*Ce/D.data.BYTES_PER_ELEMENT,(Oe+1)*Ce/D.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,Oe,D.width,D.height,1,V,ye)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,D.width,D.height,I.depth,V,D.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,Y,D.width,D.height,I.depth,0,D.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,D.width,D.height,I.depth,V,O,D.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,Y,D.width,D.height,I.depth,0,V,O,D.data)}else{le&&ge&&t.texStorage2D(i.TEXTURE_2D,_e,Y,oe[0].width,oe[0].height);for(let ve=0,we=oe.length;ve<we;ve++)D=oe[ve],R.format!==mi?V!==null?le?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,D.width,D.height,V,D.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,Y,D.width,D.height,0,D.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Re&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,D.width,D.height,V,O,D.data):t.texImage2D(i.TEXTURE_2D,ve,Y,D.width,D.height,0,V,O,D.data)}else if(R.isDataArrayTexture)if(le){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Y,I.width,I.height,I.depth),Re)if(R.layerUpdates.size>0){let ve=Lf(I.width,I.height,R.format,R.type);for(let we of R.layerUpdates){let Ce=I.data.subarray(we*ve/I.data.BYTES_PER_ELEMENT,(we+1)*ve/I.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,I.width,I.height,1,V,O,Ce)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,V,O,I.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Y,I.width,I.height,I.depth,0,V,O,I.data);else if(R.isData3DTexture)le?(ge&&t.texStorage3D(i.TEXTURE_3D,_e,Y,I.width,I.height,I.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,V,O,I.data)):t.texImage3D(i.TEXTURE_3D,0,Y,I.width,I.height,I.depth,0,V,O,I.data);else if(R.isFramebufferTexture){if(ge)if(le)t.texStorage2D(i.TEXTURE_2D,_e,Y,I.width,I.height);else{let ve=I.width,we=I.height;for(let Ce=0;Ce<_e;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Y,ve,we,0,V,O,null),ve>>=1,we>>=1}}else if(oe.length>0){if(le&&ge){let ve=me(oe[0]);t.texStorage2D(i.TEXTURE_2D,_e,Y,ve.width,ve.height)}for(let ve=0,we=oe.length;ve<we;ve++)D=oe[ve],le?Re&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,V,O,D):t.texImage2D(i.TEXTURE_2D,ve,Y,V,O,D);R.generateMipmaps=!1}else if(le){if(ge){let ve=me(I);t.texStorage2D(i.TEXTURE_2D,_e,Y,ve.width,ve.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,V,O,I)}else t.texImage2D(i.TEXTURE_2D,0,Y,V,O,I);m(R)&&g(F),w.__version=N.version,R.onUpdate&&R.onUpdate(R)}A.__version=R.version}function te(A,R,z,F,L,N){let w=a.convert(z.format,z.colorSpace),U=a.convert(z.type),W=x(z.internalFormat,w,U,z.colorSpace),k=n.get(R),I=n.get(z);if(I.__renderTarget=R,!k.__hasExternalTextures){let V=Math.max(1,R.width>>N),O=Math.max(1,R.height>>N);L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?t.texImage3D(L,N,W,V,O,R.depth,0,w,U,null):t.texImage2D(L,N,W,V,O,0,w,U,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ue(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,L,I.__webglTexture,0,ae(R)):(L===i.TEXTURE_2D||L>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,L,I.__webglTexture,N),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(A,R,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),R.depthBuffer){let F=R.depthTexture,L=F&&F.isDepthTexture?F.type:null,N=y(R.stencilBuffer,L),w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=ae(R);ue(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U,N,R.width,R.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,U,N,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,N,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,w,i.RENDERBUFFER,A)}else{let F=R.textures;for(let L=0;L<F.length;L++){let N=F[L],w=a.convert(N.format,N.colorSpace),U=a.convert(N.type),W=x(N.internalFormat,w,U,N.colorSpace),k=ae(R);z&&ue(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,k,W,R.width,R.height):ue(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,k,W,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,W,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(A){let R=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==A.depthTexture){let F=A.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),F){let L=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,F.removeEventListener("dispose",L)};F.addEventListener("dispose",L),R.__depthDisposeCallback=L}R.__boundDepthTexture=F}if(A.depthTexture&&!R.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");(function(F,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!L.depthTexture||!L.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=n.get(L.depthTexture);N.__renderTarget=L,N.__webglTexture&&L.depthTexture.image.width===L.width&&L.depthTexture.image.height===L.height||(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),B(L.depthTexture,0);let w=N.__webglTexture,U=ae(L);if(L.depthTexture.format===co)ue(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,w,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,w,0);else{if(L.depthTexture.format!==Qa)throw new Error("Unknown depthTexture format");ue(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,w,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,w,0)}})(R.__webglFramebuffer,A)}else if(z){R.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[F]),R.__webglDepthbuffer[F]===void 0)R.__webglDepthbuffer[F]=i.createRenderbuffer(),ne(R.__webglDepthbuffer[F],A,!1);else{let L=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=R.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,N)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),ne(R.__webglDepthbuffer,A,!1);else{let F=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,L)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let de=[],$=[];function ae(A){return Math.min(r.maxSamples,A.samples)}function ue(A){let R=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function pe(A,R){let z=A.colorSpace,F=A.format,L=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Ct&&z!==Ga&&(Ye.getTransfer(z)===lt?F===mi&&L===xr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),R}function me(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=function(){let A=P;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A},this.resetTextureUnits=function(){P=0},this.setTexture2D=B,this.setTexture2DArray=function(A,R){let z=n.get(A);A.version>0&&z.__version!==A.version?Z(z,A,R):t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+R)},this.setTexture3D=function(A,R){let z=n.get(A);A.version>0&&z.__version!==A.version?Z(z,A,R):t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+R)},this.setTextureCube=function(A,R){let z=n.get(A);A.version>0&&z.__version!==A.version?(function(F,L,N){if(L.image.length!==6)return;let w=Q(F,L),U=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+N);let W=n.get(U);if(U.version!==W.__version||w===!0){t.activeTexture(i.TEXTURE0+N);let k=Ye.getPrimaries(Ye.workingColorSpace),I=L.colorSpace===Ga?null:Ye.getPrimaries(L.colorSpace),V=L.colorSpace===Ga||k===I?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let O=L.isCompressedTexture||L.image[0].isCompressedTexture,D=L.image[0]&&L.image[0].isDataTexture,Y=[];for(let ye=0;ye<6;ye++)Y[ye]=O||D?D?L.image[ye].image:L.image[ye]:v(L.image[ye],!0,r.maxCubemapSize),Y[ye]=pe(L,Y[ye]);let oe=Y[0],le=a.convert(L.format,L.colorSpace),ge=a.convert(L.type),Re=x(L.internalFormat,le,ge,L.colorSpace),_e=L.isVideoTexture!==!0,ve=W.__version===void 0||w===!0,we=U.dataReady,Ce,Oe=_(L,oe);if(G(i.TEXTURE_CUBE_MAP,L),O){_e&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Re,oe.width,oe.height);for(let ye=0;ye<6;ye++){Ce=Y[ye].mipmaps;for(let Se=0;Se<Ce.length;Se++){let rt=Ce[Se];L.format!==mi?le!==null?_e?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Se,0,0,rt.width,rt.height,le,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Se,Re,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Se,0,0,rt.width,rt.height,le,ge,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Se,Re,rt.width,rt.height,0,le,ge,rt.data)}}}else{if(Ce=L.mipmaps,_e&&ve){Ce.length>0&&Oe++;let ye=me(Y[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Re,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(D){_e?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Y[ye].width,Y[ye].height,le,ge,Y[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Re,Y[ye].width,Y[ye].height,0,le,ge,Y[ye].data);for(let Se=0;Se<Ce.length;Se++){let rt=Ce[Se].image[ye].image;_e?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Se+1,0,0,rt.width,rt.height,le,ge,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Se+1,Re,rt.width,rt.height,0,le,ge,rt.data)}}else{_e?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,le,ge,Y[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Re,le,ge,Y[ye]);for(let Se=0;Se<Ce.length;Se++){let rt=Ce[Se];_e?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Se+1,0,0,le,ge,rt.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Se+1,Re,le,ge,rt.image[ye])}}}m(L)&&g(i.TEXTURE_CUBE_MAP),W.__version=U.version,L.onUpdate&&L.onUpdate(L)}F.__version=L.version})(z,A,R):t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+R)},this.rebindTextures=function(A,R,z){let F=n.get(A);R!==void 0&&te(F.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ce(A)},this.setupRenderTarget=function(A){let R=A.texture,z=n.get(A),F=n.get(R);A.addEventListener("dispose",T);let L=A.textures,N=A.isWebGLCubeRenderTarget===!0,w=L.length>1;if(w||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=R.version,s.memory.textures++),N){z.__webglFramebuffer=[];for(let U=0;U<6;U++)if(R.mipmaps&&R.mipmaps.length>0){z.__webglFramebuffer[U]=[];for(let W=0;W<R.mipmaps.length;W++)z.__webglFramebuffer[U][W]=i.createFramebuffer()}else z.__webglFramebuffer[U]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){z.__webglFramebuffer=[];for(let U=0;U<R.mipmaps.length;U++)z.__webglFramebuffer[U]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(w)for(let U=0,W=L.length;U<W;U++){let k=n.get(L[U]);k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture(),s.memory.textures++)}if(A.samples>0&&ue(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let U=0;U<L.length;U++){let W=L[U];z.__webglColorRenderbuffer[U]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[U]);let k=a.convert(W.format,W.colorSpace),I=a.convert(W.type),V=x(W.internalFormat,k,I,W.colorSpace,A.isXRRenderTarget===!0),O=ae(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,O,V,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,z.__webglColorRenderbuffer[U])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(N){t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),G(i.TEXTURE_CUBE_MAP,R);for(let U=0;U<6;U++)if(R.mipmaps&&R.mipmaps.length>0)for(let W=0;W<R.mipmaps.length;W++)te(z.__webglFramebuffer[U][W],A,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,W);else te(z.__webglFramebuffer[U],A,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);m(R)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(w){for(let U=0,W=L.length;U<W;U++){let k=L[U],I=n.get(k);t.bindTexture(i.TEXTURE_2D,I.__webglTexture),G(i.TEXTURE_2D,k),te(z.__webglFramebuffer,A,k,i.COLOR_ATTACHMENT0+U,i.TEXTURE_2D,0),m(k)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let U=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(U=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,F.__webglTexture),G(U,R),R.mipmaps&&R.mipmaps.length>0)for(let W=0;W<R.mipmaps.length;W++)te(z.__webglFramebuffer[W],A,R,i.COLOR_ATTACHMENT0,U,W);else te(z.__webglFramebuffer,A,R,i.COLOR_ATTACHMENT0,U,0);m(R)&&g(U),t.unbindTexture()}A.depthBuffer&&ce(A)},this.updateRenderTargetMipmap=function(A){let R=A.textures;for(let z=0,F=R.length;z<F;z++){let L=R[z];if(m(L)){let N=b(A),w=n.get(L).__webglTexture;t.bindTexture(N,w),g(N),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(A.samples>0){if(ue(A)===!1){let R=A.textures,z=A.width,F=A.height,L=i.COLOR_BUFFER_BIT,N=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=n.get(A),U=R.length>1;if(U)for(let W=0;W<R.length;W++)t.bindFramebuffer(i.FRAMEBUFFER,w.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let W=0;W<R.length;W++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(L|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(L|=i.STENCIL_BUFFER_BIT)),U){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,w.__webglColorRenderbuffer[W]);let k=n.get(R[W]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,z,F,0,0,z,F,L,i.NEAREST),l===!0&&(de.length=0,$.length=0,de.push(i.COLOR_ATTACHMENT0+W),A.depthBuffer&&A.resolveDepthBuffer===!1&&(de.push(N),$.push(N),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),U)for(let W=0;W<R.length;W++){t.bindFramebuffer(i.FRAMEBUFFER,w.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,w.__webglColorRenderbuffer[W]);let k=n.get(R[W]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let R=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}},this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ue}function Nb(i,e){return{convert:function(t,n=""){let r,a=Ye.getTransfer(n);if(t===xr)return i.UNSIGNED_BYTE;if(t===sd)return i.UNSIGNED_SHORT_4_4_4_4;if(t===od)return i.UNSIGNED_SHORT_5_5_5_1;if(t===bm)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===mm)return i.BYTE;if(t===gm)return i.SHORT;if(t===lo)return i.UNSIGNED_SHORT;if(t===ad)return i.INT;if(t===Qr)return i.UNSIGNED_INT;if(t===fi)return i.FLOAT;if(t===xi)return i.HALF_FLOAT;if(t===vm)return i.ALPHA;if(t===xm)return i.RGB;if(t===mi)return i.RGBA;if(t===ym)return i.LUMINANCE;if(t===_m)return i.LUMINANCE_ALPHA;if(t===co)return i.DEPTH_COMPONENT;if(t===Qa)return i.DEPTH_STENCIL;if(t===ld)return i.RED;if(t===cd)return i.RED_INTEGER;if(t===Mm)return i.RG;if(t===hd)return i.RG_INTEGER;if(t===ud)return i.RGBA_INTEGER;if(t===Pl||t===Il||t===Ll||t===Dl)if(a===lt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Pl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Pl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Il)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Bh||t===zh||t===Gh||t===Vh){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Hh||t===Wh||t===jh){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Hh||t===Wh)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===jh)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===qh||t===Xh||t===Kh||t===Yh||t===Jh||t===Zh||t===Qh||t===$h||t===eu||t===tu||t===nu||t===iu||t===ru||t===au){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===qh)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Xh)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Kh)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Yh)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Jh)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Zh)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Qh)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===$h)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===eu)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===tu)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===nu)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===iu)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===ru)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===au)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Ul||t===su||t===ou){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Ul)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===su)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===ou)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===wm||t===lu||t===cu||t===hu){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Ul)return r.COMPRESSED_RED_RGTC1_EXT;if(t===lu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===cu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===hu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Za?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var Au=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ue=class extends ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},kb={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kb)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Qt;e.properties.get(r).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends ji{constructor(e,t){super();let n=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,v=new Eu,m=t.getContextAttributes(),g=null,b=null,x=[],y=[],_=new re,M=null,T=new Et;T.viewport=new st;let C=new Et;C.viewport=new st;let P=[T,C],B=new Au,j=null,H=null;function X($){let ae=y.indexOf($.inputSource);if(ae===-1)return;let ue=x[ae];ue!==void 0&&(ue.update($.inputSource,$.frame,c||s),ue.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",Q);for(let $=0;$<x.length;$++){let ae=y[$];ae!==null&&(y[$]=null,x[$].disconnect(ae))}j=null,H=null,v.reset(),e.setRenderTarget(g),p=null,d=null,u=null,r=null,b=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}function Q($){for(let ae=0;ae<$.removed.length;ae++){let ue=$.removed[ae],pe=y.indexOf(ue);pe>=0&&(y[pe]=null,x[pe].disconnect(ue))}for(let ae=0;ae<$.added.length;ae++){let ue=$.added[ae],pe=y.indexOf(ue);if(pe===-1){for(let A=0;A<x.length;A++){if(A>=y.length){y.push(ue),pe=A;break}if(y[A]===null){y[A]=ue,pe=A;break}}if(pe===-1)break}let me=x[pe];me&&me.connect(ue)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ae=x[$];return ae===void 0&&(ae=new ro,x[$]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function($){let ae=x[$];return ae===void 0&&(ae=new ro,x[$]=ae),ae.getGripSpace()},this.getHand=function($){let ae=x[$];return ae===void 0&&(ae=new ro,x[$]=ae),ae.getHandSpace()},this.setFramebufferScaleFactor=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",G),r.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),r.renderState.layers===void 0){let ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new nn(p.framebufferWidth,p.framebufferHeight,{format:mi,type:xr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ae=null,ue=null,pe=null;m.depth&&(pe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=m.stencil?Qa:co,ue=m.stencil?Za:Qr);let me={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(me),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new nn(d.textureWidth,d.textureHeight,{format:mi,type:xr,depthTexture:new Hl(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let Z=new S,te=new S;function ne($,ae){ae===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ae.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let ae=$.near,ue=$.far;v.texture!==null&&(v.depthNear>0&&(ae=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),B.near=C.near=T.near=ae,B.far=C.far=T.far=ue,j===B.near&&H===B.far||(r.updateRenderState({depthNear:B.near,depthFar:B.far}),j=B.near,H=B.far),T.layers.mask=2|$.layers.mask,C.layers.mask=4|$.layers.mask,B.layers.mask=T.layers.mask|C.layers.mask;let pe=$.parent,me=B.cameras;ne(B,pe);for(let A=0;A<me.length;A++)ne(me[A],pe);me.length===2?(function(A,R,z){Z.setFromMatrixPosition(R.matrixWorld),te.setFromMatrixPosition(z.matrixWorld);let F=Z.distanceTo(te),L=R.projectionMatrix.elements,N=z.projectionMatrix.elements,w=L[14]/(L[10]-1),U=L[14]/(L[10]+1),W=(L[9]+1)/L[5],k=(L[9]-1)/L[5],I=(L[8]-1)/L[0],V=(N[8]+1)/N[0],O=w*I,D=w*V,Y=F/(-I+V),oe=Y*-I;if(R.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(oe),A.translateZ(Y),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),L[10]===-1)A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{let le=w+Y,ge=U+Y,Re=O-oe,_e=D+(F-oe),ve=W*U/ge*le,we=k*U/ge*le;A.projectionMatrix.makePerspective(Re,_e,ve,we,le,ge),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}})(B,T,C):B.projectionMatrix.copy(T.projectionMatrix),(function(A,R,z){z===null?A.matrix.copy(R.matrixWorld):(A.matrix.copy(z.matrixWorld),A.matrix.invert(),A.matrix.multiply(R.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrixInverse.copy(R.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*ns*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)})($,B,pe)},this.getCamera=function(){return B},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(B)};let ce=null,de=new Rm;de.setAnimationLoop((function($,ae){if(h=ae.getViewerPose(c||s),f=ae,h!==null){let ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let pe=!1;ue.length!==B.cameras.length&&(B.cameras.length=0,pe=!0);for(let A=0;A<ue.length;A++){let R=ue[A],z=null;if(p!==null)z=p.getViewport(R);else{let L=u.getViewSubImage(d,R);z=L.viewport,A===0&&(e.setRenderTargetTextures(b,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(b))}let F=P[A];F===void 0&&(F=new Et,F.layers.enable(A),F.viewport=new st,P[A]=F),F.matrix.fromArray(R.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(R.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(z.x,z.y,z.width,z.height),A===0&&(B.matrix.copy(F.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),pe===!0&&B.cameras.push(F)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")){let A=u.getDepthInformation(ue[0]);A&&A.isValid&&A.texture&&v.init(e,A,r.renderState)}}for(let ue=0;ue<x.length;ue++){let pe=y[ue],me=x[ue];pe!==null&&me!==void 0&&me.update(pe,ae,c||s)}ce&&ce($,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),f=null})),this.setAnimationLoop=function($){ce=$},this.dispose=function(){}}},Xr=new Ai,Ob=new Ae;function Fb(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===1&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===1&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,Xr.copy(l),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),r.envMapRotation.value.setFromMatrix4(Ob.makeRotationFromEuler(Xr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Em(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?n(r,a):a.isMeshToonMaterial?(n(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(n(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(n(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Bb(i,e,t,n){let r={},a={},s=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let v=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=f[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return f[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(m){let g=m.uniforms,b=0,x=16;for(let _=0,M=g.length;_<M;_++){let T=Array.isArray(g[_])?g[_]:[g[_]];for(let C=0,P=T.length;C<P;C++){let B=T[C],j=Array.isArray(B.value)?B.value:[B.value];for(let H=0,X=j.length;H<X;H++){let G=c(j[H]),Q=b%x,Z=Q%G.boundary,te=Q+Z;b+=Z,te!==0&&x-te<G.storage&&(b+=x-te),B.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=G.storage}}}let y=b%x;y>0&&(b+=x-y),m.__size=b,m.__cache={}})(u),p=(function(m){let g=(function(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let b=i.createBuffer(),x=m.__size,y=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,x,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,b),b})(u),r[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let v=e.render.frame;a[u.id]!==v&&((function(m){let g=r[m.id],b=m.uniforms,x=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let y=0,_=b.length;y<_;y++){let M=Array.isArray(b[y])?b[y]:[b[y]];for(let T=0,C=M.length;T<C;T++){let P=M[T];if(l(P,y,T,x)===!0){let B=P.__offset,j=Array.isArray(P.value)?P.value:[P.value],H=0;for(let X=0;X<j.length;X++){let G=j[X],Q=c(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,B+H,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,H),H+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);s=[],r={},a={}}}}var as=class{constructor(e={}){let{canvas:t=J0(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let f=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=0,this.toneMappingExposure=1;let y=this,_=!1,M=0,T=0,C=null,P=-1,B=null,j=new st,H=new st,X=null,G=new fe(0),Q=0,Z=t.width,te=t.height,ne=1,ce=null,de=null,$=new st(0,0,Z,te),ae=new st(0,0,Z,te),ue=!1,pe=new rs,me=!1,A=!1,R=new Ae,z=new Ae,F=new S,L=new st,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},w=!1;function U(){return C===null?ne:1}let W,k,I,V,O,D,Y,oe,le,ge,Re,_e,ve,we,Ce,Oe,ye,Se,rt,yt,Ot,en,Sn,ri,q=n;function Mi(E,K){return t.getContext(E,K)}try{let E={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Fr,!1),t.addEventListener("webglcontextrestored",Wc,!1),t.addEventListener("webglcontextcreationerror",Bs,!1),q===null){let K="webgl2";if(q=Mi(K,E),q===null)throw Mi(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}function wi(){W=new y1(q),W.init(),en=new Nb(q,W),k=new g1(q,W,e,en),I=new Db(q,W),k.reverseDepthBuffer&&d&&I.buffers.depth.setReversed(!0),V=new w1(q),O=new wb,D=new Ub(q,W,I,O,k,en,V),Y=new v1(y),oe=new x1(y),le=new u1(q),Sn=new f1(q,le),ge=new _1(q,le,V,Sn),Re=new T1(q,ge,le,V),rt=new S1(q,k,D),Oe=new b1(O),_e=new Mb(y,Y,oe,W,k,Sn,Oe),ve=new Fb(y,O),we=new Tb,Ce=new Pb(W),Se=new p1(y,Y,oe,I,Re,p,l),ye=new Ib(y,Re,k),ri=new Bb(q,V,k,I),yt=new m1(q,W,V),Ot=new M1(q,W,V),V.programs=_e.programs,y.capabilities=k,y.extensions=W,y.properties=O,y.renderLists=we,y.shadowMap=ye,y.state=I,y.info=V}wi();let pt=new Ru(y,q);function Fr(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Wc(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let E=V.autoReset,K=ye.enabled,ee=ye.autoUpdate,ie=ye.needsUpdate,J=ye.type;wi(),V.autoReset=E,ye.enabled=K,ye.autoUpdate=ee,ye.needsUpdate=ie,ye.type=J}function Bs(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function qo(E){let K=E.target;K.removeEventListener("dispose",qo),(function(ee){(function(ie){let J=O.get(ie).programs;J!==void 0&&(J.forEach((function(he){_e.releaseProgram(he)})),ie.isShaderMaterial&&_e.releaseShaderCache(ie))})(ee),O.remove(ee)})(K)}function ar(E,K,ee){E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=1,E.needsUpdate=!0,Jt(E,K,ee),E.side=0,E.needsUpdate=!0,Jt(E,K,ee),E.side=2):Jt(E,K,ee)}this.xr=pt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let E=W.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=W.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(E){E!==void 0&&(ne=E,this.setSize(Z,te,!1))},this.getSize=function(E){return E.set(Z,te)},this.setSize=function(E,K,ee=!0){pt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Z=E,te=K,t.width=Math.floor(E*ne),t.height=Math.floor(K*ne),ee===!0&&(t.style.width=E+"px",t.style.height=K+"px"),this.setViewport(0,0,E,K))},this.getDrawingBufferSize=function(E){return E.set(Z*ne,te*ne).floor()},this.setDrawingBufferSize=function(E,K,ee){Z=E,te=K,ne=ee,t.width=Math.floor(E*ee),t.height=Math.floor(K*ee),this.setViewport(0,0,E,K)},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy($)},this.setViewport=function(E,K,ee,ie){E.isVector4?$.set(E.x,E.y,E.z,E.w):$.set(E,K,ee,ie),I.viewport(j.copy($).multiplyScalar(ne).round())},this.getScissor=function(E){return E.copy(ae)},this.setScissor=function(E,K,ee,ie){E.isVector4?ae.set(E.x,E.y,E.z,E.w):ae.set(E,K,ee,ie),I.scissor(H.copy(ae).multiplyScalar(ne).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){I.setScissorTest(ue=E)},this.setOpaqueSort=function(E){ce=E},this.setTransparentSort=function(E){de=E},this.getClearColor=function(E){return E.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor.apply(Se,arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha.apply(Se,arguments)},this.clear=function(E=!0,K=!0,ee=!0){let ie=0;if(E){let J=!1;if(C!==null){let he=C.texture.format;J=he===ud||he===hd||he===cd}if(J){let he=C.texture.type,xe=he===xr||he===Qr||he===lo||he===Za||he===sd||he===od,Te=Se.getClearColor(),Pe=Se.getClearAlpha(),Ge=Te.r,He=Te.g,Le=Te.b;xe?(f[0]=Ge,f[1]=He,f[2]=Le,f[3]=Pe,q.clearBufferuiv(q.COLOR,0,f)):(v[0]=Ge,v[1]=He,v[2]=Le,v[3]=Pe,q.clearBufferiv(q.COLOR,0,v))}else ie|=q.COLOR_BUFFER_BIT}K&&(ie|=q.DEPTH_BUFFER_BIT),ee&&(ie|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Fr,!1),t.removeEventListener("webglcontextrestored",Wc,!1),t.removeEventListener("webglcontextcreationerror",Bs,!1),we.dispose(),Ce.dispose(),O.dispose(),Y.dispose(),oe.dispose(),Re.dispose(),Sn.dispose(),ri.dispose(),_e.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Xo),pt.removeEventListener("sessionend",Ko),Fe.stop()},this.renderBufferDirect=function(E,K,ee,ie,J,he){K===null&&(K=N);let xe=J.isMesh&&J.matrixWorld.determinant()<0,Te=(function(et,dn,tn,Xe,ke){dn.isScene!==!0&&(dn=N),D.resetTextureUnits();let oi=dn.fog,jc=Xe.isMeshStandardMaterial?dn.environment:null,zs=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ct,Ma=(Xe.isMeshStandardMaterial?oe:Y).get(Xe.envMap||jc),qc=Xe.vertexColors===!0&&!!tn.attributes.color&&tn.attributes.color.itemSize===4,Xc=!!tn.attributes.tangent&&(!!Xe.normalMap||Xe.anisotropy>0),Kc=!!tn.morphAttributes.position,or=!!tn.morphAttributes.normal,f0=!!tn.morphAttributes.color,Np=0;Xe.toneMapped&&(C!==null&&C.isXRRenderTarget!==!0||(Np=y.toneMapping));let kp=tn.morphAttributes.position||tn.morphAttributes.normal||tn.morphAttributes.color,m0=kp!==void 0?kp.length:0,$e=O.get(Xe),g0=g.state.lights;if(me===!0&&(A===!0||et!==B)){let qn=et===B&&Xe.id===P;Oe.setState(Xe,et,qn)}let li=!1;Xe.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==g0.state.version||$e.outputColorSpace!==zs||ke.isBatchedMesh&&$e.batching===!1?li=!0:ke.isBatchedMesh||$e.batching!==!0?ke.isBatchedMesh&&$e.batchingColor===!0&&ke.colorTexture===null||ke.isBatchedMesh&&$e.batchingColor===!1&&ke.colorTexture!==null||ke.isInstancedMesh&&$e.instancing===!1?li=!0:ke.isInstancedMesh||$e.instancing!==!0?ke.isSkinnedMesh&&$e.skinning===!1?li=!0:ke.isSkinnedMesh||$e.skinning!==!0?ke.isInstancedMesh&&$e.instancingColor===!0&&ke.instanceColor===null||ke.isInstancedMesh&&$e.instancingColor===!1&&ke.instanceColor!==null||ke.isInstancedMesh&&$e.instancingMorph===!0&&ke.morphTexture===null||ke.isInstancedMesh&&$e.instancingMorph===!1&&ke.morphTexture!==null||$e.envMap!==Ma||Xe.fog===!0&&$e.fog!==oi?li=!0:$e.numClippingPlanes===void 0||$e.numClippingPlanes===Oe.numPlanes&&$e.numIntersection===Oe.numIntersection?($e.vertexAlphas!==qc||$e.vertexTangents!==Xc||$e.morphTargets!==Kc||$e.morphNormals!==or||$e.morphColors!==f0||$e.toneMapping!==Np||$e.morphTargetsCount!==m0)&&(li=!0):li=!0:li=!0:li=!0:li=!0:(li=!0,$e.__version=Xe.version);let zr=$e.currentProgram;li===!0&&(zr=Jt(Xe,dn,ke));let Op=!1,Gs=!1,Yc=!1,Ft=zr.getUniforms(),lr=$e.uniforms;if(I.useProgram(zr.program)&&(Op=!0,Gs=!0,Yc=!0),Xe.id!==P&&(P=Xe.id,Gs=!0),Op||B!==et){I.buffers.depth.getReversed()?(R.copy(et.projectionMatrix),(function(Gr){let Tt=Gr.elements;Tt[2]=.5*Tt[2]+.5*Tt[3],Tt[6]=.5*Tt[6]+.5*Tt[7],Tt[10]=.5*Tt[10]+.5*Tt[11],Tt[14]=.5*Tt[14]+.5*Tt[15]})(R),(function(Gr){let Tt=Gr.elements;Tt[11]===-1?(Tt[10]=-Tt[10]-1,Tt[14]=-Tt[14]):(Tt[10]=-Tt[10],Tt[14]=1-Tt[14])})(R),Ft.setValue(q,"projectionMatrix",R)):Ft.setValue(q,"projectionMatrix",et.projectionMatrix),Ft.setValue(q,"viewMatrix",et.matrixWorldInverse);let qn=Ft.map.cameraPosition;qn!==void 0&&qn.setValue(q,F.setFromMatrixPosition(et.matrixWorld)),k.logarithmicDepthBuffer&&Ft.setValue(q,"logDepthBufFC",2/(Math.log(et.far+1)/Math.LN2)),(Xe.isMeshPhongMaterial||Xe.isMeshToonMaterial||Xe.isMeshLambertMaterial||Xe.isMeshBasicMaterial||Xe.isMeshStandardMaterial||Xe.isShaderMaterial)&&Ft.setValue(q,"isOrthographic",et.isOrthographicCamera===!0),B!==et&&(B=et,Gs=!0,Yc=!0)}if(ke.isSkinnedMesh){Ft.setOptional(q,ke,"bindMatrix"),Ft.setOptional(q,ke,"bindMatrixInverse");let qn=ke.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),Ft.setValue(q,"boneTexture",qn.boneTexture,D))}ke.isBatchedMesh&&(Ft.setOptional(q,ke,"batchingTexture"),Ft.setValue(q,"batchingTexture",ke._matricesTexture,D),Ft.setOptional(q,ke,"batchingIdTexture"),Ft.setValue(q,"batchingIdTexture",ke._indirectTexture,D),Ft.setOptional(q,ke,"batchingColorTexture"),ke._colorsTexture!==null&&Ft.setValue(q,"batchingColorTexture",ke._colorsTexture,D));let Jc=tn.morphAttributes;Jc.position===void 0&&Jc.normal===void 0&&Jc.color===void 0||rt.update(ke,tn,zr),(Gs||$e.receiveShadow!==ke.receiveShadow)&&($e.receiveShadow=ke.receiveShadow,Ft.setValue(q,"receiveShadow",ke.receiveShadow)),Xe.isMeshGouraudMaterial&&Xe.envMap!==null&&(lr.envMap.value=Ma,lr.flipEnvMap.value=Ma.isCubeTexture&&Ma.isRenderTargetTexture===!1?-1:1),Xe.isMeshStandardMaterial&&Xe.envMap===null&&dn.environment!==null&&(lr.envMapIntensity.value=dn.environmentIntensity),Gs&&(Ft.setValue(q,"toneMappingExposure",y.toneMappingExposure),$e.needsLights&&(ci=Yc,(Si=lr).ambientLightColor.needsUpdate=ci,Si.lightProbe.needsUpdate=ci,Si.directionalLights.needsUpdate=ci,Si.directionalLightShadows.needsUpdate=ci,Si.pointLights.needsUpdate=ci,Si.pointLightShadows.needsUpdate=ci,Si.spotLights.needsUpdate=ci,Si.spotLightShadows.needsUpdate=ci,Si.rectAreaLights.needsUpdate=ci,Si.hemisphereLights.needsUpdate=ci),oi&&Xe.fog===!0&&ve.refreshFogUniforms(lr,oi),ve.refreshMaterialUniforms(lr,Xe,ne,te,g.state.transmissionRenderTarget[et.id]),Ka.upload(q,jn($e),lr,D));var Si,ci;if(Xe.isShaderMaterial&&Xe.uniformsNeedUpdate===!0&&(Ka.upload(q,jn($e),lr,D),Xe.uniformsNeedUpdate=!1),Xe.isSpriteMaterial&&Ft.setValue(q,"center",ke.center),Ft.setValue(q,"modelViewMatrix",ke.modelViewMatrix),Ft.setValue(q,"normalMatrix",ke.normalMatrix),Ft.setValue(q,"modelMatrix",ke.matrixWorld),Xe.isShaderMaterial||Xe.isRawShaderMaterial){let qn=Xe.uniformsGroups;for(let Gr=0,Tt=qn.length;Gr<Tt;Gr++){let Fp=qn[Gr];ri.update(Fp,zr),ri.bind(Fp,zr)}}return zr})(E,K,ee,ie,J);I.setMaterial(ie,xe);let Pe=ee.index,Ge=1;if(ie.wireframe===!0){if(Pe=ge.getWireframeAttribute(ee),Pe===void 0)return;Ge=2}let He=ee.drawRange,Le=ee.attributes.position,Je=He.start*Ge,Dt=(He.start+He.count)*Ge;he!==null&&(Je=Math.max(Je,he.start*Ge),Dt=Math.min(Dt,(he.start+he.count)*Ge)),Pe!==null?(Je=Math.max(Je,0),Dt=Math.min(Dt,Pe.count)):Le!=null&&(Je=Math.max(Je,0),Dt=Math.min(Dt,Le.count));let xt=Dt-Je;if(xt<0||xt===1/0)return;let jt;Sn.setup(J,ie,Te,ee,Pe);let _t=yt;if(Pe!==null&&(jt=le.get(Pe),_t=Ot,_t.setIndex(jt)),J.isMesh)ie.wireframe===!0?(I.setLineWidth(ie.wireframeLinewidth*U()),_t.setMode(q.LINES)):_t.setMode(q.TRIANGLES);else if(J.isLine){let et=ie.linewidth;et===void 0&&(et=1),I.setLineWidth(et*U()),J.isLineSegments?_t.setMode(q.LINES):J.isLineLoop?_t.setMode(q.LINE_LOOP):_t.setMode(q.LINE_STRIP)}else J.isPoints?_t.setMode(q.POINTS):J.isSprite&&_t.setMode(q.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)_t.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))_t.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let et=J._multiDrawStarts,dn=J._multiDrawCounts,tn=J._multiDrawCount,Xe=Pe?le.get(Pe).bytesPerElement:1,ke=O.get(ie).currentProgram.getUniforms();for(let oi=0;oi<tn;oi++)ke.setValue(q,"_gl_DrawID",oi),_t.render(et[oi]/Xe,dn[oi])}else if(J.isInstancedMesh)_t.renderInstances(Je,xt,J.count);else if(ee.isInstancedBufferGeometry){let et=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,dn=Math.min(ee.instanceCount,et);_t.renderInstances(Je,xt,dn)}else _t.render(Je,xt)},this.compile=function(E,K,ee=null){ee===null&&(ee=E),g=Ce.get(ee),g.init(K),x.push(g),ee.traverseVisible((function(J){J.isLight&&J.layers.test(K.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))})),E!==ee&&E.traverseVisible((function(J){J.isLight&&J.layers.test(K.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))})),g.setupLights();let ie=new Set;return E.traverse((function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let he=J.material;if(he)if(Array.isArray(he))for(let xe=0;xe<he.length;xe++){let Te=he[xe];ar(Te,ee,J),ie.add(Te)}else ar(he,ee,J),ie.add(he)})),x.pop(),g=null,ie},this.compileAsync=function(E,K,ee=null){let ie=this.compile(E,K,ee);return new Promise((J=>{function he(){ie.forEach((function(xe){O.get(xe).currentProgram.isReady()&&ie.delete(xe)})),ie.size!==0?setTimeout(he,10):J(E)}W.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)}))};let Br=null;function Xo(){Fe.stop()}function Ko(){Fe.start()}let Fe=new Rm;function tt(E,K,ee,ie){if(E.visible===!1)return;if(E.layers.test(K.layers)){if(E.isGroup)ee=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(K);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||pe.intersectsSprite(E)){ie&&L.setFromMatrixPosition(E.matrixWorld).applyMatrix4(z);let he=Re.update(E),xe=E.material;xe.visible&&m.push(E,he,xe,ee,L.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||pe.intersectsObject(E))){let he=Re.update(E),xe=E.material;if(ie&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),L.copy(E.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),L.copy(he.boundingSphere.center)),L.applyMatrix4(E.matrixWorld).applyMatrix4(z)),Array.isArray(xe)){let Te=he.groups;for(let Pe=0,Ge=Te.length;Pe<Ge;Pe++){let He=Te[Pe],Le=xe[He.materialIndex];Le&&Le.visible&&m.push(E,he,Le,ee,L.z,He)}}else xe.visible&&m.push(E,he,xe,ee,L.z,null)}}let J=E.children;for(let he=0,xe=J.length;he<xe;he++)tt(J[he],K,ee,ie)}function ft(E,K,ee,ie){let J=E.opaque,he=E.transmissive,xe=E.transparent;g.setupLightsView(ee),me===!0&&Oe.setGlobalState(y.clippingPlanes,ee),ie&&I.viewport(j.copy(ie)),J.length>0&&ai(J,K,ee),he.length>0&&ai(he,K,ee),xe.length>0&&ai(xe,K,ee),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function At(E,K,ee,ie){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ie.id]===void 0&&(g.state.transmissionRenderTarget[ie.id]=new nn(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?xi:xr,minFilter:Hi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let J=g.state.transmissionRenderTarget[ie.id],he=ie.viewport||j;J.setSize(he.z,he.w);let xe=y.getRenderTarget();y.setRenderTarget(J),y.getClearColor(G),Q=y.getClearAlpha(),Q<1&&y.setClearColor(16777215,.5),y.clear(),w&&Se.render(ee);let Te=y.toneMapping;y.toneMapping=0;let Pe=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),g.setupLightsView(ie),me===!0&&Oe.setGlobalState(y.clippingPlanes,ie),ai(E,ee,ie),D.updateMultisampleRenderTarget(J),D.updateRenderTargetMipmap(J),W.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let He=0,Le=K.length;He<Le;He++){let Je=K[He],Dt=Je.object,xt=Je.geometry,jt=Je.material,_t=Je.group;if(jt.side===2&&Dt.layers.test(ie.layers)){let et=jt.side;jt.side=1,jt.needsUpdate=!0,si(Dt,ee,ie,xt,jt,_t),jt.side=et,jt.needsUpdate=!0,Ge=!0}}Ge===!0&&(D.updateMultisampleRenderTarget(J),D.updateRenderTargetMipmap(J))}y.setRenderTarget(xe),y.setClearColor(G,Q),Pe!==void 0&&(ie.viewport=Pe),y.toneMapping=Te}function ai(E,K,ee){let ie=K.isScene===!0?K.overrideMaterial:null;for(let J=0,he=E.length;J<he;J++){let xe=E[J],Te=xe.object,Pe=xe.geometry,Ge=ie===null?xe.material:ie,He=xe.group;Te.layers.test(ee.layers)&&si(Te,K,ee,Pe,Ge,He)}}function si(E,K,ee,ie,J,he){E.onBeforeRender(y,K,ee,ie,J,he),E.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(y,K,ee,ie,E,he),J.transparent===!0&&J.side===2&&J.forceSinglePass===!1?(J.side=1,J.needsUpdate=!0,y.renderBufferDirect(ee,K,ie,J,E,he),J.side=0,J.needsUpdate=!0,y.renderBufferDirect(ee,K,ie,J,E,he),J.side=2):y.renderBufferDirect(ee,K,ie,J,E,he),E.onAfterRender(y,K,ee,ie,J,he)}function Jt(E,K,ee){K.isScene!==!0&&(K=N);let ie=O.get(E),J=g.state.lights,he=g.state.shadowsArray,xe=J.state.version,Te=_e.getParameters(E,J.state,he,K,ee),Pe=_e.getProgramCacheKey(Te),Ge=ie.programs;ie.environment=E.isMeshStandardMaterial?K.environment:null,ie.fog=K.fog,ie.envMap=(E.isMeshStandardMaterial?oe:Y).get(E.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&E.envMap===null?K.environmentRotation:E.envMapRotation,Ge===void 0&&(E.addEventListener("dispose",qo),Ge=new Map,ie.programs=Ge);let He=Ge.get(Pe);if(He!==void 0){if(ie.currentProgram===He&&ie.lightsStateVersion===xe)return sr(E,Te),He}else Te.uniforms=_e.getUniforms(E),E.onBeforeCompile(Te,y),He=_e.acquireProgram(Te,Pe),Ge.set(Pe,He),ie.uniforms=Te.uniforms;let Le=ie.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(Le.clippingPlanes=Oe.uniform),sr(E,Te),ie.needsLights=(function(Je){return Je.isMeshLambertMaterial||Je.isMeshToonMaterial||Je.isMeshPhongMaterial||Je.isMeshStandardMaterial||Je.isShadowMaterial||Je.isShaderMaterial&&Je.lights===!0})(E),ie.lightsStateVersion=xe,ie.needsLights&&(Le.ambientLightColor.value=J.state.ambient,Le.lightProbe.value=J.state.probe,Le.directionalLights.value=J.state.directional,Le.directionalLightShadows.value=J.state.directionalShadow,Le.spotLights.value=J.state.spot,Le.spotLightShadows.value=J.state.spotShadow,Le.rectAreaLights.value=J.state.rectArea,Le.ltc_1.value=J.state.rectAreaLTC1,Le.ltc_2.value=J.state.rectAreaLTC2,Le.pointLights.value=J.state.point,Le.pointLightShadows.value=J.state.pointShadow,Le.hemisphereLights.value=J.state.hemi,Le.directionalShadowMap.value=J.state.directionalShadowMap,Le.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Le.spotShadowMap.value=J.state.spotShadowMap,Le.spotLightMatrix.value=J.state.spotLightMatrix,Le.spotLightMap.value=J.state.spotLightMap,Le.pointShadowMap.value=J.state.pointShadowMap,Le.pointShadowMatrix.value=J.state.pointShadowMatrix),ie.currentProgram=He,ie.uniformsList=null,He}function jn(E){if(E.uniformsList===null){let K=E.currentProgram.getUniforms();E.uniformsList=Ka.seqWithValue(K.seq,E.uniforms)}return E.uniformsList}function sr(E,K){let ee=O.get(E);ee.outputColorSpace=K.outputColorSpace,ee.batching=K.batching,ee.batchingColor=K.batchingColor,ee.instancing=K.instancing,ee.instancingColor=K.instancingColor,ee.instancingMorph=K.instancingMorph,ee.skinning=K.skinning,ee.morphTargets=K.morphTargets,ee.morphNormals=K.morphNormals,ee.morphColors=K.morphColors,ee.morphTargetsCount=K.morphTargetsCount,ee.numClippingPlanes=K.numClippingPlanes,ee.numIntersection=K.numClipIntersection,ee.vertexAlphas=K.vertexAlphas,ee.vertexTangents=K.vertexTangents,ee.toneMapping=K.toneMapping}Fe.setAnimationLoop((function(E){Br&&Br(E)})),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(E){Br=E,pt.setAnimationLoop(E),E===null?Fe.stop():Fe.start()},pt.addEventListener("sessionstart",Xo),pt.addEventListener("sessionend",Ko),this.render=function(E,K){if(K!==void 0&&K.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(_===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(K),K=pt.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,K,C),g=Ce.get(E,x.length),g.init(K),x.push(g),z.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),pe.setFromProjectionMatrix(z),A=this.localClippingEnabled,me=Oe.init(this.clippingPlanes,A),m=we.get(E,b.length),m.init(),b.push(m),pt.enabled===!0&&pt.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&tt(he,K,-1/0,y.sortObjects)}tt(E,K,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ce,de),w=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,w&&Se.addToRenderList(m,E),this.info.render.frame++,me===!0&&Oe.beginShadows();let ee=g.state.shadowsArray;ye.render(ee,E,K),me===!0&&Oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,J=m.transmissive;if(g.setupLights(),K.isArrayCamera){let he=K.cameras;if(J.length>0)for(let xe=0,Te=he.length;xe<Te;xe++)At(ie,J,E,he[xe]);w&&Se.render(E);for(let xe=0,Te=he.length;xe<Te;xe++){let Pe=he[xe];ft(m,E,Pe,Pe.viewport)}}else J.length>0&&At(ie,J,E,K),w&&Se.render(E),ft(m,E,K);C!==null&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(y,E,K),Sn.resetDefaultState(),P=-1,B=null,x.pop(),x.length>0?(g=x[x.length-1],me===!0&&Oe.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,b.pop(),m=b.length>0?b[b.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,K,ee){O.get(E.texture).__webglTexture=K,O.get(E.depthTexture).__webglTexture=ee;let ie=O.get(E);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=ee===void 0,ie.__autoAllocateDepthBuffer||W.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,K){let ee=O.get(E);ee.__webglFramebuffer=K,ee.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(E,K=0,ee=0){C=E,M=K,T=ee;let ie=!0,J=null,he=!1,xe=!1;if(E){let Te=O.get(E);if(Te.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(q.FRAMEBUFFER,null),ie=!1;else if(Te.__webglFramebuffer===void 0)D.setupRenderTarget(E);else if(Te.__hasExternalTextures)D.rebindTextures(E,O.get(E.texture).__webglTexture,O.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let He=E.depthTexture;if(Te.__boundDepthTexture!==He){if(He!==null&&O.has(He)&&(E.width!==He.image.width||E.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(E)}}let Pe=E.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(xe=!0);let Ge=O.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(J=Array.isArray(Ge[K])?Ge[K][ee]:Ge[K],he=!0):J=E.samples>0&&D.useMultisampledRTT(E)===!1?O.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?Ge[ee]:Ge,j.copy(E.viewport),H.copy(E.scissor),X=E.scissorTest}else j.copy($).multiplyScalar(ne).floor(),H.copy(ae).multiplyScalar(ne).floor(),X=ue;if(I.bindFramebuffer(q.FRAMEBUFFER,J)&&ie&&I.drawBuffers(E,J),I.viewport(j),I.scissor(H),I.setScissorTest(X),he){let Te=O.get(E.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te.__webglTexture,ee)}else if(xe){let Te=O.get(E.texture),Pe=K||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Te.__webglTexture,ee||0,Pe)}P=-1},this.readRenderTargetPixels=function(E,K,ee,ie,J,he,xe){if(!E||!E.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=O.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){I.bindFramebuffer(q.FRAMEBUFFER,Te);try{let Pe=E.texture,Ge=Pe.format,He=Pe.type;if(!k.textureFormatReadable(Ge))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(He))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");K>=0&&K<=E.width-ie&&ee>=0&&ee<=E.height-J&&q.readPixels(K,ee,ie,J,en.convert(Ge),en.convert(He),he)}finally{let Pe=C!==null?O.get(C).__webglFramebuffer:null;I.bindFramebuffer(q.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,K,ee,ie,J,he,xe){if(!E||!E.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=O.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){let Pe=E.texture,Ge=Pe.format,He=Pe.type;if(!k.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=E.width-ie&&ee>=0&&ee<=E.height-J){I.bindFramebuffer(q.FRAMEBUFFER,Te);let Le=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Le),q.bufferData(q.PIXEL_PACK_BUFFER,he.byteLength,q.STREAM_READ),q.readPixels(K,ee,ie,J,en.convert(Ge),en.convert(He),0);let Je=C!==null?O.get(C).__webglFramebuffer:null;I.bindFramebuffer(q.FRAMEBUFFER,Je);let Dt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await(function(xt,jt,_t){return new Promise((function(et,dn){setTimeout((function tn(){switch(xt.clientWaitSync(jt,xt.SYNC_FLUSH_COMMANDS_BIT,0)){case xt.WAIT_FAILED:dn();break;case xt.TIMEOUT_EXPIRED:setTimeout(tn,_t);break;default:et()}}),_t)}))})(q,Dt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Le),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,he),q.deleteBuffer(Le),q.deleteSync(Dt),he}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,K=null,ee=0){E.isTexture!==!0&&(to("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,E=arguments[1]);let ie=Math.pow(2,-ee),J=Math.floor(E.image.width*ie),he=Math.floor(E.image.height*ie),xe=K!==null?K.x:0,Te=K!==null?K.y:0;D.setTexture2D(E,0),q.copyTexSubImage2D(q.TEXTURE_2D,ee,0,0,xe,Te,J,he),I.unbindTexture()},this.copyTextureToTexture=function(E,K,ee=null,ie=null,J=0){let he,xe,Te,Pe,Ge,He,Le,Je,Dt;E.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,E=arguments[1],K=arguments[2],J=arguments[3]||0,ee=null);let xt=E.isCompressedTexture?E.mipmaps[J]:E.image;ee!==null?(he=ee.max.x-ee.min.x,xe=ee.max.y-ee.min.y,Te=ee.isBox3?ee.max.z-ee.min.z:1,Pe=ee.min.x,Ge=ee.min.y,He=ee.isBox3?ee.min.z:0):(he=xt.width,xe=xt.height,Te=xt.depth||1,Pe=0,Ge=0,He=0),ie!==null?(Le=ie.x,Je=ie.y,Dt=ie.z):(Le=0,Je=0,Dt=0);let jt=en.convert(K.format),_t=en.convert(K.type),et;K.isData3DTexture?(D.setTexture3D(K,0),et=q.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(D.setTexture2DArray(K,0),et=q.TEXTURE_2D_ARRAY):(D.setTexture2D(K,0),et=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,K.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,K.unpackAlignment);let dn=q.getParameter(q.UNPACK_ROW_LENGTH),tn=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Xe=q.getParameter(q.UNPACK_SKIP_PIXELS),ke=q.getParameter(q.UNPACK_SKIP_ROWS),oi=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,xt.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,xt.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Pe),q.pixelStorei(q.UNPACK_SKIP_ROWS,Ge),q.pixelStorei(q.UNPACK_SKIP_IMAGES,He);let jc=E.isDataArrayTexture||E.isData3DTexture,zs=K.isDataArrayTexture||K.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Ma=O.get(E),qc=O.get(K),Xc=O.get(Ma.__renderTarget),Kc=O.get(qc.__renderTarget);I.bindFramebuffer(q.READ_FRAMEBUFFER,Xc.__webglFramebuffer),I.bindFramebuffer(q.DRAW_FRAMEBUFFER,Kc.__webglFramebuffer);for(let or=0;or<Te;or++)jc&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,O.get(E).__webglTexture,J,He+or),E.isDepthTexture?(zs&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,O.get(K).__webglTexture,J,Dt+or),q.blitFramebuffer(Pe,Ge,he,xe,Le,Je,he,xe,q.DEPTH_BUFFER_BIT,q.NEAREST)):zs?q.copyTexSubImage3D(et,J,Le,Je,Dt+or,Pe,Ge,he,xe):q.copyTexSubImage2D(et,J,Le,Je,Dt+or,Pe,Ge,he,xe);I.bindFramebuffer(q.READ_FRAMEBUFFER,null),I.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else zs?E.isDataTexture||E.isData3DTexture?q.texSubImage3D(et,J,Le,Je,Dt,he,xe,Te,jt,_t,xt.data):K.isCompressedArrayTexture?q.compressedTexSubImage3D(et,J,Le,Je,Dt,he,xe,Te,jt,xt.data):q.texSubImage3D(et,J,Le,Je,Dt,he,xe,Te,jt,_t,xt):E.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,J,Le,Je,he,xe,jt,_t,xt.data):E.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,J,Le,Je,xt.width,xt.height,jt,xt.data):q.texSubImage2D(q.TEXTURE_2D,J,Le,Je,he,xe,jt,_t,xt);q.pixelStorei(q.UNPACK_ROW_LENGTH,dn),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,tn),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Xe),q.pixelStorei(q.UNPACK_SKIP_ROWS,ke),q.pixelStorei(q.UNPACK_SKIP_IMAGES,oi),J===0&&K.generateMipmaps&&q.generateMipmap(et),I.unbindTexture()},this.copyTextureToTexture3D=function(E,K,ee=null,ie=null,J=0){return E.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ee=arguments[0]||null,ie=arguments[1]||null,E=arguments[2],K=arguments[3],J=arguments[4]||0),to('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,K,ee,ie,J)},this.initRenderTarget=function(E){O.get(E).__webglFramebuffer===void 0&&D.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?D.setTextureCube(E,0):E.isData3DTexture?D.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?D.setTexture2DArray(E,0):D.setTexture2D(E,0),I.unbindTexture()},this.resetState=function(){M=0,T=0,C=null,I.reset(),Sn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ts}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}},Wl=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new fe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $r=class extends ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ss=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uu,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new S,ea=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array),a=ut(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new at(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yr=class extends En{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ka,Ks=new S,Oa=new S,Fa=new S,Ba=new re,Ys=new re,Dm=new Ae,ml=new S,Js=new S,gl=new S,Df=new re,Sh=new re,Uf=new re,ta=class extends ot{constructor(e=new yr){if(super(),this.isSprite=!0,this.type="Sprite",ka===void 0){ka=new Be;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ss(t,5);ka.setIndex([0,1,2,0,2,3]),ka.setAttribute("position",new ea(n,3,0,!1)),ka.setAttribute("uv",new ea(n,2,3,!1))}this.geometry=ka,this.material=e,this.center=new re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oa.setFromMatrixScale(this.matrixWorld),Dm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oa.multiplyScalar(-Fa.z);let n=this.material.rotation,r,a;n!==0&&(a=Math.cos(n),r=Math.sin(n));let s=this.center;bl(ml.set(-.5,-.5,0),Fa,s,Oa,r,a),bl(Js.set(.5,-.5,0),Fa,s,Oa,r,a),bl(gl.set(.5,.5,0),Fa,s,Oa,r,a),Df.set(0,0),Sh.set(1,0),Uf.set(1,1);let o=e.ray.intersectTriangle(ml,Js,gl,!1,Ks);if(o===null&&(bl(Js.set(-.5,.5,0),Fa,s,Oa,r,a),Sh.set(0,1),o=e.ray.intersectTriangle(ml,gl,Js,!1,Ks),o===null))return;let l=e.ray.origin.distanceTo(Ks);l<e.near||l>e.far||t.push({distance:l,point:Ks.clone(),uv:Vi.getInterpolation(Ks,ml,Js,gl,Df,Sh,Uf,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function bl(i,e,t,n,r,a){Ba.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Ys.x=a*Ba.x-r*Ba.y,Ys.y=r*Ba.x+a*Ba.y):Ys.copy(Ba),i.copy(e),i.x+=Ys.x,i.y+=Ys.y,i.applyMatrix4(Dm)}var my=new S,gy=new S;var Nf=new S,kf=new st,Of=new st,zb=new S,Ff=new Ae,vl=new S,Th=new An,Bf=new Ae,Ah=new qi,jl=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bp,this.bindMatrix=new Ae,this.bindMatrixInverse=new Ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vl),this.boundingBox.expandByPoint(vl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vl),this.boundingSphere.expandByPoint(vl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Th.copy(this.boundingSphere),Th.applyMatrix4(r),e.ray.intersectsSphere(Th)!==!1&&(Bf.copy(r).invert(),Ah.copy(e.ray).applyMatrix4(Bf),this.boundingBox!==null&&Ah.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Ah)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===z0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;kf.fromBufferAttribute(r.attributes.skinIndex,e),Of.fromBufferAttribute(r.attributes.skinWeight,e),Nf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=Of.getComponent(a);if(s!==0){let o=kf.getComponent(a);Ff.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(zb.copy(Nf).applyMatrix4(Ff),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},fo=class extends ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},ql=class extends Qt{constructor(e=null,t=1,n=1,r,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zf=new Ae,Gb=new Ae,Xl=class i{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ae)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ae;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:Gb;zf.multiplyMatrices(o,t[a]),zf.toArray(n,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ql(t,e,e,mi,fi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let a=e.bones[n],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new fo),this.bones.push(s),this.boneInverses.push(new Ae().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},na=class extends at{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},za=new Ae,Gf=new Ae,xl=[],Vf=new gt,Vb=new Ae,Zs=new je,Qs=new An,bi=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new na(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Vb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,za),Vf.copy(e.boundingBox).applyMatrix4(za),this.boundingBox.union(Vf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,za),Qs.copy(e.boundingSphere).applyMatrix4(za),this.boundingSphere.union(Qs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=r[a+s]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),e.ray.intersectsSphere(Qs)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,za),Gf.multiplyMatrices(n,za),Zs.matrixWorld=Gf,Zs.raycast(e,xl);for(let s=0,o=xl.length;s<o;s++){let l=xl[s];l.instanceId=a,l.object=this,t.push(l)}xl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new na(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ql(new Float32Array(r*this.count),r,this.count,ld,fi));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Cu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},by=new Ae,vy=new fe(1,1,1),xy=new rs,yy=new gt,_y=new An,My=new S,wy=new S,Sy=new S,Ty=new Cu,Ay=new je;var _r=class extends En{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kl=new S,Yl=new S,Hf=new Ae,$s=new qi,yl=new An,Eh=new S,Wf=new S,Mr=class extends ot{constructor(e=new Be,t=new _r){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)Kl.fromBufferAttribute(t,r-1),Yl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Kl.distanceTo(Yl);e.setAttribute("lineDistance",new Ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),yl.radius+=a,e.ray.intersectsSphere(yl)===!1)return;Hf.copy(r).invert(),$s.copy(e.ray).applyMatrix4(Hf);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let f=d,v=p-1;f<v;f+=c){let m=h.getX(f),g=h.getX(f+1),b=_l(this,e,$s,l,m,g);b&&t.push(b)}if(this.isLineLoop){let f=h.getX(p-1),v=h.getX(d),m=_l(this,e,$s,l,f,v);m&&t.push(m)}}else{let d=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let f=d,v=p-1;f<v;f+=c){let m=_l(this,e,$s,l,f,f+1);m&&t.push(m)}if(this.isLineLoop){let f=_l(this,e,$s,l,p-1,d);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function _l(i,e,t,n,r,a){let s=i.geometry.attributes.position;if(Kl.fromBufferAttribute(s,r),Yl.fromBufferAttribute(s,a),t.distanceSqToSegment(Kl,Yl,Eh,Wf)>n)return;Eh.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(Eh);return o<e.near||o>e.far?void 0:{distance:o,point:Wf.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var jf=new S,qf=new S,os=class extends Mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)jf.fromBufferAttribute(t,r),qf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+jf.distanceTo(qf);e.setAttribute("lineDistance",new Ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jl=class extends Mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ki=class extends En{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xf=new Ae,Pu=new qi,Ml=new An,wl=new S,Rn=class extends ot{constructor(e=new Be,t=new Ki){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(r),Ml.radius+=a,e.ray.intersectsSphere(Ml)===!1)return;Xf.copy(r).invert(),Pu.copy(e.ray).applyMatrix4(Xf);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,s.start),d=Math.min(c.count,s.start+s.count);u<d;u++){let p=c.getX(u);wl.fromBufferAttribute(h,p),Kf(wl,p,l,r,e,t,this)}else for(let u=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);u<d;u++)wl.fromBufferAttribute(h,u),Kf(wl,u,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Kf(i,e,t,n,r,a,s){let o=Pu.distanceSqToPoint(i);if(o<t){let l=new S;Pu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var mn=class extends Qt{constructor(e,t,n,r,a,s,o,l,c){super(e,t,n,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let h=n[r];return(r+(s-h)/(n[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new re:new S);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new S,r=[],a=[],s=[],o=new S,l=new Ae;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new S)}a[0]=new S,s[0]=new S;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(qt(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,f))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(qt(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let f=1;f<=e;f++)a[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),s[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mo=class extends Jn{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let n=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Iu=class extends mo{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function pd(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,r(s,o,d,p)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var Sl=new S,Rh=new pd,Ch=new pd,Ph=new pd,Yi=class extends Jn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new S){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(Sl.subVectors(r[0],r[1]).add(r[0]),o=Sl);let u=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(Sl.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=Sl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),Rh.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,v,m),Ch.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,v,m),Ph.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,v,m)}else this.curveType==="catmullrom"&&(Rh.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Ch.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Ph.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Rh.calc(h),Ch.calc(h),Ph.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new S().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yf(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),o=i*i;return(2*t-2*n+a+s)*(i*o)+(-3*t+3*n-2*a-s)*o+a*i+t}function ao(i,e,t,n){return(function(r,a){let s=1-r;return s*s*a})(i,e)+(function(r,a){return 2*(1-r)*r*a})(i,t)+(function(r,a){return r*r*a})(i,n)}function so(i,e,t,n,r){return(function(a,s){let o=1-a;return o*o*o*s})(i,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(i,t)+(function(a,s){return 3*(1-a)*a*a*s})(i,n)+(function(a,s){return a*a*a*s})(i,r)}var Zl=class extends Jn{constructor(e=new re,t=new re,n=new re,r=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new re){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(so(e,r.x,a.x,s.x,o.x),so(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lu=class extends Jn{constructor(e=new S,t=new S,n=new S,r=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new S){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(so(e,r.x,a.x,s.x,o.x),so(e,r.y,a.y,s.y,o.y),so(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ql=class extends Jn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Du=class extends Jn{constructor(e=new S,t=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new S){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new S){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends Jn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(ao(e,r.x,a.x,s.x),ao(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wr=class extends Jn{constructor(e=new S,t=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new S){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(ao(e,r.x,a.x,s.x),ao(e,r.y,a.y,s.y),ao(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return n.set(Yf(o,l.x,c.x,h.x,u.x),Yf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new re().fromArray(r))}return this}},tc=Object.freeze({__proto__:null,ArcCurve:Iu,CatmullRomCurve3:Yi,CubicBezierCurve:Zl,CubicBezierCurve3:Lu,EllipseCurve:mo,LineCurve:Ql,LineCurve3:Du,QuadraticBezierCurve:$l,QuadraticBezierCurve3:wr,SplineCurve:ec}),Uu=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new tc[r.type]().fromJSON(r))}return this}},go=class extends Uu{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ql(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new $l(this.currentPoint.clone(),new re(e,t),new re(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let o=new Zl(this.currentPoint.clone(),new re(e,t),new re(n,r),new re(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ec(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){let c=new mo(e,t,n,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nc=class i extends Be{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=qt(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new S,d=new re,p=new S,f=new S,v=new S,m=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,p.x=1*g,p.y=-m,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,p.x=1*g,p.y=-m,p.z=0*g,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let b=0;b<=t;b++){let x=n+b*h*r,y=Math.sin(x),_=Math.cos(x);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*_,s.push(u.x,u.y,u.z),d.x=b/t,d.y=M/(e.length-1),o.push(d.x,d.y);let T=l[3*M+0]*y,C=l[3*M+1],P=l[3*M+0]*_;c.push(T,C,P)}}for(let b=0;b<t;b++)for(let x=0;x<e.length-1;x++){let y=x+b*e.length,_=y,M=y+e.length,T=y+e.length+1,C=y+1;a.push(_,M,C),a.push(T,C,M)}this.setIndex(a),this.setAttribute("position",new Ie(s,3)),this.setAttribute("uv",new Ie(o,2)),this.setAttribute("normal",new Ie(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Nu=class i extends nc{constructor(e=1,t=1,n=4,r=8){let a=new go;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},bo=class i extends Be{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new S,h=new re;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(o,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fn=class i extends Be{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],p=[],f=0,v=[],m=n/2,g=0;function b(x){let y=f,_=new re,M=new S,T=0,C=x===!0?e:t,P=x===!0?1:-1;for(let j=1;j<=r;j++)u.push(0,m*P,0),d.push(0,P,0),p.push(.5,.5),f++;let B=f;for(let j=0;j<=r;j++){let H=j/r*l+o,X=Math.cos(H),G=Math.sin(H);M.x=C*G,M.y=m*P,M.z=C*X,u.push(M.x,M.y,M.z),d.push(0,P,0),_.x=.5*X+.5,_.y=.5*G*P+.5,p.push(_.x,_.y),f++}for(let j=0;j<r;j++){let H=y+j,X=B+j;x===!0?h.push(X,X+1,H):h.push(X+1,X,H),T+=3}c.addGroup(g,T,x===!0?1:2),g+=T}(function(){let x=new S,y=new S,_=0,M=(t-e)/n;for(let T=0;T<=a;T++){let C=[],P=T/a,B=P*(t-e)+e;for(let j=0;j<=r;j++){let H=j/r,X=H*l+o,G=Math.sin(X),Q=Math.cos(X);y.x=B*G,y.y=-P*n+m,y.z=B*Q,u.push(y.x,y.y,y.z),x.set(G,M,Q).normalize(),d.push(x.x,x.y,x.z),p.push(H,1-P),C.push(f++)}v.push(C)}for(let T=0;T<r;T++)for(let C=0;C<a;C++){let P=v[C][T],B=v[C+1][T],j=v[C+1][T+1],H=v[C][T+1];(e>0||C!==0)&&(h.push(P,B,H),_+=3),(t>0||C!==a-1)&&(h.push(B,j,H),_+=3)}c.addGroup(g,_,0),g+=_})(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sr=class i extends Fn{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ia=class i extends Be{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function o(d,p,f,v){let m=v+1,g=[];for(let b=0;b<=m;b++){g[b]=[];let x=d.clone().lerp(f,b/m),y=p.clone().lerp(f,b/m),_=m-b;for(let M=0;M<=_;M++)g[b][M]=M===0&&b===m?x:x.clone().lerp(y,M/_)}for(let b=0;b<m;b++)for(let x=0;x<2*(m-b)-1;x++){let y=Math.floor(x/2);x%2==0?(l(g[b][y+1]),l(g[b+1][y]),l(g[b][y])):(l(g[b][y+1]),l(g[b+1][y+1]),l(g[b+1][y]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,v){v<0&&d.x===1&&(s[p]=d.x-1),f.x===0&&f.z===0&&(s[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new S,f=new S,v=new S;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],v),o(p,f,v,d)})(r),(function(d){let p=new S;for(let f=0;f<a.length;f+=3)p.x=a[f+0],p.y=a[f+1],p.z=a[f+2],p.normalize().multiplyScalar(d),a[f+0]=p.x,a[f+1]=p.y,a[f+2]=p.z})(n),(function(){let d=new S;for(let f=0;f<a.length;f+=3){d.x=a[f+0],d.y=a[f+1],d.z=a[f+2];let v=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(v,1-m)}var p;(function(){let f=new S,v=new S,m=new S,g=new S,b=new re,x=new re,y=new re;for(let _=0,M=0;_<a.length;_+=9,M+=6){f.set(a[_+0],a[_+1],a[_+2]),v.set(a[_+3],a[_+4],a[_+5]),m.set(a[_+6],a[_+7],a[_+8]),b.set(s[M+0],s[M+1]),x.set(s[M+2],s[M+3]),y.set(s[M+4],s[M+5]),g.copy(f).add(v).add(m).divideScalar(3);let T=u(g);h(b,M+0,f,T),h(x,M+2,v,T),h(y,M+4,m,T)}})(),(function(){for(let f=0;f<s.length;f+=6){let v=s[f+0],m=s[f+2],g=s[f+4],b=Math.max(v,m,g),x=Math.min(v,m,g);b>.9&&x<.1&&(v<.2&&(s[f+0]+=1),m<.2&&(s[f+2]+=1),g<.2&&(s[f+4]+=1))}})()})(),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(a.slice(),3)),this.setAttribute("uv",new Ie(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},ku=class i extends ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Tl=new S,Al=new S,Ih=new S,El=new Vi,Ou=class extends Be{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(qa*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){s?(c[0]=s.getX(f),c[1]=s.getX(f+1),c[2]=s.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:m,c:g}=El;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),El.getNormal(Ih),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let b=0;b<3;b++){let x=(b+1)%3,y=u[b],_=u[x],M=El[h[b]],T=El[h[x]],C=`${y}_${_}`,P=`${_}_${y}`;P in d&&d[P]?(Ih.dot(d[P].normal)<=a&&(p.push(M.x,M.y,M.z),p.push(T.x,T.y,T.z)),d[P]=null):C in d||(d[C]={index0:c[b],index1:c[x],normal:Ih.clone()})}}for(let f in d)if(d[f]){let{index0:v,index1:m}=d[f];Tl.fromBufferAttribute(o,v),Al.fromBufferAttribute(o,m),p.push(Tl.x,Tl.y,Tl.z),p.push(Al.x,Al.y,Al.z)}this.setAttribute("position",new Ie(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Zn=class extends go{constructor(e){super(e),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new go().fromJSON(r))}return this}},Hb=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=Jf(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,p;if(n&&(a=(function(f,v,m,g){let b=[],x,y,_,M,T;for(x=0,y=v.length;x<y;x++)_=v[x]*g,M=x<y-1?v[x+1]*g:f.length,T=Jf(f,_,M,g,!1),T===T.next&&(T.steiner=!0),b.push(Zb(T));for(b.sort(Kb),x=0;x<b.length;x++)m=Yb(b[x],m);return m})(i,e,a,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let f=t;f<r;f+=t)u=i[f],d=i[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return vo(a,s,t,o,l,p,0),s};function Jf(i,e,t,n,r){let a,s;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(i,e,t,n)>0)for(a=e;a<t;a+=n)s=Zf(a,i[a],i[a+1],s);else for(a=t-n;a>=e;a-=n)s=Zf(a,i[a],i[a+1],s);return s&&fc(s,s.next)&&(yo(s),s=s.next),s}function ra(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!fc(n,n.next)&&Rt(n.prev,n,n.next)!==0)n=n.next;else{if(yo(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function vo(i,e,t,n,r,a,s){if(!i)return;!s&&a&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=Fu(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let m,g,b,x,y,_,M,T,C=1;do{for(g=v,v=null,y=null,_=0;g;){for(_++,b=g,M=0,m=0;m<C&&(M++,b=b.nextZ,b);m++);for(T=C;M>0||T>0&&b;)M!==0&&(T===0||!b||g.z<=b.z)?(x=g,g=g.nextZ,M--):(x=b,b=b.nextZ,T--),y?y.nextZ=x:v=x,x.prevZ=y,y=x;g=b}y.nextZ=null,C*=2}while(_>1)})(f)})(i,n,r,a);let o,l,c=i;for(;i.prev!==i.next;)if(o=i.prev,l=i.next,a?jb(i,n,r,a):Wb(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),yo(i),i=l.next,c=l.next;else if((i=l)===c){s?s===1?vo(i=qb(ra(i),e,t),e,t,n,r,a,2):s===2&&Xb(i,e,t,n,r,a):vo(ra(i),e,t,n,r,a,1);break}}function Wb(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,h=r<a?r<s?r:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=r>a?r>s?r:s:a>s?a:s,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&ja(r,o,a,l,s,c,f.x,f.y)&&Rt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function jb(i,e,t,n){let r=i.prev,a=i,s=i.next;if(Rt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,d=s.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=Fu(p,f,e,t,n),b=Fu(v,m,e,t,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=g&&y&&y.z<=b;){if(x.x>=p&&x.x<=v&&x.y>=f&&x.y<=m&&x!==r&&x!==s&&ja(o,h,l,u,c,d,x.x,x.y)&&Rt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==r&&y!==s&&ja(o,h,l,u,c,d,y.x,y.y)&&Rt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=v&&x.y>=f&&x.y<=m&&x!==r&&x!==s&&ja(o,h,l,u,c,d,x.x,x.y)&&Rt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=b;){if(y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==r&&y!==s&&ja(o,h,l,u,c,d,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function qb(i,e,t){let n=i;do{let r=n.prev,a=n.next.next;!fc(r,a)&&Um(r,n,n.next,a)&&xo(r,a)&&xo(a,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(a.i/t|0),yo(n),yo(n.next),n=i=a),n=n.next}while(n!==i);return ra(n)}function Xb(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Qb(s,o)){let l=Nm(s,o);return s=ra(s,s.next),l=ra(l,l.next),vo(s,e,t,n,r,a,0),void vo(l,e,t,n,r,a,0)}o=o.next}s=s.next}while(s!==i)}function Kb(i,e){return i.x-e.x}function Yb(i,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,s=o.x<o.next.x?o:o.next,m===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,p=s.y,f,v=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&ja(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),xo(o,r)&&(f<v||f===v&&(o.x>s.x||o.x===s.x&&Jb(s,o)))&&(s=o,v=f)),o=o.next;while(o!==u);return s})(i,e);if(!t)return e;let n=Nm(t,i);return ra(n,n.next),ra(t,t.next)}function Jb(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function Fu(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Zb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ja(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function Qb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&Um(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(xo(i,e)&&xo(e,i)&&(function(t,n){let r=t,a=!1,s=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||fc(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fc(i,e){return i.x===e.x&&i.y===e.y}function Um(i,e,t,n){let r=Cl(Rt(i,e,t)),a=Cl(Rt(i,e,n)),s=Cl(Rt(t,n,i)),o=Cl(Rt(t,n,e));return r!==a&&s!==o||!(r!==0||!Rl(i,t,e))||!(a!==0||!Rl(i,n,e))||!(s!==0||!Rl(t,i,n))||!(o!==0||!Rl(t,e,n))}function Rl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Cl(i){return i>0?1:i<0?-1:0}function xo(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function Nm(i,e){let t=new Bu(i.i,i.x,i.y),n=new Bu(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Zf(i,e,t,n){let r=new Bu(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var vr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];Qf(e),$f(n,e);let s=e.length;t.forEach(Qf);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,$f(n,t[l]);let o=Hb(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Qf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $f(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Tr=class i extends Be{constructor(e=new Zn([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:$b,x,y,_,M,T,C=!1;g&&(x=g.getSpacedPoints(h),C=!0,d=!1,y=g.computeFrenetFrames(h,!1),_=new S,M=new S,T=new S),d||(m=0,p=0,f=0,v=0);let P=o.extractPoints(c),B=P.shape,j=P.holes;if(!vr.isClockWise(B)){B=B.reverse();for(let F=0,L=j.length;F<L;F++){let N=j[F];vr.isClockWise(N)&&(j[F]=N.reverse())}}let H=vr.triangulateShape(B,j),X=B;for(let F=0,L=j.length;F<L;F++){let N=j[F];B=B.concat(N)}function G(F,L,N){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(L,N)}let Q=B.length,Z=H.length;function te(F,L,N){let w,U,W,k=F.x-L.x,I=F.y-L.y,V=N.x-F.x,O=N.y-F.y,D=k*k+I*I,Y=k*O-I*V;if(Math.abs(Y)>Number.EPSILON){let oe=Math.sqrt(D),le=Math.sqrt(V*V+O*O),ge=L.x-I/oe,Re=L.y+k/oe,_e=((N.x-O/le-ge)*O-(N.y+V/le-Re)*V)/(k*O-I*V);w=ge+k*_e-F.x,U=Re+I*_e-F.y;let ve=w*w+U*U;if(ve<=2)return new re(w,U);W=Math.sqrt(ve/2)}else{let oe=!1;k>Number.EPSILON?V>Number.EPSILON&&(oe=!0):k<-Number.EPSILON?V<-Number.EPSILON&&(oe=!0):Math.sign(I)===Math.sign(O)&&(oe=!0),oe?(w=-I,U=k,W=Math.sqrt(D)):(w=k,U=I,W=Math.sqrt(D/2))}return new re(w/W,U/W)}let ne=[];for(let F=0,L=X.length,N=L-1,w=F+1;F<L;F++,N++,w++)N===L&&(N=0),w===L&&(w=0),ne[F]=te(X[F],X[N],X[w]);let ce=[],de,$=ne.concat();for(let F=0,L=j.length;F<L;F++){let N=j[F];de=[];for(let w=0,U=N.length,W=U-1,k=w+1;w<U;w++,W++,k++)W===U&&(W=0),k===U&&(k=0),de[w]=te(N[w],N[W],N[k]);ce.push(de),$=$.concat(de)}for(let F=0;F<m;F++){let L=F/m,N=p*Math.cos(L*Math.PI/2),w=f*Math.sin(L*Math.PI/2)+v;for(let U=0,W=X.length;U<W;U++){let k=G(X[U],ne[U],w);pe(k.x,k.y,-N)}for(let U=0,W=j.length;U<W;U++){let k=j[U];de=ce[U];for(let I=0,V=k.length;I<V;I++){let O=G(k[I],de[I],w);pe(O.x,O.y,-N)}}}let ae=f+v;for(let F=0;F<Q;F++){let L=d?G(B[F],$[F],ae):B[F];C?(M.copy(y.normals[0]).multiplyScalar(L.x),_.copy(y.binormals[0]).multiplyScalar(L.y),T.copy(x[0]).add(M).add(_),pe(T.x,T.y,T.z)):pe(L.x,L.y,0)}for(let F=1;F<=h;F++)for(let L=0;L<Q;L++){let N=d?G(B[L],$[L],ae):B[L];C?(M.copy(y.normals[F]).multiplyScalar(N.x),_.copy(y.binormals[F]).multiplyScalar(N.y),T.copy(x[F]).add(M).add(_),pe(T.x,T.y,T.z)):pe(N.x,N.y,u/h*F)}for(let F=m-1;F>=0;F--){let L=F/m,N=p*Math.cos(L*Math.PI/2),w=f*Math.sin(L*Math.PI/2)+v;for(let U=0,W=X.length;U<W;U++){let k=G(X[U],ne[U],w);pe(k.x,k.y,u+N)}for(let U=0,W=j.length;U<W;U++){let k=j[U];de=ce[U];for(let I=0,V=k.length;I<V;I++){let O=G(k[I],de[I],w);C?pe(O.x,O.y+x[h-1].y,x[h-1].x+N):pe(O.x,O.y,u+N)}}}function ue(F,L){let N=F.length;for(;--N>=0;){let w=N,U=N-1;U<0&&(U=F.length-1);for(let W=0,k=h+2*m;W<k;W++){let I=Q*W,V=Q*(W+1);A(L+w+I,L+U+I,L+U+V,L+w+V)}}}function pe(F,L,N){l.push(F),l.push(L),l.push(N)}function me(F,L,N){R(F),R(L),R(N);let w=r.length/3,U=b.generateTopUV(n,r,w-3,w-2,w-1);z(U[0]),z(U[1]),z(U[2])}function A(F,L,N,w){R(F),R(L),R(w),R(L),R(N),R(w);let U=r.length/3,W=b.generateSideWallUV(n,r,U-6,U-3,U-2,U-1);z(W[0]),z(W[1]),z(W[3]),z(W[1]),z(W[2]),z(W[3])}function R(F){r.push(l[3*F+0]),r.push(l[3*F+1]),r.push(l[3*F+2])}function z(F){a.push(F.x),a.push(F.y)}(function(){let F=r.length/3;if(d){let L=0,N=Q*L;for(let w=0;w<Z;w++){let U=H[w];me(U[2]+N,U[1]+N,U[0]+N)}L=h+2*m,N=Q*L;for(let w=0;w<Z;w++){let U=H[w];me(U[0]+N,U[1]+N,U[2]+N)}}else{for(let L=0;L<Z;L++){let N=H[L];me(N[2],N[1],N[0])}for(let L=0;L<Z;L++){let N=H[L];me(N[0]+Q*h,N[1]+Q*h,N[2]+Q*h)}}n.addGroup(F,r.length/3-F,0)})(),(function(){let F=r.length/3,L=0;ue(X,L),L+=X.length;for(let N=0,w=j.length;N<w;N++){let U=j[N];ue(U,L),L+=U.length}n.addGroup(F,r.length/3-F,1)})()}this.setAttribute("position",new Ie(r,3)),this.setAttribute("uv",new Ie(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new tc[r.type]().fromJSON(r)),new i(n,e.options)}},$b={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new re(a,s),new re(o,l),new re(c,h)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*r],p=e[3*r+1],f=e[3*r+2],v=e[3*a],m=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new re(s,1-l),new re(c,1-u),new re(d,1-f),new re(v,1-g)]:[new re(o,1-l),new re(h,1-u),new re(p,1-f),new re(m,1-g)]}},aa=class i extends ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},zu=class i extends ia{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},_o=class i extends Be{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new S,f=new re;for(let v=0;v<=r;v++){for(let m=0;m<=n;m++){let g=a+m/n*s;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let v=0;v<r;v++){let m=v*(n+1);for(let g=0;g<n;g++){let b=g+m,x=b,y=b+n+1,_=b+n+2,M=b+1;o.push(x,y,M),o.push(y,_,M)}}this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},sa=class i extends Be{constructor(e=new Zn([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;vr.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let b=f[m];vr.isClockWise(b)===!0&&(f[m]=b.reverse())}let v=vr.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let b=f[m];p=p.concat(b)}for(let m=0,g=p.length;m<g;m++){let b=p[m];r.push(b.x,b.y,0),a.push(0,0,1),s.push(b.x,b.y)}for(let m=0,g=v.length;m<g;m++){let b=v[m],x=b[0]+u,y=b[1]+u,_=b[2]+u;n.push(x,y,_),l+=3}}this.setIndex(n),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}},oa=class i extends Be{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new S,d=new S,p=[],f=[],v=[],m=[];for(let g=0;g<=n;g++){let b=[],x=g/n,y=0;g===0&&s===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let _=0;_<=t;_++){let M=_/t;u.x=-e*Math.cos(r+M*a)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(r+M*a)*Math.sin(s+x*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(M+y,1-x),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let x=h[g][b+1],y=h[g][b],_=h[g+1][b],M=h[g+1][b+1];(g!==0||s>0)&&p.push(x,y,M),(g!==n-1||l<Math.PI)&&p.push(y,_,M)}this.setIndex(p),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(v,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Gu=class i extends ia{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},la=class i extends Be{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a},n=Math.floor(n),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new S,u=new S,d=new S;for(let p=0;p<=n;p++)for(let f=0;f<=r;f++){let v=f/r*a,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=r;f++){let v=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,g=(r+1)*(p-1)+f,b=(r+1)*p+f;s.push(v,m,b),s.push(m,g,b)}this.setIndex(s),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Vu=class i extends Be{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new S,d=new S,p=new S,f=new S,v=new S,m=new S,g=new S;for(let x=0;x<=n;++x){let y=x/n*a*Math.PI*2;b(y,a,s,e,p),b(y+.01,a,s,e,f),m.subVectors(f,p),g.addVectors(f,p),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let _=0;_<=r;++_){let M=_/r*Math.PI*2,T=-t*Math.cos(M),C=t*Math.sin(M);u.x=p.x+(T*g.x+C*v.x),u.y=p.y+(T*g.y+C*v.y),u.z=p.z+(T*g.z+C*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(x/n),h.push(_/r)}}for(let x=1;x<=n;x++)for(let y=1;y<=r;y++){let _=(r+1)*(x-1)+(y-1),M=(r+1)*x+(y-1),T=(r+1)*x+y,C=(r+1)*(x-1)+y;o.push(_,M,C),o.push(M,T,C)}function b(x,y,_,M,T){let C=Math.cos(x),P=Math.sin(x),B=_/y*x,j=Math.cos(B);T.x=M*(2+j)*.5*C,T.y=M*(2+j)*P*.5,T.z=M*Math.sin(B)*.5}this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Bn=class i extends Be{constructor(e=new wr(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new S,l=new S,c=new re,h=new S,u=[],d=[],p=[],f=[];function v(m){h=e.getPointAt(m/t,h);let g=s.normals[m],b=s.binormals[m];for(let x=0;x<=r;x++){let y=x/r*Math.PI*2,_=Math.sin(y),M=-Math.cos(y);l.x=M*g.x+_*b.x,l.y=M*g.y+_*b.y,l.z=M*g.z+_*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(a===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=r;g++)c.x=m/t,c.y=g/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=r;g++){let b=(r+1)*(m-1)+(g-1),x=(r+1)*m+(g-1),y=(r+1)*m+g,_=(r+1)*(m-1)+g;f.push(b,x,_),f.push(x,y,_)}})()})(),this.setIndex(f),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Hu=class extends Be{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new S,a=new S;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let v=0;v<3;v++){let m=o.getX(p+v),g=o.getX(p+(v+1)%3);r.fromBufferAttribute(s,m),a.fromBufferAttribute(s,g),em(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),em(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ie(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function em(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var Ey=Object.freeze({__proto__:null,BoxGeometry:Xi,CapsuleGeometry:Nu,CircleGeometry:bo,ConeGeometry:Sr,CylinderGeometry:Fn,DodecahedronGeometry:ku,EdgesGeometry:Ou,ExtrudeGeometry:Tr,IcosahedronGeometry:aa,LatheGeometry:nc,OctahedronGeometry:zu,PlaneGeometry:Bt,PolyhedronGeometry:ia,RingGeometry:_o,ShapeGeometry:sa,SphereGeometry:oa,TetrahedronGeometry:Gu,TorusGeometry:la,TorusKnotGeometry:Vu,TubeGeometry:Bn,WireframeGeometry:Hu});var ic=class extends nt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},bt=class extends En{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zn=class extends bt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Jr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function km(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Om(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort((function(n,r){return i[n]-i[r]})),t}function Wu(i,e,t){let n=i.length,r=new i.constructor(n);for(let a=0,s=0;s!==n;++a){let o=t[a]*e;for(let l=0;l!==e;++l)r[s++]=i[o+l]}return r}function fd(i,e,t,n){let r=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[r++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push.apply(t,s)),a=i[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=i[r++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=i[r++];while(a!==void 0)}var Fm={convertArray:Jr,isTypedArray:km,getKeyframeOrder:Om,sortedArray:Wu,flattenJSON:fd,subclip:function(i,e,t,n,r=30){let a=i.clone();a.name=e;let s=[];for(let l=0;l<a.tracks.length;++l){let c=a.tracks[l],h=c.getValueSize(),u=[],d=[];for(let p=0;p<c.times.length;++p){let f=c.times[p]*r;if(!(f<t||f>=n)){u.push(c.times[p]);for(let v=0;v<h;++v)d.push(c.values[p*h+v])}}u.length!==0&&(c.times=Jr(u,c.times.constructor),c.values=Jr(d,c.values.constructor),s.push(c))}a.tracks=s;let o=1/0;for(let l=0;l<a.tracks.length;++l)o>a.tracks[l].times[0]&&(o=a.tracks[l].times[0]);for(let l=0;l<a.tracks.length;++l)a.tracks[l].shift(-1*o);return a.resetDuration(),a},makeClipAdditive:function(i,e=0,t=i,n=30){n<=0&&(n=30);let r=t.tracks.length,a=e/n;for(let s=0;s<r;++s){let o=t.tracks[s],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find((function(g){return g.name===o.name&&g.ValueTypeName===l}));if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=p/3);let f=o.times.length-1,v;if(a<=o.times[0]){let g=h,b=u-h;v=o.values.slice(g,b)}else if(a>=o.times[f]){let g=f*u+h,b=g+u-h;v=o.values.slice(g,b)}else{let g=o.createInterpolant(),b=h,x=u-h;g.evaluate(a),v=g.resultBuffer.slice(b,x)}l==="quaternion"&&new Mt().fromArray(v).normalize().conjugate().toArray(v);let m=c.times.length;for(let g=0;g<m;++g){let b=g*p+d;if(l==="quaternion")Mt.multiplyQuaternionsFlat(c.values,b,v,0,c.values,b);else{let x=p-2*d;for(let y=0;y<x;++y)c.values[b+y]-=v[y]}}}return i.blendMode=hc,i}},Ar=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];e:{t:{let s;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=t[++n],e<r)break t}s=t.length;break n}if(e>=a)break e;{let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=t[--n-1],e>=a)break t}s=n,n=0}}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ju=class extends Ar{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ha,endingEnd:Ha}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Wa:a=e,o=2*t-n;break;case Nl:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wa:s=e,l=2*n-t;break;case Nl:s=1,l=n+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(r-t),v=f*f,m=v*f,g=-d*m+2*d*v-d*f,b=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*f+1,x=(-1-p)*m+(1.5+p)*v+.5*f,y=p*m-p*v;for(let _=0;_!==o;++_)a[_]=g*s[h+_]+b*s[c+_]+x*s[l+_]+y*s[u+_];return a}},rc=class extends Ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},qu=class extends Ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jr(t,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jr(e.times,Array),values:Jr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ju(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $a:t=this.InterpolantFactoryMethodDiscrete;break;case es:t=this.InterpolantFactoryMethodLinear;break;case Zc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return es;case this.InterpolantFactoryMethodSmooth:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&km(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Zc,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*n,u=s*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Yn.prototype.TimeBufferType=Float32Array,Yn.prototype.ValueBufferType=Float32Array,Yn.prototype.DefaultInterpolation=es;var mr=class extends Yn{constructor(e,t,n){super(e,t,n)}};mr.prototype.ValueTypeName="bool",mr.prototype.ValueBufferType=Array,mr.prototype.DefaultInterpolation=$a,mr.prototype.InterpolantFactoryMethodLinear=void 0,mr.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends Yn{};ac.prototype.ValueTypeName="color";var Ji=class extends Yn{};Ji.prototype.ValueTypeName="number";var Xu=class extends Ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Mt.slerpFlat(a,0,s,c-o,s,c,l);return a}},Ri=class extends Yn{InterpolantFactoryMethodLinear(e){return new Xu(this.times,this.values,this.getValueSize(),e)}};Ri.prototype.ValueTypeName="quaternion",Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Yn{constructor(e,t,n){super(e,t,n)}};gr.prototype.ValueTypeName="string",gr.prototype.ValueBufferType=Array,gr.prototype.DefaultInterpolation=$a,gr.prototype.InterpolantFactoryMethodLinear=void 0,gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends Yn{};Ci.prototype.ValueTypeName="vector";var ca=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Kn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(ev(n[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,s=n.length;a!==s;++a)t.push(Yn.toJSON(n[a]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let h=Om(l);l=Wu(l,1,h),c=Wu(c,1,h),r||l[0]!==0||(l.push(a),c.push(c[0])),s.push(new Ji(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(a);if(h&&h.length>1){let u=h[1],d=r[u];d||(r[u]=d=[]),d.push(c)}}let s=[];for(let o in r)s.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return s}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,f){if(d.length!==0){let v=[],m=[];fd(d,v,m,p),v.length!==0&&f.push(new h(u,v,m))}},r=[],a=e.name||"default",s=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let f=0;f<u[p].morphTargets.length;f++)d[u[p].morphTargets[f]]=-1;for(let f in d){let v=[],m=[];for(let g=0;g!==u[p].morphTargets.length;++g){let b=u[p];v.push(b.time),m.push(b.morphTarget===f?1:0)}r.push(new Ji(".morphTargetInfluence["+f+"]",v,m))}l=d.length*s}else{let d=".bones["+t[h].name+"]";n(Ci,d+".position",u,"pos",r),n(Ri,d+".quaternion",u,"rot",r),n(Ci,d+".scale",u,"scl",r)}}return r.length===0?null:new this(a,l,r,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function ev(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ji;case"vector":case"vector2":case"vector3":case"vector4":return Ci;case"color":return ac;case"quaternion":return Ri;case"bool":case"boolean":return mr;case"string":return gr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(i.type);if(i.times===void 0){let t=[],n=[];fd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var br={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ku=class{constructor(e,t,n){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},tv=new Ku,Zi=class{constructor(e){this.manager=e!==void 0?e:tv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(r,a){n.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi={},Yu=class extends Error{constructor(e,t){super(e),this.response=t}},Mo=class extends Zi{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=br.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(a),this.manager.itemEnd(e)}),0),a;if(Gi[e]!==void 0)return void Gi[e].push({onLoad:t,onProgress:n,onError:r});Gi[e]=[],Gi[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(s).then((c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Gi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0,v=0,m=new ReadableStream({start(g){(function b(){u.read().then((({done:x,value:y})=>{if(x)g.close();else{v+=y.byteLength;let _=new ProgressEvent("progress",{lengthComputable:f,loaded:v,total:p});for(let M=0,T=h.length;M<T;M++){let C=h[M];C.onProgress&&C.onProgress(_)}g.enqueue(y),b()}}),(x=>{g.error(x)}))})()}});return new Response(m)}throw new Yu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)})).then((c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((h=>new DOMParser().parseFromString(h,o)));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then((p=>d.decode(p)))}}})).then((c=>{br.add(e,c);let h=Gi[e];delete Gi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}})).catch((c=>{let h=Gi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Gi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ju=class extends Zi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=br.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=ho("img");function l(){h(),br.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var vi=class extends Zi{constructor(e){super(e)}load(e,t,n,r){let a=new Qt,s=new Ju(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),n,r),a}},ls=class extends ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Er=class extends ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lh=new Ae,tm=new S,nm=new S,wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;tm.setFromMatrixPosition(e.matrixWorld),t.position.copy(tm),nm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nm),t.updateMatrixWorld(),Lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zu=class extends wo{constructor(){super(new Et(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*ns*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ha=class extends ls{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Zu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},im=new Ae,eo=new S,Dh=new S,Qu=class extends wo{constructor(){super(new Et(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),eo.setFromMatrixPosition(e.matrixWorld),n.position.copy(eo),Dh.copy(n.position),Dh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Dh),n.updateMatrixWorld(),r.makeTranslation(-eo.x,-eo.y,-eo.z),im.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(im)}},gn=class extends ls{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Qu}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$u=class extends wo{constructor(){super(new Ei(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gn=class extends ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.shadow=new $u}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Rr=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var sc=class extends Zi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=br.get(e);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then((c=>{t&&t(c),a.manager.itemEnd(e)})).catch((c=>{r&&r(c)})):(setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then((function(c){return c.blob()})).then((function(c){return createImageBitmap(c,Object.assign(a.options,{colorSpaceConversion:"none"}))})).then((function(c){return br.add(e,c),t&&t(c),a.manager.itemEnd(e),c})).catch((function(c){r&&r(c),br.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)}));br.add(e,l),a.manager.itemStart(e)}};var Ry=new Ae,Cy=new Ae,Py=new Ae;var oc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=rm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=rm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function rm(){return performance.now()}var Iy=new S,Ly=new Mt,Dy=new S,Uy=new S;var Ny=new S,ky=new Mt,Oy=new S,Fy=new S;var ed=class{constructor(e,t,n){let r,a,s;switch(this.binding=e,this.valueSize=n,t){case"quaternion":r=this._slerp,a=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":r=this._select,a=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:r=this._lerp,a=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=a,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,a=e*r+r,s=this.cumulativeWeight;if(s===0){for(let o=0;o!==r;++o)n[a+o]=n[o];s=t}else{s+=t;let o=t/s;this._mixBufferRegion(n,a,0,o,r)}this.cumulativeWeight=s}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,a=this.cumulativeWeight,s=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){let l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-a,t)}s>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let a=n,s=r;a!==s;++a)t[a]=t[r+a%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=3*this.valueSize;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,a){if(r>=.5)for(let s=0;s!==a;++s)e[t+s]=e[n+s]}_slerp(e,t,n,r){Mt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,a){let s=this._workIndex*a;Mt.multiplyQuaternionsFlat(e,s,e,t,e,n),Mt.slerpFlat(e,t,e,t,e,s,r)}_lerp(e,t,n,r,a){let s=1-r;for(let o=0;o!==a;++o){let l=t+o;e[l]=e[l]*s+e[n+o]*r}}_lerpAdditive(e,t,n,r,a){for(let s=0;s!==a;++s){let o=t+s;e[o]=e[o]+e[n+s]*r}}},md="\\[\\]\\.:\\/",nv=new RegExp("["+md+"]","g"),Uh="[^"+md+"]",iv="[^"+md.replace("\\.","")+"]",rv=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Uh)+/(WCOD+)?/.source.replace("WCOD",iv)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh)+"$"),av=["material","materials","bones","map"],mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nv,"")}static parseTrackName(e){let t=rv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);av.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=class{constructor(i,e,t){let n=t||mt.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray],mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var td=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let a=t.tracks,s=a.length,o=new Array(s),l={endingStart:Ha,endingEnd:Ha};for(let c=0;c!==s;++c){let h=a[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let r=this._clip.duration,a=e._clip.duration,s=a/r,o=r/a;e.warp(1,s,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,a=r.time,s=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=a,l[1]=a+n,c[0]=e/s,c[1]=t/s,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled)return void this._updateWeight(e);let a=this._startTime;if(a!==null){let l=(e-a)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let s=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;if(this.blendMode===hc)for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(s),c[h].accumulateAdditive(o);else for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(s),c[h].accumulate(r,o)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;n!==null&&(t*=n.evaluate(e)[0],e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t))}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,a=this._loopCount,s=n===2202;if(e===0)return a===-1||!s||1&~a?r:t-r;if(n===2200){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else{if(!(r<0)){this.time=r;break e}r=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,s)):this._setEndings(this.repetitions===0,!0,s)),r>=t||r<0){let o=Math.floor(r/t);r-=t*o,a+=Math.abs(o);let l=this.repetitions-a;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,s)}else this._setEndings(!1,!1,s);this._loopCount=a,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=r;if(s&&!(1&~a))return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=Wa,r.endingEnd=Wa):(r.endingStart=e?this.zeroSlopeAtStart?Wa:Ha:Nl,r.endingEnd=t?this.zeroSlopeAtEnd?Wa:Ha:Nl)}_scheduleFading(e,t,n){let r=this._mixer,a=r.time,s=this._weightInterpolant;s===null&&(s=r._lendControlInterpolant(),this._weightInterpolant=s);let o=s.parameterPositions,l=s.sampleValues;return o[0]=a,l[0]=t,o[1]=a+e,l[1]=n,this}},sv=new Float32Array(1),So=class extends ji{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,a=r.length,s=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==a;++u){let d=r[u],p=d.name,f=h[p];if(f!==void 0)++f.referenceCount,s[u]=f;else{if(f=s[u],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,l,p));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;f=new ed(mt.create(n,p,v),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,l,p),s[u]=f}o[u].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,a=this._actionsByClip[r];this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.useCount++==0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let a=t[n];--a.useCount==0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,a=this._actionsByClip,s=a[t];if(s===void 0)s={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,a[t]=s;else{let o=s.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=r.length,r.push(e),s.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let a=e._clip.uuid,s=this._actionsByClip,o=s[a],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null,delete o.actionByRoot[(e._localRoot||this._root).uuid],l.length===0&&delete s[a],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let a=t[n];--a.referenceCount==0&&this._removeInactiveBinding(a)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=n,t[n]=a}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=n,t[n]=a}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,a=this._bindings,s=r[t];s===void 0&&(s={},r[t]=s),s[n]=e,e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,a=n.path,s=this._bindingsByRootAndName,o=s[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[a],Object.keys(o).length===0&&delete s[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=n,t[n]=a}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=n,t[n]=a}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new rc(new Float32Array(2),new Float32Array(2),1,sv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,a=t[r];e.__cacheIndex=r,t[r]=e,a.__cacheIndex=n,t[n]=a}clipAction(e,t,n){let r=t||this._root,a=r.uuid,s=typeof e=="string"?ca.findByName(r,e):e,o=s!==null?s.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(n=s!==null?s.blendMode:G0),l!==void 0){let u=l.actionByRoot[a];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],s===null&&(s=c._clip)}if(s===null)return null;let h=new td(this,s,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,a),h}existingAction(e,t){let n=t||this._root,r=n.uuid,a=typeof e=="string"?ca.findByName(n,e):e,s=a?a.uuid:e,o=this._actionsByClip[s];return o!==void 0&&o.actionByRoot[r]||null}stopAllAction(){let e=this._actions;for(let t=this._nActiveActions-1;t>=0;--t)e[t].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,a=Math.sign(e),s=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,a,s);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(s);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,a=r[n];if(a!==void 0){let s=a.knownActions;for(let o=0,l=s.length;o!==l;++o){let c=s[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let s=n[a].actionByRoot[t];s!==void 0&&(this._deactivateAction(s),this._removeInactiveAction(s))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let a in r){let s=r[a];s.restoreOriginalState(),this._removeInactiveBinding(s)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var am=new Ae,ua=class{constructor(e,t,n=0,r=1/0){this.ray=new qi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new uo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return am.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(am),this}intersectObject(e,t=!0,n=[]){return nd(e,this,n,t),n.sort(sm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)nd(e[r],this,n,t);return n.sort(sm),n}};function sm(i,e){return i.distance-e.distance}function nd(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let s=0,o=a.length;s<o;s++)nd(a[s],e,t,!0)}}var By=new re;var zy=new S,Gy=new S;var Vy=new S;var Hy=new S,Wy=new Ae,jy=new Ae;var qy=new S,Xy=new fe,Ky=new fe;var Yy=new S,Jy=new S,Zy=new S;var Qy=new S,$y=new po;var e_=new gt;var t_=new S;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var mc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Vn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ov=new Ei(-1,1,1,-1,0,1),gd=class extends Be{constructor(){super(),this.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ie([0,2,0,0,2,0],2))}},lv=new gd,Pr=class{constructor(e){this._mesh=new je(lv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ov)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var gc=class extends Vn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof nt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Pi.clone(e.uniforms),this.material=new nt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Pr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ao=class extends Vn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let s,o;this.inverse?(s=0,o=1):(s=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},bc=class extends Vn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var vc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new re);this._width=n.width,this._height=n.height,t=new nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gc(mc),this.copyPass.material.blending=lm,this.clock=new oc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,a=this.passes.length;r<a;r++){let s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),s.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ao!==void 0&&(s instanceof Ao?n=!0:s instanceof bc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var xc=class extends Vn{constructor(e,t,n=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new fe}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let a,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}};var Bm={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var us=class i extends Vn{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new re(e.x,e.y):new re(256,256),this.clearColor=new fe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new nn(a,s,{type:xi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new nn(a,s,{type:xi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new nn(a,s,{type:xi});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),a=Math.round(a/2),s=Math.round(s/2)}let o=Bm;this.highPassUniforms=Pi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new re(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=mc;this.copyUniforms=Pi.clone(h.uniforms),this.blendMaterial=new nt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:bn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new fe,this.oldClearAlpha=1,this.basic=new wt,this.fsQuad=new Pr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,r),this.renderTargetsVertical[a].setSize(n,r),this.separableBlurMaterials[a].uniforms.invSize.value=new re(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=s}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new nt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new re(.5,.5)},direction:{value:new re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new nt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};us.BlurDirectionX=new re(1,0);us.BlurDirectionY=new re(0,1);var zm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var yc=class extends Vn{constructor(){super();let e=zm;this.uniforms=Pi.clone(e.uniforms),this.material=new ic({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Pr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ye.getTransfer(this._outputColorSpace)===lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===cm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===um?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===dm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pm&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var rn={width:1672,height:941,yaw:.11,distance:11.8,elevation:5.48,lookHeight:.47,lookDepth:1.37,fieldWidth:14.94,shiftX:-.0269,shiftY:.0648};function Gm(){let i=rn,e=new Et(42,i.width/i.height,.12,100),t=new S(0,i.lookHeight,i.lookDepth);return e.position.set(Math.sin(i.yaw)*i.distance,i.elevation,i.lookDepth+Math.cos(i.yaw)*i.distance),e.fov=vt.radToDeg(2*Math.atan(i.fieldWidth/e.aspect/(2*e.position.distanceTo(t)))),e.lookAt(t),e.setViewOffset(i.width,i.height,i.width*i.shiftX,i.height*i.shiftY,i.width,i.height),e.updateMatrixWorld(),e}function Hm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),a={},s={},o=i[0].morphTargetsRelative,l=new Be,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in a){let u=Vm(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in s){let u=s[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<s[h].length;++v)p.push(s[h][v][d]);let f=Vm(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}return l}function Vm(i){let e,t,n,r=-1,a=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}let s=new e(a),o=new at(s,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<t;f++){let v=h.getComponent(d,f);o.setComponent(d+u,f,v)}}else s.set(h.array,l);l+=h.count*t}return r!==void 0&&(o.gpuType=r),o}function bd(i,e){if(e===Sm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===To||e===uc){let t=i.getIndex();if(t===null){let s=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)s.push(l);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===To)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let a=i.clone();return a.setIndex(r),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var pa=class extends Zi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Fd(t)})}load(e,t,n,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=Rr.extractUrlBase(e);s=Rr.resolveURL(c,this.path)}else s=Rr.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Mo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,s,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let a,s={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Km){try{s[Qe.KHR_BINARY_GLTF]=new Bd(e)}catch(u){r&&r(u);return}a=JSON.parse(s[Qe.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new qd(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,s[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){let u=a.extensionsUsed[h],d=a.extensionsRequired||[];switch(u){case Qe.KHR_MATERIALS_UNLIT:s[u]=new Md;break;case Qe.KHR_DRACO_MESH_COMPRESSION:s[u]=new zd(a,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:s[u]=new Gd;break;case Qe.KHR_MESH_QUANTIZATION:s[u]=new Vd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,a){n.parse(e,t,r,a)})}};function cv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_d=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,h=new fe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ct);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gn(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new gn(h),c.distance=u;break;case"spot":c=new ha(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Qi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Md=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return wt}extendParams(e,t,n){let r=[];e.color=new fe(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],Ct),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",a.baseColorTexture,Ze))}return Promise.all(r)}},wd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=r.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}},Sd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];if(s.clearcoatFactor!==void 0&&(t.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let o=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(o,o)}return Promise.all(a)}},Td=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=r.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}},Ad=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];return s.iridescenceFactor!==void 0&&(t.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(t.iridescenceIOR=s.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(a)}},Ed=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[];t.sheenColor=new fe(0,0,0),t.sheenRoughness=0,t.sheen=1;let s=r.extensions[this.name];if(s.sheenColorFactor!==void 0){let o=s.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ct)}return s.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",s.sheenColorTexture,Ze)),s.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(a)}},Rd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];return s.transmissionFactor!==void 0&&(t.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",s.transmissionTexture)),Promise.all(a)}},Cd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",s.thicknessTexture)),t.attenuationDistance=s.attenuationDistance||1/0;let o=s.attenuationColor||[1,1,1];return t.attenuationColor=new fe().setRGB(o[0],o[1],o[2],Ct),Promise.all(a)}},Pd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=r.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}},Id=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",s.specularTexture));let o=s.specularColorFactor||[1,1,1];return t.specularColor=new fe().setRGB(o[0],o[1],o[2],Ct),s.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",s.specularColorTexture,Ze)),Promise.all(a)}},Ld=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];return t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",s.bumpTexture)),Promise.all(a)}},Dd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];return s.anisotropyStrength!==void 0&&(t.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(t.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",s.anisotropyTexture)),Promise.all(a)}},Ud=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},Nd=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,s.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},kd=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,s.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Od=class{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,d=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,u,d,r.mode,r.filter).then(function(p){return p.buffer}):s.ready.then(function(){let p=new ArrayBuffer(h*u);return s.decodeGltfBuffer(new Uint8Array(p),h,u,d,r.mode,r.filter),p})})}else return null}},Fd=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let f of u){let v=new Ae,m=new S,g=new Mt,b=new S(1,1,1),x=new bi(f.geometry,f.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,y),l.SCALE&&b.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,v.compose(m,g,b));for(let y in l)if(y==="_COLOR_0"){let _=l[y];x.instanceColor=new na(_.array,_.itemSize,_.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&f.geometry.setAttribute(y,l[y]);ot.prototype.copy.call(x,f),this.parser.assignFinalMaterial(x),p.push(x)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Km="glTF",Eo=12,Wm={JSON:1313821514,BIN:5130562},Bd=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Eo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Km)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Eo,a=new DataView(e,Eo),s=0;for(;s<r;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===Wm.JSON){let c=new Uint8Array(e,Eo+s,o);this.content=n.decode(c)}else if(l===Wm.BIN){let c=Eo+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let h in s){let u=Wd[h]||h.toLowerCase();o[u]=s[h]}for(let h in e.attributes){let u=Wd[h]||h.toLowerCase();if(s[h]!==void 0){let d=n.accessors[e.attributes[h]],p=ds[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,d){r.decodeDracoFile(h,function(p){for(let f in p.attributes){let v=p.attributes[f],m=l[f];m!==void 0&&(v.normalized=m)}u(p)},o,c,Ct,d)})})}},Gd=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Vd=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},_c=class extends Ar{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=r-t,u=(n-t)/h,d=u*u,p=d*u,f=e*c,v=f-c,m=-2*p+3*d,g=p-d,b=1-m,x=g-d+u;for(let y=0;y!==o;y++){let _=s[v+y+o],M=s[v+y+l]*h,T=s[f+y+o],C=s[f+y]*h;a[y]=b*_+x*M+m*T+g*C}return a}},hv=new Mt,Hd=class extends _c{interpolate_(e,t,n,r){let a=super.interpolate_(e,t,n,r);return hv.fromArray(a).normalize().toArray(a),a}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ds={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},jm={9728:Tn,9729:On,9984:rd,9985:no,9986:Va,9987:Hi},qm={33071:Zr,33648:oo,10497:gi},vd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ir={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},uv={CUBICSPLINE:void 0,LINEAR:es,STEP:$a},xd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new bt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:id})),i.DefaultMaterial}function da(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Qi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function pv(i,e,t){let n=!1,r=!1,a=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(a=!0),n&&r&&a)break}if(!n&&!r&&!a)return Promise.resolve(i);let s=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;s.push(d)}if(r){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(a){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),a&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function fv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mv(i){let e,t=i.extensions&&i.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yd(t.attributes):e=i.indices+":"+yd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+yd(i.targets[n]);return e}function yd(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function jd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var bv=new Ae,qd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,s=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||a&&s<98?this.textureLoader=new vi(this.options.manager):this.textureLoader=new sc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let o={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return da(a,o,r),Qi(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,h]of s.children.entries())a(h,o.children[c])};return a(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){n.load(Rr.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=vd[r.type],o=ds[r.componentType],l=r.normalized===!0,c=new o(r.count*s);return Promise.resolve(new at(c,s,l))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=vd[r.type],c=ds[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,f=r.normalized===!0,v,m;if(p&&p!==u){let g=Math.floor(d/p),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+g+":"+r.count,x=t.cache.get(b);x||(v=new c(o,g*p,r.count*p/h),x=new ss(v,p/h),t.cache.add(b,x)),m=new ea(x,l,d%p/h,f)}else o===null?v=new c(r.count*l):v=new c(o,d,r.count*l),m=new at(v,l,f);if(r.sparse!==void 0){let g=vd.SCALAR,b=ds[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,_=new b(s[1],x,r.sparse.count*g),M=new c(s[2],y,r.sparse.count*l);o!==null&&(m=new at(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,C=_.length;T<C;T++){let P=_[T];if(m.setX(P,M[T*l]),l>=2&&m.setY(P,M[T*l+1]),l>=3&&m.setZ(P,M[T*l+2]),l>=4&&m.setW(P,M[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=f}return m})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let l=n.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){let r=this,a=this.json,s=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=s.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(a.samplers||{})[s.sampler]||{};return h.magFilter=jm[d.magFilter]||On,h.minFilter=jm[d.minFilter]||Hi,h.wrapS=qm[d.wrapS]||gi,h.wrapT=qm[d.wrapT]||gi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Tn&&h.minFilter!==On,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let s=r.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1;if(s.bufferView!==void 0)l=n.getDependency("bufferView",s.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:s.mimeType});return l=o.createObjectURL(d),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let f=d;t.isImageBitmapLoader===!0&&(f=function(v){let m=new Qt(v);m.needsUpdate=!0,d(m)}),t.load(Rr.resolveURL(u,a.path),f,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Qi(u,s),u.userData.mimeType=s.mimeType||gv(s.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ki,En.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new _r,En.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||a||s){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return bt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],s,o={},l=a.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let u=r[Qe.KHR_MATERIALS_UNLIT];s=u.getMaterialType(),c.push(u.extendParams(o,a,t))}else{let u=a.pbrMetallicRoughness||{};if(o.color=new fe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Ct),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ze)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),s=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=Cn);let h=a.alphaMode||xd.OPAQUE;if(h===xd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===xd.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==wt&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new re(1,1),a.normalTexture.scale!==void 0)){let u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&s!==wt&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==wt){let u=a.emissiveFactor;o.emissive=new fe().setRGB(u[0],u[1],u[2],Ct)}return a.emissiveTexture!==void 0&&s!==wt&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,Ze)),Promise.all(c).then(function(){let u=new s(o);return a.name&&(u.name=a.name),Qi(u,a),t.associations.set(u,{materials:e}),a.extensions&&da(r,u,a),u})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(o){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Xm(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=mv(c),u=r[h];if(u)s.push(u.promise);else{let d;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?d=a(c):d=Xm(new Be,c,t),r[h]={primitive:c,promise:d},s.push(d)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let h=s[l].material===void 0?dv(this.cache):this.getDependency("material",s[l].material);o.push(h)}return o.push(t.loadGeometries(s)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,f=h.length;p<f;p++){let v=h[p],m=s[p],g,b=c[p];if(m.mode===Qn.TRIANGLES||m.mode===Qn.TRIANGLE_STRIP||m.mode===Qn.TRIANGLE_FAN||m.mode===void 0)g=a.isSkinnedMesh===!0?new jl(v,b):new je(v,b),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Qn.TRIANGLE_STRIP?g.geometry=bd(g.geometry,uc):m.mode===Qn.TRIANGLE_FAN&&(g.geometry=bd(g.geometry,To));else if(m.mode===Qn.LINES)g=new os(v,b);else if(m.mode===Qn.LINE_STRIP)g=new Mr(v,b);else if(m.mode===Qn.LINE_LOOP)g=new Jl(v,b);else if(m.mode===Qn.POINTS)g=new Rn(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&fv(g,a),g.name=t.createUniqueName(a.name||"mesh_"+e),Qi(g,a),m.extensions&&da(r,g,m),t.assignFinalMaterial(g),u.push(g)}for(let p=0,f=u.length;p<f;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return a.extensions&&da(r,u[0],a),u[0];let d=new Ue;a.extensions&&da(r,d,a),t.associations.set(d,{meshes:e});for(let p=0,f=u.length;p<f;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Et(vt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Ei(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Qi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,a=t.joints.length;r<a;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let a=r.pop(),s=r,o=[],l=[];for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u){o.push(u);let d=new Ae;a!==null&&d.fromArray(a.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Xl(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],o=[],l=[],c=[],h=[];for(let u=0,d=r.channels.length;u<d;u++){let p=r.channels[u],f=r.samplers[p.sampler],v=p.target,m=v.node,g=r.parameters!==void 0?r.parameters[f.input]:f.input,b=r.parameters!==void 0?r.parameters[f.output]:f.output;v.node!==void 0&&(s.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",b)),c.push(f),h.push(v))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],f=u[2],v=u[3],m=u[4],g=[];for(let b=0,x=d.length;b<x;b++){let y=d[b],_=p[b],M=f[b],T=v[b],C=m[b];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let P=n._createAnimationTracks(y,_,M,T,C);if(P)for(let B=0;B<P.length;B++)g.push(P[B])}return new ca(a,void 0,g)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],a=n._loadNodeShallow(e),s=[],o=r.children||[];for(let c=0,h=o.length;c<h;c++)s.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,bv)});for(let p=0,f=u.length;p<f;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new fo:c.length>1?h=new Ue:c.length===1?h=c[0]:h=new ot,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=s),Qi(h,a),a.extensions&&da(n,h,a),a.matrix!==void 0){let u=new Ae;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);return r.associations.has(h)||r.associations.set(h,{}),r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new Ue;n.name&&(a.name=r.createUniqueName(n.name)),Qi(a,n),n.extensions&&da(t,a,n);let s=n.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(r.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)a.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of r.associations)(d instanceof En||d instanceof Qt)&&u.set(d,p);return h.traverse(d=>{let p=r.associations.get(d);p!=null&&u.set(d,p)}),u};return r.associations=c(a),a})}_createAnimationTracks(e,t,n,r,a){let s=[],o=e.name?e.name:e.uuid,l=[];Ir[a.path]===Ir.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Ir[a.path]){case Ir.weights:c=Ji;break;case Ir.rotation:c=Ri;break;case Ir.position:case Ir.scale:c=Ci;break;default:n.itemSize===1?c=Ji:c=Ci;break}let h=r.interpolation!==void 0?uv[r.interpolation]:es,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let f=new c(l[d]+"."+Ir[a.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),s.push(f)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=jd(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Ri?Hd:_c;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function vv(i,e,t){let n=e.attributes,r=new gt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new S(l[0],l[1],l[2]),new S(c[0],c[1],c[2])),o.normalized){let h=jd(ds[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new S,l=new S;for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,f=d.max;if(p!==void 0&&f!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),d.normalized){let v=jd(ds[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let s=new An;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function Xm(i,e,t){let n=e.attributes,r=[];function a(s,o){return t.getDependency("accessor",s).then(function(l){i.setAttribute(o,l)})}for(let s in n){let o=Wd[s]||s.toLowerCase();o in i.attributes||r.push(a(n[s],o))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(s)}return Ye.workingColorSpace!==Ct&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`),Qi(i,e),vv(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?pv(i,e.targets,t):i})}var Ro=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),a,s=WebAssembly.instantiate(r,{}).then(function(g){a=g.instance,a.exports.__wasm_call_ctors()});function o(g){for(var b=new Uint8Array(g.length),x=0;x<g.length;++x){var y=g.charCodeAt(x);b[x]=y>96?y-97:y>64?y-39:y+4}for(var _=0,x=0;x<g.length;++x)b[_++]=b[x]<60?n[b[x]]:(b[x]-60)*64+b[++x];return b.buffer.slice(0,_)}function l(g,b,x,y,_,M,T){var C=g.exports.sbrk,P=y+3&-4,B=C(P*_),j=C(M.length),H=new Uint8Array(g.exports.memory.buffer);H.set(M,j);var X=b(B,y,_,j,M.length);if(X==0&&T&&T(B,P,_),x.set(H.subarray(B,B+y*_)),C(B-C(0)),X!=0)throw new Error("Malformed buffer data: "+X)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(g){var b={object:new Worker(g),pending:0,requests:{}};return b.object.onmessage=function(x){var y=x.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function f(g){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),x=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(x),_=u.length;_<g;++_)u[_]=p(y);for(var _=g;_<u.length;++_)u[_].object.postMessage({});u.length=g,URL.revokeObjectURL(y)}function v(g,b,x,y,_){for(var M=u[0],T=1;T<u.length;++T)u[T].pending<M.pending&&(M=u[T]);return new Promise(function(C,P){var B=new Uint8Array(x),j=++d;M.pending+=g,M.requests[j]={resolve:C,reject:P},M.object.postMessage({id:j,count:g,size:b,source:B,mode:y,filter:_},[B.buffer])})}function m(g){var b=g.data;self.ready.then(function(x){if(!b.id)return self.close();try{var y=new Uint8Array(b.count*b.size);l(x,x.exports[b.mode],y,b.count,b.size,b.source,x.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:y},[y.buffer])}catch(_){self.postMessage({id:b.id,count:b.count,action:"reject",value:_})}})}return{ready:s,supported:!0,useWorkers:function(g){f(g)},decodeVertexBuffer:function(g,b,x,y,_){l(a,a.exports.meshopt_decodeVertexBuffer,g,b,x,y,a.exports[c[_]])},decodeIndexBuffer:function(g,b,x,y){l(a,a.exports.meshopt_decodeIndexBuffer,g,b,x,y)},decodeIndexSequence:function(g,b,x,y){l(a,a.exports.meshopt_decodeIndexSequence,g,b,x,y)},decodeGltfBuffer:function(g,b,x,y,_,M){l(a,a.exports[h[_]],g,b,x,y,a.exports[c[M]])},decodeGltfBufferAsync:function(g,b,x,y,_){return u.length>0?v(g,b,x,h[y],c[_]):s.then(function(){var M=new Uint8Array(g*b);return l(a,a.exports[h[y]],M,g,b,x,a.exports[c[_]]),M})}}})();function Xd(i){let e=new Map,t=new Map,n=i.clone();return Ym(i,n,function(r,a){e.set(a,r),t.set(r,a)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),o=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function Ym(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Ym(i.children[n],e.children[n],t)}var Jm={pyrrit:{hue:15832677,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},sootling:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},flarrow:{hue:15832677,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},kindra:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},emberhorn:{hue:15832677,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},scoriax:{hue:15832677,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:1.24},tindertusk:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},ashwing:{hue:15832677,reach:.32,leap:.3,profile:"sweep",scale:.92,pace:1.11,hover:.15},forgepup:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},magmole:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},cairnflare:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},vulkit:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},slagmaw:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:.92,pace:.98},pyrelisk:{hue:15832677,reach:.34,leap:.12,profile:"sweep",scale:1,pace:.98},furnax:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},coalossus:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.98},ignarok:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:.98,limb:.5},embermane:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1,pace:.85,limb:.5},solfurn:{hue:15832677,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.85,hover:.15},calderon:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},dribble:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.37,hover:.12},murl:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.37,hover:.12},skimmit:{hue:8506821,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},brinket:{hue:8506821,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},lapwyn:{hue:8506821,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},ondeel:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:1.24},coralump:{hue:8506821,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},swashle:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.11,hover:.12},mistrel:{hue:8506821,reach:.32,leap:.3,profile:"sweep",scale:.92,pace:1.11,hover:.15},tidewhisk:{hue:8506821,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},pearlback:{hue:8506821,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},keluma:{hue:8506821,reach:.31,leap:.06,profile:"ram",scale:.92,pace:.98},surgefin:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1,pace:.98,hover:.12},nautilux:{hue:8506821,reach:.32,leap:.3,profile:"sweep",scale:1,pace:.98,hover:.15},harbrook:{hue:8506821,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},glacielle:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:.98},marrowave:{hue:8506821,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.85},abyssoth:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1.06,pace:.85,hover:.12},thalmora:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.12,pace:.85},leviarch:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1.12,pace:.72,hover:.12},spriggle:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:1.37},mothlet:{hue:11586947,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},budlow:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1,pace:1.37},thornip:{hue:11586947,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},loamy:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},fernwick:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},burrowl:{hue:11586947,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},petalynx:{hue:11586947,reach:.4,leap:.26,profile:"dash",scale:1.06,pace:1.24,limb:.5},barkbit:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},hollo:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:1.11},mulchin:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},briarback:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},willowisp:{hue:11586947,reach:.32,leap:.3,profile:"sweep",scale:1,pace:1.11,hover:.15},grumroot:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:.98},mosshorn:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},thicketusk:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},oldbough:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1.06,pace:.85},sylvara:{hue:11586947,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.85},heartwood:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1.12,pace:.85},yggrum:{hue:11586947,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},wispin:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},noxlet:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},lullamoth:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},duskit:{hue:12886243,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},shadeling:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},veilet:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},hushwing:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},mirrow:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},gloamer:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},inkmaw:{hue:12886243,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.11,hover:.12},umbrette:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},phantusk:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},somnol:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},creptile:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:.92,pace:.98},eclipsa:{hue:12886243,reach:.32,leap:.3,profile:"sweep",scale:1,pace:.98,hover:.15},moonmask:{hue:12886243,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},revenor:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:.98},noctilus:{hue:12886243,reach:.36,leap:.22,profile:"dash",scale:1.06,pace:.85,hover:.12},umbralisk:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:1.12,pace:.85},nihilune:{hue:12886243,reach:.32,leap:.3,profile:"sweep",scale:1.12,pace:.72,hover:.15},cobbit:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.37,limb:.5},rivvet:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.37},tinkit:{hue:11586527,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},gravlet:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},latchkin:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},bulwink:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},slabbo:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},keystone:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},mortarr:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},gatelin:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},anvilon:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},gearling:{hue:11586527,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:1.11,hover:.15},turrum:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:.92,pace:.98,limb:.5},cragmaw:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},buttress:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},wardstone:{hue:11586527,reach:.31,leap:.06,profile:"ram",scale:1.06,pace:.98},colossum:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.98},rampor:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:.92,pace:.85,limb:.5},bastior:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.85},citadrel:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},twinkit:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.37,limb:.5},lumlet:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.37},zipzap:{hue:15455643,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},dawnlet:{hue:15455643,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},beamish:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},prismew:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},voltik:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},solette:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},raylynx:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},glintor:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},stellit:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1,pace:1.11,hover:.15},auroram:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},lanternaut:{hue:15455643,reach:.34,leap:.1,profile:"ram",scale:.92,pace:.98},thundrum:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},corusk:{hue:15455643,reach:.34,leap:.12,profile:"sweep",scale:1,pace:.98},heliora:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.98,hover:.15},zenithar:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.85,hover:.15},astralon:{hue:15455643,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.85},solarch:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1.12,pace:.85,limb:.5},novaryn:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.12,pace:.72,hover:.15}};var Pt={...Jm,ombi:{hue:16741430,reach:.39,leap:.39,profile:"dash",scale:1.02,pace:1.3,limb:.5},tuffel:{hue:10213119,reach:.3,leap:0,profile:"slam",scale:1.1,pace:.75},skifer:{hue:9815800,reach:.32,leap:.054},mossum:{hue:10211674,reach:.33,leap:.12,profile:"sweep",scale:1,pace:1},askefroe:{hue:16746289,reach:.36,leap:.15,profile:"jab",scale:.94,pace:1.28},revling:{hue:6810872,reach:.43,leap:.23,profile:"dash",scale:1.03,pace:1.45},rillik:{hue:5433287,reach:.37,leap:.25,profile:"dash",scale:1.03,pace:1.31},brontik:{hue:11632895,reach:.33,leap:.17,profile:"ram",scale:1.05,pace:.92},glintfin:{hue:10479103,reach:.4,leap:.28,profile:"jab",scale:1,pace:1.42},cindervale:{hue:15707490,reach:.34,leap:.29,profile:"sweep",scale:1.02,pace:1.19,hover:.11},plumm:{hue:11830522,reach:.36,leap:.28,profile:"sweep",scale:.99,pace:1.08,hover:.17},bulo:{hue:3727089,reach:.29,leap:.19,profile:"roll",scale:1.09,pace:.72,hover:.2},olumo:{hue:16042359,reach:.3,leap:.37,profile:"dive",scale:1.06,pace:1.43,hover:.14},agerly:{hue:11460203,reach:.36,leap:.085,profile:"sweep",scale:1.03,pace:.88},vexara:{hue:8816637,reach:.28,leap:.17,profile:"sweep",scale:1.03,pace:.73,hover:.12},kazrith:{hue:16738106,reach:.29,leap:.2,profile:"slam",scale:1.12,pace:.77},cindrel:{hue:16747068,reach:.4,leap:.27,profile:"dash",scale:.92,pace:1.48},brazik:{hue:16742958,reach:.34,leap:.14,profile:"jab",scale:.98,pace:1.12},pipple:{hue:6284274,reach:.35,leap:.2,profile:"jab",scale:.98,pace:1.36},nubbin:{hue:11130983,reach:.33,leap:.16,profile:"jab",scale:.9,pace:1.3},verdantler:{hue:10474588,reach:.36,leap:.2,profile:"ram",scale:1.1,pace:.86},murkit:{hue:10517503,reach:.4,leap:.3,profile:"dash",scale:.92,pace:1.4},nyxie:{hue:11832575,reach:.33,leap:.3,profile:"dive",scale:.96,pace:1.22,hover:.16},lunessa:{hue:9403903,reach:.3,leap:.12,profile:"sweep",scale:1.08,pace:.78,hover:.06},pebblo:{hue:9422066,reach:.31,leap:.08,profile:"ram",scale:.94,pace:.9},ironhide:{hue:9288168,reach:.32,leap:.1,profile:"ram",scale:1.06,pace:.8},aegisaur:{hue:10276341,reach:.3,leap:.06,profile:"ram",scale:1.12,pace:.7},glimmo:{hue:16767370,reach:.33,leap:.32,profile:"dive",scale:.92,pace:1.38,hover:.15},halowl:{hue:16174972,reach:.32,leap:.22,profile:"sweep",scale:1,pace:1.02},prismane:{hue:16769704,reach:.36,leap:.24,profile:"ram",scale:1.1,pace:1.05}};var Ht={ombi:{seconds:2.37,pattern:0,stride:.1,sway:.34,reach:1.23,crossing:.3},tuffel:{seconds:2.37,pattern:0,stride:.055,sway:.14,reach:1.23,crossing:.3},skifer:{seconds:2.48,pattern:1,stride:.027,sway:.11,reach:1.07,crossing:.32},mossum:{seconds:2.4,pattern:2,stride:.158,sway:.43,reach:1.02,crossing:.29},askefroe:{seconds:2.35,pattern:3,stride:.21,sway:.28,reach:.89,crossing:.28,motion:"hop",beats:5,head:.31,limbs:.5,crouch:.13,bank:.22,accent:16756305,echo:15092260,trail:.12},revling:{seconds:2.41,pattern:4,stride:.085,sway:-.52,reach:.96,crossing:.27,motion:"swim",beats:2,head:.12,limbs:.54,crouch:.055,bank:.37,accent:10354670,echo:2533090,trail:.25},plumm:{seconds:2.48,pattern:5,stride:.12,sway:.74,reach:.88,crossing:.32,motion:"unfurl",beats:2,head:.21,limbs:.65,crouch:.11,bank:-.47,accent:14263807,echo:8802805,trail:.27},bulo:{seconds:2.53,pattern:6,stride:.071,sway:-.27,reach:.93,crossing:.3,motion:"roll",beats:2,head:.23,limbs:.7,crouch:.12,bank:1.32,accent:10284799,echo:2466779,trail:.25},olumo:{seconds:2.45,pattern:7,stride:.19,sway:.35,reach:.96,crossing:.27,motion:"glide",beats:3,head:.2,limbs:.89,crouch:.075,bank:.41,accent:16770705,echo:16360503,trail:.52},agerly:{seconds:2.57,pattern:8,stride:.047,sway:-.28,reach:.83,crossing:.33,motion:"root",beats:2,head:.35,limbs:.67,crouch:.32,bank:-.13,accent:13235591,echo:6666342,trail:.045},vexara:{seconds:2.47,pattern:9,stride:.065,sway:.61,reach:.89,crossing:.29,motion:"veil",beats:2,head:.19,limbs:.81,crouch:.14,bank:.59,accent:13220351,echo:6973672,trail:.33},kazrith:{seconds:2.65,pattern:10,stride:.054,sway:-.33,reach:1.15,crossing:.31,motion:"stomp",beats:2,head:.27,limbs:1.02,crouch:.21,bank:-.21,accent:16755543,echo:15813668,trail:.1}},xv={hop:{seconds:2.35,stride:.21,sway:.28,reach:.89,crossing:.28,beats:5,head:.31,limbs:.5,crouch:.13,bank:.22,trail:.12},swim:{seconds:2.41,stride:.085,sway:-.52,reach:.96,crossing:.27,beats:2,head:.12,limbs:.54,crouch:.055,bank:.37,trail:.25},unfurl:{seconds:2.48,stride:.12,sway:.74,reach:.88,crossing:.32,beats:2,head:.21,limbs:.65,crouch:.11,bank:-.47,trail:.27},roll:{seconds:2.53,stride:.071,sway:-.27,reach:.93,crossing:.3,beats:2,head:.23,limbs:.7,crouch:.12,bank:.62,trail:.25},glide:{seconds:2.45,stride:.19,sway:.35,reach:.96,crossing:.27,beats:3,head:.2,limbs:.89,crouch:.075,bank:.41,trail:.52},root:{seconds:2.57,stride:.047,sway:-.28,reach:.83,crossing:.33,beats:2,head:.35,limbs:.67,crouch:.32,bank:-.13,trail:.045},veil:{seconds:2.47,stride:.065,sway:.61,reach:.89,crossing:.29,beats:2,head:.19,limbs:.81,crouch:.14,bank:.59,trail:.33},stomp:{seconds:2.65,stride:.054,sway:-.33,reach:1.15,crossing:.31,beats:2,head:.27,limbs:1.02,crouch:.21,bank:-.21,trail:.1}},yv={ember:{motion:["hop","stomp"],pattern:[3,10],accent:16756305,echo:15092260},tide:{motion:["swim","roll"],pattern:[4,6],accent:10354670,echo:2533090},grove:{motion:["unfurl","root"],pattern:[2,8],accent:13235591,echo:6666342},veil:{motion:["veil","unfurl"],pattern:[9,5],accent:14263807,echo:8802805},bastion:{motion:["roll","stomp"],pattern:[1,6],accent:14084607,echo:7314372},lumen:{motion:["glide","hop"],pattern:[7,3],accent:16770705,echo:16360503}};function _v(i){let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return()=>(e=Math.imul(e^e>>>15,2246822507)>>>0,e=Math.imul(e^e>>>13,3266489909)>>>0,((e^=e>>>16)>>>0)/4294967296)}for(let[i,e]of Object.entries(globalThis.Animyth?.cards??{})){let t=yv[e.faction];if(Ht[i]||!t)continue;let n=_v(i),r=e.cost>=4?1:0,a=t.motion[r],s=xv[a],o=(c,h=.14)=>+(c*(1+(n()*2-1)*h)).toFixed(3),l=n()<.5?-1:1;Ht[i]={auto:!0,motion:a,pattern:t.pattern[r],beats:s.beats,seconds:+(s.seconds+(r?.08:-.06)+(n()-.5)*.1).toFixed(2),stride:o(s.stride),sway:o(Math.abs(s.sway))*l,reach:o(s.reach,.07),crossing:o(s.crossing,.06),head:o(s.head),limbs:o(s.limbs),crouch:o(s.crouch),bank:o(Math.abs(s.bank))*l,trail:o(s.trail),accent:t.accent,echo:t.echo}}function Kd(i,e,t){let n=e*Math.PI,r=Math.sin(n),a=Math.sin(Math.min(1,e*1.65)*Math.PI),s=Math.sin(n*i.beats)*r,o=a*i.crouch,l=r*i.limbs;return{fold:o,open:l,rhythm:s,turn:i.bank*t*a,head:a*i.head}}var ps=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<=820||new URLSearchParams(location.search).has("handheld"),Qm=[["map",1024],["normalMap",1024],["emissiveMap",1024],["roughnessMap",512],["metalnessMap",512],["aoMap",512]],Zm=new WeakSet;function Lr(i){return ps&&i.traverse(e=>{if(e.isMesh)for(let t of[].concat(e.material))for(let[n,r]of Qm){let a=t[n],s=a?.image;if(!s||Zm.has(a))continue;Zm.add(a);let o=Math.max(s.width,s.height);if(!(o>r))continue;let l=document.createElement("canvas");l.width=Math.round(s.width*r/o),l.height=Math.round(s.height*r/o);let c=l.getContext("2d");c.imageSmoothingQuality="high",c.drawImage(s,0,0,l.width,l.height),s.close?.(),a.image=l,a.needsUpdate=!0}}),i}function Yd(i){i.traverse(e=>{if(e.isMesh){e.geometry?.dispose();for(let t of[].concat(e.material))for(let[n]of Qm)t[n]?.dispose()}})}var Po=new Map,Mc=new Map,$m=new pa().setMeshoptDecoder(Ro),Zd=i=>Po.has(i),Ii={askefroe:{yaw:-Math.PI/2,attack:{contact:.625,end:1.7},hit:[0,1.29],hitWeight:.55,wake:[1.5,3.9],wakeWeight:.45,fall:[0,1.5],fallWeight:.5}};for(let i of["brazik","pipple","pebblo","agerly"])Ii[i]={...Ii.askefroe};for(let i of["mossum","tuffel"])Ii[i]={...Ii.askefroe};for(let i of["calderon","yggrum","astralon"])Ii[i]={...Ii.askefroe};for(let i of["coalossus","mirrow","colossum"])Ii[i]={...Ii.askefroe};var Tc=new Map,Mv=(()=>{try{return new URLSearchParams(location.search).get("rig")??localStorage.getItem("animyth.rig")??"full"}catch{return"full"}})()!=="classic";function wv(i){return Zd(i)?Promise.resolve():(Mc.has(i)||Mc.set(i,$m.loadAsync("assets/"+i+"-tripo.glb?v="+(i==="kazrith"?"roster-10":"roster-9")).then(({scene:e})=>{if(e.userData.bones){Po.set(i,Lr(e));return}if(!e.getObjectByName("head")?.isBone||!e.getObjectByName("fore_L")?.isBone)throw new Error("Missing combat joints: "+i);if(Po.set(i,Lr(e)),!(!Mv||!Ii[i]))return $m.loadAsync("assets/"+i+"-full.glb?v=full-6").then(t=>{t.animations.some(n=>n.name==="idle")&&t.animations.some(n=>n.name==="attack")&&(Lr(t.scene),Tc.set(i,t))},()=>{})}).finally(()=>Mc.delete(i))),Mc.get(i))}function eg(i){let e=new Set(i);for(let[t,n]of Po)e.has(t)||Yd(n);for(let[t,n]of Tc)e.has(t)||Yd(n.scene)}function fs(i){return Promise.all(i.filter(e=>Object.hasOwn(Pt,e)).map(wv))}function tg(i,e,t,n){if(i.map&&(i.map.anisotropy=8),i.normalMap&&i.normalScale.set(.82,.82),i.roughness=.86,i.metalness=.08,Pt[e].profile&&e!=="kazrith"){i.roughness=.73,i.metalness=["revling","bulo","vexara"].includes(e)?.17:.055,e==="agerly"&&i.color.set(10926188),i.emissive.set(Pt[e].hue),i.emissiveIntensity=.015;return}i.onBeforeCompile=r=>{r.uniforms.animythHeat=t,r.uniforms.animythBreath=n,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
`)},i.customProgramCacheKey=()=>"animyth-tripo-finish-"+e}var $i=(i,e,t)=>{let n=Math.min(1,Math.abs(i-e)/t);return(1-n*n)**2},wc=i=>Math.min(1,Math.max(0,i)),Sc=i=>{let e=wc(i);return e*e*(3-2*e)},Qd=i=>Sc(i/.28)*(1-Sc((i-.44)/.07)),Dr=i=>{let e=wc((i-.47)/.11);return e*e*(3-2*e)*(1+.28*Math.sin(wc((i-.58)/.1)*Math.PI))*(1-Sc((i-.68)/.26))},Sv=i=>e=>{if(e<=i[0][0])return i[0][1]*(i[0][0]?e/i[0][0]:1);for(let t=1;t<i.length;t++)if(e<=i[t][0]){let[n,r]=i[t-1],[a,s,o]=i[t],l=(e-n)/(a-n);return r+(s-r)*(o==="s"?l*l*l:l*l*(3-2*l))}return i.at(-1)[1]*(1-wc((e-i.at(-1)[0])/Math.max(.001,1-i.at(-1)[0])))},Tv=["y","bx","by","hx","hy","fa","fb","fs","hd","ty","tx","mn","run","shake"],vn=i=>Object.fromEntries(Tv.map(e=>[e,i[e]?Sv(i[e]):null])),Jd={y:[[.3,-.05],[.5,-.06],[.59,.02,"s"],[.72,0]],bx:[[.3,-.06],[.5,-.08],[.59,.22,"s"],[.66,.14],[.86,0]],by:[[.3,.32],[.5,.36],[.59,-.42,"s"],[.68,-.3],[.9,0]],hx:[[.3,-.08],[.59,.12,"s"],[.82,0]],hy:[[.3,-.2],[.59,.2,"s"],[.86,0]],fa:[[.3,.62],[.5,.7],[.59,-1,"s"],[.64,-.85],[.8,-.1]],fb:[[.3,-.25],[.59,.35,"s"],[.86,0]],hd:[[.3,-.14],[.59,.2,"s"],[.86,0]],ty:[[.3,-.2],[.59,.4,"s"],[.9,0]]},Co={core:vn(Jd),jab:vn(Jd),"jab+":vn({...Jd,by:[[.3,.3],[.42,-.32,"s"],[.5,-.1],[.59,.42,"s"],[.7,.3],[.9,0]],fa:[[.2,.5],[.33,.62],[.42,-.9,"s"],[.48,-.2],[.59,.35],[.85,0]],fb:[[.33,-.2],[.42,.3],[.5,.66],[.59,-1,"s"],[.66,-.8],[.86,0]]}),dash:vn({y:[[.3,-.08],[.46,-.1],[.59,-.02],[.8,0]],bx:[[.3,.1],[.46,.3],[.59,.12,"s"],[.7,.2],[.9,0]],by:[[.3,.25],[.5,.3],[.59,-.55,"s"],[.7,-.4],[.92,0]],hx:[[.46,-.2],[.59,.05],[.9,0]],fa:[[.5,.5],[.59,-.9,"s"],[.7,-.5],[.9,0]],fb:[[.5,.3],[.59,-.6,"s"],[.9,0]],fs:[[.5,.35],[.59,-.15,"s"],[.86,0]],hd:[[.3,-.2],[.59,.25,"s"],[.86,0]],ty:[[.46,-.3],[.59,.5,"s"],[.9,0]],run:[[.44,0],[.48,1],[.55,1],[.59,0]]}),ram:vn({y:[[.2,-.06],[.34,-.13],[.5,-.09],[.59,-.02],[.66,.03],[.86,0]],bx:[[.2,-.12],[.34,-.26],[.44,-.1],[.59,.38,"s"],[.64,.26],[.72,-.1],[.9,0]],hx:[[.34,.3],[.5,.34],[.59,-.2,"s"],[.72,.15],[.9,0]],fa:[[.5,.2],[.59,-.4,"s"],[.8,0]],fb:[[.5,.2],[.59,-.4,"s"],[.8,0]],hd:[[.34,-.3],[.59,.42,"s"],[.8,0]],tx:[[.34,.3],[.59,-.2],[.9,0]],run:[[.36,0],[.42,1],[.55,1],[.59,0]]}),pounce:vn({y:[[.15,-.05],[.32,-.15],[.44,-.16],[.5,.04],[.59,-.06,"s"],[.7,-.1],[.9,0]],bx:[[.32,-.3],[.44,-.34],[.52,-.42],[.59,.32,"s"],[.66,.2],[.9,0]],hx:[[.32,.2],[.52,.3],[.59,-.25,"s"],[.9,0]],fa:[[.32,.3],[.44,.35],[.52,-1],[.59,-.35,"s"],[.66,.1],[.9,0]],fb:[[.32,.26],[.44,.3],[.52,-.9],[.59,-.3,"s"],[.66,.1],[.9,0]],fs:[[.52,.3],[.59,-.1,"s"],[.9,0]],hd:[[.32,-.45],[.44,-.5],[.52,.7],[.59,.2],[.9,0]],tx:[[.32,-.3],[.52,.4],[.9,0]]}),slam:vn({y:[[.3,.08],[.48,.12],[.59,-.14,"s"],[.68,-.1],[.9,0]],bx:[[.3,-.26],[.48,-.34],[.59,.3,"s"],[.68,.22],[.9,0]],hx:[[.3,-.25],[.59,.3,"s"],[.9,0]],fa:[[.3,-1],[.48,-1.25],[.59,.5,"s"],[.68,.35],[.9,0]],fb:[[.3,-1],[.48,-1.25],[.59,.5,"s"],[.68,.35],[.9,0]],fs:[[.3,.5],[.48,.7],[.59,-.3,"s"],[.9,0]],hd:[[.3,-.1],[.59,.15],[.9,0]],mn:[[.48,.3],[.59,.5],[.9,0]]}),sweep:vn({y:[[.3,-.05],[.59,.02],[.8,0]],bx:[[.3,.05],[.59,.15],[.9,0]],by:[[.3,.6],[.46,.7],[.59,-.5,"s"],[.7,-.3],[.9,0]],hy:[[.3,-.4],[.59,.3],[.9,0]],fa:[[.3,.4],[.59,-.7,"s"],[.9,0]],fs:[[.3,.2],[.5,.7],[.59,.85,"s"],[.75,.3],[.9,0]],ty:[[.3,-.5],[.59,.9,"s"],[.72,.5],[.92,0]],mn:[[.3,.1],[.59,.5],[.9,0]]}),roll:vn({y:[[.3,-.08],[.6,-.08],[.85,0]],hx:[[.3,.5],[.6,.5],[.82,0]],fa:[[.3,.6],[.6,.6],[.85,0]],fb:[[.3,.6],[.6,.6],[.85,0]],hd:[[.3,-.5],[.6,-.5],[.85,0]],tx:[[.3,.4],[.6,.4],[.85,0]]}),blink:vn({y:[[.2,-.1],[.3,-.14],[.46,-.05],[.59,.02],[.8,0]],bx:[[.3,.3],[.46,.1],[.59,.2,"s"],[.8,0]],by:[[.46,.5],[.59,-.55,"s"],[.7,-.4],[.84,0]],hx:[[.3,.35],[.46,0],[.59,.1],[.84,0]],fa:[[.3,.3],[.46,.7],[.59,-1,"s"],[.66,-.8],[.82,0]],fs:[[.3,-.2],[.46,.4],[.59,-.2,"s"],[.84,0]],ty:[[.46,-.4],[.59,.6,"s"],[.85,0]]}),dive:vn({y:[[.3,.1],[.44,.14],[.59,-.08,"s"],[.7,0]],bx:[[.3,-.25],[.44,-.3],[.52,.3],[.59,.42,"s"],[.66,.12],[.8,-.1],[.95,0]],hx:[[.44,-.15],[.52,.25],[.59,.1],[.9,0]],fs:[[.3,.7],[.44,.8],[.5,-.55],[.59,-.6],[.64,.7],[.8,.2],[.95,0]],hd:[[.44,.2],[.59,-.6,"s"],[.76,0]],tx:[[.5,-.3],[.59,.2],[.9,0]]}),cast:vn({y:[[.2,.03],[.42,.1],[.5,.12],[.59,-.03,"s"],[.76,-.02],[.95,0]],bx:[[.42,-.22],[.5,-.26],[.59,.3,"s"],[.76,.24],[.95,0]],by:[[.42,.35],[.5,.4],[.59,-.35,"s"],[.76,-.25],[.95,0]],hx:[[.42,-.2],[.59,.15,"s"],[.76,.1],[.95,0]],fa:[[.42,.55],[.5,.7],[.59,-1.05,"s"],[.76,-.9],[.95,0]],fb:[[.42,-.3],[.59,.3,"s"],[.76,.2],[.95,0]],fs:[[.42,.5],[.5,.6],[.59,-.1,"s"],[.76,0]],mn:[[.42,.3],[.59,.5],[.95,0]],ty:[[.5,-.3],[.59,.4,"s"],[.95,0]]}),volley:vn({y:[[.38,.1],[.66,.04],[.95,0]],bx:[[.42,-.15],[.59,.18,"s"],[.8,.14],[.95,0]],by:[[.42,.3],[.59,-.3,"s"],[.624,.3,"s"],[.657,-.35,"s"],[.8,-.2],[.95,0]],fa:[[.42,.6],[.59,-.95,"s"],[.62,-.3],[.657,-.95,"s"],[.8,-.6],[.95,0]],fb:[[.5,.5],[.624,-.95,"s"],[.66,-.3],[.8,0]],fs:[[.42,.5],[.59,.1],[.624,.4],[.657,-.1],[.95,0]],ty:[[.5,-.2],[.657,.4],[.95,0]]}),breath:vn({y:[[.2,.04],[.42,.1],[.5,.12],[.59,.02,"s"],[.85,.02]],bx:[[.42,-.3],[.5,-.36],[.59,.28,"s"],[.85,.24]],hx:[[.42,-.45],[.5,-.5],[.59,.32,"s"],[.85,.26]],fa:[[.42,.3],[.59,-.3,"s"],[.85,-.25]],fb:[[.42,.3],[.59,-.3,"s"],[.85,-.25]],fs:[[.42,.4],[.59,.6,"s"],[.85,.5]],tx:[[.42,.3],[.59,-.2],[.9,0]],mn:[[.42,.4],[.59,.6],[.85,.5]],shake:[[.59,0],[.62,1],[.82,1],[.88,0]]}),erupt:vn({y:[[.2,.03],[.42,.09],[.5,.1],[.59,-.16,"s"],[.8,-.14]],bx:[[.42,-.2],[.5,-.24],[.59,.3,"s"],[.8,.26]],hx:[[.42,-.2],[.59,.35,"s"],[.8,.3]],fa:[[.42,-.9],[.5,-1.05],[.59,.45,"s"],[.8,.4]],fb:[[.42,-.9],[.5,-1.05],[.59,.45,"s"],[.8,.4]],fs:[[.42,.5],[.59,.15,"s"],[.9,0]],mn:[[.42,.3],[.59,.6],[.8,.4]],shake:[[.59,0],[.61,1],[.76,.6],[.82,0]]})},ng=i=>Math.min(1,i/.1)*Math.exp(-3.4*Math.max(0,i-.1))*(1-Sc((i-.7)/.3));function fa(i,e){let t=i.getObjectByName(e);if(!t)throw new Error("Missing combat joint: "+e);return t}function Io(i,{classic:e=!1}={}){let t=Xd(Po.get(i)),n=new Map,r={value:0},a={value:0},o=Ht[i]?new kn(new S(0,0,1),1e3):null;if(t.traverse(b=>{if(b.isMesh){if(!n.has(b.material)){let x=b.material.clone();tg(x,i,r,a),o&&(x.clippingPlanes=[o],x.clipShadows=!0),n.set(b.material,x)}b.material=n.get(b.material),b.castShadow=!0,b.receiveShadow=!0}}),t.userData.bones){let b=Ev(i,t,r,n);if(b)return{...b,threshold:o};let x=new Ue;return x.add(t),{root:x,threshold:o,scale:Pt[i]?.scale??1,full:!0,pose(){}}}if(Tc.has(i)&&!e)return Av(i,t,r,a,o);let l=new Ue;l.add(t);let c=i==="tuffel",h=fa(t,"body"),u=fa(t,"head"),d=["L","R"].map(b=>fa(t,"fore_"+b)),p=["L","R"].map(b=>fa(t,"paw_"+b)),f=["L","R"].map(b=>fa(t,"hind_"+b));if(Pt[i].profile)return Pv(i,l,o,t,h,u,d,f,n,r);let v=i!=="ombi"?[]:Array.from({length:6},(b,x)=>fa(t,"tail_"+x)),m=u.position.y,g=h.position.y;return i==="skifer"?Rv(l,o,h,u,d,p,f,r):i==="mossum"?Cv(l,o,h,u,d,f,fa(t,"mantle"),r):{root:l,threshold:o,scale:c?1.06:1.07,pose({t:b,action:x,progress:y,charged:_,facing:M,recoil:T=0,look:C=0,tilt:P=0}){let B=x==="enter"?Math.sin(Math.PI*y):0,j=x==="attack",H=j?Qd(y):0,X=j?Dr(y):0,G=x==="wake"?$i(y,.57,.53):0,Q=x==="hit"?Math.sin(y*Math.PI):T,Z=x==="fall"?y:0,te=(b+.62)%(c?4.9:3.8)/(c?4.9:3.8);a.value=b===0?0:vt.smoothstep(te,0,.39)*(1-vt.smoothstep(te,.39,.96));let ne=a.value,ce=y*(c?7.65:9.4),de=x==="enter"?$i(y,.33,.24):0;h.position.y=g+B*Math.abs(Math.sin(ce))*(c?.053:.092)+H*.09+G*.13-X*(c?.13:-.04)-Z*.55,h.rotation.set((c?.108:.04)-H*.13+X*(c?.26:.13)-G*.17-Q*.1-Z*.15,-M*H*.13+M*X*.16+Q*.07,-M*Q*.14-Z*.91),u.position.y=m+G*.02,u.rotation.set(.013-ne*.018-de*.12+X*.088-G*.19,Math.sin(b*1.12)*.043+M*(X*.1-Q*.1)+C,(c?-.091:-.023)+Q*.07+H*.046+P),d.forEach(($,ae)=>{let ue=ae===0?-1:1,pe=B*Math.sin(ce+ae*Math.PI),me=ae===0?H:H*.52,A=ae===0?de*(c?.48:.69):-de*.19;$.rotation.set((ae===0?-.232:-.098)-pe*.52-A-me*(c?1.53:.83)+X*(c?.21:-.69)*(ae===0?1:.35)-G*.27,(c?-.06:-.13)*ue+ue*(X*.1-me*.13),ue*(.08+H*.19-G*.07)),p[ae].rotation.set(pe*.31+me*.34+X*(c?-.17:.4),ue*me*.08,0),f[ae].rotation.set(pe*.47+H*.25-X*.22,c?ue*.04:0,ue*(.012+G*.11))}),v.forEach(($,ae)=>{$.rotation.y=Math.sin(b*3.1-ae*.6)*(.062+X*.1)+H*.083,$.rotation.x=Math.cos(b*2.2-ae*.53)*.039+G*.079-X*.066}),r.value=.46+G*1.63+Number(_)*.42+X*.32}}}function Av(i,e,t,n,r){let a=Tc.get(i),s=Ii[i],o=Xd(a.scene),l=new Map;o.traverse(_=>{if(_.isMesh){if(!l.has(_.material)){let M=_.material.clone();tg(M,i,t,n),r&&(M.clippingPlanes=[r],M.clipShadows=!0),l.set(_.material,M)}_.material=l.get(_.material),_.castShadow=!0,_.receiveShadow=!0,_.frustumCulled=!1}});let c=new gt().setFromObject(e),h=new gt().setFromObject(o),u=new Ue;u.rotation.y=s.yaw??0,u.add(o);let d=(c.max.y-c.min.y)/(h.max.y-h.min.y);u.scale.setScalar(d);let p=h.getCenter(new S);o.position.set(-p.x,-h.min.y,-p.z);let f=new Ue,v=new Ue;v.add(u),f.add(v);let m=new So(o),g={};for(let _ of a.animations){let M=_.clone(),T=M.tracks.find(P=>P.name.endsWith(".position"));if(T)for(let P=0;P<T.values.length;P+=3)T.values[P]=T.values[0],T.values[P+2]=T.values[2];Fm.makeClipAdditive(M,0,M,24);let C=m.clipAction(M);C.blendMode=hc,C.play(),C.setEffectiveWeight(0),C.paused=!0,g[_.name]={action:C,length:_.duration,weight:0}}g.idle.weight=1;let b=o.getObjectByName("Head")??o.getObjectByName("head"),x=Pt[i].scale??(i==="tuffel"?1.06:1.07),y=0;return{root:f,threshold:r,scale:x,full:!0,pose({t:_,action:M,progress:T=0,charged:C,recoil:P=0,look:B=0,tilt:j=0}){let H=Math.min(.1,Math.max(0,_-y));y=_;let X="idle",G=_%g.idle.length;if(M==="attack"&&g.attack){let{contact:ce,end:de}=s.attack,$=.53;X="attack",G=T<$?ce*(T/$)**1.35:ce+(de-ce)*((T-$)/(1-$))}else M==="hit"&&g.hit?(X="hit",G=s.hit[0]+(s.hit[1]-s.hit[0])*T):M==="wake"&&g.wake?(X="wake",G=s.wake[0]+(s.wake[1]-s.wake[0])*T):M==="fall"&&g.fall&&(X="fall",G=s.fall[0]+(s.fall[1]-s.fall[0])*T);let Q=_===0?1:1-Math.exp(-H*16);for(let[ce,de]of Object.entries(g)){let $=+(ce===X)*(s[ce+"Weight"]??1);P&&g.hit&&X==="attack"&&($=ce==="hit"?P*.6:ce==="attack"?1-P*.6:0),de.weight+=($-de.weight)*Q,de.action.setEffectiveWeight(de.weight),ce===X?de.action.time=Math.min(de.length-.001,Math.max(0,G)):ce==="hit"&&P?de.action.time=s.hit[0]+(s.hit[1]-s.hit[0])*.3:ce==="idle"&&(de.action.time=_%de.length)}m.update(0),b&&(b.rotation.y+=B,b.rotation.z+=j);let Z=M==="attack"?Dr(T):0,te=M==="wake"?$i(T,.57,.45):0,ne=M==="fall"?T:0;u.position.y=te*.12*d-ne*.38*d,u.rotation.set(0,s.yaw??0,0),v.rotation.z=ne*.76,t.value=.29+te*1.12+Z*.35+Number(C)*.17;for(let ce of l.values())ce.emissiveIntensity=.015+te*.15+Z*.033+Number(C)*.026}}}function Ev(i,e,t,n){e.traverse(k=>{k.isMesh&&(k.frustumCulled=!1)});let r=[];e.traverse(k=>{k.isBone&&r.push(k)});let a=k=>k.getWorldPosition(new S),s=k=>r.filter(I=>k.test(I.name)).sort((I,V)=>I.name.localeCompare(V.name,"en",{numeric:!0})),o=k=>r.find(I=>I.name===k),l=!!(o("L_Thigh")&&o("R_Thigh")),c=k=>k.map(o).filter(Boolean),h=l?c(["Waist","Spine01","Spine02"]):s(/Spine_\d+$/),u=l?c(["NeckTwist01","NeckTwist02","Head"]):s(/Head_\d+$/),d=s(/Tail_\d+$/),p=a(h[0]??r[0]),f=new S(0,1,0),v=new S(0,0,1),m=new S().crossVectors(f,v),g=new Map;for(let k of r){let I=k.name.match(/(\d+)_(Left|Right)_Limb_(\d+)$/);if(!I)continue;let V=I[1]+I[2];g.has(V)||g.set(V,[]),g.get(V).push(k)}let b=[...g.values()].map(k=>{k.sort((O,D)=>O.name.localeCompare(D.name,"en",{numeric:!0}));let I=a(k[0]),V=a(k.at(-1));return{chain:k,along:I.clone().sub(p).dot(v),side:Math.sign(V.clone().sub(p).dot(m))||1,length:Math.max(.01,I.y-V.y)}}),x=new Map;for(let k of b){let I=k.chain[0].name.match(/(\d+)_(?:Left|Right)_Limb/)[1];x.set(I,[...x.get(I)??[],k])}if(l)for(let[k,I]of[[!0,["Upperarm","Forearm","Hand"]],[!1,["Thigh","Calf","Foot"]]]){let V=["L_","R_"].map(O=>c(I.map(D=>O+D))).filter(O=>O.length>=2).map(O=>{let D=a(O[0]),Y=a(O.at(-1));return{chain:O,arm:k,along:k?1:0,side:1,length:Math.max(.01,k?D.distanceTo(Y):D.y-Y.y)}});x.set(k?"arms":"legs",V),b.push(...V)}let y=[...x.values()].sort((k,I)=>I.reduce((V,O)=>V+O.along,0)/I.length-k.reduce((V,O)=>V+O.along,0)/k.length);for(let[k,I]of y.entries()){let V=O=>a(O.chain.at(-1)).dot(m);I.sort((O,D)=>V(O)-V(D));for(let[O,D]of I.entries())D.front=k===0,D.side=I.length===2?O?1:-1:D.side}let _=b.flatMap(k=>k.chain);b.splice(0,b.length,...y.filter(k=>k.length===2&&k.every(I=>I.chain.length>=2)).flat());let M=e.userData.kind==="avian",T=[];if(M)for(let k of[...b]){let I=a(k.chain[0]),V=a(k.chain.at(-1));Math.abs(V.clone().sub(I).dot(m))>Math.abs(V.y-I.y)*.8&&(T.push(k),b.splice(b.indexOf(k),1))}for(let k of b)M&&(k.front=!1);if(!h.length||!(M?T.length||u.length:b.length&&u.length))return null;let C=new Set([...h,...u,...d,..._]),P=(k,I)=>{for(let V=k.parent;V&&V!==e;V=V.parent)if(I.test(V.name))return!0;return!1},B=r.filter(k=>!C.has(k)&&/bone_\d+$/.test(k.name)&&P(k,/Head_\d+$/)&&!P(k,/Limb_\d+$/)&&!k.children.some(I=>C.has(I))),j=[];if(e.userData.wings&&!M)for(let k of r){if(!/^bone_\d+$/.test(k.name)||!h.includes(k.parent))continue;let I=[];if(k.traverse(D=>{D!==k&&I.push(D)}),I.length<4||I.some(D=>C.has(D)))continue;let V=[k];for(;V.at(-1).children.length===1;)V.push(V.at(-1).children[0]);let O=V.at(-1).children.filter(D=>D.isBone).sort((D,Y)=>a(Y.children[0]??Y).z-a(D.children[0]??D).z);V.length<2||O.length<2||j.push({arm:V,fingers:O,side:Math.sign(a(V.at(-1)).dot(m))||1})}let H=j.length?Ht[i]:null,X=new S,G=j.length?b.map(k=>k.chain.at(-1)):[],Q=k=>e.worldToLocal(k.getWorldPosition(X)).y;e.updateWorldMatrix(!0,!0);let Z=G.map(Q),te=new Map(r.map(k=>[k,{q:k.quaternion.clone(),w:k.getWorldQuaternion(new Mt)}])),ne=new gt().setFromObject(e),ce=new Ue;ce.add(e);let de=e.userData.height/(ne.max.y-ne.min.y);ce.scale.setScalar(de);let $=ne.getCenter(new S);e.position.set(-$.x,-ne.min.y,-$.z);let ae=e.position.y,ue=new Ue,pe=new Ue;pe.add(ce),ue.add(pe);let{scale:me=1.05,pace:A=1,hover:R=0}=Pt[i],z=new Mt,F=new Mt,L=new Map,N=(k,I,V)=>{if(!k||!V)return;let{w:O}=te.get(k);z.setFromAxisAngle(I,V),k.quaternion.multiply(F.copy(O).invert()).multiply(z).multiply(O)},w=(k,I)=>{k&&(N(k,m,I),L.set(k,(L.get(k)??0)+I))},U=k=>{let I=0;for(let V=k.parent;V&&V!==e;V=V.parent)I+=L.get(V)??0;return I},W=[...i].reduce((k,I)=>k+I.charCodeAt(0),0);return{root:ue,scale:me,full:!0,bones:!0,nose:(ne.max.z-ne.min.z)*.5*de,about:{forward:v.toArray().map(k=>+k.toFixed(2)),legs:b.map(k=>(k.front?"F":"H")+(k.side<0?"L":"R")+k.chain.length+":"+k.length.toFixed(2)),spine:h.length,neck:u.length,tail:d.length,loose:B.length,size:+de.toFixed(3)},pose({t:k,action:I,progress:V=0,charged:O,recoil:D=0,look:Y=0,tilt:oe=0,style:le=null,hand:ge=1,power:Re=.4,facing:_e=1}){for(let[Fe,{q:tt}]of te)Fe.quaternion.copy(tt);L.clear();let ve=I==="attack"?Co[le]??Co.core:null,we=(Fe,tt=V)=>ve?.[Fe]?.(tt)??0,Ce=I==="attack"?Dr(V):0,Oe=I==="wake"?$i(V,.57,.45):0,ye=I==="enter"?Math.sin(Math.PI*V):0,Se=I==="fall"?V:0,rt=Se?Math.sin(Math.PI*Math.min(1,V*1.7)):0,yt=I==="hit"?ng(V)*(.75+.9*Re):D,Ot=I==="cheer"?Math.sin(Math.PI*V)**.6:0,en=Math.sin(k*2.7*A),Sn=Math.sin(k*.83+W),ri=we("shake")*Math.sin(V*190),q=we("run")+ye,Mi=I==="attack"?V*58:V*24*A,wi=I==="idle"?1:0,pt=H&&ye?Kd(H,V,_e):null,Fr=M?1:b.length<4?.15:1,Bs=(M?(R+Math.sin(k*2.1*A)*.035)*(1-Se):0)+Math.max(0,we("y"))+Math.min(0,we("y"))*Fr+Oe*.1-Se*.3-yt*.03*Fr+Ot*.04+q*Math.abs(Math.sin(Mi))*.03+en*.006,qo=M?0:(Math.max(0,-we("y"))+yt*.06)*Fr+Se*.25+wi*(.012+.008*en)*Fr+(pt?.fold??0)*.4;e.position.y=ae+Bs/de;let ar=we("bx")-Oe*.14-yt*.22-rt*.28-Ot*.34+q*Math.sin(Mi*2)*.07+ri*.012+(pt?.fold??0)*.8,Br=ge*we("by")+wi*Sn*.03+(pt?.turn??0)*.41;w(h[0],ar*.55),w(h[1]??h[0],ar*.45+en*.012),N(h[0],f,Br*.4),N(h[1]??h[0],f,Br*.6),N(h[0],v,ge*yt*.1+wi*Sn*.015);let Xo=we("hx")-Oe*.19-yt*.36+Se*.5-Ot*.2-ar*.45+en*.015-(pt?.head??0),Ko=ge*we("hy")+Y+ri*.05-ge*yt*.12+wi*Math.sin(k*1.41*A)*.05-(pt?.turn??0)*.34;for(let[Fe,tt]of u.entries()){let ft=1/u.length,At=we("hx",V-.02*Fe)-we("hx");w(tt,(Xo+At)*ft),N(tt,f,Ko*ft),Fe===u.length-1&&N(tt,v,oe+yt*.14)}for(let Fe of b){let{chain:tt,side:ft,front:At,length:ai}=Fe,si=ft<0==(ge===1),Jt=Mi+(At?0:Math.PI*.6)+(ft<0?0:Math.PI),jn=q*Math.sin(Jt)*.5,sr=q*Math.max(0,Math.cos(Jt))*.5,E=At?we(si?"fa":"fb"):0,K=At?0:we("hd"),ee=Fe.arm?E*1.5+jn*.8-Ce*(si?1.25:.3)-Ot*2.3+yt*.5+Se*.5:At?E*.8+jn-Ot*.9+yt*.2+Se*.3:K*.85-jn+yt*.1-Se*.25,ie=j.length&&At?Math.max(0,Math.sin(ar))*Math.max(0,Fe.along)*de*2.6:0,J=Fe.arm?0:Math.min(.92,(qo+ie)/(1.15*ai*de)),he=Math.acos(1-J)*.9+sr*(Fe.arm?.5:1)+Se*.7+(Fe.arm?Math.max(0,E)*1.1+Ot*.25-Ce*.3:At?Math.max(0,E)*.55+Ot*.5:Math.max(0,-K)*.5)+(wi&&Fe===b[W%Math.max(1,b.length)]?Math.max(0,Math.sin(k*.31+W)-.93)*5:0),xe=At?1:-1;w(tt[0],ee-U(tt[0])*.88+xe*he*.5),N(tt[0],v,-ft*(we("fs")*(At?.32:.08)+Oe*.12+Se*.3+yt*.1)),tt.length>2?(w(tt[1],-xe*he),w(tt[2],xe*he*.5-(At?E*.15:0))):tt[1]&&w(tt[1],-xe*he*.7)}for(let Fe of T){let{chain:tt,side:ft}=Fe,At=Math.min(tt.length,4),ai=6.4*A*(1+q*.6+Ot*.5),si=we("fa")*.5-Ce*.55+yt*.35;for(let Jt=0;Jt<At;Jt++){let jn=Jt===0?.5:.5/(At-1),sr=Math.sin(k*ai-Jt*.55)*(.42+q*.2+Ot*.25)*(1-Se);N(tt[Jt],v,ft*((sr+Ot*.5-Se*1.1-yt*.3)*jn)),N(tt[Jt],f,ft*si*jn)}}for(let{arm:Fe,fingers:tt,side:ft}of j){let At=Math.sin(k*1.7*A+ft*.3),ai=Math.max(0,Math.sin(k*.43+W+ft)-.9)*10*Math.sin(k*17),si=ie=>Math.max(0,we("fs",ie))+Math.max(0,-we("fa",ie))*.35,Jt=pt?.open??0,jn=I==="attack"?Dr(V):0,sr=I==="attack"?Dr(V-.05):0,E=At*.06+ai*.04+si(V)*.4-jn*.55+Oe*.4-yt*.2-Se*.8+Ot*(.3+.12*Math.sin(k*11))+Jt*.3+(pt?.rhythm??0)*.16+q*Math.sin(Mi)*.08,K=si(V)*.22-jn*.4+yt*.42+Se*.3-Oe*.1-Jt*.12+wi*Sn*.03,ee=Math.sin(k*1.7*A+ft*.3-.7)*.09+ai*.06+si(V-.04)*.32+sr*.3+Oe*.5-yt*.12-Se*.6+Ot*.3+Jt*.3;N(Fe[0],v,ft*E*.6),N(Fe[1],v,ft*E*.4),N(Fe[0],f,ft*K);for(let[ie,J]of tt.entries())N(J,v,ft*ee*(.75+.25*ie/(tt.length-1)))}for(let[Fe,tt]of d.entries()){let ft=V-.03*(Fe+1),At=(Fe+1)/d.length;N(tt,f,Math.sin(k*(3.2+Ot*9)*A-Fe*.62)*(.07+Ot*.22+wi*.03)+ge*we("ty",ft)*(.25+At*.3)-Br*.3+ri*.05+(pt?.rhythm??0)*.12*At),w(tt,we("tx",ft)*.35+yt*.14*At-Se*.2-ar*.25*(Fe===0?1:0)+en*.012)}for(let[Fe,tt]of B.entries()){let ft=Math.max(0,Math.sin(k*.9+Fe*2.3+W)-.96)*9;w(tt,yt*.45+Ce*.28-Ot*.2+ft*.25+Math.sin(k*2.1+Fe)*.02)}if(G.length&&!Se){e.updateWorldMatrix(!0,!0);let Fe=0;for(let[tt,ft]of G.entries())Fe=Math.max(Fe,Z[tt]-Q(ft)-Bs/de);e.position.y+=Fe}pe.rotation.z=Se*.76,t.value=.29+Oe*1.12+Ce*.35+Number(O)*.17+Ot*.25;for(let Fe of n.values())Fe.emissiveIntensity=.015+Oe*.15+Ce*.033+Number(O)*.026}}}function Rv(i,e,t,n,r,a,s,o){let l=t.position.y;return{root:i,threshold:e,scale:1.15,pose({t:c,action:h,progress:u,recoil:d}){let p=h==="attack"?Qd(u):0,f=h==="attack"?Dr(u):0,v=h==="wake"?$i(u,.55,.44):0,m=h==="enter"?Math.sin(Math.PI*u):0,g=h==="hit"?Math.sin(u*Math.PI):d,b=h==="fall"?u:0,x=Math.sin(c*2.7)*.011;o.value=.4+v*.84+f*.19,t.position.y=l+x+m*.033-p*.097+f*.034+v*.043-b*.19,t.rotation.set(p*.122-f*.185+g*.115,Math.sin(c*1.1)*.025,x*.4+g*.12-b*.67),n.rotation.set(p*.15-f*.12-v*.21,Math.sin(c*1.5)*.045,0);for(let y=0;y<2;y++){let _=m*Math.sin(u*27+y*Math.PI);r[y].rotation.set(-_*.2+p*.2-f*.39,0,(y?.07:-.07)*v),a[y].rotation.x=_*.16-p*.16+f*.28,s[y].rotation.x=_*.24-p*.21+f*.15}}}}function Cv(i,e,t,n,r,a,s,o){let l=t.position.y;return{root:i,threshold:e,scale:1.07,pose({t:c,action:h,progress:u,recoil:d,facing:p}){let f=h==="enter"?Math.sin(Math.PI*u):0,v=h==="enter"?$i(u,.31,.28):0,m=h==="enter"?$i(u,.71,.22):0,g=h==="attack"?Qd(u):0,b=h==="attack"?Dr(u):0,x=h==="wake"?$i(u,.56,.45):0,y=h==="hit"?Math.sin(u*Math.PI):d,_=h==="fall"?u:0,M=Math.sin(c*2.2)*.012;o.value=.42+x*.85+b*.17,t.position.y=l+f*Math.abs(Math.sin(u*13))*.092-m*.055-g*.054+b*.051+x*.12-_*.51,t.rotation.set(g*.08-b*.17-x*.19+y*.14-v*.14+m*.14,p*(g*.49-b*.58)+f*Math.cos(u*13)*.145,p*(g*.15-b*.11+y*.1)-_*.68),n.rotation.set(M*1.2-g*.077+b*.12-x*.13-v*.1,p*(b*.27-g*.22)+Math.sin(c*1.4)*.06,y*.095),s.rotation.set(Math.sin(c*3.2)*.049+v*.33+f*.12+b*.25+x*.18,Math.sin(c*2.1)*.052+p*g*.14-p*b*.17,Math.cos(c*2.3)*.035+b*.1);for(let[T,C]of a.entries()){let P=T?1:-1,B=f*Math.sin(u*13+T*Math.PI);C.rotation.set(B*.51+g*.12-b*(T?.2:-.17),-p*(g*.22-b*.21),x*P*.055),r[T].rotation.set(-v*.42-B*.39-g*.31+b*(T?-.23:-.58),P*(v*.34+b*.31),P*(v*.43+g*.19-x*.06))}}}}function Pv(i,e,t,n,r,a,s,o,l,c){let{profile:h,scale:u,pace:d,hover:p=0,limb:f=1}=Pt[i],v=r.position.y,m=n.getObjectByName("mantle"),g=Array.from({length:3},(T,C)=>n.getObjectByName("tail_"+C)).filter(Boolean),b=["roll","dive","slam"].includes(h),x=h==="sweep",y=["slam","roll","ram"].includes(h),_=[...l.values()],M=Ht[i];return{root:e,threshold:t,scale:u,pose({t:T,action:C,progress:P,facing:B,recoil:j=0,charged:H,look:X=0,tilt:G=0,style:Q=null,hand:Z=B,power:te=.4}){let ne=C==="attack"?Co[Q]??Co[h]??Co.core:null,ce=w=>ne?.[w]?.(P)??0,de=C==="attack"?Dr(P):0,$=C==="wake"?$i(P,.57,.45):0,ae=C==="enter"?Math.sin(Math.PI*P):0,ue=ae&&M?Kd(M,P,B):null,pe=C==="fall"?P:0,me=pe?Math.sin(Math.PI*Math.min(1,P*1.7)):0,A=C==="hit"?ng(P)*(.75+.9*te):j,R=C==="cheer"?Math.sin(Math.PI*P)**.6:0,z=Math.sin(T*2.7*d),F=ce("shake")*Math.sin(P*190),L=ce("run");c.value=.29+$*1.12+de*.35+Number(H)*.17+R*.25;let N=p?(p+z*.033)*(1-pe):Math.abs(Math.sin(P*22*d))*ae*.064;r.position.y=v+N+z*.011-(ue?.fold??0)*.62+ce("y")+$*.12-pe*.38-A*.03+L*Math.abs(Math.sin(P*58))*.035+F*.006,r.rotation.set(ce("bx")-$*.14-A*.24-me*.3-R*.2+(ue?.fold??0)*1.24+F*.012,Z*ce("by")+(ue?.turn??0)*.41+B*A*.12,B*(z*.022+de*(h==="roll"?.49:0))+pe*.76+(ue?.rhythm??0)*.12+Z*A*.1),a.rotation.set(ce("hx")-$*.19-A*.34+pe*.5-R*.28-(ue?.head??0),Math.sin(T*1.41*d)*.046*(ne?0:1)+Z*ce("hy")-B*A*.14-(ue?.turn??0)*.34+X+F*.05,A*.16+G);for(let w=0;w<2;w++){let U=w===0?-1:1,W=ue?ue.rhythm*U:Math.sin(P*24*d+w*Math.PI)*ae,k=Math.sin(T*5.7*d+U*.4)*(p?.14:.052)*(ne?.4:1),I=ue?.open??0,O=ce(w===0==(Z===1)?"fa":"fb"),D=L*Math.sin(P*58+w*Math.PI)*.5;if(b){let Y=I*(M?.motion==="roll"?-.59:.34+W*.74);s[w].rotation.set(O*.25-I*.17+pe*.2,U*(I*.3-O*.12),U*(k+Y+ce("fs")-O*.3+$*.46+A*.4+pe*.5+R*.8))}else{let Y=w===0==(B===1)?1:.4;s[w].rotation.set(-W*.54-I*.78*Y+O+D-$*.37+pe*.4-R*1.1+A*.25,U*(I*.26-O*.14),U*(I*.34+ce("fs")*.6+$*.4+A*.32+pe*.45+R*.3)),s[w].rotation.x*=f}o[w].rotation.set(W*.38+ce("hd")-D*.8-pe*.3+A*.12,0,U*(.04+$*.12+pe*.2))}m&&m.rotation.set(z*.055+ce("mn")+A*.25+(ue?.open??0)*.28,Z*ce("by")*-.5+(ue?.turn??0)*.61,$*.18);for(let[w,U]of g.entries())U.rotation.y=Math.sin(T*(3.24+R*9)*d-w*.61)*(.1+R*.2)+Z*ce("ty")*(.5+w*.25)+F*.1+(ue?.rhythm??0)*.36*(w+1)/3,U.rotation.x=z*.043+$*.14+ce("tx")+A*.2-pe*.3;for(let w of _)w.emissiveIntensity=.015+$*.15+de*.033+Number(H)*.026}}}var ga={side:.42,top:.2},Iv=.13,Lv=.72,Dv=1.2,Uv=.058,Nv={},ig=matchMedia("(prefers-reduced-motion: reduce)"),Nr,Ur,ma,ba,va,Lo=0,Wt=null;function kv(){va=document.createElement("canvas"),va.className="live-legend",va.setAttribute("aria-hidden","true"),Nr=new as({canvas:va,antialias:!0,alpha:!0,powerPreference:"low-power"}),Nr.outputColorSpace=Ze,Nr.toneMapping=cs,Nr.toneMappingExposure=1.02,Ur=new $r,Ur.add(new Er(15134719,3811870,1));let i=new Gn(16773336,2);i.position.set(1.6,3.2,4),Ur.add(i),ba=new Gn(16777215,2.2),ba.position.set(-2.5,2.2,-3),Ur.add(ba);let e=new gn(16777215,0,6);e.position.set(0,.15,1.2),Ur.add(e),ba.userData.under=e,ma=new Et(22,1,.1,60)}function rg(){if(!Wt)return;let i=Wt.host.getBoundingClientRect();if(!i.width)return;let e=i.width*(1+ga.side*2),t=i.height*(1+ga.top);Nr.setPixelRatio(Math.min(devicePixelRatio,2)),Nr.setSize(e,t,!1);let n=1+ga.top,r=n/2/Math.tan(vt.degToRad(ma.fov/2));ma.aspect=e/t,ma.position.set(0,n/2,r),ma.lookAt(0,n/2,0),ma.updateProjectionMatrix()}function ag(i){Lo=0;let e=Wt;if(!e||!e.host.isConnected)return Ec();if(e.host.offsetParent!==null||e.host.getClientRects().length){let t=i/1e3-e.start;e.look+=(e.aim.x-e.look)*.08,e.lean+=(e.aim.y-e.lean)*.08,!ig.matches&&t>e.next&&(e.flourish=t,e.next=t+9+Math.random()*5);let n=t-e.flourish,r=n>=0&&n<2.2;e.rig.pose({t,action:r?"wake":"idle",progress:r?n/2.2:0,charged:r,facing:1,recoil:0,look:e.look*.5,tilt:e.look*-.06}),e.turn.rotation.y=e.face+e.look*.34,e.turn.rotation.x=.07+e.lean*.09,Nr.render(Ur,ma)}(!ig.matches||!e.drawn)&&(Lo=requestAnimationFrame(ag)),e.drawn=!0}function Ec(){cancelAnimationFrame(Lo),Lo=0,Wt&&(Ur.remove(Wt.turn),Wt.host.classList.remove("is-alive"),Wt.host.removeEventListener("pointermove",Wt.move),Wt.host.removeEventListener("pointerleave",Wt.leave),Wt.host.removeEventListener("pointerdown",Wt.press),Wt.sizes.disconnect(),va.remove(),Wt=null)}async function Ac(i,e){if(Wt?.host===i&&Wt.id===e||(Ec(),!Pt[e]))return;let t=Ac.ticket=Symbol();try{await fs([e])}catch{return}if(Ac.ticket!==t||!i.isConnected)return;Nr||kv();let n=Io(e);n.threshold&&(n.threshold.constant=1e3),n.pose({t:0,action:"idle",progress:0,charged:!1,facing:1,recoil:0}),n.root.scale.setScalar(1),n.root.updateMatrixWorld(!0);let r=new gt().setFromObject(n.root).getSize(new S),a=Math.min(Lv/r.y,2/3*Dv/Math.max(r.x,.01));n.root.scale.setScalar(a);let s=new Ue;s.position.set(0,Iv,0),s.add(n.root),Ur.add(s);let o=new fe(Pt[e].hue??16763274);ba.color.copy(o).lerp(new fe(16777215),.25),ba.userData.under.color.copy(o),ba.userData.under.intensity=.7;let l=Wt={host:i,id:e,rig:n,turn:s,start:performance.now()/1e3,flourish:-9,next:7,face:Nv[e]??0,look:0,lean:0,aim:{x:0,y:0},drawn:!1};l.move=c=>{let h=i.getBoundingClientRect();l.aim.x=Math.max(-1,Math.min(1,((c.clientX-h.left)/h.width-.5)*2)),l.aim.y=Math.max(-1,Math.min(1,((c.clientY-h.top)/h.height-.5)*2)),i.style.setProperty("--tilt-x",l.aim.x.toFixed(3)),i.style.setProperty("--tilt-y",l.aim.y.toFixed(3))},l.leave=()=>{l.aim.x=l.aim.y=0,i.style.setProperty("--tilt-x",0),i.style.setProperty("--tilt-y",0)},l.press=()=>{l.flourish=performance.now()/1e3-l.start},i.addEventListener("pointermove",l.move),i.addEventListener("pointerleave",l.leave),i.addEventListener("pointerdown",l.press),va.style.cssText=`left:${-ga.side*100}%;right:${-ga.side*100}%;top:${-ga.top*100}%;bottom:0;clip-path:inset(0 0 ${(Uv/(1+ga.top)*100).toFixed(2)}% 0)`,i.append(va),l.sizes=new ResizeObserver(rg),l.sizes.observe(i),rg(),i.classList.add("is-alive"),Lo=requestAnimationFrame(ag)}function $d(){let i=document.querySelector("[data-live]");i?Ac(i,i.dataset.live):Wt&&!Wt.host.isConnected&&Ec()}new MutationObserver($d).observe(document.body,{childList:!0,subtree:!0});window.addEventListener("animyth:live-card",$d);$d();window.Animyth.liveCard={mount:Ac,clear:Ec,peek:()=>Wt};var Ov=`
  varying vec2 field;
  void main() {
    field = (uv - .5) * 2.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
  }
`,Fv=`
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
`,Bv=`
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
`,zv=`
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
`;function Gv(){let e=new Be,t=new Float32Array(210),n=new Float32Array(280);for(let r=0;r<70;r++){let a=r*.61803398875%1,s=(r+1)*.4718%1,o=(r+1)*.7236%1,l=r%4!==0,c=r%2===0,h=r%8<4?-1:1,u=c||!l?(a-.5)*2.68:h*(1.16+o*.2),d=!c||!l?(s-.5)*1.71:h*(.63+o*.16);n.set([u,d,s,o],r*4)}return e.setAttribute("position",new at(t,3)),e.setAttribute("ember",new at(n,4)),e}function sg(i){let e=new Bt(3.19,2.16).rotateX(-Math.PI/2),t=Gv(),n=new gn(16755256,0,3.8,2);i.add(n);let r=Array.from({length:3},(l,c)=>{let h={available:{value:new S(.08,.77,.79)},aimed:{value:new S(1,.41,.047)},focus:{value:0},shadowed:{value:0},wave:{value:1},drift:{value:0},pixelRatio:{value:Math.min(devicePixelRatio||1,1.35)}},u=new Ue,d=new je(e,new nt({uniforms:h,vertexShader:Ov,fragmentShader:Fv,transparent:!0,depthWrite:!1,blending:bn,toneMapped:!1})),p=new Rn(t,new nt({uniforms:h,vertexShader:Bv,fragmentShader:zv,transparent:!0,depthWrite:!1,blending:bn,toneMapped:!1}));return d.renderOrder=2,p.renderOrder=3,p.frustumCulled=!1,u.add(d,p),u.visible=p.visible=!1,i.add(u),{lane:c,holder:u,stars:p,uniforms:h,button:null,landedAt:-1/0,aimedAt:-1/0,wasAiming:!1}});function a(l){for(let c of r){let h=l.find(u=>u.dropLane===c.lane);c.button=h?.element.firstElementChild??null,c.holder.visible=!!h,h?c.holder.position.copy(h.point):(c.wasAiming=!1,c.uniforms.focus.value=0)}}function s(l,c,h){let u=null;for(let p of r){let{button:f,uniforms:v}=p;if(!f)continue;let m=h===p.lane;m&&!p.wasAiming&&(p.aimedAt=l),p.wasAiming=m;let g=f.getAttribute("aria-pressed")==="true",b=c?1:.24,x=m?1:g&&h===null?.86:0;v.focus.value+=(x-v.focus.value)*b;let y=h!==null&&!m&&!g;v.shadowed.value+=(Number(y)-v.shadowed.value)*b;let _=Math.max(p.landedAt,p.aimedAt);v.wave.value=c?1:Math.min(1,Math.max(0,(l-_)/.62)),v.drift.value=c?0:l,p.stars.visible=!c&&v.focus.value>.025,(!u||x>u.brightness)&&(u={position:p.holder.position,brightness:x})}u?.brightness&&(n.position.copy(u.position),n.position.y+=.44);let d=(u?.brightness??0)*6.2;n.intensity+=(d-n.intensity)*(c?1:.22)}function o(l,c){let h=r[l];return h?.button?(h.landedAt=c,h.holder.position):null}return{sync:a,update:s,land:o}}var og=`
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
`,Pn={skyLow:{value:new fe(.045,.079,.123)},skyTop:{value:new fe(.012,.036,.076)},mist:{value:new fe(1,1,1)},skyline:{value:null},gain:{value:1.07}};function lg(i,e){let t=new je(new oa(77,32,14),new nt({side:lc,depthWrite:!1,uniforms:{skyLow:Pn.skyLow,skyTop:Pn.skyTop},vertexShader:`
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
    `}));if(t.renderOrder=-10,i.add(t),!e)return;e.colorSpace=Ze,e.anisotropy=4,Pn.skyline.value=e;let n=new Fn(56,56,30,44,1,!0,Math.PI*.61,Math.PI*.78),r=new je(n,new nt({side:lc,transparent:!0,depthWrite:!1,uniforms:{skyline:Pn.skyline,gain:Pn.gain},vertexShader:`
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
    `}));r.position.y=-4.5,r.renderOrder=-9,i.add(r)}function Vv(i,e){let t=new Bt(1,1),n=[[-2.04,-1.44,.42,2.1,.69,.15],[-2.21,-.78,-3.96,2.6,.57,.17],[-2.29,-1.82,-5.43,2.9,.95,.2],[2.1,-1.61,-4.88,2.73,.86,.27],[2.2,-2.36,-3.71,2.52,1.02,.27],[2.03,-1.38,1.32,2.15,.84,.21],[6.61,-2.41,.4,2.62,1.03,.22],[6.49,-1.27,-1.96,1.75,.61,.16]];for(let[r,[a,s,o,l,c,h]]of n.entries()){let u=new je(t,new nt({transparent:!0,depthWrite:!1,uniforms:{time:e,breath:{value:h},tint:Pn.mist,showSize:{value:new re(l,c)},seed:{value:r*1.72}},vertexShader:`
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
        ${og}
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
      `}));u.position.set(a,s,o),u.frustumCulled=!1,u.renderOrder=-3,i.add(u)}}function cg(i){let e={value:0},t=new Bt(1,1),n=new Ue;i.add(n);let r=[{center:[-2.15,-2.57,.22],span:[2.68,16.3],depth:3.26,density:.43,count:10},{center:[2.23,-2.7,-.06],span:[2.81,15.8],depth:3.47,density:.54,count:11},{center:[6.64,-3.31,-.86],span:[4.14,16.2],depth:2.86,density:.38,count:8},{center:[-8.34,-3.35,-1.24],span:[3.92,16.2],depth:2.79,density:.32,count:7},{center:[-1.1,-3.82,-19.5],span:[34,21],depth:2.6,density:.24,count:7}];for(let[a,{center:s,span:o,depth:l,density:c,count:h}]of r.entries())for(let u=0;u<h;u++){let d=u/(h-1),p=new je(t,new nt({side:Cn,transparent:!0,depthWrite:!1,uniforms:{time:e,seed:{value:a*1.41+u*.183},glow:{value:d},strength:{value:c*.67/h},tint:Pn.mist},vertexShader:`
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
          ${og}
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
        `}));p.rotation.set(-Math.PI/2+Math.sin(u*2.7+a)*.105,0,Math.sin(u*2.2+a)*.044),p.position.set(s[0]+Math.sin(u*1.93+a)*.18,s[1]+(d-.5)*l,s[2]),p.scale.set(o[0]*(.93+d*.09),o[1],1),p.renderOrder=-4+u*.06,n.add(p)}return Vv(n,e),e}var gs=Gm(),Hv=new Ae().multiplyMatrices(gs.projectionMatrix,gs.matrixWorldInverse),Wv=new S(0,1,0);function ug(i,e,t){let n=new Ae().makeBasis(e,Wv,t).setPosition(i),r=new kn().setFromNormalAndCoplanarPoint(t,i);return{transform:n,point([a,s]){let l=new S(a/rn.width*2-1,1-s/rn.height*2,.4).unproject(gs).sub(gs.position).normalize(),c=new qi(gs.position,l).intersectPlane(r,new S).sub(i);return[c.dot(e),c.y]}}}function bs(i){return ug(new S(0,0,i),new S(1,0,0),new S(0,0,1))}function jv(i,e,t){let n=bs(t);return new S(...n.point([i,e]),0).applyMatrix4(n.transform)}function ms(i){return ug(new S(i,0,0),new S(0,0,1),new S(-1,0,0))}function qv(i,e){let t=i.clone();return t.onBeforeCompile=n=>{i.onBeforeCompile(n),n.uniforms.ruinSurface={value:e},n.uniforms.referenceView={value:Hv},n.uniforms.referenceEye={value:gs.position},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ruinSurface;
uniform mat4 referenceView;
uniform vec3 referenceEye;`).replace("#include <opaque_fragment>",`vec4 surveyed = referenceView*vec4(vStonePosition,1.0);
vec2 original = surveyed.xy/max(surveyed.w,.001)*.5+.5;
vec4 stoneInk = texture2D(ruinSurface,clamp(original,0.0,1.0));
float inside = step(0.0,original.x)*step(original.x,1.0)*step(0.0,original.y)*step(original.y,1.0);
float straightOn = 1.0-smoothstep(.22,4.2,distance(cameraPosition,referenceEye));
outgoingLight = mix(outgoingLight,stoneInk.rgb*1.04,stoneInk.a*inside*straightOn*.90);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"reference-masonry-v1",t}function Li(i,e,t,n,r,a=.024){let s=new Zn(n.map(c=>new re(...t.point(c)))),o=new Tr(s,{depth:r,bevelEnabled:a>0,bevelSize:a,bevelThickness:a*.63,bevelSegments:2});o.translate(0,0,-r),o.applyMatrix4(t.transform);let l=new je(o,e);return l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}var Xv=[[-2.77,1.48,[[-24,79],[13,71],[41,75],[52,96],[28,132],[-24,153]]],[-2.84,1.46,[[49,75],[80,67],[112,71],[119,87],[104,109],[63,117],[46,107]]],[-2.95,1.62,[[105,72],[143,68],[174,76],[188,92],[170,110],[121,114],[115,94]]],[-2.91,1.46,[[165,78],[210,88],[236,99],[232,123],[208,124],[181,110]]],[-2.92,1.42,[[226,92],[254,92],[275,109],[279,134],[250,132],[230,121]]],[-3.06,1.42,[[276,111],[300,116],[310,140],[313,185],[284,176],[271,146]]],[-3.18,1.72,[[302,134],[329,140],[338,161],[335,200],[307,204],[299,181]]],[-3.35,1.68,[[330,146],[360,153],[372,174],[377,219],[350,235],[332,205]]],[-3.42,1.4,[[369,179],[381,185],[387,213],[392,235],[382,251],[360,250],[364,219]]],[-2.61,1.6,[[-24,148],[25,130],[51,137],[57,174],[40,194],[-24,208]]],[-2.54,1.53,[[43,123],[75,113],[106,113],[119,129],[116,163],[81,170],[61,160]]],[-2.55,1.44,[[70,166],[110,156],[126,174],[122,211],[106,225],[75,226],[62,203]]],[-2.49,1.55,[[-24,209],[32,194],[61,207],[68,243],[41,272],[-24,273]]],[-2.46,1.56,[[52,233],[72,219],[113,221],[125,247],[113,281],[76,290],[48,275]]],[-2.47,1.45,[[-28,272],[35,258],[61,278],[53,314],[24,344],[-28,349]]],[-2.38,1.45,[[39,294],[71,285],[106,288],[113,313],[105,350],[65,376],[33,356]]],[-2.4,1.56,[[-29,352],[34,331],[57,346],[66,380],[41,402],[3,407],[-28,417]]],[-2.35,1.54,[[49,371],[75,350],[115,352],[135,374],[134,402],[111,418],[62,423]]],[-2.31,1.4,[[106,347],[150,335],[180,353],[176,376],[153,393],[115,386]]],[-2.67,1.25,[[141,103],[167,106],[189,125],[174,153],[158,178],[132,178],[127,140]]],[-2.67,1.25,[[137,172],[174,168],[181,191],[178,222],[161,243],[133,234],[125,209]]],[-2.65,1.25,[[137,229],[175,221],[182,254],[174,286],[160,308],[128,300],[124,262]]],[-2.62,1.2,[[134,285],[175,278],[185,300],[201,312],[174,338],[151,350],[125,328]]],[-2.79,1.36,[[272,163],[297,157],[312,185],[318,208],[293,222],[270,205]]],[-2.71,1.32,[[276,204],[302,199],[318,221],[319,246],[301,264],[273,252]]],[-2.68,1.23,[[273,247],[302,241],[318,258],[316,281],[305,297],[273,292],[259,272]]],[-2.66,1.2,[[273,284],[305,278],[321,296],[303,321],[267,331],[243,314],[253,292]]],[-1.33,1.19,[[-29,449],[22,419],[69,413],[91,439],[78,473],[35,490],[-29,481]]],[-.63,1.03,[[-24,512],[36,484],[82,485],[109,511],[91,532],[45,559],[-27,564]]],[.25,1.03,[[48,529],[79,513],[105,511],[145,528],[152,551],[132,573],[91,579],[59,562]]],[.91,1.11,[[106,572],[141,557],[167,568],[184,590],[165,607],[127,616],[102,600]]],[1.32,1.1,[[-25,579],[27,557],[68,568],[79,602],[53,633],[-27,637]]],[2.91,1.4,[[-31,610],[-8,575],[27,570],[60,579],[75,593],[92,633],[74,670],[34,700],[-30,709]]],[3.91,1.3,[[-11,699],[35,668],[82,650],[123,640],[166,642],[201,659],[214,680],[191,703],[140,718],[71,727],[21,719]]],[4.23,1.1,[[189,672],[216,651],[253,651],[281,660],[304,684],[303,707],[273,724],[223,721],[195,705]]]];function hg(i){return new Yi(i.map(([e,t])=>new S(e,t,0)))}function Do(i,e,t,n,r,a,s){let o=hg(n),l=hg(r);for(let c=0;c<a;c++){let h=c/a+.003,u=(c+1)/a-.003,d=(h+u)*.5,p=[o.getPoint(h),o.getPoint(d),o.getPoint(u)],f=[l.getPoint(u),l.getPoint(d),l.getPoint(h)];Li(i,e,t,[...p,...f].map(v=>[v.x,v.y]),s,.021)}}function Kv(i,e,t){let n=new Ue;i.add(n);for(let[c,h,u]of Xv){let d=u[0][1]<252?.44:.66;Li(n,e,bs(c),u,h*d,.036)}let r=bs(-2.51);Do(n,e,r,[[158,207],[158,177],[169,147],[192,129],[224,125],[250,135],[271,153],[283,182],[287,237]],[[177,207],[178,183],[188,161],[206,149],[225,147],[245,153],[257,170],[265,191],[269,237]],13,.89);let a=bs(-2.84);for(let[c,h]of[182,196,211,226,240,254].entries()){let u=[176,157,150,149,157,169][c];Li(n,t,a,[[h-3,u],[h+2,u-1],[h+2,231],[h-1,248-c*1.35],[h-5,229]],.077,.009)}for(let c of[177,200,224])Li(n,t,a,[[179,c],[258,c+1],[260,c+7],[177,c+8]],.098,.01);let s=[[[9,522,.27],[43,499,.13],[60,474,-.12],[77,448,-.57],[90,433,-.67],[108,413,-1.14],[112,395,-1.29]],[[74,453,-.53],[68,434,-.85],[68,418,-1.04],[76,409,-1.29]],[[58,477,-.04],[87,470,.02],[111,454,-.19],[132,426,-.68],[161,411,-1.02]],[[10,553,.68],[40,537,.61],[58,533,.56],[95,525,.43],[123,510,.28]]],o=new bt({color:3742480,emissive:16597774,emissiveIntensity:1.75,roughness:.83}),l=new wt({color:16756262,toneMapped:!1});for(let c of s){let h=new Yi(c.map(u=>jv(...u)));n.add(new je(new Bn(h,22,.031,5,!1),o)),n.add(new je(new Bn(h,22,.01,5,!1),l))}}var Yv=[{top:[[1380,177],[1404,170],[1413,182],[1411,190],[1380,200],[1375,192]],shaft:[[1381,198],[1407,187],[1404,234],[1397,259],[1380,265],[1378,247]],foot:[[1375,257],[1402,248],[1410,259],[1408,277],[1371,282],[1367,268]]},{top:[[1427,182],[1460,177],[1467,185],[1465,195],[1428,204],[1421,195]],shaft:[[1430,200],[1460,194],[1457,232],[1447,291],[1421,298],[1424,249]],foot:[[1416,286],[1451,282],[1463,292],[1457,311],[1418,317],[1409,303]]},{top:[[1495,180],[1541,170],[1553,179],[1550,192],[1517,201],[1489,198],[1487,188]],shaft:[[1496,194],[1537,191],[1531,247],[1525,280],[1514,320],[1484,335],[1481,311],[1489,254]],foot:[[1474,320],[1511,313],[1523,321],[1516,343],[1478,351],[1468,339]]},{top:[[1608,142],[1660,132],[1682,134],[1688,147],[1662,163],[1604,167],[1601,156]],shaft:[[1607,162],[1663,154],[1662,214],[1658,253],[1649,315],[1639,366],[1608,397],[1591,381],[1598,325],[1602,253]],foot:[[1580,371],[1633,362],[1648,371],[1649,393],[1634,411],[1591,416],[1576,402]]}];function Jv(i,e){let t=new Ue;i.add(t);let n=ms(6.76);for(let s of Yv)Li(t,e,ms(6.65),s.top,.63,.029),Li(t,e,ms(6.76),s.shaft,.57,.031),Li(t,e,ms(6.53),s.foot,.73,.027);Do(t,e,n,[[1372,186],[1377,165],[1387,147],[1402,139],[1420,139],[1435,147],[1446,161],[1455,187]],[[1386,188],[1390,170],[1400,157],[1411,153],[1423,153],[1435,163],[1441,173],[1444,190]],9,.44),Do(t,e,n,[[1422,195],[1426,165],[1441,137],[1457,121],[1476,116],[1491,124],[1504,144],[1517,182]],[[1438,196],[1442,173],[1451,153],[1464,140],[1476,136],[1488,145],[1499,163],[1504,188]],11,.54),Do(t,e,n,[[1482,198],[1487,158],[1504,114],[1530,78],[1553,63],[1577,58],[1600,66],[1621,90],[1635,151]],[[1507,197],[1515,170],[1537,136],[1556,115],[1577,103],[1595,105],[1606,115],[1616,129],[1621,153]],15,.64);let r=[[[1358,276],[1398,273],[1412,283],[1409,304],[1371,310],[1351,299]],[[1406,304],[1449,294],[1464,308],[1461,329],[1420,338],[1403,326]],[[1458,334],[1503,323],[1517,333],[1511,362],[1470,363],[1453,350]],[[1556,391],[1604,383],[1630,402],[1634,434],[1622,459],[1585,453],[1555,434]],[[1606,419],[1653,407],[1688,422],[1690,483],[1668,510],[1620,490],[1598,464]]];for(let s of r)Li(t,e,ms(6.47),s,.78,.041);let a=[[[1518,348],[1535,340],[1571,338],[1592,348],[1597,363],[1576,372],[1530,372],[1515,363]],[[1515,367],[1544,372],[1576,368],[1590,375],[1583,395],[1568,406],[1531,400],[1514,387]],[[1507,393],[1537,396],[1567,404],[1574,428],[1545,439],[1512,425],[1500,409]]];for(let s of a)Li(t,e,ms(6.04),s,.86,.036)}function Zv(i,e){let t=new Ue;i.add(t),Do(t,e,bs(3.61),[[536,688],[559,646],[594,606],[644,577],[706,556],[777,546],[845,548],[913,554],[973,575],[1020,603],[1064,651],[1080,685]],[[567,687],[588,650],[623,618],[662,600],[722,583],[784,574],[845,575],[907,578],[961,595],[1e3,620],[1034,660],[1041,686]],20,.82);let n=[[[542,548],[551,528],[608,508],[627,522],[624,556],[606,576],[548,580]],[[547,574],[610,566],[616,588],[605,615],[554,622],[543,602]],[[551,610],[605,603],[608,631],[596,657],[551,659],[544,639]],[[1032,535],[1052,512],[1103,513],[1121,532],[1124,556],[1111,579],[1050,572]],[[1047,566],[1109,572],[1124,593],[1109,620],[1068,623],[1048,605]],[[1066,613],[1119,615],[1128,646],[1112,667],[1070,663],[1059,644]]];for(let[r,a]of n.entries())Li(t,e,bs(3.48+r%3*.06),a,.92,.037)}function dg(i,e,t){let n=qv(e,t),r=new bt({color:3221278,metalness:.61,roughness:.72});Kv(i,n,r),Jv(i,n),Zv(i,n)}var Di=[{far:[-5.03,-5.14],near:[-4.62,3.74],width:3.52,elevation:.03,seats:[[2.03,3.13],[-3.94,-4.76]],offset:[[-.18,.39],[-.11,.12]]},{far:[-.43,-6.18],near:[-.11,3.3],width:4.24,elevation:.15,seats:[[.88,2.58],[-4.67,-5.61]],offset:[[-.35,-.07],[-.07,.21]]},{far:[4,-7.51],near:[4.76,2.31],width:3.44,elevation:-.14,seats:[[.52,1.66],[-4.96,-6.52]],offset:[[.29,-.25],[.12,.14]]}],se=(i,e,t)=>new S(i,e,t);function ya(i,e){let t=(e-i.far[1])/(i.near[1]-i.far[1]);return vt.lerp(i.far[0],i.near[0],t)}var xg=[15245924,9619944],rp=Di.map(i=>ya(i,0));function Cc(i,e,t){let n=Di[e],r=n.seats[i][t];return se(ya(n,r)+n.offset[i][t],n.elevation,r)}function yg(i,e){let t=Di[i],n=t.near[1]+e;return se(ya(t,n),t.elevation,n)}function _g(){let i=document.createElement("canvas");i.width=i.height=96;let e=i.getContext("2d"),t=e.createRadialGradient(48,48,2,48,48,48);return t.addColorStop(0,"#fff"),t.addColorStop(.24,"#ffffffcf"),t.addColorStop(.52,"#fff5"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,96,96),new mn(i)}function Mg(){let i=document.createElement("canvas");i.width=i.height=96;let e=i.getContext("2d"),t=e.createRadialGradient(48,48,6,48,48,48);return t.addColorStop(0,"#040507e9"),t.addColorStop(.42,"#03050999"),t.addColorStop(1,"#0000"),e.fillStyle=t,e.fillRect(0,0,96,96),new mn(i)}function $n(i,e,t=.08){let n=new Zn;for(let[a,[s,o]]of i.entries())a===0?n.moveTo(s,-o):n.lineTo(s,-o);n.closePath();let r=new Tr(n,{depth:e,steps:1,bevelEnabled:t>0,bevelSize:t,bevelThickness:t*.62,bevelSegments:2});return r.rotateX(-Math.PI/2),r}function xs(i,e,t=8,n=Math.PI/t){return Array.from({length:t},(r,a)=>{let s=a*Math.PI*2/t+n;return[Math.cos(s)*i,Math.sin(s)*e]})}function qe(i,e,t,n,r,a,s=!0){let o=new je(t,e);return o.position.set(n,r,a),o.castShadow=s,o.receiveShadow=!0,i.add(o),o}function It(i,e,t,n){let r=new ta(new yr({map:i,color:e,transparent:!0,opacity:n,depthWrite:!1,blending:bn,toneMapped:!1}));return r.scale.setScalar(t),r}function it(i,e=0){let t=Math.sin(i*19.312+e*392.56)*7331.8293;return t-Math.floor(t)}async function wg(){let i=new pa().setMeshoptDecoder(Ro),e=i.loadAsync("assets/askekammeret-rampart-tripo.glb?v=4").then(l=>Lr(l.scene),()=>null),[t,n,r,a,s,o]=await Promise.all([i.loadAsync("assets/askebroen-tripo.glb?v=4"),i.loadAsync("assets/askekammeret-gate-tripo.glb?v=4"),i.loadAsync("assets/world-tripo.glb?v=2"),new vi().loadAsync("assets/askekammeret-skyline.webp").catch(()=>null),new vi().loadAsync("assets/askekammeret-basalt.webp"),new vi().loadAsync("assets/askekammeret-murvaerk.webp")]);for(let l of[t,n,r])l&&Lr(l.scene);return{bridge:t.scene,gate:n.scene,world:r.scene,rampart:e,skyline:a,stoneDetail:s,masonry:o}}function Sg(i,e,t){return i.onBeforeCompile=n=>{n.uniforms.stoneDetail={value:e},t&&(n.uniforms.ruinAtlas={value:t},Object.assign(n.uniforms,i.userData.growth)),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vStonePosition;
varying vec3 vStoneNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 localStone = vec4(position,1.0);
vec3 localNormal = objectNormal;
#ifdef USE_INSTANCING
localStone = instanceMatrix*localStone;
localNormal = mat3(instanceMatrix)*localNormal;
#endif
vStonePosition = (modelMatrix*localStone).xyz;
vStoneNormal = normalize(mat3(transpose(inverse(modelMatrix)))*localNormal);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
normal = chipNormal(-vViewPosition,normal,relief*${t?".056":".048"});`)},i.customProgramCacheKey=()=>t?"ruin-world-stone":"ruin-tripo-stone",i}function Qv(i,e){let t=new bt({color:11641750,roughness:.89,metalness:.035,side:Cn});return t.userData.growth={growthAtlas:{value:i},growth:{value:0}},Sg(t,e,i)}function Tg(i,e,t=se(0,0,0)){let n=new Ue;n.add(i);let r=new gt().setFromObject(n),a=r.getSize(se(0,0,0)),s=r.getCenter(se(0,0,0));return n.scale.set(e.x/a.x,e.y/a.y,e.z/a.z),n.position.set(-s.x*n.scale.x,-r.min.y*n.scale.y,-s.z*n.scale.z).add(t),n.updateMatrixWorld(!0),n}var pg=-4.55;function tp(i,e,t){i.traverse(n=>{n.isMesh&&(n.material=n.material.clone(),n.material.color.multiply(new fe(e)),n.material.roughnessMap=null,n.material.metalnessMap=null,n.material.roughness=.92,n.material.metalness=.02,n.material.map&&(n.material.map.anisotropy=8),n.material.normalMap&&n.material.normalScale.set(.91,.91),t&&Sg(n.material,t),n.receiveShadow=!0,n.castShadow=!0)})}function fg(i,e,t,n=(r,a)=>tp(r,[14400655,13156012,11387862][a],t)){let r=new Ue;r.add(e);let a=new gt().setFromObject(e).getSize(new S);a.x>a.z&&(e.rotation.y+=Math.PI/2);let s=new ua(se(0,5,0),se(0,-1,0),0,7),o=18,l=[];return{profiles:Di.map((h,u)=>{let{far:d,near:p,width:f,elevation:v}=h,m=p[0]-d[0],g=p[1]-d[1],b=r.clone(!0);b.rotation.y=u===1?0:Math.PI,n(b,u);let x=new Ue;x.userData.live=!0,x.add(Tg(b,se(f,3.98,Math.hypot(m,g)),se(0,-3.93,0))),x.position.set((p[0]+d[0])*.5,0,(p[1]+d[1])*.5),x.rotation.y=Math.atan2(m,g);function y(M){let T=ya(h,M),C=[-.52,0,.52].map(P=>(s.ray.origin.set(T+P,5,M),s.intersectObject(x,!0)[0]?.point.y)).filter(Number.isFinite).sort((P,B)=>P-B);return C[Math.floor(C.length/2)]??-.21}x.updateMatrixWorld(!0),x.position.y+=v-y((d[1]+p[1])*.5),x.updateMatrixWorld(!0);let _=Array.from({length:o+1},(M,T)=>{let C=vt.lerp(d[1]+.17,p[1]-.17,T/o);return vt.clamp(y(C),v-.24,v+.2)});return i.add(x),l.push(x),_}),foundations:l}}function $v(i,e,t){let n=i[0].length-1;{let r=0;for(let c=1;c<Di.length;c++)Math.abs(ya(Di[c],t)-e)<Math.abs(ya(Di[r],t)-e)&&(r=c);let{near:a,far:s}=Di[r],o=n*vt.clamp((t-s[1]-.17)/(a[1]-s[1]-.34),0,1),l=Math.floor(o);return vt.lerp(i[r][l],i[r][Math.min(n,l+1)],o-l)}}function vs(i,e=1,t=!0){return i.traverse(n=>{n.isMesh&&(n.castShadow=t,n.receiveShadow=!0,n.material.roughness=Math.max(n.material.roughness,.82),n.material.metalness=0,n.material.color.multiplyScalar(e),n.material.map&&(n.material.map.anisotropy=8))}),i}var xa=(i,e)=>`assets/places/${i}-${e}.glb?v=2`,np={grove:{bridge:xa("grove","bridge"),gate:xa("grove","gate"),lantern:xa("grove","lantern"),tall:xa("grove","tree"),small:xa("grove","mushrooms"),mid:xa("grove","roots"),ground:"assets/places/grove-ground.webp?v=1"},...Object.fromEntries(["bastion","lumen","veil","tide"].map(i=>[i,{...Object.fromEntries(["bridge","gate","lantern","tall","mid","small"].map(e=>[e,xa(i,e)])),ground:`assets/places/${i}-ground.webp?v=1`}]))},mg={grove:{glow:10479792,big:[1,1,1]},bastion:{glow:10474751,big:[1.05,1.7,1.15],bridge:.56},lumen:{glow:16765562,big:[.95,1.6,1.1],bridge:.5},veil:{glow:14263039,big:[.9,1.7,1.15],bridge:.8},tide:{glow:8384740,big:[.9,1.8,1.3],bridge:.56}},Rc=new Map;function ex(i){if(!np[i])return null;if(!Rc.has(i)){let e=new pa().setMeshoptDecoder(Ro);Rc.set(i,Promise.all(Object.entries(np[i]).map(async([t,n])=>[t,await(n.includes(".glb")?e.loadAsync(n).then(r=>Lr(r.scene)):new vi().loadAsync(n)).catch(()=>null)])).then(Object.fromEntries,()=>(Rc.delete(i),null)))}return Rc.get(i)}function Uo(i,e,t,n,r=0){let a=new Ue,s=new gt().setFromObject(e),o=s.getSize(se(0,0,0)),l=s.getCenter(se(0,0,0)),c=t/o.y;return e.position.set(-l.x,-s.min.y,-l.z),a.add(e),a.scale.setScalar(c),a.position.copy(n),a.rotation.y=r,i.add(a),a}var Ag={value:new fe(1,1,1)};function gg(i){return new nt({transparent:i,depthWrite:!i,side:Cn,fog:!0,uniforms:{...Pi.clone(be.fog),time:{value:0},tint:Ag},vertexShader:`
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
        ${i?`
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
    `})}function tx(i,e,t){let n=new Zn;n.moveTo(-.71,0),n.lineTo(-.71,1.52),n.quadraticCurveTo(-.71,2.14,0,2.65),n.quadraticCurveTo(.71,2.14,.71,1.52),n.lineTo(.71,0),n.closePath();let r=new nt({side:Cn,uniforms:{deep:{value:new fe(.004,.105,.32)},bright:{value:new fe(.025,.31,.9)}},vertexShader:`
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
    `});qe(i,r,new sa(n,28),t.x,.27,t.z+.47,!1).scale.set(.69,.46,1);let s=It(e,2461439,4.4,.51);s.scale.y=3.1,s.position.set(t.x,1.02,t.z+.58),i.add(s);let o=new gn(3647231,75,11,1.8);return o.position.set(t.x,.92,t.z+1.49),i.add(o),{veil:s,light:o,aperture:r}}var ip={ember:{warm:["#361713","#78321c","#291211"],cold:["#173148","#304754","#152c43"],trim:"#b59159",mark:"#d7aa69",heart:["#672b1c","#304754"]},grove:{warm:["#12301a","#2f6a34","#0e2414"],cold:["#1c3324","#3f6048","#142a1c"],trim:"#c9b46a",mark:"#e4dd8a",heart:["#2f6a34","#3f6048"],leaf:!0},bastion:{warm:["#13264a","#2a4f93","#0e1c38"],cold:["#1a2c4c","#3a5a8c","#12203a"],trim:"#c8d2de",mark:"#e6eef8",heart:["#2a4f93","#3a5a8c"]},lumen:{warm:["#5a3d0c","#c08a1e","#3f2a08"],cold:["#4c3a18","#a8873a","#33260e"],trim:"#fff0c0",mark:"#fff6d6",heart:["#c08a1e","#a8873a"]},veil:{warm:["#2a1248","#6a2fa8","#1c0c33"],cold:["#24163f","#55388c","#170e2b"],trim:"#d8c4f0",mark:"#f0d8ff",heart:["#6a2fa8","#55388c"]},tide:{warm:["#0c3a40","#1c8c8c","#082a2e"],cold:["#103840","#2a7c84","#0a282e"],trim:"#f0d8b0",mark:"#d8fff6",heart:["#1c8c8c","#2a7c84"]}};function bg(i,e){let t=ip[i]??ip.ember,n=e?t.cold:t.warm,r=document.createElement("canvas");r.width=128,r.height=192;let a=r.getContext("2d"),s=a.createLinearGradient(0,0,128,20);if(n.forEach((l,c)=>s.addColorStop(c*.5,l)),a.fillStyle=s,a.fillRect(0,0,128,192),a.strokeStyle=t.trim,a.lineWidth=3,a.strokeRect(9,8,110,175),a.fillStyle=t.mark,a.beginPath(),t.leaf){a.moveTo(64,44),a.bezierCurveTo(104,72,100,122,64,150),a.bezierCurveTo(28,122,24,72,64,44),a.fill(),a.strokeStyle=t.heart[e?1:0],a.lineWidth=4,a.lineCap="round",a.beginPath(),a.moveTo(64,58),a.lineTo(64,160);for(let[l,c]of[[82,17],[102,21],[122,16]])a.moveTo(64,l+9),a.lineTo(64-c,l-5),a.moveTo(64,l+9),a.lineTo(64+c,l-5);a.stroke()}else a.moveTo(64,51),a.bezierCurveTo(93,92,95,118,64,142),a.bezierCurveTo(34,116,32,93,64,51),a.fill(),a.fillStyle=t.heart[e?1:0],a.beginPath(),a.moveTo(65,75),a.quadraticCurveTo(85,106,64,128),a.quadraticCurveTo(50,103,65,75),a.fill();let o=new mn(r);return o.colorSpace=Ze,o}function ep(i,e,t,n,r,a=!1){let s={ember:bg("ember",r)},o=s.ember,l=a?.66:.83,c=a?1.36:1.48,h=new Bt(l,c,10,16),u=new bt({map:o,roughness:1,side:Cn}),d=qe(i,u,h,e,t,n,!1);d.userData.live=!0,d.rotation.set(0,r?-.24:.24,a?-.18:0);let p=new bt({color:6836799,metalness:.43,roughness:.74}),f=new Ue;i.add(f),f.position.copy(d.position),f.rotation.copy(d.rotation);let v=qe(f,p,new Fn(.036,.036,l+.25,7),0,c*.52,0);v.rotation.z=Math.PI/2;let m=(r?1:-1)*(l*.5+.1);a||qe(f,p,new Fn(.041,.077,t+.79,7),m,(.76-t)*.5,-.05),qe(f,p,new oa(.068,8,6),m,c*.52,-.05);let g=h.attributes.position,b=x=>{for(let y=0;y<g.count;y++){let _=.5-g.getY(y)/c,M=Math.sin(x*2.3+g.getX(y)*3.1+_*2.8);g.setZ(y,_*.14*M)}g.needsUpdate=!0,h.computeVertexNormals()};return b.dye=x=>{let y=ip[x]?x:"ember";u.map=s[y]??=bg(y,r)},b}var nx=new Bt(.89,1.075);function ix(i,e,t,n,r,a){let s={value:r},o=new nt({transparent:!0,depthWrite:!1,uniforms:{phase:s,size:{value:a}},vertexShader:`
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
    `}),l=qe(i,o,nx,e,t+.52*a,n,!1);return l.receiveShadow=!1,l.frustumCulled=!1,s}function No(i,e,t,n,r=0){let a=new Ue;return a.add(Tg(e,t)),a.position.copy(n),a.rotation.y=r,i.add(a),a}function rx(i,e,t){let n=$n([[-.59,-.41],[.36,-.45],[.56,-.3],[.53,.39],[.19,.47],[-.51,.43]],.13,.027),r=new bi(n,e,76),a=new ot,s=0;for(let l=0;l<76;l++){let c=Math.floor(l/14),h=(l%14-6.5)*.995+c%2*.34,u=-5.15-c*.72+(it(l,7)-.5)*.15,d=h<-2.45?0:h>2?2:1;u>Di[d].far[1]-.31||(a.position.set(h,-.239+it(l,6)*.035,u),a.rotation.set((it(l,8)-.5)*.05,it(l,9)*.26-.13,(it(l,10)-.5)*.058),a.scale.set(.73+it(l,11)*.36,.71+it(l,12)*.36,.7+it(l,13)*.38),a.updateMatrix(),r.setMatrixAt(s++,a.matrix))}r.count=s,r.castShadow=!0,r.receiveShadow=!0,i.add(r);let o=$n([[-1.42,-.22],[1.37,-.23],[1.32,.29],[-1.34,.26]],.16,.045);for(let l=0;l<4;l++)qe(i,e,o,t-.17,-.27+l*.055,-6.46-l*.34)}function ax(i,e,t,n,r,a){for(let o=0;o<15;o++){let l=o*Math.PI/15+.011,c=(o+1)*Math.PI/15-.011,h=1.18+it(o,23)*.035,u=new Zn;u.moveTo(n*Math.cos(l),r+t*Math.sin(l)),u.lineTo(n*h*Math.cos(l),r+t*h*Math.sin(l)),u.lineTo(n*h*Math.cos(c),r+t*h*Math.sin(c)),u.lineTo(n*Math.cos(c),r+t*Math.sin(c)),u.closePath();let d=new Tr(u,{depth:a,bevelEnabled:!0,bevelSize:.038,bevelThickness:.033,bevelSegments:2});qe(i,e,d,0,0,0)}}function sx(i,e){let t=new Ue;t.position.set(1.95,-.16,-4.04),ax(t,e,.7,.72,-1.36,.36),i.add(t)}function ox(i,e,t){let r=new aa(1,0),a=new bi(r,e,108),s=new bi(r,new bt({roughness:.98}),108),o=[6517051,5463858,9533242].map(d=>new fe(d)),l=new ot,c=new ua(se(0,5,0),se(0,-1,0),0,7),h=0,u=0;for(let[d,p]of Di.entries())for(let f of[-1,1])for(let v=0;v<18;v++){let m=v+d*37+f*5,g=it(m,34),b=vt.lerp(p.far[1]+.3,p.near[1]-.26,g),x=ya(p,b)+f*(p.width*.45+it(m,18)*.14);c.ray.origin.set(x,5,b);let y=c.intersectObject(t[d],!0)[0];if(!y||y.point.y<p.elevation-.15)continue;let _=.046+it(m,12)*.095;l.position.copy(y.point),l.position.y+=_*.15,l.scale.set(_*(.8+it(m,5)*1.5),_*.69,_*(1+it(m,9))),l.rotation.set(it(m,14)*3.1,it(m,15)*6.26,it(m,19)*3.8),l.updateMatrix(),a.setMatrixAt(h++,l.matrix),it(m,31)<.47&&(l.position.y+=_*.44,l.scale.set(_*1.41,_*.36,_*1.55),l.updateMatrix(),s.setMatrixAt(u,l.matrix),s.setColorAt(u++,o[Math.floor(it(m,16)*o.length)]))}a.count=h,s.count=u,a.receiveShadow=!0,a.castShadow=!0,s.receiveShadow=!0,i.add(a,s)}function lx(i){let e=new bt({color:4797480,roughness:.72,metalness:.64}),t=new la(.075,.018,7,12),n=new ot,r=new Mt,a=se(1,0,0),s=[[se(-9.24,1.97,-2.21),se(-10.19,.81,-2.15),se(-10.15,-.05,-1.11)],[se(-8.02,1.67,-2.23),se(-7.29,1.3,-1.5),se(-6.57,1.14,-1.06),se(-5.89,.9,-.8)]];for(let o of s){let l=new Yi(o),c=Math.ceil(l.getLength()/.088),h=new bi(t,e,c);for(let u=0;u<c;u++){let d=u/(c-1);n.position.copy(l.getPointAt(d)),n.quaternion.setFromUnitVectors(a,l.getTangentAt(d)),r.setFromAxisAngle(a,u%2?1.28:.23),n.quaternion.multiply(r),n.scale.set(1.18,.81,1),n.updateMatrix(),h.setMatrixAt(u,n.matrix)}h.castShadow=!0,i.add(h)}}function cx(i,e,t,n,r,a){qe(i,e,new Fn(.123,.15,.09,6),n,r+.055,a),qe(i,t,new Fn(.103,.118,.275,5),n,r+.228,a,!1);let s=new Fn(.017,.015,.313,5);for(let o=0;o<5;o++){let l=o*Math.PI*2/5;qe(i,e,s,n+Math.sin(l)*.118,r+.225,a+Math.cos(l)*.118)}qe(i,e,new Sr(.184,.19,5),n,r+.423,a),qe(i,e,new la(.044,.014,6,9),n,r+.543,a)}function hx(i,e,t){let n=[],r=new wt({color:16751143,toneMapped:!1}),a=new bt({color:4205090,emissive:16726304,emissiveIntensity:1.55,roughness:.72}),s=$n([[-1,-.38],[-.59,-.76],[.71,-.68],[.98,-.25],[.64,.63],[-.55,.6]],.18,.081);for(let[l,[c,h]]of[[4.7,-.49],[3.36,-.56],[2.12,-.7],[.85,-.76]].entries()){let u=-6.42-l*.06;qe(i,t,s,u,h-.22,c).rotation.y=.26+l*.17;let d=new Yi([se(u-.56,h,c+.48),se(u-.24,h+.006,c+.22),se(u-.35,h+.009,c),se(u-.11,h+.014,c-.22),se(u-.2,h+.009,c-.43)]);qe(i,a,new Bn(d,10,.031,5,!1),0,0,0,!1),qe(i,r,new Bn(d,10,.012,4,!1),0,0,0,!1);let p=It(e,16738338,1.1,.29);p.scale.y=.46,p.position.copy(d.getPoint(.55)),i.add(p),n.push(p)}let o=new gn(16739869,40,6.6,1.83);return o.position.set(-6.07,-.49,2.4),i.add(o),{hot:r,crust:a,streaks:n,bounce:o}}function vg(i){try{if(new URLSearchParams(location.search).get("bake")==="0")return 0}catch{}i.updateMatrixWorld(!0);let e=new Map;i.traverse(n=>{if(!n.isMesh||n.isSkinnedMesh||n.isInstancedMesh||n.isBatchedMesh)return;let r=n.material,a=n.geometry;if(Array.isArray(r)||!r.isMeshStandardMaterial||r.transparent||r.alphaTest>0||!a?.attributes.position||!a.attributes.normal||a.morphAttributes.position||a.attributes.color||(a.index?a.index.count:a.attributes.position.count)>3e4||n.children.length||n.renderOrder||n.onBeforeRender!==ot.prototype.onBeforeRender)return;for(let l=n;l;l=l.parent)if(l.userData.live||!l.visible)return;let s=!!a.attributes.uv,o=[r.uuid,n.castShadow,n.receiveShadow,s,n.layers.mask].join("|");e.has(o)||e.set(o,{material:r,cast:n.castShadow,receive:n.receiveShadow,uv:s,parts:[]}),e.get(o).parts.push(n)});let t=0;for(let n of e.values()){if(n.parts.length<2)continue;let r=n.parts.map(o=>{let l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone(),c=new Be;if(c.setAttribute("position",l.attributes.position),c.setAttribute("normal",l.attributes.normal),n.uv&&c.setAttribute("uv",l.attributes.uv),c.applyMatrix4(o.matrixWorld),o.matrixWorld.determinant()<0)for(let h of Object.values(c.attributes)){let{array:u,itemSize:d}=h;for(let p=0;p<u.length;p+=d*3)for(let f=0;f<d;f++){let v=p+d+f,m=p+d*2+f,g=u[v];u[v]=u[m],u[m]=g}}return c}),a=Hm(r,!1);if(!a)continue;let s=new je(a,n.material);s.name="welded",s.castShadow=n.cast,s.receiveShadow=n.receive,s.layers.mask=n.parts[0].layers.mask,s.matrixAutoUpdate=!1,i.add(s);for(let o of n.parts)o.removeFromParent();for(let o of r)o.dispose();t+=n.parts.length-1}return t}var ys={ember:{id:"ember",name:"The Ash Chamber",horizon:"assets/askekammeret-skyline.webp",gain:1.07,back:1716814,fog:[4218490,.023],sky:[726047,198931],mist:16777215,water:16777215,ambient:[12111343,9200455,1.51],sun:[16766372,3.45],rim:[8567551,2.05],gate:[3647231,72530,413670],seam:[16751143,16726304],motes:[16172172,1,.075]},grove:{id:"grove",name:"The Rootway",horizon:"assets/skyline-grove.webp?v=1",gain:.92,back:1388575,fog:[4677711,.021],sky:[860182,266507],mist:12185780,water:10479266,ambient:[14083784,8020536,1.5],sun:[16769952,3.5],rim:[10479754,2],gate:[5234826,210970,2086492],seam:[14221178,5824570],motes:[14221210,.45,.09],lamp:15335306},bastion:{id:"bastion",name:"The High Wall",horizon:"assets/skyline-bastion.webp?v=1",gain:.62,back:2767436,fog:[7308440,.024],sky:[1779766,659997],mist:15134975,water:14214902,ambient:[14083832,7106424,1.55],sun:[15922687,3.3],rim:[12575743,2.3],gate:[9425151,666706,6272255],seam:[14086399,4892927],motes:[16777215,-1.6,.07],lamp:11065599},lumen:{id:"lumen",name:"The Sun Stair",horizon:"assets/skyline-lumen.webp?v=1",gain:.6,back:1909064,fog:[7038064,.021],sky:[1710908,526882],mist:16771512,water:15264968,ambient:[16773320,8219464,1.55],sun:[16770982,3.7],rim:[16774082,2.1],gate:[16767082,4860932,16758842],seam:[16774064,16761402],motes:[16774857,.7,.085],lamp:16767096},veil:{id:"veil",name:"The Moon Court",horizon:"assets/skyline-veil.webp?v=1",gain:.85,back:1906486,fog:[5194360,.025],sky:[1380393,459796],mist:14271743,water:13215999,ambient:[13352178,6046048,1.5],sun:[15390463,3.15],rim:[16751317,2.2],gate:[11561727,2229838,10108144],seam:[15774975,10501375],motes:[16751317,.3,.085],lamp:14199039},tide:{id:"tide",name:"The Reef Gate",horizon:"assets/skyline-tide.webp?v=1",gain:.9,back:997698,fog:[3635072,.023],sky:[666161,201498],mist:11859182,water:10482406,ambient:[12121324,5598818,1.52],sun:[16773330,3.4],rim:[10479336,2.1],gate:[3135708,80448,1365724],seam:[11927540,2082752],motes:[13172726,-.9,.07],lamp:9433830}};function Eg(i,e,t){i.background=new fe(1716814),i.fog=new Wl(4218490,.023),lg(i,t.skyline);let n=cg(i),r={ember:t.skyline},a=new vi().load("assets/battle-terrain.webp");a.colorSpace=Ze,a.wrapS=a.wrapT=gi,a.anisotropy=6;let s=t.stoneDetail;s.colorSpace=Ze,s.wrapS=s.wrapT=gi,s.anisotropy=8;let o=Qv(a,s),{profiles:l,foundations:c}=fg(i,t.bridge,s),h=l,u=(O,D)=>$v(h,O,D),d=[...c],p=new Ue;p.userData.live=!0,i.add(p),d.push(p),t.world.traverse(O=>{O.isMesh&&(O.material=o,O.receiveShadow=!0)});let f=[[se(21,8,12),se(-17,-5.85,-23),.27],[se(21,7.92,12),se(16,-5.65,-25),-.38],[se(35,9.5,17),se(-8,-8,-38),.39]],v=new Ue;i.add(v);for(let[O,D,Y]of f)No(v,t.world.clone(!0),O,D,Y);tp(t.gate,11123405,s),t.gate.rotation.y=-Math.PI/2;let m=se(3.64,-.19,-8.74),g=No(i,t.gate,se(7.46,5.08,3.79),m);g.userData.live=!0,d.push(g),t.masonry.colorSpace=Ze,dg(v,o,t.masonry),t.rampart?.then(O=>{if(!O)return;let D=new gt().setFromObject(O).getSize(new S);D.z>D.x&&(O.rotation.y=-Math.PI/2),tp(O,11577755,s),No(v,O.clone(!0),se(12.1,5.6,3.4),se(-5.4,-3.3,-22.2),-.24),No(v,O.clone(!0),se(10.9,5.1,3.7),se(15.1,-2.22,-14.5),.76),No(v,O,se(15.1,6.45,3.8),se(-19.1,-3.69,-28.1),.34)});let b=tx(i,e,m),x=b.veil,y=[[-8,-2.14],[7.81,-2.14],[8.65,-.31],[7.51,2.18],[-7.35,2.1],[-8.23,.54]];for(let[O,D,Y]of[[-8.35,-1.23,1.47],[6.06,-2.08,.88]]){let oe=qe(i,o,$n(y,1,.12),0,D,O);oe.scale.z=Y}rx(i,o,m.x),sx(v,o),ox(i,o,c),lx(v);for(let O of[-1,1]){let D=$n(xs(.49,.31,7),.23,.1);for(let Y=0;Y<11;Y++){let oe=O*(4.78+it(Y,6+O)*2.66),le=Y<6?-6.32-it(Y,3)*2.85:-9.9-it(Y,9)*2.35,ge=qe(i,o,D,oe,-.06,le);ge.rotation.y=it(Y,7)*6,ge.scale.setScalar(.52+it(Y,11)*.72)}}for(let[O,D]of[-7.8,7.8].entries())for(let Y=0;Y<13;Y++){let oe=Y*1.24-8,le=1.3+it(Y,6+O)*2.1,ge=Y+O*23,Re=$n(xs(le,.8+it(ge,2)*.62,6),2.1+it(ge,4)*2.6,.21),_e=qe(i,o,Re,D+(O?1:-1)*it(ge,8)*2.18,-4.6,oe);_e.rotation.y=it(ge,9)*1.4}let _=gg(!1),M=qe(i,_,new Bt(34,43),0,pg,-3,!1);M.rotation.x=-Math.PI/2;let T=gg(!0);for(let[O,D,Y,oe,le,ge]of[[2.12,-2.52,-5.8,.84,4.04,.18],[6.82,-2.51,.21,1.21,4.1,-.58],[-6.42,-2.66,-7.7,.62,3.85,.9],[-9.1,-1.47,-17.2,1.51,6,-.24]]){let Re=qe(i,T,new Bt(oe,le),O,D,Y,!1);Re.rotation.y=ge,Re.rotation.x=-.085;let _e=It(e,8240330,2.35,.17);_e.position.set(O,pg+.2,Y+.31),_e.scale.y=.48,i.add(_e)}let C=hx(i,e,o),P=new Er(12111343,9200455,1.51);i.add(P);let B=new Gn(16766372,3.45);B.position.set(-7.3,7.7,4.27),B.castShadow=!0,Object.assign(B.shadow.camera,{left:-12,right:12,top:11,bottom:-11,near:.4,far:34}),B.shadow.mapSize.set(ps?1024:1536,ps?1024:1536),B.shadow.bias=-25e-5,B.shadow.normalBias=.044,i.add(B);let j=new Gn(8567551,2.05);j.position.set(6,6,-8),i.add(j);let H=new gn(3710975,52,9.3,1.84);H.position.set(5.85,1.11,-1.76),i.add(H);let X=new bt({color:10254673,metalness:.53,roughness:.71}),G=[ep(i,-8.97,1.16,-2.22,!1,!0),ep(i,-4.3,1.66,-8.95,!1),ep(i,5.65,1.77,-9.6,!0)],Q=[],Z=new Fn(.275,.16,.13,12),te=new la(.267,.02,8,18),ne=$n(xs(.33,.31,8),.29,.047),ce=$n(xs(.255,.24,8),.11,.029),de=$n([[-.62,-.48],[.54,-.58],[.72,-.27],[.63,.43],[.37,.59],[-.64,.5],[-.73,.11]],.64,.079),$=new bo(.253,18),ae=new bt({color:6171156,emissive:16738846,emissiveIntensity:1.04,roughness:.89}),ue=new bt({color:1789539,emissive:1489151,emissiveIntensity:1.1,roughness:.61}),pe=new bt({color:1452084,metalness:.61,roughness:.64}),me=[[-8.05,.27,.12],[6.26,-.21,.66,!0],[-5.56,-4.04,.24],[5.66,-3.8,.12,!0],[-3.32,-8.22,.13],[6.35,-8.2,.25]];for(let[O,[D,Y,oe,le=!1]]of me.entries()){let ge=le?6273791:16751170,Re=O*1.57;if(O===0)for(let Ce=0;Ce<3;Ce++){let Oe=qe(i,o,de,D-.075*Ce,oe-(Ce+1)*.31,Y+.09*Ce);Oe.rotation.y=Math.sin(Ce*6.9)*.19,Oe.scale.set(.55+.16*Ce,.52,.52+.11*Ce)}qe(p,o,ne,D,oe,Y),qe(p,X,ce,D,oe+.24,Y);let _e=new gn(ge,le?12:23,le?4.1:7,1.73);_e.position.set(D,oe+(le?.64:.77),Y),i.add(_e),le?cx(p,pe,ue,D,oe+.38,Y):(qe(p,X,Z,D,oe+.34,Y),qe(p,X,te,D,oe+.397,Y).rotation.x=-Math.PI/2,qe(p,ae,$,D,oe+.392,Y,!1).rotation.x=-Math.PI/2);let ve=It(e,ge,le?.56:1.16,le?.22:.25);ve.position.copy(_e.position),i.add(ve);let we=le?void 0:ix(p,D,oe+.38,Y,Re,[1,.9,.96,1,.79,.79][O]);Q.push({lantern:_e,aura:ve,flame:we,seed:Re,cold:le,hue:ge,at:se(D,oe,Y)})}let A=95,R=new Be;R.setAttribute("position",new at(new Float32Array(A*3),3));let z=Array.from({length:A},(O,D)=>se((it(D,4)-.5)*20,it(D,2)*4.5,(it(D,5)-.57)*26)),F=new Rn(R,new Ki({size:.075,color:16172172,map:e,transparent:!0,opacity:.73,depthWrite:!1,blending:bn,toneMapped:!1}));F.frustumCulled=!1,i.add(F);let L=vg(v);v.userData.live=!0,d.push(v),vg(i);let N=1,w=null,U={};function W(O,D){let Y=new Ue;Y.userData.live=!0;let{glow:oe,big:le,bridge:ge=.62}=mg[O]??mg.grove,Re=fg(Y,vs(D.bridge,ge),s,_e=>_e);Uo(Y,vs(D.gate,.9,!1),5.7,se(m.x,-.62,m.z-.35),Math.PI/2);for(let[_e,{at:ve}]of Q.entries())Uo(Y,vs(_e?D.lantern.clone(!0):D.lantern,1,!1),1.55,ve,_e*2.1+.4);if(D.tall)for(let[_e,[ve,we,Ce,Oe,ye]]of[[-17,-6.4,-23,17,.4],[16,-6.2,-25,16,2.3],[-10.6,-.9,-3.4,8.6,1.2],[10.4,-1.2,-4.6,9.4,3.5]].entries())Uo(Y,vs(_e?D.tall.clone(!0):D.tall,.92,!1),Oe*le[0],se(ve,we,Ce),ye);if(D.mid)for(let[_e,[ve,we,Ce,Oe,ye]]of[[.1,-2.3,4.45,2.5,0],[8.7,-.5,-.9,2.1,1.4],[-8.9,-.4,1.3,1.9,2.6]].entries())Uo(Y,vs(_e?D.mid.clone(!0):D.mid,.85,!1),Oe*(_e?le[1]:1),se(ve,we,Ce),ye);if(D.small)for(let[_e,[ve,we,Ce,Oe,ye]]of[[-7.6,.1,-4.6,1.5,0],[7.3,-.1,-6.3,1.7,2],[-3,.05,-9,1.3,4],[7.7,-.25,2.1,1.2,1],[-6.9,-.5,3.6,1.1,3.3]].entries()){let Se=Oe*le[2];Uo(Y,vs(_e?D.small.clone(!0):D.small,.8,!1),Se,se(ve,we,Ce),ye);let rt=It(e,oe,Se*1.1,.11);rt.position.set(ve,we+Se*.62,Ce),Y.add(rt)}return D.ground&&(D.ground.colorSpace=Ze,D.ground.wrapS=D.ground.wrapT=gi,D.ground.anisotropy=8),i.add(Y),U[O]={group:Y,profiles:Re.profiles,ground:D.ground}}function k(){let O=U[V];for(let D of d)D.visible=!O;for(let[D,{group:Y}]of Object.entries(U))Y.visible=D===V;h=O?.profiles??l,o.userData.growth.growth.value=O?.ground?1:0,O?.ground&&(o.userData.growth.growthAtlas.value=O.ground);for(let D of G)D.dye(O?V:"ember");w=O?ys[V].lamp??null:null;for(let{lantern:D,aura:Y,hue:oe}of Q)D.color.set(w??oe),Y.material.color.set(w??oe)}function I(O){let D=ys[O]??ys.ember;i.background.set(D.back),i.fog.color.set(D.fog[0]),i.fog.density=D.fog[1],Pn.skyLow.value.setHex(D.sky[0],Ct),Pn.skyTop.value.setHex(D.sky[1],Ct),Pn.mist.value.setHex(D.mist,Ct),Pn.gain.value=D.gain,Ag.value.setHex(D.water,Ct),P.color.set(D.ambient[0]),P.groundColor.set(D.ambient[1]),P.intensity=D.ambient[2],B.color.set(D.sun[0]),B.intensity=D.sun[1],j.color.set(D.rim[0]),j.intensity=D.rim[1],H.color.set(D.gate[0]),b.aperture.uniforms.deep.value.setHex(D.gate[1],Ct),b.aperture.uniforms.bright.value.setHex(D.gate[2],Ct),b.veil.material.color.set(D.gate[0]),b.light.color.set(D.gate[0]),C.hot.color.set(D.seam[0]),C.crust.emissive.set(D.seam[1]),C.bounce.color.set(D.seam[1]);for(let Y of C.streaks)Y.material.color.set(D.seam[1]);if(F.material.color.set(D.motes[0]),F.material.size=D.motes[2],N=D.motes[1],V=D.id,k(),np[D.id]&&!U[D.id]&&ex(D.id)?.then(Y=>{!Y?.bridge||!Y.gate||!Y.lantern||U[D.id]||(W(D.id,Y),k())}),r[D.id]){Pn.skyline.value=r[D.id];return}new vi().load(D.horizon,Y=>{Y.colorSpace=Ze,Y.anisotropy=4,r[D.id]=Y,V===D.id&&(Pn.skyline.value=Y)})}let V="ember";return{heightAt:u,welded:L,setPlace:I,get place(){return V},update(O,D){if(F.visible=!D,!D){_.uniforms.time.value=O,T.uniforms.time.value=O,n.value=O,x.material.opacity=.36+Math.sin(O*1.6)*.056;for(let Y of G)Y(O);z.forEach((Y,oe)=>{let le=O*(.043+it(oe,2)*.24),ge=(Y.y+le*.56*Math.abs(N))%5.1;R.attributes.position.setXYZ(oe,Y.x+Math.sin(le+oe)*.59,N<0?5.1-ge:ge,Y.z+Math.cos(le*.32)*1.07)}),R.attributes.position.needsUpdate=!0;for(let{lantern:Y,aura:oe,flame:le,seed:ge,cold:Re}of Q){le&&(le.value=O+ge);let _e=Math.sin(O*7.7+ge)*1.8+Math.cos(O*10.2+ge)*.86;Y.intensity=w?15+Math.sin(O*1.3+ge)*2.4:Re?12:23+_e,oe.material.opacity=w?.34+Math.sin(O*1.3+ge)*.05:Re?.29:.26+_e*.026}}}}}var Rg=null,wp,ux=new Promise(i=>{wp=i});setTimeout(()=>wp(),15e3);var ht=document.getElementById("arenaStage"),tr=document.getElementById("arenaCanvas"),ap=document.getElementById("boardStatus"),Gg=document.querySelector(".player-panel"),Ls=document.getElementById("orbitCamera"),Sp=document.getElementById("cameraAngle"),{cards:Ln,factions:Bc}=window.Animyth,{t:kr,move:mp,card:dx}=window.AnimythLocale,Me=matchMedia("(prefers-reduced-motion: reduce)"),ii=Zd,on=i=>Pt[i]?.hue??Bc[Ln[i].faction].color,dt=i=>vt.clamp(i,0,1),De=i=>vt.smootherstep(dt(i),0,1),Gt=()=>performance.now()/1e3,zc=1.25,As=Gt(),gp=As,Go=0,Tp=0,Vg=1,bp=!1;function Es(){if(bp)return As;let i=Gt();return i>=Go&&(As+=(i-gp)*zc*(i<Tp?Vg:1)),gp=i,As}function Cg(i){Me.matches||(Go=Math.max(Go,Gt()+i))}function ko(i,e=.3){Me.matches||(Tp=Gt()+i,Vg=e)}var Ds=ps||(navigator.deviceMemory??8)<=4||(navigator.hardwareConcurrency??8)<=4,Pc=0,sp=0,sn=i=>Ds?Math.ceil(i*.5):i,ws=0,Ss=0,Pg=Gt(),Rs=0;function Ui(i,e=i*.6){Me.matches||(ws=Math.min(1,ws+i),Ss=Math.min(1,Ss+e))}var Gc=Es(),Hg={reveal:580,awaken:820,call:2300,clash:820,score:510},px={guard:"#ffd76a",twin:"#ff9a4d",restore:"#7dffa8",gale:"#9fd8ff"},fx={reveal:1850,awaken:1480,call:2300,clash:1340,score:510},Wg=!1,jg=[["ombi","tuffel"],["skifer","mossum"]],qg=i=>i&&jg.find(e=>e.every(t=>i.ids.includes(t)));function Xg(i){let e=0,t=i.events.filter(n=>n.type==="play"&&Object.hasOwn(Ht,n.id)&&ii(n.id));return t.map(n=>{let r=e;return e+=t.length>2?1.15:Ht[n.id].seconds-.15,{event:n,offset:r}})}var op=[{yaw:.88,label:"sideAngle"},{yaw:2.08,label:"rearAngle"},{yaw:3.47,label:"backAngle"},{yaw:4.96,label:"otherAngle"}],lp=new Map,cp=new Map,hp=new Map,Lt=new Map,Lc=[],Ke=new $r,Ap=sg(Ke),Nt=new Et(42,1,.12,100),Oo=new ha(16770758,0,12,.62,.75,2),Fo=new ha(12175583,0,12,.73,.77,2),Bo=new Gn(16771535,0);Ke.add(Oo,Oo.target,Fo,Fo.target,Bo,Bo.target);var _s=se(0,0,0),yi=se(0,0,0),Dn=_g(),Kg=Mg(),mx=new wt({map:Kg,transparent:!0,opacity:.73,depthWrite:!1}),gx=new bt({color:8743245,metalness:.69,roughness:.48}),Ig=new bt({color:2959400,metalness:.2,roughness:.78}),bx=$n(xs(.68,.095,6),.076,.035),vx=$n([[-.21,-.19],[.15,-.21],[.23,-.09],[.19,.18],[-.16,.19],[-.24,.11]],.71,.052),Yg=new aa(.1,0),xx=new bt({color:6583937,roughness:.88,metalness:.16}),yx=new _o(.69,1,80),Wo=new Ki({size:.1,map:Dn,transparent:!0,depthWrite:!1,blending:bn,toneMapped:!1}),ct,Ts,Yt,Jg,vp=[],Lg,_i,_n,kt=1,wn=1,Zg=1,Qg=rn.yaw,up=0,xn=Qg,dp=rn.lookDepth,un=0,an=null;var Dc=0,Uc=0,Ee=Gc,Us=!1,nr=-1,Vc=0,Ns=0,Cs=null;function $g(i){return i?.events.some(e=>e.id&&ii(e.id)||e.ids?.some(ii))??!1}function xp(i){if(Me.matches)return 80;let e=Ep(i).reduce((t,n)=>t+(n.fallen.some(Boolean)?620:0)+n.damage.filter(Boolean).length*150,0);return _x(i)/zc+e+(i.name==="clash"?i.events.length*60:0)}function _x(i){let e=Ep(i);if(e.length)return(e.reduce((t,n)=>t+Cp(n).length,0)+.55*In)*1e3;if(i.name==="reveal"){let t=Xg(i).at(-1);if(t)return(t.offset+Ht[t.event.id].seconds+.23)*1e3}return($g(i)?fx:Hg)[i.name]}function Ep(i){if(i.name!=="clash")return[];function e(t){let n=jg.indexOf(qg(t));return n>=0?n:t.lane===Ns?2:3}return i.events.filter(t=>t.ids.every(ii)&&t.damage.some(Boolean)).sort((t,n)=>e(t)-e(n))}function Fs(){return!an||Ee>=an.until||Me.matches?null:an.duels.findLast(i=>Ee>=i.start)}function e0(i){let e="clash-"+(qg(i)??i.ids).join("-");ht.dataset.shot!==e&&(ht.dataset.shot=e,_a(i.ids.filter(ii).map(t=>mp(t,"strike")).join(" \xB7 ")))}function Vo(i,e){return[...Lt.values()].find(t=>t.side===i&&t.lane===e&&t.row===0)}function ks(){let e=[Vo(0,Ns),...Lt.values()];for(let t of e){if(!t?.rig||t.side!==0||t.row!==0)continue;let n=Vo(1,t.lane);if(n?.rig)return[t,n]}return null}function Mx(i){i!==Ns&&(Ns=i,jo())}function jo(){nr=-1,Vc=0,Cs=null,ht.removeAttribute("data-orbit"),Ls.setAttribute("aria-pressed","false"),Sp.textContent=""}Ls.addEventListener("click",()=>{if(!ks())return;if(nr+=1,nr>=op.length){jo();return}ht.dataset.orbit=String(nr+1),Vc=op[nr].yaw,Ls.setAttribute("aria-pressed","true");let i=new Intl.ListFormat(document.documentElement.lang).format(ks().map(e=>Ln[e.id].name));Sp.textContent=kr(op[nr].label)+" \xB7 "+i});ht.addEventListener("pointerdown",i=>{nr<0||i.button!==0||i.target.closest("button")||(Cs={pointer:i.pointerId,x:i.clientX},ht.setPointerCapture(i.pointerId))});ht.addEventListener("pointermove",i=>{if(Cs?.pointer!==i.pointerId)return;let e=i.clientX-Cs.x;e!==0&&(Vc-=e*.014,Cs.x=i.clientX,Sp.textContent=kr("freeAngle"))});ht.addEventListener("lostpointercapture",()=>{Cs=null});function _a(i){document.getElementById("cinemaLabel").textContent=i,ht.classList.toggle("cinematic",!!i)}function wx(i){if(!ct||Us||!$g(i)||i.name==="score")return!1;let e=i.events.filter(t=>!ii(t.id)&&!t.ids?.some(ii));return window.Animyth.soundscape?.play({name:i.name,events:e}),!0}function Dg(i){return new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src="assets/"+i})}function Sx(i){if(cp.has(i))return cp.get(i);let e=Ln[i],t=document.createElement("canvas");t.width=528,t.height=792;let n=t.getContext("2d");n.scale(1.5,1.5),n.fillStyle="#171616",n.fillRect(0,0,352,528);let r=new mn(t);r.colorSpace=Ze,r.anisotropy=4,cp.set(i,r);let a=Bc[e.faction].color,s=Dg(e.faction==="ember"?"duel-frame-ombi.webp":"duel-frame-tuffel.webp");return Promise.all([s,Dg(e.art)]).then(([o,l])=>{o?n.drawImage(o,0,0,352,528):(n.fillStyle="#332d28",n.fillRect(5,5,342,518),n.strokeStyle=a,n.lineWidth=2.8,n.strokeRect(10,10,332,508),n.strokeStyle="#171614",n.strokeRect(17,17,318,493)),n.save();let c=[23,78,306,293];if(n.beginPath(),n.moveTo(40,78),n.lineTo(312,78),n.lineTo(329,94),n.lineTo(329,350),n.lineTo(312,367),n.lineTo(40,367),n.lineTo(23,350),n.lineTo(23,96),n.closePath(),n.clip(),l){let{x:p,y:f,zoom:v}=e.portrait,m=c[2]/c[3],g=Math.min(l.width,l.height*m)/v,b=g/m;n.drawImage(l,(l.width-g)*p,(l.height-b)*f,g,b,...c)}let h=n.createLinearGradient(0,76,0,373);h.addColorStop(0,"#1a131145"),h.addColorStop(.21,"#06050400"),h.addColorStop(.82,"#06050400"),h.addColorStop(1,"#0e0a09b8"),n.fillStyle=h,n.fillRect(...c),n.restore();let u=(p,f,v,m,g)=>{n.beginPath(),n.moveTo(p+g,f),n.lineTo(p+v-g,f),n.lineTo(p+v,f+g),n.lineTo(p+v,f+m-g),n.lineTo(p+v-g,f+m),n.lineTo(p+g,f+m),n.lineTo(p,f+m-g),n.lineTo(p,f+g),n.closePath(),n.fillStyle="#241e1b",n.strokeStyle="#a38063",n.lineWidth=1.7,n.fill(),n.stroke()};u(26,21,49,48,8),u(271,412,49,68,8),n.fillStyle="#f3e5d0",n.font="bold 41px Georgia",n.textAlign="center",n.fillText(e.cost,50,59),n.fillText(e.power,296,461),n.textAlign="left",n.font="bold 34px Georgia",n.fillText(e.name.toUpperCase(),85,57,222),n.fillStyle=a,n.font="bold 13px system-ui",n.fillText(Bc[e.faction].name.toUpperCase(),41,410),n.fillStyle="#f3e5d0",n.font="bold 24px Georgia";let d=dx(i).ability;if(n.fillText((d?.name??kr("baseCard")).toLocaleUpperCase(document.documentElement.lang),40,441,221),d){n.font="14px Georgia";let p=d.text.split(" "),f="",v=461;for(let m of p)n.measureText(f+" "+m).width>220&&(n.fillText(f,40,v),f="",v+=16),f=f?f+" "+m:m;f&&v<514&&n.fillText(f,40,v)}r.needsUpdate=!0}),r}var Tx=new Bt(1.37,2.06),Ax=new Xi(1.38,2.08,.12),Ex=new Xi(1.405,2.102,.045);function Rx(i,e,t){let n={value:0},r={value:0};return i.onBeforeCompile=a=>{a.uniforms.gateOpening=n,a.uniforms.gateFlow=r,a.uniforms.gateColor={value:new fe(e)},a.uniforms.gatePattern={value:t},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
diffuseColor.rgb += (gateColor*(seam*1.6+edge*.69) + vec3(1.,.79,.52)*seam*.38) * windowMask * gateOpening;`)},i.customProgramCacheKey=()=>"animyth-solid-card-threshold",{opening:n,flow:r}}function Cx(i){let e=new Ue;Ke.add(e);let t=qe(e,gx,Ex,0,1.076,.023),n=qe(e,Ig,Ax,0,1.072,-.02),r=new wt({map:Sx(i),toneMapped:!1,transparent:!0}),a=Ht[i]?Rx(r,on(i),Ht[i].pattern):null,s=qe(e,r,Tx,0,1.075,.061,!1);s.receiveShadow=!1;let o=qe(e,Ig,bx,0,.033,.02),l=It(Dn,on(i),1.82,.14);return l.position.set(0,1.08,.111),l.scale.y=2.34,e.add(l),{group:e,front:s,glowFace:l,rear:n,trim:t,base:o,gate:a}}function Px(i,e){let t=e+"-"+i;if(!lp.has(t)){let n=Io(i);Ke.add(n.root),lp.set(t,n)}return lp.get(t)}function Ps(i,e,t){let n=Cc(i,e,t);return n.y=Yt.heightAt(n.x,n.z)+.018,n}function t0(i,e){let t=Ps(0,i,e);return e===0&&(t.x+=[-.02,.23,-.26][i],t.z-=[.79,.52,.79][i],t.y=Yt.heightAt(t.x,t.z)+.018),t.add(se(0,.064,0))}function Ix(i,e){let t=Cx(i),n=ii(i)?Px(i,e):null,r=new je(new Bt(1.66,1.38),mx.clone());return r.rotation.x=-Math.PI/2,Ke.add(r),{id:i,side:e,card:t,rig:n,contact:r,wanted:se(0,0,0),home:se(0,0,0),current:se(0,0,0),unit:null,motion:null,hit:null}}function Ug(i){i.card.group.removeFromParent(),i.card.front.material.dispose(),i.card.glowFace.material.dispose(),i.contact.removeFromParent(),i.contact.geometry.dispose(),i.contact.material.dispose(),i.rig&&(i.rig.root.visible=!1),i.rig?.threshold&&(i.rig.threshold.constant=1e3)}function St(i){Lc.push({start:Ee,...i})}function ze(i,e,t=1.4,n=.75){let r={hue:{value:new fe(e)},opacity:{value:.67},age:{value:0}},a=new nt({uniforms:r,transparent:!0,depthWrite:!1,blending:bn,side:Cn,vertexShader:`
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
    `}),s=qe(Ke,a,yx,i.x,Math.max(.055,i.y+.041),i.z,!1);s.receiveShadow=!1,s.rotation.x=-Math.PI/2,St({duration:n,render(o){s.scale.setScalar(.095+(1-(1-o)**2.4)*t),r.opacity.value=.89*(1-o)**1.2,r.age.value=o},clear(){s.removeFromParent(),a.dispose()}})}function ei(i){if(Me.matches)return;let e=xx.clone();e.transparent=!0;let t=Array.from({length:9},(n,r)=>{let a=r*2.39,s=.68+Math.random()*.83,o=qe(Ke,e,Yg,i.x,.08,i.z,!1);return o.scale.setScalar(.38+Math.random()*.62),{object:o,x:Math.cos(a)*s,z:Math.sin(a)*s,apex:.24+Math.random()*.53}});St({duration:.76,render(n){for(let{object:r,x:a,z:s,apex:o}of t)r.position.set(i.x+a*n,.075+Math.max(0,4*n*(.86-n)*o),i.z+s*n),r.rotation.set(n*8+a,n*5+s,n*9);e.opacity=Math.min(1,(1-n)*4)},clear(){for(let{object:n}of t)n.removeFromParent();e.dispose()}})}var Lx=[0,1].map(()=>{let i=new gn(16777215,0,4.2,1.7);return Ke.add(i),i});function Dx(i,e,t){let n=It(Dn,16777215,.5,.95),r=It(Dn,t,1.1,.6),a=i.wanted.clone().add(se(0,1.7,i.side?-1.6:1.6)),s=e.clone().lerp(a,.5).add(se(0,1.5,0));Ke.add(n,r);let o=0;St({duration:1.05*In,render(l){let c=De(l),h=e.clone().lerp(s,c),u=s.clone().lerp(a,c);n.position.copy(h.lerp(u,c)),r.position.copy(n.position);let d=Math.sin(dt(l/.2)*Math.PI/2)*(1-De((l-.82)/.18));n.scale.setScalar(.5*d),r.scale.setScalar(1.25*d),n.material.opacity=.95*d,r.material.opacity=.55*d,l-o>.07&&l<.9&&(o=l,Mn(n.position.clone(),t,3,.55,{spread:.12,rise:.1,gravity:.5,size:.07}))},clear(){n.removeFromParent(),r.removeFromParent(),n.material.dispose(),r.material.dispose(),ni(a,t,.8,.3)}})}function rr(i,e,t,n){let r=It(Dn,e,t,.83);r.position.copy(i),Ke.add(r);let a=Lx.reduce((s,o)=>o.intensity<s.intensity?o:s);a.color.set(e),a.position.copy(i),St({duration:n,render(s){r.scale.setScalar(t*(.36+.64*s)),r.material.opacity=.74*(1-s)**2,a.intensity=14*(1-s)**2},clear(){r.removeFromParent(),a.intensity=0,r.material.dispose()}})}function ln(i,e,t,n,r){if(Me.matches)return;let a=Array.from({length:t},()=>se((Math.random()-.5)*n*1.65,.27+Math.random()*n,(Math.random()-.5)*n*1.48)),s=new at(new Float32Array(t*3),3),o=new Be().setAttribute("position",s),l=Wo.clone();l.color.set(e);let c=new Rn(o,l);c.frustumCulled=!1,Ke.add(c),St({duration:r,render(h){a.forEach((u,d)=>s.setXYZ(d,i.x+u.x*h,Math.max(.06,i.y+u.y*h-1.6*h*h),i.z+u.z*h)),s.needsUpdate=!0,l.opacity=.94*(1-h)**.8},clear(){c.removeFromParent(),o.dispose(),l.dispose()}})}var Hc=new Zn;Hc.moveTo(-.056,0);Hc.quadraticCurveTo(-.03,.04,.066,.015);Hc.quadraticCurveTo(.019,-.044,-.056,0);var Ux=new sa(Hc,5),Nx=new wt({color:16777215,side:Cn});function ti(i,e,t=!1){if(Me.matches)return;let n=18,r=new bi(Ux,Nx,n),a=(t?[16770723,15244097,15318873,16767865]:[10602845,12627274,5733689,12046716]).map(l=>new fe(l)),s=Array.from({length:n},(l,c)=>(r.setColorAt(c,a[c%a.length]),vt.randFloat(.38,1.1))),o=new ot;r.frustumCulled=!1,Ke.add(r),St({duration:.83,render(l){for(let c=0;c<n;c++){let h=c*2.39996+l*1.6,u=(1-Math.pow(1-l,2))*s[c]*e;o.position.copy(i).add(se(Math.cos(h)*u,Math.sin(l*Math.PI)*s[c]*.52-l*.43,Math.sin(h)*u)),o.rotation.set(h+l*4,c+l*8,h-l*3),o.scale.setScalar((.8+s[c]*.53)*(1-De((l-.64)/.36))),o.updateMatrix(),r.setMatrixAt(c,o.matrix)}r.instanceMatrix.needsUpdate=!0},clear(){r.removeFromParent(),r.dispose()}})}function $t(i,e,t,n,r,a,s=0){if(Me.matches)return;let o=i.clone().lerp(e,.49).add(se(s,n,0)),l=new wr(i,o,e),c=new nt({uniforms:{ink:{value:new fe(t)},travel:{value:0}},transparent:!0,depthWrite:!1,blending:bn,toneMapped:!1,vertexShader:`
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
    `}),h=new je(new Bn(l,24,r,7,!1),c);Ke.add(h),St({duration:a,render(u){c.uniforms.travel.value=u},clear(){h.removeFromParent(),h.geometry.dispose(),c.dispose()}})}function kx(i,e,t,n){let{motion:r,accent:a,echo:s}=Ht[i.id],o=c=>e.clone().addScaledVector(t,c),l=c=>e.clone().addScaledVector(n,c);switch(r){case"hop":ln(e,a,37,1.13,.61),$t(o(-.35),l(.77),s,.65,.025,.62);break;case"swim":$t(o(-.66),l(1.06),a,.16,.054,.77,-.32),$t(o(.72),l(.84),s,-.2,.039,.86,.27);break;case"unfurl":$t(o(-.58),o(.59),s,.75,.052,.74,.36),ln(e,a,18,.64,.9);break;case"roll":$t(o(-.61),o(.66),a,-.56,.079,.81,.21),ze(i.home,s,1.17,.73);break;case"glide":$t(o(-.86),l(.88),a,.49,.032,.87),$t(o(.84),l(.88),s,.49,.032,.86),ln(e,a,42,1.03,.82);break;case"root":$t(i.home.clone(),e,s,.32,.034,.79,-.56),$t(l(.37).setY(i.home.y+.045),e,a,.19,.027,.91,.41),ti(e,.72);break;case"veil":$t(o(-.82),o(.75),s,.28,.039,.82,.39),$t(l(.53),o(-.57),a,-.34,.027,.71,-.25);break;case"stomp":$t(o(-.98),o(.91),a,.92,.075,.68),ln(e,s,48,1.53,.81),ei(i.home);break}}function Os(i,e,t){if(Me.matches)return;let n=new wr(i,i.clone().lerp(e,.5).add(se(0,.6,0)),e),r=new Be().setFromPoints(n.getPoints(25)),a=new _r({color:t,transparent:!0,opacity:1,depthWrite:!1,blending:bn}),s=new Mr(r,a),o=It(Dn,t,.45,.91);Ke.add(s,o),St({duration:.54,render(l){let c=dt(l*1.7),h=Math.max(1,Math.floor(c*25));r.setDrawRange(Math.max(0,h-7),Math.min(7,h)+1),n.getPoint(c,o.position),a.opacity=Math.min(1,(1-l)*2.1),o.material.opacity=a.opacity},clear(){s.removeFromParent(),o.removeFromParent(),r.dispose(),a.dispose(),o.material.dispose()}})}function Rp(i,e,t=.82){if(Me.matches)return;let n=new Ue,r=new bt({color:4543325,emissive:5403276,emissiveIntensity:.12,transparent:!0,depthWrite:!1,roughness:.72});n.position.copy(i).add(se(0,0,e?.51:-.51)),Ke.add(n);for(let a=-2;a<=2;a++){let s=qe(n,r,vx,a*.34,0,Math.abs(a)*.068,!1);s.rotation.y=a*.22,s.scale.set(1,.62+Math.cos(a*.81)*.3,.85+(a+2)*.057)}St({duration:t,render(a){n.scale.y=Math.max(.02,De(a*3.8)),r.opacity=.91*Math.min(1,(1-a)*2.15)},clear(){n.removeFromParent(),r.dispose()}})}function zt(i,e){window.Animyth.soundscape?.duelCue?.(i,e)}var yp=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.translate(64,64);for(let n=0;n<10;n++){let r=n%2===0,a=r?62:36,s=r?5.5:4;e.rotate(Math.PI/5+n%3*.07);let o=e.createLinearGradient(0,0,a,0);o.addColorStop(0,"#fff"),o.addColorStop(.35,"#ffffffb0"),o.addColorStop(1,"#fff0"),e.fillStyle=o,e.beginPath(),e.moveTo(0,-s),e.lineTo(a,0),e.lineTo(0,s),e.closePath(),e.fill()}let t=e.createRadialGradient(0,0,0,0,0,26);return t.addColorStop(0,"#fff"),t.addColorStop(.5,"#ffffffd0"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.beginPath(),e.arc(0,0,26,0,Math.PI*2),e.fill(),new mn(i)})();function ni(i,e,t,n){let r=It(yp,e,t,1),a=It(yp,16777215,t*.5,1);r.material.rotation=Math.random()*Math.PI,a.material.rotation=r.material.rotation+.4;for(let s of[r,a])s.position.copy(i),s.renderOrder=6,Ke.add(s);St({duration:n,render(s){let o=1-(1-s)**4;r.scale.setScalar(t*(.22+.78*o)),a.scale.setScalar(t*.5*(.3+.7*o)*(1-s*.5)),r.material.opacity=(1-s)**1.6,a.material.opacity=(1-s)**3},clear(){for(let s of[r,a])s.removeFromParent(),s.material.dispose()}})}function Wn(i,e,t,n,r,a=.35){if(Me.matches)return;t=sn(t);let s=Array.from({length:t},()=>{let u=Math.random()*Math.PI*2,d=(Math.random()-.5+a)*1.3;return se(Math.cos(u)*Math.cos(d),Math.sin(d),Math.sin(u)*Math.cos(d)).multiplyScalar(n*(.55+Math.random()*.6))}),o=new at(new Float32Array(t*6),3),l=new Be().setAttribute("position",o),c=new _r({color:e,transparent:!0,depthWrite:!1,blending:bn,toneMapped:!1}),h=new os(l,c);h.frustumCulled=!1,Ke.add(h),St({duration:r,render(u){let d=1-(1-u)**3,p=1-(1-Math.max(0,u-.22))**3;s.forEach((f,v)=>{o.setXYZ(v*2,i.x+f.x*p,i.y+f.y*p,i.z+f.z*p),o.setXYZ(v*2+1,i.x+f.x*d,i.y+f.y*d,i.z+f.z*d)}),o.needsUpdate=!0,c.opacity=(1-u)**1.3},clear(){h.removeFromParent(),l.dispose(),c.dispose()}})}function Mn(i,e,t,n,{spread:r=.6,rise:a=1,gravity:s=3,size:o=.1}={}){if(Me.matches)return;t=sn(t);let l=Array.from({length:t},()=>se((Math.random()-.5)*r*2,a*(.4+Math.random()*.6),(Math.random()-.5)*r*2)),c=l.map(()=>Math.random()*6.28),h=new at(new Float32Array(t*3),3),u=new Be().setAttribute("position",h),d=Wo.clone();d.color.set(e),d.size=o;let p=new Rn(u,d);p.frustumCulled=!1,Ke.add(p),St({duration:n,render(f){let v=f*n;l.forEach((m,g)=>h.setXYZ(g,i.x+m.x*v+Math.sin(c[g]+v*5)*.03,Math.max(.06,i.y+m.y*v-.5*s*v*v),i.z+m.z*v+Math.cos(c[g]+v*4)*.03)),h.needsUpdate=!0,d.opacity=Math.min(1,f*12)*(1-f)**1.1},clear(){p.removeFromParent(),u.dispose(),d.dispose()}})}function zo(i,e,t,n,r=.7){if(Me.matches||Ds)return;let a=Array.from({length:t},(s,o)=>{let l=It(Dn,e,.5,0),c=o/t*Math.PI*2+Math.random();return Ke.add(l),{sprite:l,drift:se(Math.cos(c)*r,.35+Math.random()*.5,Math.sin(c)*r),size:.45+Math.random()*.4}});St({duration:n,render(s){let o=1-(1-s)**2;for(let{sprite:l,drift:c,size:h}of a)l.position.copy(i).addScaledVector(c,o),l.scale.setScalar(h*(.5+o)),l.material.opacity=.5*Math.sin(Math.min(1,s*5)*Math.PI/2)*(1-s)},clear(){for(let{sprite:s}of a)s.removeFromParent(),s.material.dispose()}})}function ir(i,e,t){if(Me.matches)return;let n=It(Dn,e,1,0),r=It(Dn,16777215,1,0);for(let a of[n,r])Ke.add(a);St({duration:t,render(a){let s=1-(1-Math.min(1,a*3.2))**3,o=(1-a)**1.4;n.scale.set(1.1-.5*a,5.6*s,1),r.scale.set(.34-.2*a,5.2*s,1),n.position.copy(i).add(se(0,2.5*s,0)),r.position.copy(n.position),n.material.opacity=.62*o,r.material.opacity=.8*o},clear(){for(let a of[n,r])a.removeFromParent(),a.material.dispose()}})}var Ng=new Bt(1,1);function n0(i,e,t){let n=new je(Ng,new wt({map:Kg,transparent:!0,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-2})),r=new je(Ng,new wt({map:Dn,color:e,transparent:!0,depthWrite:!1,opacity:0,blending:bn,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3}));for(let a of[n,r])a.rotation.x=-Math.PI/2,a.rotation.z=Math.random()*6.28,a.position.set(i.x,Yt.heightAt(i.x,i.z)+.03,i.z),Ke.add(a);n.scale.setScalar(t*1.5),r.scale.setScalar(t*1.1),St({duration:7,render(a){n.material.opacity=.62*Math.min(1,a*40)*(1-De((a-.6)/.4)),r.material.opacity=.5*(1-dt(a/.3))**2},clear(){for(let a of[n,r])a.removeFromParent(),a.material.dispose()}})}var kg=(()=>{let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");e.translate(128,128),e.shadowColor="#fff",e.shadowBlur=16,e.fillStyle="#fff",e.beginPath(),e.arc(0,44,104,Math.PI*1.16,Math.PI*1.84),e.arc(0,70,118,Math.PI*1.79,Math.PI*1.21,!0),e.closePath(),e.fill();let t=new mn(i);return t.colorSpace=Ze,t})(),Og=(()=>{let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");e.shadowColor="#fff",e.shadowBlur=14,e.strokeStyle="#fff",e.lineWidth=9,e.beginPath(),e.arc(128,128,96,0,Math.PI*2),e.stroke();let t=new mn(i);return t.colorSpace=Ze,t})();function er(i,e,t,n,r=.26,a=.8){if(Me.matches)return;let s=It(kg,e,t,1),o=It(kg,16777215,t*.84,1);for(let l of[s,o])l.position.copy(i),l.renderOrder=7,Ke.add(l);St({duration:r,render(l){let c=1-(1-l)**3;s.scale.setScalar(t*(.55+.62*c)),o.scale.setScalar(t*.84*(.55+.55*c)),s.material.rotation=o.material.rotation=n+a*(c-.5),s.material.opacity=(1-l)**1.5,o.material.opacity=(1-l)**3},clear(){for(let l of[s,o])l.removeFromParent(),l.material.dispose()}})}function Ms(i,e,t,n=.34){if(Me.matches)return;let r=It(Og,e,t,1),a=It(Og,16777215,t,1);for(let s of[r,a])s.position.copy(i),s.renderOrder=7,Ke.add(s);St({duration:n,render(s){let o=1-(1-s)**3;r.scale.setScalar(t*(.2+.8*o)),a.scale.setScalar(t*(.14+.7*o)),r.material.opacity=(1-s)**1.4,a.material.opacity=.8*(1-s)**3},clear(){for(let s of[r,a])s.removeFromParent(),s.material.dispose()}})}function i0(i,e,t,n=.9){if(Me.matches)return;let r=sn(22),a=Array.from({length:r},(u,d)=>{let p=d*2.4,f=(Math.random()-.3)*n;return se(Math.cos(p)*n,f,Math.sin(p)*n)}),s=new at(new Float32Array(r*3),3),o=new Be().setAttribute("position",s),l=Wo.clone();l.color.set(e),l.size=.085;let c=new Rn(o,l);c.frustumCulled=!1;let h=It(Dn,e,.3,0);Ke.add(c,h),St({duration:t,render(u){a.forEach((d,p)=>{let f=1-((u*1.6+p/r)%1)**.7;s.setXYZ(p,i.x+d.x*f,i.y+d.y*f,i.z+d.z*f)}),s.needsUpdate=!0,l.opacity=Math.min(1,u*6)*(1-u**4),h.position.copy(i),h.scale.setScalar(.25+.75*u),h.material.opacity=.85*u*(1-u**6)},clear(){c.removeFromParent(),h.removeFromParent(),o.dispose(),l.dispose(),h.material.dispose()}})}var Ox=new bt({color:9279654,roughness:.86,metalness:.12,flatShading:!0});function _p(i,e,t,n,{arc:r=.5,bend:a=0,wobble:s=0,size:o=.5,delay:l=0,rock:c=!1,tail:h=18}={}){if(Me.matches)return;let u=It(Dn,t,o,0),d=It(yp,16777215,o*.75,0),p=se(e.z-i.z,0,-(e.x-i.x)).normalize(),f=new at(new Float32Array(h*3),3),v=new Be().setAttribute("position",f),m=Wo.clone();m.color.set(t),m.size=o*.36,m.opacity=0;let g=new Rn(v,m);g.frustumCulled=!1;let b=c?new je(Yg,Ox):null;b&&(b.scale.setScalar(o*3.2),b.castShadow=!1),u.renderOrder=d.renderOrder=7,Ke.add(u,d,g),b&&Ke.add(b);let x=Ee+l,y=se(),_=!1;St({start:x,duration:n,render(M){if(Ee<x)return;let T=M*M*(1.6-.6*M),C=Math.sin(T*Math.PI);if(y.copy(i).lerp(e,T),y.y+=C*r,y.addScaledVector(p,C*a+Math.sin(T*Math.PI*3)*s*(1-T)),!_){_=!0;for(let P=0;P<h;P++)f.setXYZ(P,y.x,y.y,y.z)}f.array.copyWithin(3,0,(h-1)*3),f.setXYZ(0,y.x,y.y,y.z),f.needsUpdate=!0,u.position.copy(y),d.position.copy(y),d.material.rotation+=.35,u.scale.setScalar(o*(1+.25*C)),d.scale.setScalar(o*.75*(.8+.4*C)),u.material.opacity=.95,d.material.opacity=c?.35:.9,m.opacity=.85,b&&(b.position.copy(y),b.rotation.set(M*9,M*7,M*5))},clear(){for(let M of[u,d,g,b])M?.removeFromParent();v.dispose(),m.dispose(),u.material.dispose(),d.material.dispose()}})}function Fx(i,e,t,n,r){if(Me.matches)return;let a=sn(70),s=Array.from({length:a},()=>({phase:Math.random(),side:(Math.random()-.5)*2,lift:(Math.random()-.5)*2})),o=se(e.z-i.z,0,-(e.x-i.x)).normalize(),l=new at(new Float32Array(a*3),3),c=new Be().setAttribute("position",l),h=Wo.clone();h.color.set(t),h.size=.22;let u=new Rn(c,h);u.frustumCulled=!1,Ke.add(u),$t(i,e,n,.12,.12,r+.25,.12),$t(i,e,t,.05,.08,r+.2,-.14),$t(i,e,16777215,.08,.035,r+.15),ni(i,t,1.1,r+.2),St({duration:r+.25,render(d){let p=Math.min(1,d*(r+.25)/r);s.forEach((f,v)=>{let m=(d*2.4+f.phase)%1*p,g=.06+.34*m;l.setXYZ(v,i.x+(e.x-i.x)*m+o.x*f.side*g,i.y+(e.y-i.y)*m+f.lift*g*.7,i.z+(e.z-i.z)*m+o.z*f.side*g)}),l.needsUpdate=!0,h.opacity=Math.min(1,d*8)*(1-De((d-.8)/.2))},clear(){u.removeFromParent(),c.dispose(),h.dispose()}})}var r0=new Sr(.15,1,5);r0.translate(0,.5,0);var Fg={grove:[5061154,3103260],bastion:[8359065,1845814],ember:[3809304,12072972],tide:[10476786,2060179],lumen:[15983536,11041300],veil:[3811932,4860576]};function a0(i,e,t=1.15){if(Me.matches)return;let[n,r]=Fg[e]??Fg.bastion,a=new bt({color:n,emissive:r,emissiveIntensity:.9,roughness:.7,flatShading:!0}),s=Yt.heightAt(i.x,i.z),o=Array.from({length:6},(l,c)=>{let h=c*1.05+Math.random()*.5,u=c?.22+Math.random()*.36:0,d=new je(r0,a);return d.position.set(i.x+Math.cos(h)*u,s-.02,i.z+Math.sin(h)*u),d.rotation.set(Math.sin(h)*u*.9,h,-Math.cos(h)*u*.9),d.castShadow=!1,Ke.add(d),{object:d,tall:c?.55+Math.random()*.5:1.25,wait:c*.035}});St({duration:t,render(l){let c=l*t;for(let{object:h,tall:u,wait:d}of o){let p=dt((c-d)/.11),f=1+.22*Math.sin(p*Math.PI),v=De((l-.62)/.38);h.scale.set(1+.3*(1-p),Math.max(.001,u*p*f*(1-v)),1+.3*(1-p))}},clear(){for(let{object:l}of o)l.removeFromParent();a.dispose()}})}function Bx(i,e,t,n,r){if(Me.matches)return;let a=5,s=0;St({duration:n,render(o){for(;s<a&&o>=s/a;){let l=i.clone().lerp(e,(s+.5)/a);l.y=Yt.heightAt(l.x,l.z)+.04,ze(l,t,.5+.08*s,.4),r==="grove"?ti(l.clone().add(se(0,.2,0)),.35):s%2===0&&ei(l),s+=1}},clear(){}})}var zx=new Set(["cast","volley","breath","erupt"]),Gx={jab:.9,dash:.86,ram:.78,sweep:.94,roll:.74,dive:.76,slam:.84,blink:.86,pounce:.8,core:.88},Bg=(i,e="")=>{let t=2166136261;for(let n of i+e)t=Math.imul(t^n.charCodeAt(0),16777619);return(t>>>0)/4294967296},pp=new Map;function Ni(i){if(pp.has(i))return pp.get(i);let e=Ln[i],t=Pt[i]??{},n=Bg(i),r=Bg(i,"*"),a=!!(Ht[i]?.motion&&!Ht[i].auto),s=t.pace??1,o=t.profile??"core";!a&&!kc[i]&&(e.archetype==="rooted"?o="erupt":e.archetype==="serpent"&&n<.56?o="breath":e.archetype==="floater"&&o!=="dive"?o=r<.45?"volley":"cast":o==="ram"&&e.archetype==="quad"&&n<.42?o="pounce":o==="ram"&&e.archetype==="biped"&&n<.5?o="slam":e.faction==="veil"&&(o==="dash"||o==="jab")&&(o="blink"));let l=new fe(on(i)).offsetHSL((n-.5)*.07,0,(r-.5)*.08),c={kind:o,staged:a,ranged:zx.has(o),side:n<.5?-1:1,roll:(r-.5)*2.2,combo:!a&&(o==="jab"||o==="dash")&&s>=1.28,heavy:o==="ram"||o==="slam"||o==="roll",gap:Gx[o]??.88,grade:{common:1,rare:1.1,epic:1.25,legendary:1.42}[e.rarity]??1,hue:l.getHex(),echo:l.clone().lerp(c0,.55).getHex()};return pp.set(i,c),c}var In=1.25,Vx=(i,e)=>{let t=Ni(i),n=(e?.72:.58)+(t.heavy?.06:0),r=t.ranged?.34:.14,a=e?1:.85;return{windUp:n,travel:r,after:a,seconds:(n+r+a)*In}};function Hx(i,e){let t=Ni(i),n=t.ranged,r=n?.5:t.heavy?.36:.46,a=n?.74:.59,s=e.windUp+e.travel+e.after,o=e.windUp/s,l=(e.windUp+e.travel)/s;return{a:o,b:l,from:r,hitAt:a,at:c=>c<o?c/o*r:c<l?r+(c-o)/(l-o)*(a-r):a+(c-l)/(1-l)*(1-a)}}var Wx=(i,e)=>ii(i)?Ni(i).ranged?1.7:e?1.5:1.14:.73;var Ho=.62*In,jx=.5*In;function Cp(i){let e=[0,1].filter(h=>i.damage[1-h]>0);if(e.length===2){let h=d=>Pt[i.ids[d]]?.pace??1;(i.fallen[0]!==i.fallen[1]?i.fallen[0]?0:1:h(1)>h(0)?1:0)===1&&e.reverse()}let t=i.fallen[0]&&i.fallen[1]&&e.length===2,n=[],r=[],a=Ho+.1*In,s=a;for(let h of e){let u=Vx(i.ids[h],i.fallen[1-h]);r[h]=u,n[h]=a,s=Math.max(s,a+u.seconds),t||(a+=u.seconds)}let o=i.fallen.some(Boolean),l=i.fallen[0]!==i.fallen[1]&&i.ids.every(ii),c=(o?l?1.4:1.1:.2)*In;return{order:e,starts:n,beats:r,together:t,close:s,length:s+c}}function qx(i,e,t,n){i.beginPath(),i.moveTo(e,t+n*.9),i.bezierCurveTo(e-n*1.5,t-n*.05,e-n*.75,t-n*1.15,e,t-n*.42),i.bezierCurveTo(e+n*.75,t-n*1.15,e+n*1.5,t-n*.05,e,t+n*.9),i.closePath()}function Xx(){let i=document.createElement("canvas");i.width=512,i.height=128;let e=new mn(i);e.colorSpace=Ze;let t=new ta(new yr({map:e,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return t.renderOrder=40,{canvas:i,map:e,sprite:t,ink:i.getContext("2d")}}function Pp(i,e,t,n=0){let{ink:r,canvas:a}=i;r.clearRect(0,0,a.width,a.height),r.lineJoin="round";let s=(o,l,c,h,u)=>{if(qx(r,o,l,c),r.lineWidth=c*.34,r.strokeStyle="#1b0d10",r.stroke(),h){let d=r.createLinearGradient(0,l-c,0,l+c);d.addColorStop(0,"#ff8a8f"),d.addColorStop(.55,"#f0344b"),d.addColorStop(1,"#b3152f"),r.fillStyle=d,r.fill(),r.fillStyle="#ffffffcc",r.beginPath(),r.ellipse(o-c*.42,l-c*.34,c*.2,c*.13,-.6,0,Math.PI*2),r.fill()}else r.fillStyle=u?"#fff4d6":"#2b2430",r.fill()};if(e<=6){let c=a.width/2-(e-1)*74/2;for(let h=0;h<e;h++)s(c+h*74,64,30,h<t,h>=t&&h<t+n)}else s(190,64,38,t>0,n>0&&t===0),r.font="900 84px Cinzel, Georgia, serif",r.textAlign="left",r.textBaseline="middle",r.lineWidth=14,r.strokeStyle="#1b0d10",r.strokeText(String(t),250,70),r.fillStyle=n?"#fff4d6":"#ffffff",r.fillText(String(t),250,70);i.map.needsUpdate=!0}var Hn=null;function Kx(i){if(Yx(),!i||i.pieces.length!==2||Me.matches)return;let e=i.hit.lifeBefore??i.pieces.map((t,n)=>(t.unit?.life??0)+i.hit.damage[n]);Hn={duel:i,boards:i.pieces.map((t,n)=>{let r=Xx();return r.full=Math.max(1,e[n]),r.left=e[n],r.piece=t,r.pulse=-9,Pp(r,r.full,r.left),Ke.add(r.sprite),r})}}function Yx(){if(Hn){for(let i of Hn.boards)i.sprite.removeFromParent(),i.map.dispose(),i.sprite.material.dispose();Hn=null}}function Jx(){let i=Fs();if(i!==(Hn?.duel??null)&&Kx(i),!Hn)return;let e=Ee-Hn.duel.start,t=Hn.duel.start+Hn.duel.length-Ee,n=De((e-Ho*.5)/(Ho*.5))*De(t/(.3*In));for(let r of Hn.boards){let a=r.piece,s=.92+.7*(a.rig?.bulk??1),o=dt((Gt()-r.pulse)/.45),l=1+.32*Math.sin(o*Math.PI)*(1-o),c=a.hit?.fallen?De((Ee-a.hit.start-.5)/.4):0;if(r.sprite.position.copy(a.current).add(se(0,s,0)),kt/wn<.85&&a.side===0){let d=se(Nt.matrixWorld.elements[0],0,Nt.matrixWorld.elements[2]).normalize();r.sprite.position.copy(a.current).addScaledVector(d,(Hn.duel.side??1)*(.55+.4*(a.rig?.bulk??1))).add(se(0,.75,0))}let h=Nt.position.distanceTo(r.sprite.position),u=h*Math.tan(vt.degToRad(Nt.fov)/2)*(kt<700?.5:.56);r.sprite.scale.set(u*l,u*l/4,1),r.sprite.material.opacity=n*(1-c),r.crackUntil&&Gt()>r.crackUntil&&(r.crackUntil=0,Pp(r,r.full,r.left))}}function s0(i,e,t=!1){let n=Hn?.boards.find(a=>a.piece===i);if(n&&t){n.pulse=Gt();return}if(!n||!e)return;let r=Math.min(n.left,e);n.left-=r,n.pulse=Gt(),n.crackUntil=Gt()+.3,Pp(n,n.full,n.left,r)}function Zx(i,e,t){if(!e||Me.matches)return;let n=document.createElement("canvas");n.width=256,n.height=192;let r=n.getContext("2d");r.font="900 150px Cinzel, Georgia, serif",r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.lineWidth=26,r.strokeStyle="#2a0a08",r.strokeText("\u2212"+e,128,100);let a=r.createLinearGradient(0,30,0,170);a.addColorStop(0,"#fff6c9"),a.addColorStop(.5,t?"#ff9a3a":"#ffd25a"),a.addColorStop(1,t?"#ff4d2e":"#ff8a2e"),r.fillStyle=a,r.fillText("\u2212"+e,128,100);let s=new mn(n);s.colorSpace=Ze;let o=new ta(new yr({map:s,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));o.renderOrder=41;let l=kt/wn<.85,c=i.home.clone().add(se(0,l?.3+.2*(i.rig?.bulk??1):.55+.3*(i.rig?.bulk??1),0)),h=se(Nt.matrixWorld.elements[0],0,Nt.matrixWorld.elements[2]).normalize().multiplyScalar((i.side?-1:1)*(Hn?.duel.side??1)*-.7);l&&h.set(0,0,0),Ke.add(o);let u=Gt(),d=Ee,p=1.35;St({duration:p*In*1.6,render(){let f=Math.max((Gt()-u)/p,(Ee-d)/(p*In)),v=1-Math.pow(1-dt(f/.16),3),m=1+.5*Math.sin(dt(f/.22)*Math.PI)*(1-dt(f/.22));o.position.copy(c).addScaledVector(h,v).add(se(0,(l?.22:.5)*v+.25*De((f-.75)/.25),0));let g=Nt.position.distanceTo(o.position),b=g*Math.tan(vt.degToRad(Nt.fov)/2)*(kt<700,.3)*(t?1.15:1);o.scale.set(b*m,b*m*.75,1),o.material.opacity=dt(f/.05)*(1-De((f-.8)/.2)),o.visible=f<1},clear(){o.removeFromParent(),s.dispose(),o.material.dispose()}})}function Qx(i,e,t,n){let r=Ne(e),a=(1.25+n*.7)*t.grade,s=r.clone().lerp(Ne(i),t.ranged?.08:.22);switch(t.kind){case"jab":Wn(s,t.echo,sn(12),1.5*t.grade,.26,.15),er(s,t.hue,a*.8,t.roll+1.57,.2,.3);break;case"dash":case"blink":er(s,t.hue,a,t.roll+.8,.24),er(s,t.echo,a*.92,t.roll-.8,.3,-.8);break;case"pounce":for(let o of[-.16,0,.16])er(s.clone().add(se(0,o,0)),o?t.hue:t.echo,a*.9,t.roll+.5,.24,.5);break;case"sweep":er(s,t.hue,a*1.35,t.roll*.25,.32,1.5*t.side),Ms(s,t.echo,a*.9,.3);break;case"ram":case"roll":Ms(s,t.hue,a*1.25,.34),Ms(s,16777215,a*.8,.24),Mn(e.home.clone().add(se(0,.12,0)),14208960,14,.7,{spread:.7,rise:.7,gravity:2.2,size:.12});break;case"slam":case"dive":ze(e.home,t.hue,1.5*t.grade,.5),ze(e.home,16777215,2.1*t.grade,.42),Ms(s,t.echo,a,.3),ei(e.home);break;case"erupt":a0(e.home,Ln[i.id].faction),ir(e.home,t.hue,.5);break;case"cast":case"volley":case"breath":Ms(s,t.hue,a*1.1,.36),Wn(s,t.echo,sn(14),1.6*t.grade,.32,.4);break;default:er(s,t.hue,a,t.roll,.26)}t.grade>1.2&&(er(s,16777215,a*1.5,t.roll+2.2,.36,-1.1),Wn(s,t.hue,sn(16),2.2,.4,.3))}function $x(i,e,t,n){let r=Ln[i.id].faction,a=Ne(i).add(se(0,.18,0)).lerp(Ne(e),.12),s=Ne(e);if(rr(a,t.hue,.8*t.grade,.25),t.kind==="breath")return Fx(a,s,t.hue,t.echo,n);if(t.kind==="erupt")return ze(i.home,t.hue,1.3,.5),Bx(i.home,e.home,t.hue,n,r);let o={ember:{arc:.42},tide:{arc:.95},grove:{arc:.3,bend:.55*t.side},bastion:{arc:.7,rock:!0},lumen:{arc:.04},veil:{arc:.2,wobble:.42}}[r]??{};if(t.kind==="volley"){for(let[l,c]of[-1,1,0].entries())_p(a,s,l===2?t.hue:t.echo,n-l*.07-(2-l)*.02,{...o,bend:(o.bend??0)+c*.6,size:.34,delay:l*.07,tail:12});return}_p(a,s,t.hue,n,{...o,size:.5*t.grade}),r==="lumen"&&$t(a,s,t.echo,.04,.03,n+.1)}function Ip(i,e,t,n,r){switch(i){case"ember":Mn(e,16757575,18+Math.round(n*16),1.5,{spread:.5,rise:1.1,gravity:-.9,size:.085}),Mn(e,16734751,10,1,{spread:.9,rise:1.6,gravity:2.4,size:.12});break;case"tide":Mn(e,12578815,22+Math.round(n*14),.8,{spread:1.1,rise:2.3,gravity:7.5,size:.09}),ze(t,13169919,1.5+n*.6,.7),zo(e,9428223,3,.6,.5);break;case"grove":ti(e,.8+n*.5),Mn(e,14284186,10,1.2,{spread:.6,rise:.9,gravity:.6,size:.07});break;case"bastion":ei(t),zo(e.clone().setY(t.y+.25),10335432,4,.75,.9);break;case"lumen":Wn(e,16773826,9,2+n,.42,.5),ir(t,r,.45);break;case"veil":zo(e,8015830,6,1,.85),Mn(e,14137599,12,1.1,{spread:.7,rise:.5,gravity:-.4,size:.075});break}}function ey(i,e,t,n,r=.3){let a=on(i.id),s=dt((t+(n?2:0))/5),o=Ne(e).lerp(Ne(i),r);ni(o,a,1+s*1.1,.2+s*.08),rr(o,a,1+s*.5,.3),Wn(o,a,10+Math.round(s*10),1.1+s*.9,.3),ln(o,a,14+Math.round(s*14),1.06,.61),ze(e.home,a,.84+s*.6,.55),s>.5&&ze(e.home,16777215,1.3+s*.5,.38),Ip(Ln[i.id].faction,o,e.home,s,a),n0(e.home,a,.7+s*.5)}function Lp(i,e,t=!1){let n=ht.querySelector('[data-pawn="'+e+"-"+i.ids[e]+'"]');if(!n)return;let r=n.querySelector("[data-hp]");r&&(r.textContent=r.dataset.hp);let a=n.querySelector(".damage-flag");a&&(a.hidden=!1),n.classList.toggle("unit-hit",i.damage[e]>0),n.classList.toggle("unit-lost",i.fallen[e]&&!t)}function Ut(i,e,t,n){!t||i.events.has(e)||(i.events.add(e),n())}function Nc(i,e,t=0,n=null,r=null){i.motion={type:e,start:Ee+t,events:new Set,target:n,hit:r}}function Ne(i){return i.current.clone().add(se(0,.67,0))}function ty(i,e,t){let n=i.side===0?1:-1,r=i.home.clone().add(se(-.53,0,n*.94));r.y=Yt.heightAt(r.x,r.z)+.025;let a=De((t-.16)/.65),s=r.clone().lerp(i.home,a);if(s.x+=Math.sin(a*Math.PI)*.23,s.z+=(1-a)*.14,s.y=Yt.heightAt(s.x,s.z)+.023,i.card.group.position.copy(r),i.card.group.rotation.y=xn*.72+.18,i.card.group.scale.setScalar(1.1-.25*a),i.card.glowFace.material.opacity=.24+.48*Math.sin(Math.PI*t),i.card.front.material.color.setScalar(1-a*.4),i.card.group.visible=t<.935,t>.16){let o=.35+.65*De((t-.16)/.55),c=Me.matches?0:Math.max(0,Math.sin(a*Math.PI*4))*.105;Or(i,s,"enter",dt((t-.16)/.76),o,.72+n*.2,c+(1-o)*.24)}Ut(e,"portal",t>.11,()=>{rr(r.clone().add(se(0,.84,.18)),on(i.id),1.25,.47),zt("portal",i.id)}),Ut(e,"steps",t>.52,()=>zt("land",i.id)),Ut(e,"land",t>.79,()=>{ze(i.home,on(i.id),.95,.58),ln(i.home,on(i.id),19,.89,.64),zt("land",i.id),h0(i)})}function o0(i,e){return(i===2?-.43:.56)+(e?-.19:.06)}function l0(i){let e=o0(i.lane,i.side),t=se(Math.sin(e),0,Math.cos(e)),n=se(t.z,0,-t.x),r=i.home.clone().addScaledVector(t,-.97).addScaledVector(n,i.side?.46:-.36);return r.y=Yt.heightAt(r.x,r.z)+.037,{angle:e,forward:t,across:n,origin:r,profile:Ht[i.id]}}function ny(i,e,t){let{angle:n,forward:r,across:a,origin:s,profile:o}=e.entrance,{card:l,rig:c,home:h}=i,u=i.id==="skifer",d=i.id==="mossum",p=i.id==="tuffel"||u||o.motion==="stomp",f=o.motion;if(Me.matches){l.group.visible=!1,Or(i,h,"idle",0);return}let v=De(t/(u?.33:.3)),m=De((t-o.crossing)/(u?.58:.54)),g=De((t-.76)/.22),b=De((t-.16)/.27)*(1-De((t-.71)/.27));l.group.position.copy(h).lerp(s,v),l.group.rotation.set(-1.43*(1-v)+Math.sin(t*(d?13:19))*.025*(1-v),n+(d?-.35:.24)*g,(d?.085:-.04)*Math.sin(v*Math.PI)-.17*g),l.group.scale.setScalar(.85+.26*v-.91*g),l.group.visible=t<.975,l.base.visible=!1,l.gate.opening.value=b,l.gate.flow.value=Ee-e.start,l.glowFace.material.opacity=.08+b*.3;let x=s.clone().add(se(0,.92,0)).addScaledVector(r,.14),y=on(i.id);if(t>=o.crossing){let _=s.clone().addScaledVector(r,-o.reach).lerp(h,m),M=Math.sin(m*Math.PI);_.addScaledVector(a,M*o.sway),f==="swim"&&_.addScaledVector(a,Math.sin(m*Math.PI*2)*M*.31),f==="veil"&&_.addScaledVector(a,-Math.sin(m*Math.PI*2)*M*.32),_.y=Yt.heightAt(_.x,_.z)+.023;let T=s.clone().addScaledVector(r,.105-2*De((t-.59)/.22));c.threshold.setFromNormalAndCoplanarPoint(r,T);let C=De((t-.7)/.27),P=Dp(i),B=n+Math.atan2(Math.sin(P-n),Math.cos(P-n))*C,j=Math.max(0,Math.sin(m*Math.PI*(o.beats??(p?2:3))))*o.stride,H=f?M*o.bank:0,X=f==="roll"?M*.65:f==="glide"?-M*.29:M*.11*+!!f;Or(i,_,"enter",dt((t-o.crossing)/.63),1,B,j+M*(o.trail??0),X,H)}Ut(e,"inscription",t>.11,()=>{ze(h,y,.76,.55),zt(u||d||f?"entrance-charge":"charge",i.id)}),Ut(e,"split",t>.32,()=>{rr(x,y,u?.86:.98,.44),f?kx(i,x,a,r):d?ti(x,1.12):ln(x,y,p?23:36,.91,.72),zt(u||d||f?"entrance-open":"portal",i.id)}),Ut(e,"first-foot",t>(u?.66:.6),()=>{let _=i.current.clone().addScaledVector(r,.46);_.y=Yt.heightAt(_.x,_.z)+.028,ze(_,y,p?.9:.63,.48),u||f==="stomp"?ei(_):d||f==="root"||f==="glide"?ti(_,.68,f==="glide"):ln(_,y,p?11:17,.73,.59),(f==="hop"||f==="swim")&&ze(_,o.echo,.59,.55),zt(u||d||f?"entrance-step":"land",i.id)}),Ut(e,"settled",t>.84,()=>{ze(h,y,p?1.15:.88,.58),d||f==="root"?ti(h.clone().add(se(0,.35,0)),1.02):p?ei(h):ln(h,o.accent??y,25,f==="unfurl"||f==="veil"?.74:1.15,.7),zt(u||d||f?"entrance-settle":"land",i.id),h0(i)}),t>=1&&(c.threshold.constant=1e3)}function Dp(i){if(i.row===0){let t=Vo(1-i.side,i.lane);if(t){let n=Fs()?.hit.lane===i.lane;if(!n&&i.side===0&&i.id!=="mossum")return i.lane===2?-.91:1.04;if(n||i.side===0)return Math.atan2(t.home.x-i.home.x,t.home.z-i.home.z)}}let e=i.lane===0?.5:i.lane===2?-.51:.36;return i.side===0?e:-e}var c0=new fe(16777215);function iy(i,e){if(i.skin||(i.skin=[],i.root.traverse(t=>{for(let n of[].concat(t.material??[]))n.emissive&&!i.skin.some(r=>r.material===n)&&i.skin.push({material:n,color:n.emissive.clone(),strength:n.emissiveIntensity})})),!(!e&&!i.glaring)){i.glaring=e>0;for(let{material:t,color:n,strength:r}of i.skin)t.emissive.copy(n).lerp(c0,e),t.emissiveIntensity=r+e*1.5}}function Or(i,e,t,n,r=1,a=Dp(i),s=0,o=0,l=0){let c=i.rig;if(!c)return;c.root.visible=!0,c.root.position.copy(e).add(se(0,s,0));let[h,u,d]=i.stretch??[1,1,1],p=0;if(t==="idle"&&!Me.matches){let _=Ee*2.3+i.home.x*3.1+i.side*1.7,M=Math.sin(_),T=Math.sin(_*.41);u*=1+.014*M,h*=1-.007*M,d*=1-.007*M,l+=T*.018,i.row===0&&Vo(1-i.side,i.lane)&&(o+=.045+.012*M)}if(i.hit&&!Me.matches){let _=(Ee-i.hit.start)/.5;if(_>=0&&_<1){let M=i.hit.soft?.4:1,T=Math.exp(-6*_)*Math.cos(17*_)*M;if(d*=1-.2*T,u*=1+.11*T,h*=1+.07*T,p=(1-dt(_/.17))*M,i.hit.from){let C=e.clone().sub(i.hit.from).setY(0).normalize();c.root.position.addScaledVector(C,(i.hit.soft?.07:.18+.34*(i.hit.power??0))*Math.exp(-5.5*_)*Math.sin(Math.min(1,_*9)*Math.PI/2))}if(Gt()<Go){let C=Gt();c.root.position.x+=Math.sin(C*211)*.022,c.root.position.z+=Math.cos(C*173)*.018}}}iy(c,p);let f=kt<900&&kt/wn<.85?1+yn("stature",.5)*(1-un):1;c.root.scale.set(h,u,d).multiplyScalar(c.scale*.82*r*f);let v=i.heading??a,m=Math.atan2(Math.sin(a-v),Math.cos(a-v));i.heading=v+m*(Me.matches?1:.22),c.root.rotation.set(o,i.heading+(i.spin??0),l,"YXZ"),i.current.copy(e).add(se(0,s,0));let g=t==="attack"&&i.hit&&!Me.matches?Math.sin(dt((Ee-i.hit.start)/.27)*Math.PI):0,b=0,x=0;if(t==="idle"&&!Me.matches){let _=Vo(1-i.side,i.lane)??ks()?.find(T=>T.side!==i.side);if(_&&_!==i){let T=Math.atan2(_.current.x-e.x,_.current.z-e.z);b=vt.clamp(Math.atan2(Math.sin(T-i.heading),Math.cos(T-i.heading)),-.55,.55)}let M=Math.sin(Ee*.37+i.home.x*5.3+i.side*2.1);x=M>.93?(M-.93)*2.4:0}i.look=(i.look??0)+(b-(i.look??0))*.08;let y=Ni(i.id);c.pose({t:Me.matches?0:Ee-Gc,action:t,progress:n,recoil:g,charged:i.unit.awake,facing:i.side?-1:1,look:i.look,tilt:x,style:y.kind+(y.combo?"+":""),hand:y.side,power:i.hit?.power??.4}),i.contact.position.copy(e).add(se(0,.016,0)),i.contact.scale.setScalar(r),i.contact.material.opacity=.75*(1-Math.min(.6,s*1.58)),i.contact.visible=!0}function ry(i,e){let{motion:t,accent:n,echo:r}=Ht[i.id],a=Ne(i),s=Ne(e),o=(l,c,h,u,d,p=0,f=n)=>$t(l,c,f,h,u,d,p);switch(t){case"hop":o(a,s,.23,.041,.44,.17),o(a,s,.46,.026,.55,-.24,r),ln(a,r,26,.76,.47);break;case"swim":o(a,s,-.64,.073,.58,-.34),o(a,s,-.27,.028,.65,.36,r);break;case"unfurl":o(a,s,1.03,.064,.66,.54),ln(s,r,29,.92,.72);break;case"roll":o(a,s,-.48,.093,.65),ze(i.current,r,1.27,.6),ze(e.current,n,1.49,.72);break;case"glide":o(a,s,1.15,.048,.58,-.32),o(a,s,.78,.027,.69,.32,r),ti(s,.79,!0);break;case"root":o(i.current.clone(),s,-.33,.047,.69,.51),o(i.current.clone(),s,-.22,.037,.77,-.49,r),ti(s,1.09);break;case"veil":o(a,s,.62,.05,.6,-.72),o(a,s,.12,.038,.66,.72,r),rr(a,r,.65,.3);break;case"stomp":o(a,s,.58,.087,.59),ze(i.current,r,1.84,.77),ei(i.current),ln(a,n,43,1.42,.71),Ui(.55);break}zt("strike-accent",i.id)}var fp={core:{pull:.17},jab:{pull:.09},dash:{pull:.14,side:.36},ram:{pull:.3,pitch:.34},sweep:{pull:.15,side:-.3,spin:!0},roll:{pull:.2,tumble:!0},dive:{pull:.12,lift:2.3,pitch:.7},blink:{pull:.1},pounce:{pull:.24,lift:1.5,pitch:.52},slam:{pull:.22,lift:2.7,pitch:.38}},kc={kazrith(i,e,t){ir(e.home,16742954,1),Wn(Ne(e),16757575,sn(30),2.6,.6,.6),n0(e.home,t,1.6),Mn(Ne(e),16765562,sn(40),1.2,{rise:1.7,spread:.8})},cindervale(i,e,t){ti(Ne(e),1.8,!0),Mn(Ne(e),16769162,sn(34),1.4,{rise:1.2,gravity:1.4,spread:.9}),ze(e.home,10216314,2,.7),Os(Ne(i),Ne(e),16769162)},aegisaur(i,e,t){Rp(e.home,i.side),ei(e.home),ze(e.home,t,2.2,.7),ze(e.home,16777215,1.5,.5),Ui(.4)},prismane(i,e){let t=Ne(e);for(let[n,r]of[16739179,16765286,8054146,7329535,12165375].entries())Os(t.clone().add(se((n-2)*.5,2.4,-.3)),t,r);rr(t,16777215,2.2,.5),Wn(t,16774084,sn(28),2.4,.5,.2)},lunessa(i,e){let t=Ne(e);zo(t,12165375,sn(26),1.2,1.5),ni(t,15129855,2,.55),ze(e.home,7032790,2.2,.8),ir(e.home,12165375,.9)},bulo(i,e){for(let t of[1.4,2.1,2.9])ze(e.home,7329535,t,.5+t*.12);Mn(Ne(e),13234687,sn(44),1.1,{rise:2.2,gravity:5,spread:1,size:.08}),ni(Ne(e),10479359,1.9,.45)}};function h0(i){let e=Ln[i.id].rarity,t=on(i.id);e==="legendary"?(Me.matches||(ht.dataset.awakening="",Rs=Gt()+1.1),ko(.3,.35),Ui(.5,.6),ir(i.home,t,1.2),ni(Ne(i),t,2.3,.5),Wn(Ne(i),t,sn(24),2.2,.55),ze(i.home,16777215,2.2,.55),Ip(Ln[i.id].faction,Ne(i),i.home,1,t)):e==="epic"?(Ui(.25,.3),ir(i.home,t,.9),ze(i.home,t,1.7,.6),Wn(Ne(i),t,sn(12),1.5,.45)):e==="rare"&&ze(i.home,t,1.35,.55)}function ay(i,e,t){let n=e.target,r=i.id,a=Ni(r),s=on(r),o=a.ranged&&!!i.rig,l=o?.74:.59,c=Math.max(.01,i.home.distanceTo(n.home)),h=Math.max(0,(i.rig?.nose??.5)-.5)*.8+Math.max(0,(n.rig?.nose??.5)-.5)*.5,u=o?.07:e.close?1-(a.gap*(a.staged?1.12:1)+(Pt[r]?.scale??1)*.12+h)/c:r==="ombi"?.4:r==="tuffel"?.11:(Pt[r]?.reach??.24)*.81,d=fp[a.kind]??fp[Pt[r]?.profile]??fp.core,p=o?.4:a.heavy?.36:.46,f=De(t/.3),v=dt((t-p)/(l-.59+.59-p)),m=v*v*(3-2*v)*v;if(a.combo&&e.close){let G=De((t-.33)/.09),Q=De((t-.43)/.06),Z=De((t-.5)/.09);m=G*.95-Q*.15+Z*.2}let g=Math.sin(dt((t-l)/.09)*Math.PI),b=De((t-l-.09)/.3),x=(m*(1+.06*g)-d.pull*f*(1-m))*(1-b),y=Me.matches?0:u*x*(e.together?.52:1),_=Math.sin(v*Math.PI);i.stretch=Me.matches?null:[1+.07*f*(1-v)-.09*_+.05*g,1-.12*f*(1-v)-.07*_+.07*g,1+.05*f*(1-v)+.24*_-.15*g];let M=i.home.clone().lerp(n.home,y),T=Math.atan2(n.home.x-i.home.x,n.home.z-i.home.z);if(r==="ombi"&&!Me.matches&&(M.x+=Math.cos(T)*x*.27,M.z-=Math.sin(T)*x*.27),d.side&&!Me.matches){let G=Math.sin(dt((t-.4)/.22)*Math.PI)*d.side*(a.staged?i.side?-1:1:a.side);M.x+=Math.cos(T)*G,M.z-=Math.sin(T)*G}let C=1,P=T;if(a.kind==="blink"&&e.close&&!Me.matches){let G=De((t-.28)/.1)*(1-De((t-.46)/.07)),Q=De((t-.7)/.08)*(1-De((t-.84)/.09));C=Math.max(.001,1-Math.max(G,Q)),t>.4&&t<.8?(M.copy(i.home).lerp(n.home,u),M.x+=Math.cos(T)*.42*a.side,M.z-=Math.sin(T)*.42*a.side,P=Math.atan2(n.home.x-M.x,n.home.z-M.z)):M.copy(i.home)}M.y=Yt.heightAt(M.x,M.z)+.023;let B=Dp(i),j=De(t/.3)*(1-De((t-l-.08)/.33)),H=Math.atan2(Math.sin(P-B),Math.cos(P-B)),X=B+H*j;if(i.rig){let G=o?t<.5?t*1.18:.59+(t-.5)*.82:t,Q=o?.22*De(t/.42)*(1-De((t-.5)/.12)):0,Z=Me.matches?0:Q+(o?0:Math.sin(dt((t-.43)/.24)*Math.PI)*Math.max(Pt[r].leap,d.lift?.16:0)*(d.lift??1)),te=De(v);i.spin=Me.matches||!d.spin||o?0:Math.PI*2*te*(a.staged?i.side?-1:1:a.side);let ne=Me.matches?0:o?-.16*De(t/.4)*(1-De((t-.47)/.06))+.2*Math.sin(dt((t-.47)/.2)*Math.PI):(d.pitch??0)*_-.1*f*(1-v)+(d.tumble?Math.PI*2*te:0);Or(i,M,"attack",G,C,X,Z,ne)}else i.card.group.position.copy(M),i.card.group.rotation.x=.03+x*.46*(i.side?1:-1);Ut(e,"gather",e.close&&!!i.rig&&t>=.03,()=>zt("charge",r)),Ut(e,"swing",t>=(e.warp&&!o?e.warp.from-.03:.24),()=>{i.rig&&zt("swing",r),r!=="tuffel"&&r!=="skifer"&&!e.close&&Os(Ne(i),Ne(n),s),o&&i0(Ne(i).add(se(0,.2,0)),a.hue,e.beats?e.beats.windUp*.5*In:(.5-.24)*e.seconds)}),Ut(e,"loose",o&&t>=.5,()=>{$x(i,n,a,e.beats?e.beats.travel*In:(l-.5)*e.seconds),zt("strike-accent",r)}),Ut(e,"vanish",a.kind==="blink"&&e.close&&t>=.3,()=>{zo(Ne(i),a.hue,5,.6,.6),ni(Ne(i),a.echo,.9,.25)}),Ut(e,"appear",a.kind==="blink"&&e.close&&t>=.46,()=>{ni(Ne(i),a.hue,1.1,.25),Mn(Ne(i),a.echo,14,.6,{spread:.5,rise:.6,gravity:-.4,size:.08})}),Ut(e,"touch",a.combo&&e.close&&t>=.41,()=>{n.hit={start:Ee,fallen:!1,from:i.home.clone(),soft:!0},er(Ne(n).lerp(Ne(i),.25),a.echo,.9*a.grade,a.roll-1.2,.18,.5),Cg(.03),zt("swing",r)}),Ut(e,"slam",t>=.56&&r==="tuffel",()=>{ze(M,s,1.77,.63),ze(M,12642047,2.12,.7),ln(M,s,31,1.52,.72),ei(M),Ui(.55),zt("slam",r)}),Ut(e,"shale",t>=.53&&r==="skifer",()=>{ze(M,s,1.22,.45),ei(M),zt("slam",r)}),Ut(e,"branches",t>=.42&&r==="mossum",()=>{let G=M.clone().lerp(n.current,.45).add(se(0,.64,0));ti(G,1.04)}),Ut(e,"signature",t>=.49&&a.staged,()=>ry(i,n)),Ut(e,"grand",t>=.3&&!!kc[r]&&i.rig,()=>{ko(.34,.4),ir(i.home,s,.9),ze(i.home,s,1.5,.6)}),Ut(e,"contact",t>=l,()=>{let G=e.hit.damage[n.side],Q=dt((G+(e.hit.fallen[n.side]?2:0))/5),Z=e.close&&n.motion?.type==="attack"&&n.motion.target===i&&!n.motion.events.has("contact"),te=e.hit.fallen[n.side]&&!Z;n.hit={start:Ee,fallen:te,from:i.home.clone(),power:dt(G/4)},e.hit.fallen[n.side]&&Z&&(n.doomed={from:i.home.clone(),hit:e.hit}),kc[r]&&i.rig&&(kc[r](i,n,s),Ui(.45,.5)),e.finale&&(ko(.95,.18),Ui(.9,1),ni(Ne(n),16777215,2.2,.45),Wn(Ne(n),s,sn(26),2.4,.55),ze(n.home,16777215,2.6,.6)),Cg(e.close?te?.25:G>=3?.17:.12:te?.13:G>=3?.09:.06),e.close&&te&&!e.finale&&ko(.25+.32,.3),Ui(te?.8:.22+G*.13,te?.9:.25+G*.12),ey(i,n,G,te,o?.08:.3),i.rig&&!Me.matches&&Qx(i,n,a,Q),window.Animyth.soundscape?.impactLayer?.(dt((G+(te?2:0))/5)),d.lift>2.5&&(Ui(.35),ei(n.home)),i.rig&&zt(a.heavy||a.kind==="erupt"?"slam":"impact",r),n.rig&&te&&zt("fall",n.id),e.hit.fallen[n.side]&&!e.hit.fallen[i.side]&&(i.cheer=Ee+(e.beats?.55*In:(1-l)*(e.seconds??1.5)+.12)),Lp(e.hit,n.side,Z),e.close&&(s0(n,G),Zx(n,G,e.hit.fallen[n.side]||G>=3))})}function sy(i,e,t){let n=on(i.id);if(i.rig?Or(i,i.home,"wake",t):i.card.glowFace.material.opacity=.1+Math.sin(Math.PI*t)*.52,Ut(e,"charge",t>.11,()=>{ze(i.home,n,1.17,.73),i.rig&&zt("charge",i.id)}),Ut(e,"dim",t>.05,()=>{Me.matches||(ht.dataset.awakening="",Rs=Gt()+1.25)}),!Me.matches&&t>.11&&t<.53){let r=De((t-.11)/.42);i.stretch=[1+.05*r,1-.07*r,1+.05*r],Or(i,i.home.clone().add(se(Math.sin(Ee*83)*.012*r,0,0)),"wake",t)}else if(!Me.matches&&t>=.53){let r=Math.exp(-7*(t-.53))*Math.cos(28*(t-.53));i.stretch=[1-.1*r,1+.22*r,1-.1*r],Or(i,i.home,"wake",t)}Ut(e,"awake",t>.53,()=>{let r=Ne(i);ko(.42,.22),Ui(.7,1),ni(r,n,2.6,.5),ir(i.home,n,1.1),Wn(r,n,22,2.2,.5),Ip(Ln[i.id].faction,r,i.home,1,n),ze(i.home,16777215,2.3,.5),ze(i.home,n,1.65,.69),rr(r,n,1.75,.65),ln(r,n,37,1.36,.74),i.id==="tuffel"&&Rp(i.home,i.side),i.id==="mossum"&&ti(Ne(i),1.42),i.rig&&zt("awake",i.id);for(let a of e.neighbours??[])Os(Ne(i),Ne(a),n)})}function oy(i){i.home.lerp(i.wanted,Me.matches?1:.22),i.stride=0;let e=i.stance;if(e&&!Me.matches){let u=De((Ee-e.start)/e.walk),d=De((Ee-e.out)/e.back),p=u*(1-d);i.home.copy(i.wanted).lerp(e.mark,p),i.home.y=Yt.heightAt(i.home.x,i.home.z)+.018;let f=u<1?u:d>0&&d<1?d:0;i.stride=f?Math.abs(Math.sin(f*Math.PI*3))*Math.sin(f*Math.PI):0,d>=1&&(i.stance=null)}else e&&(i.stance=null);i.current.copy(i.home),i.stretch=null,i.spin=0;let{card:t,contact:n,rig:r,motion:a,unit:s}=i;if(t.group.position.copy(i.home),t.group.scale.setScalar(r?1:.7),t.group.rotation.set(.025,i.side===0?.1:-.095,0),t.glowFace.material.opacity=s.awake?.22:.057,t.front.material.color.setScalar(1),t.group.visible=!r,r?.threshold&&!a?.entrance&&(r.threshold.constant=1e3),r&&a?.type==="enter")t.group.visible=Ee>=a.start,r.root.visible=!1,n.visible=!1;else if(r){let u=i.hit?dt((Ee-i.hit.start)/.48):0,d=i.hit?.fallen?De((Ee-i.hit.start)/(i.stance?1.05:.47)):0,p=i.cheer&&!i.hit?.fallen&&!i.doomed&&!Me.matches?(Ee-i.cheer)/1:-1,f=p>0&&p<1&&!(u>0&&u<1),v=i.hit?.fallen?"fall":u>0&&u<1?"hit":f?"cheer":"idle",m=v==="fall"&&!Me.matches?De((d-.45)/.55):0;if(m>0&&!i.hit.released){i.hit.released=!0;let g=on(i.id),b=Ne(i);ni(b,g,1.5,.42),Mn(b,g,34,1.25,{spread:.55,rise:1.5,gravity:-.5}),Mn(b,16777215,12,.9,{spread:.3,rise:2.1,gravity:-.8,size:.07}),i.stance&&Dx(i,b,g)}if(Or(i,i.home,v,v==="fall"?d:f?p:u,1-m,void 0,m*.5+i.stride*.11+(f?Math.abs(Math.sin(p*Math.PI*2))*.34*(1-p*.45):0)),f&&!i.cheered){i.cheered=!0;let g=Ni(i.id).hue;ze(i.home,g,1.4,.6),Mn(Ne(i),Ni(i.id).echo,26,1.1,{spread:.7,rise:1.8,gravity:2.2,size:.09}),Wn(Ne(i),g,sn(10),1.4,.4,.6),zt("awake",i.id),i.stance&&(window.Animyth.soundscape?.cry?.(i.id,{volume:.7}),s0(i,0,!0))}}else n.position.copy(i.home).add(se(0,.013,0)),n.scale.setScalar(.77),n.visible=!0;if(!a||Ee<a.start)return;let o=Ee-a.start,l=a.type==="enter"?a.entrance?a.entrance.profile.seconds:1.63:a.type==="attack"?r?a.seconds??(a.close?1.5:1.14):.73:r?1.28:.7,c=Me.matches?1:dt(o/l),h=a.warp&&c<1?a.warp.at(c):c;a.entrance?ny(i,a,h):a.type==="enter"&&ty(i,a,h),a.type==="attack"&&ay(i,a,h),a.type==="wake"&&sy(i,a,h),h>=1&&(i.motion=null,i.doomed&&(i.hit={start:Ee,fallen:!0,from:i.doomed.from,power:1},Lp(i.doomed.hit,i.side),i.rig&&zt("fall",i.id),i.doomed=null))}function ly(i,e){let t=null,n=null,r=[],a=[];if(_a(""),i.name==="reveal"){let o=Xg(i);for(let l of i.events.filter(c=>c.type==="play")){let c=Lt.get(l.side+"-"+l.id);if(c)if(c.rig){let h=o.find(u=>u.event===l);Nc(c,"enter",Me.matches?0:h?.offset??l.side*.09),h&&(c.motion.entrance=l0(c),a.push({piece:c,entrance:c.motion.entrance,start:c.motion.start})),(!t||c.lane===Ns)&&(t=c)}else ze(c.home,on(c.id),.68,.54),ln(Ne(c),on(c.id),12,.59,.55)}t&&_a(kr("stepsOut",{card:Ln[a[0]?.piece.id??t.id].name}));for(let l of i.events.filter(c=>c.type==="ability")){let c=Lt.get(l.side+"-"+l.id);if(c){if(l.id==="tuffel"){let h=c.motion?.entrance,u=h?c.motion.start-Ee+2.1:.89;St({duration:u,render(){},clear(){let d=h?c.home.clone().addScaledVector(h.across,1.04):c.home;Rp(d,c.side,.72),zt("guard",c.id)}})}if(l.id==="bulo"&&ze(c.home,on(c.id),1.22,.72),l.id==="brontik"&&ze(c.home,on(c.id),1.25,.78),l.id==="rillik"||l.id==="cindervale"){let h=Lt.get(l.side+"-"+l.target);h&&St({duration:1.17,render(){},clear(){let u=on(c.id);Os(Ne(c),Ne(h),u),ze(h.home,u,1.16,.65)}})}}}}else if(i.name==="awaken"){for(let o of i.events.filter(l=>l.type==="wake")){let l=Lt.get(o.side+"-"+o.id);l&&(Nc(l,"wake",.025),l.motion.neighbours=i.events.filter(c=>c.id===o.id&&c.side===o.side&&c.target).map(c=>Lt.get(o.side+"-"+c.target)).filter(Boolean),l.rig&&(!t||l.lane===Ns)&&(t=l))}t&&_a(Ln[t.id].name+" \xB7 "+mp(t.id,"wake"))}else if(i.name==="call")for(let[o,l]of i.events.entries()){let c=l.kind==="gale"?1-l.side:l.side;for(let h of l.ids??[]){let u=Lt.get(c+"-"+h);if(u)for(let[d,p]of[[1.1,1.1],[1.7,1.6],[2.3,2.1]])ze(u.home,px[l.kind],d,p+o*2.3)}}else if(i.name==="clash"){let o=Ee;r=(Me.matches?[]:Ep(i)).map(c=>{let h=Cp(c),u={hit:c,plan:h,start:o,length:h.length,pieces:c.ids.map((d,p)=>Lt.get(p+"-"+d)).filter(Boolean)};if(o+=h.length,u.pieces.length===2){let[d,p]=u.pieces.map(g=>g.wanted),f=d.clone().lerp(p,.5),v=p.clone().sub(d).setY(0).normalize(),m=.92+((Pt[c.ids[0]]?.scale??1)+(Pt[c.ids[1]]?.scale??1))*.2;u.middle=f,u.pieces.forEach((g,b)=>{if(g.rig&&!g.rig.bulk){let y=new gt().setFromObject(g.rig.root).getSize(se(0,0,0));g.rig.bulk=vt.clamp(Math.max(y.x,y.y,y.z)/1.25,1,2.2)||1}let x=f.clone().addScaledVector(v,(b?1:-1)*m);g.stance={mark:x,start:u.start,walk:Ho,out:u.start+h.length-.15*In,back:jx}}),u.middle.y=Yt.heightAt(f.x,f.z)}return u});let l=r[0]?.hit??i.events.find(c=>c.ids.some(ii));l&&(n=l.lane,_a(l.ids.filter(ii).map(c=>mp(c,"strike")).join(" \xB7 ")));for(let c of i.events){let h=c.ids.map((u,d)=>Lt.get(d+"-"+u));for(let[u,d]of h.entries()){let p=h[1-u];if((Me.matches||!c.damage[1-u])&&Lp(c,1-u),!d||!p||!c.damage[1-u])continue;let f=r.find(m=>m.hit===c),v=Me.matches?0:(f?f.start-Ee+f.plan.starts[u]:0)+(d.rig&&d.id==="ombi"?.04:0);Nc(d,"attack",v,p,c),d.motion.close=!!f,d.motion.seconds=f?f.plan.beats[u].seconds:Wx(d.id,!1),d.motion.warp=f&&d.rig?Hx(d.id,f.plan.beats[u]):null,d.motion.beats=f?f.plan.beats[u]:null,d.motion.together=!!f?.plan.together,d.doomed=null,d.cheer=null,d.cheered=!1,d.motion.finale=Wg&&!!f&&f===r.at(-1)&&u===f.plan.order.at(-1)}}}else if(i.name==="score")for(let[o,l]of(e?.lanes??[]).entries()){let c=rp[o];l.winner&&ze(se(c,Yt.heightAt(c,0)+.04,0),xg[l.winner===1?0:1],1.28,.63)}a=a.sort((o,l)=>o.start-l.start);let s=n===null?0:(Cc(0,n,0).z+Cc(1,n,0).z)*.5;r.length&&!Me.matches?e0(r[0].hit):a.length||delete ht.dataset.shot,an=t||n!==null?{lane:t?.lane??n,depth:t?t.home.z+(i.name==="reveal"?t.side?-.31:.31:0):s,phase:i.name,duels:r,arrivals:a,began:Ee,until:r.length?r.at(-1).start+r.at(-1).length+.25:Ee+xp(i)/1e3*zc-.2}:null}function cy(i){if(hp.has(i))return hp.get(i);let e=document.createElement("canvas");e.width=200,e.height=300;let t=e.getContext("2d"),n=Bc[Ln[i].faction].color,r=t.createLinearGradient(0,0,180,270);r.addColorStop(0,"#705a3c"),r.addColorStop(.24,"#171b21"),r.addColorStop(.74,"#131822"),r.addColorStop(1,"#695137"),t.fillStyle=r,t.fillRect(0,0,200,300);for(let[s,o,l]of[[4,7,"#705130"],[10,3,"#f1bc72"],[20,2,n]])t.lineWidth=o,t.strokeStyle=l,t.beginPath(),t.roundRect(s,s,200-s*2,300-s*2,9),t.stroke();t.save(),t.translate(100,150);for(let s of[0,Math.PI/4])t.save(),t.rotate(s),t.strokeStyle=n,t.lineWidth=2,t.strokeRect(-33,-33,66,66),t.restore();t.strokeStyle="#ffdda3",t.lineWidth=4,t.beginPath(),t.moveTo(0,-29),t.quadraticCurveTo(22,-6,0,26),t.quadraticCurveTo(-30,9,0,-29),t.moveTo(0,-10),t.quadraticCurveTo(10,4,0,21),t.quadraticCurveTo(-12,10,0,-10),t.stroke(),t.restore();let a=new mn(e);return a.colorSpace=Ze,hp.set(i,a),a}function hy(i,e){if(_i&&(_i.removeFromParent(),_i.traverse(m=>{m.geometry?.dispose(),m.material?.map!==Dn&&!m.userData.sharedMap&&m.material?.map?.dispose(),m.material?.dispose()}),_i=null),!e||!Ht[e.id]&&e.id!=="bulo")return;let{id:t,lane:n}=e,r=t0(n,i.sides[0].board[n].length),a=2617853;_i=new Ue,Ke.add(_i);let s=(m,g)=>new wt({color:m,opacity:g,transparent:!0,side:Cn,depthWrite:!1,toneMapped:!1});if(Ht[t]){let m=qe(_i,new wt({map:cy(t),toneMapped:!1}),new Bt(.69,1.04),r.x,r.y+.011,r.z,!1);m.rotation.set(-Math.PI/2,0,o0(n,0)),m.userData.sharedMap=!0}if(t!=="bulo")return;let o=document.createElement("canvas");o.width=o.height=96;let l=o.getContext("2d");l.strokeStyle="#9ffff4",l.lineWidth=6,l.lineCap="round",l.beginPath(),l.moveTo(10,55),l.bezierCurveTo(32,61,24,24,50,24),l.bezierCurveTo(70,24,62,54,86,52),l.moveTo(10,71),l.bezierCurveTo(30,77,30,58,47,63),l.bezierCurveTo(63,68,70,78,87,68),l.stroke();let c=new mn(o);c.colorSpace=Ze;let h=qe(_i,new wt({map:c,transparent:!0,depthWrite:!1,toneMapped:!1}),new Bt(.79,.71),r.x,r.y+.057,r.z,!1);h.rotation.x=-Math.PI/2;let u=Animyth.battle.waveDestination(i.sides[1].board,n);if(u===void 0)return;let d=Ps(1,n,0).add(se(0,.62,0)),p=Ps(1,u,0).add(se(0,.15,0)),f=new wr(d,d.clone().lerp(p,.5).add(se(0,1.08,-.35)),p);qe(_i,s(a,.21),new Bn(f,32,.057,6,!1),0,0,0,!1),qe(_i,s(a,.89),new Bn(f,32,.021,6,!1),0,0,0,!1),qe(_i,s(a,.87),new Sr(.115,.3,4),p.x,p.y,p.z,!1).quaternion.setFromUnitVectors(se(0,1,0),f.getTangent(1))}function Is(i,e,t,n=null){if(_n={view:i,phase:e,score:t,planned:n},Wg=i.round>=(i.rounds??6),!ct)return;Ee=Es();let r=new Set;for(let[a,s]of i.sides.entries())for(let[o,l]of s.board.entries())for(let[c,h]of l.entries()){let u=a+"-"+h.id;if(r.add(u),!Lt.has(u)){let p=Ix(h.id,a);p.home.copy(Ps(a,o,c)),p.rig&&(p.rig.root.visible=!1),Lt.set(u,p),!p.rig&&Object.hasOwn(Pt,h.id)&&fs([h.id]).then(function f(){let v=Lt.get(u);if(!v||v.rig||v!==p)return;if(v.motion||_n.phase){setTimeout(f,900);return}Ug(v),Lt.delete(u),Is(_n.view,_n.phase,_n.score,_n.planned);let m=Lt.get(u);m?.rig&&(Nc(m,"enter",.1),Ht[m.id]&&(m.motion.entrance=l0(m)))}).catch(()=>{})}let d=Lt.get(u);d.unit=h,d.lane=o,d.row=c,d.wanted.copy(Ps(a,o,c))}for(let[a,s]of Lt)r.has(a)||(Ug(s),Lt.delete(a));vp=[...ht.querySelectorAll("[data-anchor]")].map(a=>{let[s,o,l,c]=a.dataset.anchor.split("-"),h=s==="drop",u=h?t0(Number(o),Number(l)):s==="seat"?Ps(Number(o),Number(l),Number(c)).add(se(0,.05,o==="0"?.43:.37)):yg(Number(o),[-.02,.12,.46][Number(o)]);return s==="lane"&&(u.y=Yt.heightAt(u.x,u.z)+.065),{element:a,point:u,clearance:h?61:s==="lane"?27:o==="0"?79:0,kind:s,far:s==="seat"&&o!=="0",dropLane:h?Number(o):null,piece:Lt.get(a.dataset.pawn),gutter:a.offsetWidth/2+8,half:a.offsetHeight/2,own:s==="seat"&&o==="0"?Number(l):s==="lane"?Number(o):null,rank:s==="lane"?-1:Number(c)}}),Ap.sync(vp),ht.dataset.phase=e?.name??"idle",ht.dataset.legends=[...Lt.values()].filter(a=>a.rig).map(a=>a.side+"-"+a.id).join(" "),Ls.disabled=!!e||i.outcome!==null||!ks(),Ls.disabled&&jo(),ht.toggleAttribute("data-plan",!!n),(!e||e.name==="score")&&(_a(""),delete ht.dataset.shot),e&&e!==Lg&&ly(e,t),Lg=e,hy(i,n),Up()}function Oc(){let i=ht.getBoundingClientRect();!i.width||!i.height||(kt=i.width,wn=i.height,ct.setSize(kt,wn,!1),Ts.setSize(kt,wn),u0(),Up())}function u0(){Zg=Gg.getBoundingClientRect().top}function d0(){if(nr>=0)return ks()?.[0].lane;if(!an||Ee>=an.until||Me.matches)return;let i=Fs();return i?i.hit.lane:an.arrivals.findLast(e=>Ee>=e.start)?.piece.lane}function Up(i=d0()){let e=[];for(let t of vp){let{element:n,point:r,clearance:a,piece:s,gutter:o}=t,l=Fs()??(i===void 0&&ht.dataset.phase==="clash"&&!Me.matches?an?.duels.at(-1):null),c=!s||(l?l.pieces.includes(s):i===void 0||s.lane===i);if(n.toggleAttribute("data-off-camera",!c),!c)continue;_s.copy(r),i!==void 0&&s?.rig&&_s.copy(s.current).add(se(0,.05,.33));let h=l&&s?.rig&&i!==void 0&&kt/wn<.85,u=0;if(h){let g=-(l.side??1),b=s.rig.bulk??1,x=se(Nt.matrixWorld.elements[0],0,Nt.matrixWorld.elements[2]).normalize();_s.copy(s.current).addScaledVector(x,g*(.3+.22*b)).add(se(0,.42,0)),u=g*(o-4)}_s.project(Nt);let d=vt.clamp((_s.x+1)*kt*.5+u,o,kt-o),f=i===void 0&&kt<900&&kt/wn<.85?t.kind==="lane"?yn("label",70):t.kind==="seat"?t.far?yn("farplate",24):yn("plate",30):0:0,v=(1-_s.y)*wn*.5+f,m=a&&i===void 0?Math.min(v,Zg-a):v;e.push({entry:t,x:d,y:m})}if(i===void 0)for(let t of[0,1,2]){let n=e.filter(a=>a.entry.own===t&&a.entry.half).sort((a,s)=>a.entry.rank<0?-1:s.entry.rank<0?1:s.entry.rank-a.entry.rank),r=1/0;for(let a of n)a.entry.rank>=0&&(a.y=Math.min(a.y,r-a.entry.half-3)),r=Math.min(r,a.y-a.entry.half)}for(let{entry:t,x:n,y:r}of e)t.element.style.setProperty("--pin-x",n.toFixed(1)+"px"),t.element.style.setProperty("--pin-y",r.toFixed(1)+"px")}var zg=new URLSearchParams(location.search),yn=(i,e)=>zg.has(i)?Number(zg.get(i)):e,Mp=0,Ic=new ua;function uy(i,e,t,n){if(i.side)return i.side;let r=new Set(i.pieces.flatMap(c=>[c.rig?.root,c.card.group,c.contact]).filter(Boolean)),a=c=>{for(let h=c;h;h=h.parent)if(r.has(h))return!0;return!1},s=c=>{let h=se(i.middle.x+Math.sin(e*c)*t,i.middle.y+n,i.middle.z+Math.cos(e*c)*t),u=0;for(let d of i.pieces)for(let p of[.25,.9]){let f=d.stance.mark.clone().add(se(0,p,0)),v=f.clone().sub(h);Ic.set(h,v.clone().normalize()),Ic.far=v.length()-.35,Ic.camera=Nt,u+=Ic.intersectObjects(Ke.children,!0).filter(m=>m.object.isMesh&&m.object.visible&&!m.object.material?.transparent&&!a(m.object)).length?1:0}return u},o=i.hit.lane===0?-1:1,l=o;try{let c=s(o);c&&s(-o)<c&&(l=-o)}catch{}return i.side=l}function dy(){let i=kt/wn,e=kt<900||i<.85,t=nr<0?null:ks(),n=!Me.matches&&an&&an.until>Ee,r=n&&an.arrivals.findLast(le=>Ee>=le.start),a=Fs(),s=t||a,o=!t&&a?a.pieces:[],l=a?.hit.lane===1,c=r&&(r.piece.lane===1||r.piece.id==="kazrith"),h=n?Ee-(a?.start??an.began):0,u=t?t[0].lane:r?r.piece.lane:a?.hit.lane??an?.lane,d=n?1:0,p=Gt(),f=vt.clamp((p-Mp)*60,.25,12);Mp=p;let v=Me.matches?1:r?.15:e?.13:.092,m=1-Math.pow(1-v,f);if(un+=((t?1:d)-un)*m,r){let le="entry-"+r.piece.id;ht.dataset.shot!==le&&(ht.dataset.shot=le,_a(kr("stepsOut",{card:Ln[r.piece.id].name})))}a&&e0(a.hit);let g=r?r.entrance.origin.clone().lerp(r.piece.home,.52+.29*De((Ee-r.start-.97)/.69)):null,b=null,x=o.find(le=>le.cheer&&!le.hit?.fallen&&!le.doomed&&Ee>=le.cheer-.2)??null,y=x?De((Ee-x.cheer+.2)/.5):0,_=o.length===2&&a.middle?a.middle.clone():null;_&&x&&_.lerp(x.current,.45*y).setY(a.middle.y);let M=_?De((Ee-a.start)/(Ho*1.15)):1,T=g?.x??_?.x??(t||n?rp[u]*(e?.99:.94):0);up+=(T-up)*m;let C=e&&i<.85,P=dt((i-1)/.8),B=yn("dyaw",C?.36:.7+.28*P),j=_?Math.max(1,...o.map(le=>le.rig?.bulk??1)):1,H=yn("drise",C?6.6:5-.75*P)*(.75+.25*j),X=yn("dreach",C?8.4:9)*(.75+.25*j),G=s&&!t?De(h/(a?.length??2.62)):0,Q=t?Vc:r?r.entrance.angle-.25+.3*De((Ee-r.start)/1.9):_?B*uy(a,B,X,H):s?l?-1.39-.16*G:u===2?-1.01-.32*G:.8+.69*G:n&&an.phase==="clash"?u===2?-.53:.58:n?.56:Qg;xn+=Math.atan2(Math.sin(Q-xn),Math.cos(Q-xn))*m;let Z=Gt(),te=Math.min(.1,Z-Pg);Pg=Z,ws=Math.max(0,ws-te*1.7),Ss=Math.max(0,Ss-te*3.4);let ne=Me.matches?0:ws*ws;dp+=((t?.02:g?.z??_?.z??(n?an.depth:e?i<.85?yn("z",.6):.6:rn.lookDepth))-dp)*m;let ce=e?0:dt((1.72-i)/.36),de=(e?i<.85?yn("w",15.1):13.45:i>2.05?16.3:rn.fieldWidth)*(1+.3*ce),$=0,ae=_&&!b?o[0].current.clone().sub(o[1].current):null,ue=ae?Math.abs(ae.x*Math.cos(xn)-ae.z*Math.sin(xn)):0,pe=0;if(_)for(let le of Lt.values()){if(le.lane!==a.hit.lane)continue;let ge=le.current??le.home;pe=Math.max(pe,Math.abs((ge.x-_.x)*Math.cos(xn)-(ge.z-_.z)*Math.sin(xn)))}let me=Math.max(e?5.85-2.25*$:6.75-2.3*$,ue+(e?2.3:3),(1-$)*(pe*2+(e?1.5:1.9))),A=_?Math.max(yn("dw",C?3.1:4),yn("dh",C?2.6:3.9-.6*P)*i)*(.62+.38*j)*(1+.42*(1-M))*(1-.16*y):0,F=(de-un*(de-(r?e?4.65:5.5:_?A:s?me:e?6.7:8)))*(1-.055*Ss*Ss)/i,L=Me.matches?0:Math.sin((Ee-Gc)*.29)*.09,N=up,w=dp,U=e?i<.85?yn("h",15.5):9.75:rn.elevation,W=(e?9.75:rn.elevation)-(r?e?6:2.74:s?e?5.15+$*.48:2.08+$*1:e?3.45:1.98),k=U+un*((_?_.y+H:W)-U),I=_?X+(1-un)*(rn.distance-X):l?6.12+(1-un)*5.68:rn.distance;Nt.position.set(N+Math.sin(xn)*I+L+(Math.sin(Z*61)+Math.sin(Z*97.3+1.3))*.05*ne,k+(l&&!_?.35*un:0)+(Math.sin(Z*73+2.1)+Math.sin(Z*113.7))*.055*ne,w+Math.cos(xn)*I),yi.set(N,_?(e?.58:rn.lookHeight)*(1-un)+un*(_.y+yn("dlook",.9)):(e?.58:rn.lookHeight)+un*(c?.9:r?.61:.48),w),Nt.aspect=i,Nt.fov=vt.radToDeg(2*Math.atan(F/(2*Nt.position.distanceTo(yi)))),Nt.lookAt(yi);let V=e?0:1-un,O=e&&i<.85?yn("lift",.035)*(1-un):0;Nt.setViewOffset(kt,wn,kt*rn.shiftX*V,wn*(rn.shiftY*V+O),kt,wn),Nt.updateMatrixWorld();let D=xn+.4,Y=yi.x;Oo.position.set(Y+Math.sin(D)*3.7,3.8,yi.z+Math.cos(D)*4.4),Oo.target.position.set(Y,.93,yi.z+.18),Oo.intensity=24+60*un,Fo.position.set(Y-Math.sin(D)*3.3,3.4,yi.z-Math.cos(D)*3.4),Fo.target.position.set(Y,1.12,yi.z-.28),Fo.intensity=8+30*un;let oe=dt(.5-.5*(Math.sin(xn)*-.863+Math.cos(xn)*.505));Bo.position.set(yi.x+Math.sin(xn)*8,6.5,yi.z+Math.cos(xn)*8),Bo.target.position.copy(yi),Bo.intensity=un*yn("fill",2.1)*oe}function p0(i){Uc=requestAnimationFrame(p0),Fc(i)}function Fc(i){if(!ct||Us||document.hidden&&!Dc||document.body.classList.contains("world-open"))return;if(!Ds&&sp){let t=i-sp;Pc=t>30&&t<1500?Pc+1:t>=1500?Pc:0,Pc>=20&&(Ds=!0,ct.setPixelRatio(1),Oc())}sp=i,Ee=Es(),Rs&&Gt()>Rs&&(Rs=0,delete ht.dataset.awakening),dy(),Jx();let e=d0();for(let t of Lt.values())oy(t),e===void 0||t.lane===e||Fs()||(t.rig&&(t.rig.root.visible=!1),t.contact.visible=!1,t.card.group.visible=!1);for(let t=Lc.length-1;t>=0;t--){let n=Lc[t],r=dt((Ee-n.start)/n.duration);n.render(r),r>=1&&(Lc.splice(t,1),n.clear())}Ap.update(Ee,Me.matches,Animyth.placement?.aimedLane()??null),Yt.update(Ee-Gc,Me.matches),Up(e),ct.info.reset(),kt<790||Me.matches?ct.render(Ke,Nt):Ts.render(),ht.dataset.live||(ht.dataset.live="1")}async function py(){try{let i=await wg();ct=new as({canvas:tr,antialias:!0,alpha:!1,powerPreference:"high-performance"}),ct.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35)),ct.localClippingEnabled=!0,ct.info.autoReset=!1,ct.toneMapping=cs,ct.toneMappingExposure=1.28,ct.shadowMap.enabled=!0,ct.shadowMap.type=om,Ts=new vc(ct),Ts.addPass(new xc(Ke,Nt)),Ts.addPass(new us(new re(320,180),.29,.5,.92)),Ts.addPass(new yc),Yt=Eg(Ke,Dn,i),Yt.setPlace(Jg??window.Animyth.place??"ember"),wp(),window.Animyth.bodies&&setTimeout(()=>{window.Animyth.arena.warm(window.Animyth.bodies)},0),document.body.classList.add("battle-live"),ht.dataset.renderer="ready",tr.addEventListener("webglcontextlost",e=>{e.preventDefault(),Us=!0,delete ht.dataset.renderer,document.body.classList.remove("battle-live"),Ls.disabled=!0,jo(),ap.textContent=kr("flatBoard")}),tr.addEventListener("webglcontextrestored",()=>{Us=!1,document.body.classList.add("battle-live"),ht.dataset.renderer="ready",ap.textContent=kr("frontFight"),_n&&Is(_n.view,void 0,_n.score,_n.planned),Oc()}),new ResizeObserver(Oc).observe(ht),new ResizeObserver(u0).observe(Gg),Oc(),_n&&Is(_n.view,_n.phase,_n.score,_n.planned);try{let e=se(0,-60,0),t=se(1.5,-60,0);ze(e,16777215,1,.1),rr(e,16777215,1,.1),ln(e,16777215,4,1,.1),ni(e,16777215,1,.1),Wn(e,16777215,4,1,.1),Mn(e,16777215,4,.1),ir(e,16777215,.1),$t(e,t,16777215,.2,.04,.1),er(e,16777215,1,0,.1),Ms(e,16777215,1,.1),i0(e,16777215,.1),_p(e,t,16777215,.1,{rock:!0}),a0(e,"grove",.1),ei(e),ti(e,.5),Os(e,t,16777215),ct.compile(Ke,Nt)}catch(e){console.warn("Effects could not be prepared ahead.",e)}Uc=requestAnimationFrame(p0)}catch(i){ct=void 0,Uc&&cancelAnimationFrame(Uc),ap.textContent=kr("flatBoard"),console.warn("The 3D arena could not start.",i)}}window.Animyth.arena={sync:Is,skip(){As+=1.6,Tp=0,Go=0,Rs=0,delete ht.dataset.awakening},resetOrbit:jo,preferLane:Mx,placeAt(i){let e=Ap.land(i,Es());!ct||!e||Me.matches||(ln(e.clone().add(se(0,.09,0)),16761708,24,1.05,.59),rr(e.clone().add(se(0,.075,0)),16760167,1.47,.38))},async prepare(i){let e=await Promise.allSettled([...new Set(i.filter(Boolean))].map(t=>fs([t])));for(let t of e)t.status==="rejected"&&console.warn("Could not load a combat model.",t.reason)},duration:i=>ct&&!Us?xp(i):Hg[i.name],async rehearse(i,e,{lane:t=1,damage:n=[2,2],fallen:r=[!1,!1]}={}){await this.prepare([i,e]);let a=l=>[0,1,2].map(c=>c===t?[{id:l,awake:!1,life:3,power:2}]:[]),s={round:1,rounds:4,outcome:null,sides:[{board:a(i)},{board:a(e)}]};Is(s),await new Promise(l=>setTimeout(l,700));let o={name:"clash",events:[{lane:t,ids:[i,e],damage:n,fallen:r}]};return Is(s,o),{seconds:xp(o)/1e3,plan:Cp(o.events[0]),styles:[i,e].map(l=>Ni(l).kind)}},style:i=>Ni(i),async poses(i,e=["attack","hit","fall","cheer","idle"],{frames:t=8,classic:n=!1,turn:r=Math.PI/2,from:a=0,to:s=1}={}){await this.prepare([i]);let o=Io(i,{classic:n}),l=new $r;l.background=new fe(2764602),l.add(new Er(16777215,9080729,6));let c=new Gn(16777215,7);c.position.set(2,4,3),l.add(c),l.add(o.root),o.root.rotation.y=r;let h=new Ei(-1.5,1.5,1.55,-.45,.1,30);h.position.set(0,.6,8),h.lookAt(0,.6,0);let u=240,d=document.createElement("canvas");d.width=u*t,d.height=u*e.length;let p=d.getContext("2d"),f=Ni(i),v=f.kind+(f.combo?"+":""),m=new nn(u*2,u*2),g=new Uint8Array(u*u*16),b=p.createImageData(u*2,u*2),x=document.createElement("canvas");x.width=x.height=u*2;for(let[_,M]of e.entries())for(let T=0;T<t;T++){let C=M==="idle"?0:a+(s-a)*T/(t-1);o.pose({t:M==="idle"?T*.9:1,action:M,progress:C,charged:!1,facing:1,style:v,hand:f.side,power:.7}),ct.setRenderTarget(m),ct.render(l,h),ct.readRenderTargetPixels(m,0,0,u*2,u*2,g),ct.setRenderTarget(null);for(let P=0;P<u*2;P++)b.data.set(g.subarray((u*2-1-P)*u*8,(u*2-P)*u*8),P*u*8);x.getContext("2d").putImageData(b,0,0),p.drawImage(x,T*u,_*u,u,u),p.fillStyle="#fff",p.font="12px sans-serif",p.fillText(M+" "+C.toFixed(2),T*u+5,_*u+14)}m.dispose(),document.getElementById("filmSheet")?.remove();let y=new Image;return y.id="filmSheet",y.src=d.toDataURL("image/jpeg",.9),y.style.cssText="position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:99999",y.onclick=()=>y.remove(),document.body.append(y),{kind:v,bones:!!o.bones,about:o.about}},async film(i,e,{frames:t=12,cols:n=4,from:r=.3,to:a=null,crop:s=1,...o}={}){let l=await this.rehearse(i,e,o),c=Es(),h=a??l.plan.length+.5,u=[Math.round(kt/n),Math.round(wn/n)],d=document.createElement("canvas");d.width=u[0]*n,d.height=u[1]*Math.ceil(t/n);let p=d.getContext("2d");bp=!0;try{for(let v=0;v<t;v++){let m=r+(h-r)*v/(t-1);for(let g=0;g<5;g++)As=c+m-(4-g)*.004,Mp=Gt()-.1,Fc(performance.now());p.drawImage(tr,tr.width*(1-s)/2,tr.height*(1-s)*.62,tr.width*s,tr.height*s,v%n*u[0],Math.floor(v/n)*u[1],u[0],u[1]),p.fillStyle="#fff",p.font="14px sans-serif",p.fillText(m.toFixed(2),v%n*u[0]+6,Math.floor(v/n)*u[1]+16)}}finally{bp=!1,gp=Gt()}document.getElementById("filmSheet")?.remove();let f=new Image;return f.id="filmSheet",f.src=d.toDataURL("image/jpeg",.85),f.style.cssText="position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:99999",f.onclick=()=>f.remove(),document.body.append(f),l},setSpeed(i){zc=1.25*i},snap(i=240){Fc(performance.now());let e=document.createElement("canvas");return e.width=i,e.height=Math.round(i*wn/kt),e.getContext("2d").drawImage(tr,0,0,e.width,e.height),e.toDataURL("image/jpeg",.7)},drive(i=!0){return clearInterval(Dc),Dc=i?setInterval(()=>Fc(performance.now()),16):0,!!Dc},settled(){return new Promise(i=>{let e=()=>!an?.duels.length||Es()>=an.until?i():setTimeout(e,50);e()})},tier:()=>Ds?"light":"full",stats:()=>ct?{calls:ct.info.render.calls,triangles:ct.info.render.triangles,textures:ct.info.memory.textures,geometries:ct.info.memory.geometries,tier:Ds?"light":"full"}:null,bloom(i=12185738){if(ct&&!Us)for(let e of Lt.values())e.home&&(ze(e.home,i,1.25,.9),ze(e.home,16777215,.7,.5))},setPlace(i){return Jg=i,Yt?.setPlace(i),ys[i]?.name??ys.ember.name},rest(i){eg(i)},async warm(i){let e=Rg=Symbol("warm");await ux;for(let t of new Set(i)){if(e!==Rg)return;try{await fs([t]),window.Animyth.trail?.mark("model",t)}catch(n){console.warn("Could not load a combat model.",n),window.Animyth.trail?.mark("model-failed",t)}}},census(){let i={};return Ke?.traverseVisible(e=>{if(!e.isMesh&&!e.isPoints&&!e.isSprite&&!e.isLine)return;let t=e;for(;t.parent&&t.parent!==Ke;)t=t.parent;let n=e,r=[];for(;n&&n!==Ke&&r.length<3;)n.name&&r.unshift(n.name),n=n.parent;let a=(t.name||t.type)+" / "+(r[0]??""),s=i[a]??={meshes:0,shadow:0,tris:0,materials:new Set,geometries:new Set,instanced:0},o=e.geometry,l=o?(o.index?o.index.count:o.attributes.position?.count??0)/3:0;s.meshes++,e.castShadow&&s.shadow++,s.tris+=l*(e.isInstancedMesh?e.count:1),e.isInstancedMesh&&s.instanced++;for(let c of[].concat(e.material??[]))s.materials.add(c.uuid);o&&s.geometries.add(o.uuid)}),Object.entries(i).map(([e,t])=>({name:e,meshes:t.meshes,shadow:t.shadow,tris:Math.round(t.tris),materials:t.materials.size,geometries:t.geometries.size,instanced:t.instanced})).sort((e,t)=>t.meshes-e.meshes)},audio:wx};py();})();
