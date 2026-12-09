(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Mf=1;var fu=0,yl=1,nn=2,bf=0;var Jt=2;var xr=100,xg=101,_g=102;var yg=200,Mg=201,bg=202,Sg=203,jc=204,qc=205,wg=206,Tg=207,Ag=208,Eg=209,Cg=210,Rg=211,Pg=212,Ig=213,Lg=214,Ug=0,Ng=1,Dg=2,Og=3,Bg=4,Fg=5,zg=6,kg=7;var Sf=1,wf=2,Tf=3,Ns=4;var Af=6,Ef=7,Qd="attached",Vg="detached",Cf=300,xs=301,_s=302,Yc=303,Zc=304,Ml=306,Zn=1e3,yr=1001,Sa=1002,Qt=1003,mu=1004;var us=1005;var hn=1006,xa=1007;var gi=1008;var Vi=1009,Rf=1010,Pf=1011,wa=1012,gu=1013,Mr=1014,Nn=1015,zn=1016,vu=1017,xu=1018,ys=1020,If=35902,Lf=1021,Uf=1022,Dn=1023,Nf=1024,Df=1025,Ta=1026,Ms=1027,_u=1028,yu=1029,Of=1030,Mu=1031;var bu=1033,Vo=33776,Go=33777,Ho=33778,Wo=33779,Kc=35840,Jc=35841,$c=35842,Qc=35843,eh=36196,th=37492,nh=37496,ih=37808,rh=37809,sh=37810,ah=37811,oh=37812,lh=37813,ch=37814,hh=37815,uh=37816,dh=37817,ph=37818,fh=37819,mh=37820,gh=37821,Xo=36492,vh=36494,xh=36495,Bf=36283,_h=36284,yh=36285,Mh=36286;var bs=2300,Ss=2301,lc=2302,ds=2400,ps=2401,jo=2402,Gg=2500,bl=2501,Ff=0,Sl=1,Ga=2;var hs="",Je="srgb",Ht="srgb-linear",wl="linear",et="srgb";var jr=7680;var Hg=512,Wg=513,Xg=514,jg=515,qg=516,Yg=517,Zg=518,Kg=519,bh=35044;var ep="300 es",ws=2e3,qo=2001,xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tp=1234567,ms=Math.PI/180,Ts=180/Math.PI;function yn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Vt[255&r]+Vt[r>>8&255]+Vt[r>>16&255]+Vt[r>>24&255]+"-"+Vt[255&e]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[63&t|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[255&n]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function Rt(r,e,t){return Math.max(e,Math.min(t,r))}function Sh(r,e){return(r%e+e)%e}function _a(r,e,t){return(1-t)*r+t*e}function Un(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function nt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var pt={DEG2RAD:ms,RAD2DEG:Ts,generateUUID:yn,clamp:Rt,euclideanModulo:Sh,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:_a,damp:function(r,e,t,n){return _a(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Sh(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(tp=r);let e=tp+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*ms},radToDeg:function(r){return r*Ts},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:nt,denormalize:Un},Q=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Re=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],x=i[0],m=i[3],g=i[6],v=i[1],_=i[4],y=i[7],M=i[2],b=i[5],C=i[8];return s[0]=a*x+o*v+l*M,s[3]=a*m+o*_+l*b,s[6]=a*g+o*y+l*C,s[1]=c*x+h*v+u*M,s[4]=c*m+h*_+u*b,s[7]=c*g+h*y+u*C,s[2]=d*x+p*v+f*M,s[5]=d*m+p*_+f*b,s[8]=d*g+p*y+f*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=t*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*s-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(cc.makeScale(e,t)),this}rotate(e){return this.premultiply(cc.makeRotation(-e)),this}translate(e,t){return this.premultiply(cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cc=new Re;function zf(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Aa(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Jg(){let r=Aa("canvas");return r.style.display="block",r}var np={};function va(r){r in np||(np[r]=!0,console.warn(r))}var Ne={enabled:!0,workingColorSpace:Ht,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===et&&(r.r=vi(r.r),r.g=vi(r.g),r.b=vi(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===et&&(r.r=gs(r.r),r.g=gs(r.g),r.b=gs(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hs?wl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function vi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function gs(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var ip=[.64,.33,.3,.6,.15,.06],rp=[.2126,.7152,.0722],sp=[.3127,.329],ap=new Re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),op=new Re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),qr;Ne.define({[Ht]:{primaries:ip,whitePoint:sp,transfer:wl,toXYZ:ap,fromXYZ:op,luminanceCoefficients:rp,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:ip,whitePoint:sp,transfer:et,toXYZ:ap,fromXYZ:op,luminanceCoefficients:rp,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}});var wh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{qr===void 0&&(qr=Aa("canvas")),qr.width=e.width,qr.height=e.height;let n=qr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=qr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Aa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*vi(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*vi(t[n]/255)):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$g=0,Yo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=yn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(hc(i[a].image)):s.push(hc(i[a]))}else s=hc(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function hc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?wh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qg=0,Dt=class r extends xi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=yn(),this.name="",this.source=new Yo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case yr:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case yr:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null,Dt.DEFAULT_MAPPING=Cf,Dt.DEFAULT_ANISOTROPY=1;var $e=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(p+1)/2,M=(g+1)/2,b=(h+d)/4,C=(u+x)/4,P=(f+m)/4;return _>y&&_>M?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=b/n,s=C/n):y>M?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=b/i,s=P/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=C/s,i=P/s),this.set(n,i,s,t),this}let v=Math.sqrt((m-f)*(m-f)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Th=class extends xi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Dt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Yo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends Th{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zo=class extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ah=class extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],f=s[a+2],x=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=x);if(u!==x||l!==d||c!==p||h!==f){let m=1-o,g=l*d+c*p+h*f+u*x,v=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let M=Math.sqrt(_),b=Math.atan2(M,g*v);m=Math.sin(m*b)/M,o=Math.sin(o*b)/M}let y=o*v;if(l=l*m+d*y,c=c*m+p*y,h=h*m+f*y,u=u*m+x*y,m===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),p=l(i/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uc.copy(this).projectOnVector(e),this.sub(uc)}reflect(e){return this.sub(uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uc=new S,lp=new bt,_t=class{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(s,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),so.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(e.matrixWorld),this.union(so)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ra),ao.subVectors(this.max,ra),Yr.subVectors(e.a,ra),Zr.subVectors(e.b,ra),Kr.subVectors(e.c,ra),Ii.subVectors(Zr,Yr),Li.subVectors(Kr,Zr),ur.subVectors(Yr,Kr);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-ur.z,ur.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,ur.z,0,-ur.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-ur.y,ur.x,0];return!!dc(t,Yr,Zr,Kr,ao)&&(t=[1,0,0,0,1,0,0,0,1],!!dc(t,Yr,Zr,Kr,ao)&&(oo.crossVectors(Ii,Li),t=[oo.x,oo.y,oo.z],dc(t,Yr,Zr,Kr,ao)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Pn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ci=[new S,new S,new S,new S,new S,new S,new S,new S],Pn=new S,so=new _t,Yr=new S,Zr=new S,Kr=new S,Ii=new S,Li=new S,ur=new S,ra=new S,ao=new S,oo=new S,dr=new S;function dc(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){dr.fromArray(r,s);let o=i.x*Math.abs(dr.x)+i.y*Math.abs(dr.y)+i.z*Math.abs(dr.z),l=e.dot(dr),c=t.dot(dr),h=n.dot(dr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var e0=new _t,sa=new S,pc=new S,en=class{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):e0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);let t=sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(sa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(pc)),this.expandByPoint(sa.copy(e.center).sub(pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},hi=new S,fc=new S,lo=new S,Ui=new S,mc=new S,co=new S,gc=new S,_i=class{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){fc.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),Ui.copy(this.origin).sub(fc);let s=.5*e.distanceTo(t),a=-this.direction.dot(lo),o=Ui.dot(this.direction),l=-Ui.dot(lo),c=Ui.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(fc).addScaledVector(lo,d),p}intersectSphere(e,t){hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),i=hi.dot(hi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,i,s){mc.subVectors(t,e),co.subVectors(n,e),gc.crossVectors(mc,co);let a,o=this.direction.dot(gc);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ui.subVectors(this.origin,e);let l=a*this.direction.dot(co.crossVectors(Ui,co));if(l<0)return null;let c=a*this.direction.dot(mc.cross(Ui));if(c<0||l+c>o)return null;let h=-a*Ui.dot(gc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class r{constructor(e,t,n,i,s,a,o,l,c,h,u,d,p,f,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,p,f,x,m)}set(e,t,n,i,s,a,o,l,c,h,u,d,p,f,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Jr.setFromMatrixColumn(e,0).length(),s=1/Jr.setFromMatrixColumn(e,1).length(),a=1/Jr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,x=c*u;t[0]=d+x*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,x=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t0,e,n0)}lookAt(e,t,n){let i=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),Ni.crossVectors(n,on),Ni.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Ni.crossVectors(n,on)),Ni.normalize(),ho.crossVectors(on,Ni),i[0]=Ni.x,i[4]=ho.x,i[8]=on.x,i[1]=Ni.y,i[5]=ho.y,i[9]=on.y,i[2]=Ni.z,i[6]=ho.z,i[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],x=n[6],m=n[10],g=n[14],v=n[3],_=n[7],y=n[11],M=n[15],b=i[0],C=i[4],P=i[8],I=i[12],O=i[1],V=i[5],B=i[9],H=i[13],z=i[2],Z=i[6],Y=i[10],J=i[14],ne=i[3],ce=i[7],$=i[11],X=i[15];return s[0]=a*b+o*O+l*z+c*ne,s[4]=a*C+o*V+l*Z+c*ce,s[8]=a*P+o*B+l*Y+c*$,s[12]=a*I+o*H+l*J+c*X,s[1]=h*b+u*O+d*z+p*ne,s[5]=h*C+u*V+d*Z+p*ce,s[9]=h*P+u*B+d*Y+p*$,s[13]=h*I+u*H+d*J+p*X,s[2]=f*b+x*O+m*z+g*ne,s[6]=f*C+x*V+m*Z+g*ce,s[10]=f*P+x*B+m*Y+g*$,s[14]=f*I+x*H+m*J+g*X,s[3]=v*b+_*O+y*z+M*ne,s[7]=v*C+_*V+y*Z+M*ce,s[11]=v*P+_*B+y*Y+M*$,s[15]=v*I+_*H+y*J+M*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-i*a*p+i*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],x=e[13],m=e[14],g=e[15],v=u*m*c-x*d*c+x*l*p-o*m*p-u*l*g+o*d*g,_=f*d*c-h*m*c-f*l*p+a*m*p+h*l*g-a*d*g,y=h*x*c-f*u*c+f*o*p-a*x*p-h*o*g+a*u*g,M=f*u*l-h*x*l-f*o*d+a*x*d+h*o*m-a*u*m,b=t*v+n*_+i*y+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/b;return e[0]=v*C,e[1]=(x*d*s-u*m*s-x*i*p+n*m*p+u*i*g-n*d*g)*C,e[2]=(o*m*s-x*l*s+x*i*c-n*m*c-o*i*g+n*l*g)*C,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*p-n*l*p)*C,e[4]=_*C,e[5]=(h*m*s-f*d*s+f*i*p-t*m*p-h*i*g+t*d*g)*C,e[6]=(f*l*s-a*m*s-f*i*c+t*m*c+a*i*g-t*l*g)*C,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*p+t*l*p)*C,e[8]=y*C,e[9]=(f*u*s-h*x*s-f*n*p+t*x*p+h*n*g-t*u*g)*C,e[10]=(a*x*s-f*o*s+f*n*c-t*x*c-a*n*g+t*o*g)*C,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*C,e[12]=M*C,e[13]=(h*x*i-f*u*i+f*n*d-t*x*d-h*n*m+t*u*m)*C,e[14]=(f*o*i-a*x*i-f*n*l+t*x*l+a*n*m-t*o*m)*C,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*C,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,x=a*h,m=a*u,g=o*u,v=l*c,_=l*h,y=l*u,M=n.x,b=n.y,C=n.z;return i[0]=(1-(x+g))*M,i[1]=(p+y)*M,i[2]=(f-_)*M,i[3]=0,i[4]=(p-y)*b,i[5]=(1-(d+g))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(f+_)*C,i[9]=(m-v)*C,i[10]=(1-(d+x))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Jr.set(i[0],i[1],i[2]).length(),a=Jr.set(i[4],i[5],i[6]).length(),o=Jr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],In.copy(this);let l=1/s,c=1/a,h=1/o;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=c,In.elements[5]*=c,In.elements[6]*=c,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,t.setFromRotationMatrix(In),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,f;if(o===ws)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==qo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-s),d=(t+e)*c,p=(n+i)*h,f,x;if(o===ws)f=(a+s)*u,x=-2*u;else{if(o!==qo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,x=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Jr=new S,In=new Me,t0=new S(0,0,0),n0=new S(1,1,1),Ni=new S,ho=new S,on=new S,cp=new Me,hp=new bt,Kn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hp.setFromEuler(this),this.setFromQuaternion(hp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Ea=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},i0=0,up=new S,$r=new bt,ui=new Me,uo=new S,aa=new S,r0=new S,s0=new bt,dp=new S(1,0,0),pp=new S(0,1,0),fp=new S(0,0,1),mp={type:"added"},a0={type:"removed"},Qr={type:"childadded",child:null},vc={type:"childremoved",child:null},tt=class r extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new S,t=new Kn,n=new bt,i=new S(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new Re}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(dp,e)}rotateY(e){return this.rotateOnAxis(pp,e)}rotateZ(e){return this.rotateOnAxis(fp,e)}translateOnAxis(e,t){return up.copy(e).applyQuaternion(this.quaternion),this.position.add(up.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dp,e)}translateY(e){return this.translateOnAxis(pp,e)}translateZ(e){return this.translateOnAxis(fp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?uo.copy(e):uo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(aa,uo,this.up):ui.lookAt(uo,aa,this.up),this.quaternion.setFromRotationMatrix(ui),i&&(ui.extractRotation(i.matrixWorld),$r.setFromRotationMatrix(ui),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mp),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a0),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mp),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,r0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,s0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};tt.DEFAULT_UP=new S(0,1,0),tt.DEFAULT_MATRIX_AUTO_UPDATE=!0,tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new S,di=new S,xc=new S,pi=new S,es=new S,ts=new S,gp=new S,_c=new S,yc=new S,Mc=new S,bc=new $e,Sc=new $e,wc=new $e,mi=class r{constructor(e=new S,t=new S,n=new S){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ln.subVectors(e,t),i.cross(Ln);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ln.subVectors(i,t),di.subVectors(n,t),xc.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(di),l=Ln.dot(xc),c=di.dot(di),h=di.dot(xc),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,pi)!==null&&pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return bc.setScalar(0),Sc.setScalar(0),wc.setScalar(0),bc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,n),wc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(bc,s.x),a.addScaledVector(Sc,s.y),a.addScaledVector(wc,s.z),a}static isFrontFacing(e,t,n,i){return Ln.subVectors(n,t),di.subVectors(e,t),Ln.cross(di).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),di.subVectors(this.a,this.b),.5*Ln.cross(di).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;es.subVectors(i,n),ts.subVectors(s,n),_c.subVectors(e,n);let l=es.dot(_c),c=ts.dot(_c);if(l<=0&&c<=0)return t.copy(n);yc.subVectors(e,i);let h=es.dot(yc),u=ts.dot(yc);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(es,a);Mc.subVectors(e,s);let p=es.dot(Mc),f=ts.dot(Mc);if(f>=0&&p<=f)return t.copy(s);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(ts,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return gp.subVectors(s,i),o=(u-h)/(u-h+(p-f)),t.copy(i).addScaledVector(gp,o);let g=1/(m+x+d);return a=x*g,o=d*g,t.copy(n).addScaledVector(es,a).addScaledVector(ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},po={h:0,s:0,l:0};function Tc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ne.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ne.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ne.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ne.workingColorSpace){if(e=Sh(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Tc(a,s,e+1/3),this.g=Tc(a,s,e),this.b=Tc(a,s,e-1/3)}return Ne.toWorkingColorSpace(this,i),this}setStyle(e,t=Je){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Je){let n=kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Je){return Ne.fromWorkingColorSpace(Gt.copy(this),e),65536*Math.round(Rt(255*Gt.r,0,255))+256*Math.round(Rt(255*Gt.g,0,255))+Math.round(Rt(255*Gt.b,0,255))}getHexString(e=Je){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ne.workingColorSpace){Ne.fromWorkingColorSpace(Gt.copy(this),t);let n=Gt.r,i=Gt.g,s=Gt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ne.workingColorSpace){return Ne.fromWorkingColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Je){Ne.fromWorkingColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,i=Gt.b;return e!==Je?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(po);let n=_a(Di.h,po.h,t),i=_a(Di.s,po.s,t),s=_a(Di.l,po.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new pe;pe.NAMES=kf;var o0=0,tn=class extends xi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=yn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=qc,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jc&&(n.blendSrc=this.blendSrc),this.blendDst!==qc&&(n.blendDst=this.blendDst),this.blendEquation!==xr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==jr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==jr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ct=class extends tn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xx=l0();function l0(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var At=new S,fo=new Q,it=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Un(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Un(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Un(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),s=nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bh&&(e.usage=this.usage),e}};var Ko=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Jo=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var we=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}},c0=0,_n=new Me,Ac=new tt,ns=new S,ln=new _t,oa=new _t,Nt=new S,Fe=class r extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zf(e)?Jo:Ko)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Re().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return Ac.lookAt(e),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];ln.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new S,1/0);if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(ln.min,oa.min),ln.expandByPoint(Nt),Nt.addVectors(ln.max,oa.max),ln.expandByPoint(Nt)):(ln.expandByPoint(oa.min),ln.expandByPoint(oa.max))}ln.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Nt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Nt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Nt.fromBufferAttribute(o,c),l&&(ns.fromBufferAttribute(e,c),Nt.add(ns)),i=Math.max(i,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new S,l[P]=new S;let c=new S,h=new S,u=new S,d=new Q,p=new Q,f=new Q,x=new S,m=new S;function g(P,I,O){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,O),d.fromBufferAttribute(s,P),p.fromBufferAttribute(s,I),f.fromBufferAttribute(s,O),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let V=1/(p.x*f.y-f.x*p.y);isFinite(V)&&(x.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(V),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(V),o[P].add(x),o[I].add(x),o[O].add(x),l[P].add(m),l[I].add(m),l[O].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,I=v.length;P<I;++P){let O=v[P],V=O.start;for(let B=V,H=V+O.count;B<H;B+=3)g(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let _=new S,y=new S,M=new S,b=new S;function C(P){M.fromBufferAttribute(i,P),b.copy(M);let I=o[P];_.copy(I),_.sub(M.multiplyScalar(M.dot(I))).normalize(),y.crossVectors(b,I);let O=y.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,O)}for(let P=0,I=v.length;P<I;++P){let O=v[P],V=O.start;for(let B=V,H=V+O.count;B<H;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new it(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new S,s=new S,a=new S,o=new S,l=new S,c=new S,h=new S,u=new S;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let x=0,m=l.length;x<m;x++){p=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new it(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vp=new Me,pr=new _i,mo=new en,xp=new S,go=new S,vo=new S,xo=new S,Ec=new S,_o=new S,_p=new S,yo=new S,Be=class extends tt{constructor(e=new Fe,t=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){_o.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Ec.fromBufferAttribute(u,e),a?_o.addScaledVector(Ec,h):_o.addScaledVector(Ec.sub(t),h))}t.add(_o)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),pr.copy(e.ray).recast(e.near),mo.containsPoint(pr.origin)===!1&&(pr.intersectSphere(mo,xp)===null||pr.origin.distanceToSquared(xp)>(e.far-e.near)**2))return;vp.copy(s).invert(),pr.copy(e.ray).applyMatrix4(vp),n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,pr)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=a[m.materialIndex];for(let v=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));v<_;v+=3)i=Mo(this,g,e,n,c,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);f<x;f+=3)i=Mo(this,a,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=a[m.materialIndex];for(let v=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));v<_;v+=3)i=Mo(this,g,e,n,c,h,u,v,v+1,v+2),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);f<x;f+=3)i=Mo(this,a,e,n,c,h,u,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function Mo(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,go),r.getVertexPosition(l,vo),r.getVertexPosition(c,xo);let h=(function(u,d,p,f,x,m,g,v){let _;if(_=d.side===1?f.intersectTriangle(g,m,x,!0,v):f.intersectTriangle(x,m,g,d.side===0,v),_===null)return null;yo.copy(v),yo.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(yo);return y<p.near||y>p.far?null:{distance:y,point:yo.clone(),object:u}})(r,e,t,n,go,vo,xo,_p);if(h){let u=new S;mi.getBarycoord(_p,go,vo,xo,u),i&&(h.uv=mi.getInterpolatedAttribute(i,o,l,c,u,new Q)),s&&(h.uv1=mi.getInterpolatedAttribute(s,o,l,c,u,new Q)),a&&(h.normal=mi.getInterpolatedAttribute(a,o,l,c,u,new S),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new S,materialIndex:0};mi.getNormal(go,vo,xo,d.normal),h.face=d,h.barycoord=u}return h}var yi=class r extends Fe{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(x,m,g,v,_,y,M,b,C,P,I){let O=y/C,V=M/P,B=y/2,H=M/2,z=b/2,Z=C+1,Y=P+1,J=0,ne=0,ce=new S;for(let $=0;$<Y;$++){let X=$*V-H;for(let j=0;j<Z;j++){let le=j*O-B;ce[x]=le*v,ce[m]=X*_,ce[g]=z,c.push(ce.x,ce.y,ce.z),ce[x]=0,ce[m]=0,ce[g]=b>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(j/C),u.push(1-$/P),J+=1}}for(let $=0;$<P;$++)for(let X=0;X<C;X++){let j=d+X+Z*$,le=d+X+Z*($+1),ae=d+(X+1)+Z*($+1),se=d+(X+1)+Z*$;l.push(j,le,se),l.push(le,ae,se),ne+=6}o.addGroup(p,ne,I),p+=ne,d+=J}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function As(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Yt(r){let e={};for(let t=0;t<r.length;t++){let n=As(r[t]);for(let i in n)e[i]=n[i]}return e}function Vf(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ne.workingColorSpace}var ei={clone:As,merge:Yt},je=class extends tn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ca=class extends tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ws}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new S,yp=new Q,Mp=new Q,vt=class extends Ca{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ts*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ms*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ts*Math.atan(Math.tan(.5*ms*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,yp,Mp),t.subVectors(Mp,yp)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ms*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=-90,Eh=class extends tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new vt(is,1,e,t);i.layers=this.layers,this.add(i);let s=new vt(is,1,e,t);s.layers=this.layers,this.add(s);let a=new vt(is,1,e,t);a.layers=this.layers,this.add(a);let o=new vt(is,1,e,t);o.layers=this.layers,this.add(o);let l=new vt(is,1,e,t);l.layers=this.layers,this.add(l);let c=new vt(is,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ws)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==qo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},$o=class extends Dt{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:xs,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ch=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new $o(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new yi(5,5,5),s=new je({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Be(i,s),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=hn),new Eh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Cc=new S,h0=new S,u0=new Re,cn=class{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Cc.subVectors(n,t).cross(h0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Cc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||u0.getNormalMatrix(e),i=this.coplanarPoint(Cc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fr=new en,bo=new S,Es=class{constructor(e=new cn,t=new cn,n=new cn,i=new cn,s=new cn,a=new cn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],f=i[9],x=i[10],m=i[11],g=i[12],v=i[13],_=i[14],y=i[15];if(n[0].setComponents(l-s,d-c,m-p,y-g).normalize(),n[1].setComponents(l+s,d+c,m+p,y+g).normalize(),n[2].setComponents(l+a,d+h,m+f,y+v).normalize(),n[3].setComponents(l-a,d-h,m-f,y-v).normalize(),n[4].setComponents(l-o,d-u,m-x,y-_).normalize(),t===ws)n[5].setComponents(l+o,d+u,m+x,y+_).normalize();else{if(t!==qo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,x,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){return fr.center.set(0,0,0),fr.radius=.7071067811865476,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(bo.x=i.normal.x>0?e.max.x:e.min.x,bo.y=i.normal.y>0?e.max.y:e.min.y,bo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gf(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function d0(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var St=class r extends Fe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let _=0;_<c;_++){let y=_*u-s;f.push(y,-v,0),x.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let _=v+c*g,y=v+c*(g+1),M=v+1+c*(g+1),b=v+1+c*g;p.push(_,y,b),p.push(y,M,b)}this.setIndex(p),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ie={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},de={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},envMapRotation:{value:new Re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},Yn={basic:{uniforms:Yt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Yt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new pe(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Yt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Yt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Yt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new pe(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Yt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Yt([de.points,de.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Yt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Yt([de.common,de.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Yt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Yt([de.sprite,de.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Re}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:Yt([de.common,de.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:Yt([de.lights,de.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Yn.physical={uniforms:Yt([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var So={r:0,b:0,g:0},mr=new Kn,p0=new Me;function f0(r,e,t,n,i,s,a){let o=new pe(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function x(m,g){m.getRGB(So,Vf(r)),n.buffers.color.setClear(So.r,So.g,So.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,x(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,x(o,h)},render:function(m){let g=!1,v=f(m);v===null?x(o,h):v&&v.isColor&&(x(v,1),g=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,g){let v=f(g);v&&(v.isCubeTexture||v.mapping===Ml)?(c===void 0&&(c=new Be(new yi(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:As(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),mr.copy(g.backgroundRotation),mr.x*=-1,mr.y*=-1,mr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(mr)),c.material.toneMapped=Ne.getTransfer(v.colorSpace)!==et,u===v&&d===v.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=v,d=v.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Be(new St(2,2),new je({name:"BackgroundMaterial",uniforms:As(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(v.colorSpace)!==et,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),u===v&&d===v.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=v,d=v.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function m0(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(g){return r.bindVertexArray(g)}function l(g){return r.deleteVertexArray(g)}function c(g){let v=[],_=[],y=[];for(let M=0;M<t;M++)v[M]=0,_[M]=0,y[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:_,attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let v=0,_=g.length;v<_;v++)g[v]=0}function u(g){d(g,0)}function d(g,v){let _=s.newAttributes,y=s.enabledAttributes,M=s.attributeDivisors;_[g]=1,y[g]===0&&(r.enableVertexAttribArray(g),y[g]=1),M[g]!==v&&(r.vertexAttribDivisor(g,v),M[g]=v)}function p(){let g=s.newAttributes,v=s.enabledAttributes;for(let _=0,y=v.length;_<y;_++)v[_]!==g[_]&&(r.disableVertexAttribArray(_),v[_]=0)}function f(g,v,_,y,M,b,C){C===!0?r.vertexAttribIPointer(g,v,_,M,b):r.vertexAttribPointer(g,v,_,y,M,b)}function x(){m(),a=!0,s!==i&&(s=i,o(s.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(g,v,_,y,M){let b=!1,C=(function(P,I,O){let V=O.wireframe===!0,B=n[P.id];B===void 0&&(B={},n[P.id]=B);let H=B[I.id];H===void 0&&(H={},B[I.id]=H);let z=H[V];return z===void 0&&(z=c(r.createVertexArray()),H[V]=z),z})(y,_,v);s!==C&&(s=C,o(s.object)),b=(function(P,I,O,V){let B=s.attributes,H=I.attributes,z=0,Z=O.getAttributes();for(let Y in Z)if(Z[Y].location>=0){let J=B[Y],ne=H[Y];if(ne===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor)),J===void 0||J.attribute!==ne||ne&&J.data!==ne.data)return!0;z++}return s.attributesNum!==z||s.index!==V})(g,y,_,M),b&&(function(P,I,O,V){let B={},H=I.attributes,z=0,Z=O.getAttributes();for(let Y in Z)if(Z[Y].location>=0){let J=H[Y];J===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let ne={};ne.attribute=J,J&&J.data&&(ne.data=J.data),B[Y]=ne,z++}s.attributes=B,s.attributesNum=z,s.index=V})(g,y,_,M),M!==null&&e.update(M,r.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,(function(P,I,O,V){h();let B=V.attributes,H=O.getAttributes(),z=I.defaultAttributeValues;for(let Z in H){let Y=H[Z];if(Y.location>=0){let J=B[Z];if(J===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let ne=J.normalized,ce=J.itemSize,$=e.get(J);if($===void 0)continue;let X=$.buffer,j=$.type,le=$.bytesPerElement,ae=j===r.INT||j===r.UNSIGNED_INT||J.gpuType===gu;if(J.isInterleavedBufferAttribute){let se=J.data,A=se.stride,w=J.offset;if(se.isInstancedInterleavedBuffer){for(let N=0;N<Y.locationSize;N++)d(Y.location+N,se.meshPerAttribute);P.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let N=0;N<Y.locationSize;N++)u(Y.location+N);r.bindBuffer(r.ARRAY_BUFFER,X);for(let N=0;N<Y.locationSize;N++)f(Y.location+N,ce/Y.locationSize,j,ne,A*le,(w+ce/Y.locationSize*N)*le,ae)}else{if(J.isInstancedBufferAttribute){for(let se=0;se<Y.locationSize;se++)d(Y.location+se,J.meshPerAttribute);P.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let se=0;se<Y.locationSize;se++)u(Y.location+se);r.bindBuffer(r.ARRAY_BUFFER,X);for(let se=0;se<Y.locationSize;se++)f(Y.location+se,ce/Y.locationSize,j,ne,ce*le,ce/Y.locationSize*se*le,ae)}}else if(z!==void 0){let ne=z[Z];if(ne!==void 0)switch(ne.length){case 2:r.vertexAttrib2fv(Y.location,ne);break;case 3:r.vertexAttrib3fv(Y.location,ne);break;case 4:r.vertexAttrib4fv(Y.location,ne);break;default:r.vertexAttrib1fv(Y.location,ne)}}}}p()})(g,v,_,y),M!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:x,resetDefaultState:m,dispose:function(){x();for(let g in n){let v=n[g];for(let _ in v){let y=v[_];for(let M in y)l(y[M].object),delete y[M];delete v[_]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let v=n[g.id];for(let _ in v){let y=v[_];for(let M in y)l(y[M].object),delete y[M];delete v[_]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let v in n){let _=n[v];if(_[g.id]===void 0)continue;let y=_[g.id];for(let M in y)l(y[M].object),delete y[M];delete _[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function g0(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function v0(r,e,t,n){let i;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(d){return d===Dn||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Vi&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Nn&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function x0(r){let e=this,t=null,n=0,i=!1,s=!1,a=new cn,o=new Re,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,x=null;if(f!==0){if(x=l.value,p!==!0||x===null){let m=d+4*f,g=u.matrixWorldInverse;o.getNormalMatrix(g),(x===null||x.length<m)&&(x=new Float32Array(m));for(let v=0,_=d;v!==f;++v,_+=4)a.copy(h[v]).applyMatrix4(g,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,x}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,x=h.clipShadows,m=r.get(h);if(!i||p===null||p.length===0||s&&!x)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=s?0:n,v=4*g,_=m.clippingState||null;l.value=_,_=c(p,u,v,d);for(let y=0;y!==v;++y)_[y]=t[y];m.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function _0(r){let e=new WeakMap;function t(i,s){return s===Yc?i.mapping=xs:s===Zc&&(i.mapping=_s),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Yc||s===Zc){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new Ch(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Gi=class extends Ca{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bp=[.125,.215,.35,.446,.526,.582],la=20,Rc=new Gi,Sp=new pe,Pc=null,Ic=0,Lc=0,Uc=!1,vr=(1+Math.sqrt(5))/2,rs=1/vr,wp=[new S(-vr,rs,0),new S(vr,rs,0),new S(-rs,0,vr),new S(rs,0,vr),new S(0,vr,-rs),new S(0,vr,rs),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)],Qo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Pc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ap(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pc,Ic,Lc),this._renderer.xr.enabled=Uc,e.scissorTest=!1,wo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xs||e.mapping===_s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:zn,format:Dn,colorSpace:Ht,depthBuffer:!1},i=Tp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+bp.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=bp[d-a+4-1]:d===0&&(f=0),c.push(f);let x=1/(p-2),m=-x,g=1+x,v=[m,m,g,m,g,g,m,m,g,g,m,g],_=6,y=6,M=3,b=2,C=1,P=new Float32Array(M*y*_),I=new Float32Array(b*y*_),O=new Float32Array(C*y*_);for(let B=0;B<_;B++){let H=B%3*2/3-1,z=B>2?0:-1,Z=[H,z,0,H+2/3,z,0,H+2/3,z+1,0,H,z,0,H+2/3,z+1,0,H,z+1,0];P.set(Z,M*y*B),I.set(v,b*y*B);let Y=[B,B,B,B,B,B];O.set(Y,C*y*B)}let V=new Fe;V.setAttribute("position",new it(P,M)),V.setAttribute("uv",new it(I,b)),V.setAttribute("faceIndex",new it(O,C)),o.push(V),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(la),h=new S(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:la,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Su(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,Rc)}_sceneToCubeUV(e,t,n,i){let s=new vt(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Sp),l.toneMapping=0,l.autoClear=!1;let u=new ct({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Be(new yi,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(Sp),p=!0);for(let x=0;x<6;x++){let m=x%3;m===0?(s.up.set(0,a[x],0),s.lookAt(o[x],0,0)):m===1?(s.up.set(0,0,a[x]),s.lookAt(0,o[x],0)):(s.up.set(0,a[x],0),s.lookAt(0,0,o[x]));let g=this._cubeSize;wo(i,m*g,x>2?g:0,g,g),l.setRenderTarget(i),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===xs||e.mapping===_s;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ep()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ap());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Be(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;wo(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Rc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=wp[(i-s-1)%wp.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Be(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,x=isFinite(s)?1+Math.floor(3*f):la;x>la&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to 20`);let m=[],g=0;for(let y=0;y<la;++y){let M=y/f,b=Math.exp(-M*M/2);m.push(b),y===0?g+=b:y<x&&(g+=2*b)}for(let y=0;y<m.length;y++)m[y]=m[y]/g;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-n;let _=this._sizeLods[i];wo(t,3*_*(i>v-4?i-v+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,Rc)}};function Tp(r,e,t){let n=new Zt(r,e,t);return n.texture.mapping=Ml,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wo(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Ap(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ep(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Su(){return`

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
	`}function y0(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Yc||s===Zc,o=s===xs||s===_s;if(a||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new Qo(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Qo(r)),l=a?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function M0(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&va("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function b0(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let x=h.array;d=h.version;for(let m=0,g=x.length;m<g;m+=3){let v=x[m+0],_=x[m+1],y=x[m+2];c.push(v,_,_,y,y,v)}}else{if(u===void 0)return;{let x=u.array;d=u.version;for(let m=0,g=x.length/3-1;m<g;m+=3){let v=m+0,_=m+1,y=m+2;c.push(v,_,_,y,y,v)}}}let p=new(zf(c)?Jo:Ko)(c,1);p.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function S0(r,e,t){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function w0(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function T0(r,e,t){let n=new WeakMap,i=new $e;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let P=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),f===!0&&(v=3);let _=a.attributes.position.count*v,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*y*4*h),b=new Zo(M,_,y,h);b.type=Nn,b.needsUpdate=!0;let C=4*v;for(let I=0;I<h;I++){let O=x[I],V=m[I],B=g[I],H=_*y*4*I;for(let z=0;z<O.count;z++){let Z=z*C;d===!0&&(i.fromBufferAttribute(O,z),M[H+Z+0]=i.x,M[H+Z+1]=i.y,M[H+Z+2]=i.z,M[H+Z+3]=0),p===!0&&(i.fromBufferAttribute(V,z),M[H+Z+4]=i.x,M[H+Z+5]=i.y,M[H+Z+6]=i.z,M[H+Z+7]=0),f===!0&&(i.fromBufferAttribute(B,z),M[H+Z+8]=i.x,M[H+Z+9]=i.y,M[H+Z+10]=i.z,M[H+Z+11]=B.itemSize===4?i.w:1)}}u={count:h,texture:b,size:new Q(_,y)},n.set(a,u),a.addEventListener("dispose",P)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function A0(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var el=class extends Dt{constructor(e,t,n,i,s,a,o,l,c,h=1026){if(h!==Ta&&h!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ta&&(n=Mr),n===void 0&&h===Ms&&(n=ys),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Qt,this.minFilter=l!==void 0?l:Qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Hf=new Dt,Cp=new el(1,1),Wf=new Zo,Xf=new Ah,jf=new $o,Rp=[],Pp=[],Ip=new Float32Array(16),Lp=new Float32Array(9),Up=new Float32Array(4);function Ds(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Rp[i];if(s===void 0&&(s=new Float32Array(i),Rp[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Pt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function It(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Tl(r,e){let t=Pp[e];t===void 0&&(t=new Int32Array(e),Pp[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function E0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function C0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2fv(this.addr,e),It(t,e)}}function R0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;r.uniform3fv(this.addr,e),It(t,e)}}function P0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4fv(this.addr,e),It(t,e)}}function I0(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Up.set(n),r.uniformMatrix2fv(this.addr,!1,Up),It(t,n)}}function L0(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Lp.set(n),r.uniformMatrix3fv(this.addr,!1,Lp),It(t,n)}}function U0(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Ip.set(n),r.uniformMatrix4fv(this.addr,!1,Ip),It(t,n)}}function N0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function D0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2iv(this.addr,e),It(t,e)}}function O0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;r.uniform3iv(this.addr,e),It(t,e)}}function B0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4iv(this.addr,e),It(t,e)}}function F0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function z0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2uiv(this.addr,e),It(t,e)}}function k0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;r.uniform3uiv(this.addr,e),It(t,e)}}function V0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4uiv(this.addr,e),It(t,e)}}function G0(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(Cp.compareFunction=515,s=Cp):s=Hf,t.setTexture2D(e||s,i)}function H0(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Xf,i)}function W0(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||jf,i)}function X0(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Wf,i)}function j0(r,e){r.uniform1fv(this.addr,e)}function q0(r,e){let t=Ds(e,this.size,2);r.uniform2fv(this.addr,t)}function Y0(r,e){let t=Ds(e,this.size,3);r.uniform3fv(this.addr,t)}function Z0(r,e){let t=Ds(e,this.size,4);r.uniform4fv(this.addr,t)}function K0(r,e){let t=Ds(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function J0(r,e){let t=Ds(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function $0(r,e){let t=Ds(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Q0(r,e){r.uniform1iv(this.addr,e)}function e1(r,e){r.uniform2iv(this.addr,e)}function t1(r,e){r.uniform3iv(this.addr,e)}function n1(r,e){r.uniform4iv(this.addr,e)}function i1(r,e){r.uniform1uiv(this.addr,e)}function r1(r,e){r.uniform2uiv(this.addr,e)}function s1(r,e){r.uniform3uiv(this.addr,e)}function a1(r,e){r.uniform4uiv(this.addr,e)}function o1(r,e,t){let n=this.cache,i=e.length,s=Tl(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Hf,s[a])}function l1(r,e,t){let n=this.cache,i=e.length,s=Tl(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Xf,s[a])}function c1(r,e,t){let n=this.cache,i=e.length,s=Tl(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||jf,s[a])}function h1(r,e,t){let n=this.cache,i=e.length,s=Tl(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Wf,s[a])}var Rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return E0;case 35664:return C0;case 35665:return R0;case 35666:return P0;case 35674:return I0;case 35675:return L0;case 35676:return U0;case 5124:case 35670:return N0;case 35667:case 35671:return D0;case 35668:case 35672:return O0;case 35669:case 35673:return B0;case 5125:return F0;case 36294:return z0;case 36295:return k0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}})(t.type)}},Ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return j0;case 35664:return q0;case 35665:return Y0;case 35666:return Z0;case 35674:return K0;case 35675:return J0;case 35676:return $0;case 5124:case 35670:return Q0;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return r1;case 36295:return s1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}})(t.type)}},Ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function Np(r,e){r.seq.push(e),r.map[e.id]=e}function u1(r,e,t){let n=r.name,i=n.length;for(Nc.lastIndex=0;;){let s=Nc.exec(n),a=Nc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){Np(t,c===void 0?new Rh(o,r,e):new Ph(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Ih(o),Np(t,h)),t=h}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);u1(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Dp(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var d1=0,Op=new Re;function Bp(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function p1(r,e){let t=(function(n){Ne._getMatrix(Op,Ne.workingColorSpace,n);let i=`mat3( ${Op.elements.map((s=>s.toFixed(4)))} )`;switch(Ne.getTransfer(n)){case wl:return[i,"LinearTransferOETF"];case et:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function f1(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var To=new S;function m1(){return Ne.getLuminanceCoefficients(To),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${To.x.toFixed(4)}, ${To.y.toFixed(4)}, ${To.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ca(r){return r!==""}function Fp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(r){return r.replace(g1,x1)}var v1=new Map;function x1(r,e){let t=Ie[e];if(t===void 0){let n=v1.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Lh(t)}var _1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(r){return r.replace(_1,y1)}function y1(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Vp(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function M1(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(V){let B="SHADOWMAP_TYPE_BASIC";return V.shadowMapType===1?B="SHADOWMAP_TYPE_PCF":V.shadowMapType===2?B="SHADOWMAP_TYPE_PCF_SOFT":V.shadowMapType===3&&(B="SHADOWMAP_TYPE_VSM"),B})(t),c=(function(V){let B="ENVMAP_TYPE_CUBE";if(V.envMap)switch(V.envMapMode){case xs:case _s:B="ENVMAP_TYPE_CUBE";break;case Ml:B="ENVMAP_TYPE_CUBE_UV"}return B})(t),h=(function(V){let B="ENVMAP_MODE_REFLECTION";return V.envMap&&V.envMapMode===_s&&(B="ENVMAP_MODE_REFRACTION"),B})(t),u=(function(V){let B="ENVMAP_BLENDING_NONE";if(V.envMap)switch(V.combine){case 0:B="ENVMAP_BLENDING_MULTIPLY";break;case 1:B="ENVMAP_BLENDING_MIX";break;case 2:B="ENVMAP_BLENDING_ADD"}return B})(t),d=(function(V){let B=V.envMapCubeUVHeight;if(B===null)return null;let H=Math.log2(B)-2,z=1/B;return{texelWidth:1/(3*Math.max(Math.pow(2,H),112)),texelHeight:z,maxMip:H}})(t),p=(function(V){return[V.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",V.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)})(t),f=(function(V){let B=[];for(let H in V){let z=V[H];z!==!1&&B.push("#define "+H+" "+z)}return B.join(`
`)})(s),x=i.createProgram(),m,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ca).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ca).join(`
`),g.length>0&&(g+=`
`)):(m=[Vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),g=[Vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ie.tonemapping_pars_fragment:"",t.toneMapping!==0?f1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,p1("linearToOutputTexel",t.outputColorSpace),m1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),a=Lh(a),a=Fp(a,t),a=zp(a,t),o=Lh(o),o=Fp(o,t),o=zp(o,t),a=kp(a),o=kp(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===ep?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ep?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=v+m+a,y=v+g+o,M=Dp(i,i.VERTEX_SHADER,_),b=Dp(i,i.FRAGMENT_SHADER,y);function C(V){if(r.debug.checkShaderErrors){let B=i.getProgramInfoLog(x).trim(),H=i.getShaderInfoLog(M).trim(),z=i.getShaderInfoLog(b).trim(),Z=!0,Y=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,M,b);else{let J=Bp(i,M,"vertex"),ne=Bp(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+B+`
`+J+`
`+ne)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):H!==""&&z!==""||(Y=!1);Y&&(V.diagnostics={runnable:Z,programLog:B,vertexShader:{log:H,prefix:m},fragmentShader:{log:z,prefix:g}})}i.deleteShader(M),i.deleteShader(b),P=new vs(i,x),I=(function(B,H){let z={},Z=B.getProgramParameter(H,B.ACTIVE_ATTRIBUTES);for(let Y=0;Y<Z;Y++){let J=B.getActiveAttrib(H,Y),ne=J.name,ce=1;J.type===B.FLOAT_MAT2&&(ce=2),J.type===B.FLOAT_MAT3&&(ce=3),J.type===B.FLOAT_MAT4&&(ce=4),z[ne]={type:J.type,location:B.getAttribLocation(H,ne),locationSize:ce}}return z})(i,x)}let P,I;i.attachShader(x,M),i.attachShader(x,b),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x),this.getUniforms=function(){return P===void 0&&C(this),P},this.getAttributes=function(){return I===void 0&&C(this),I};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=i.getProgramParameter(x,37297)),O},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=b,this}var b1=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nh(e),t.set(e,n)),n}},Nh=class{constructor(e){this.id=b1++,this.code=e,this.usedTimes=0}};function S1(r,e,t,n,i,s,a){let o=new Ea,l=new Uh,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,v,_,y){let M=_.fog,b=y.geometry,C=m.isMeshStandardMaterial?_.environment:null,P=(m.isMeshStandardMaterial?t:e).get(m.envMap||C),I=P&&P.mapping===Ml?P.image.height:null,O=f[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let V=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,B=V!==void 0?V.length:0,H,z,Z,Y,J=0;if(b.morphAttributes.position!==void 0&&(J=1),b.morphAttributes.normal!==void 0&&(J=2),b.morphAttributes.color!==void 0&&(J=3),O){let ta=Yn[O];H=ta.vertexShader,z=ta.fragmentShader}else H=m.vertexShader,z=m.fragmentShader,l.update(m),Z=l.getVertexShaderID(m),Y=l.getFragmentShaderID(m);let ne=r.getRenderTarget(),ce=r.state.buffers.depth.getReversed(),$=y.isInstancedMesh===!0,X=y.isBatchedMesh===!0,j=!!m.map,le=!!m.matcap,ae=!!P,se=!!m.aoMap,A=!!m.lightMap,w=!!m.bumpMap,N=!!m.normalMap,D=!!m.displacementMap,R=!!m.emissiveMap,U=!!m.metalnessMap,T=!!m.roughnessMap,L=m.anisotropy>0,k=m.clearcoat>0,re=m.dispersion>0,F=m.iridescence>0,te=m.sheen>0,ee=m.transmission>0,oe=L&&!!m.anisotropyMap,me=k&&!!m.clearcoatMap,fe=k&&!!m.clearcoatNormalMap,_e=k&&!!m.clearcoatRoughnessMap,Ae=F&&!!m.iridescenceMap,Xe=F&&!!m.iridescenceThicknessMap,De=te&&!!m.sheenColorMap,ye=te&&!!m.sheenRoughnessMap,Ke=!!m.specularMap,at=!!m.specularColorMap,gt=!!m.specularIntensityMap,ve=ee&&!!m.transmissionMap,ke=ee&&!!m.thicknessMap,rt=!!m.gradientMap,Wr=!!m.alphaMap,no=m.alphaTest>0,An=!!m.alphaHash,jn=!!m.extensions,or=0;m.toneMapped&&(ne!==null&&ne.isXRRenderTarget!==!0||(or=r.toneMapping));let G={shaderID:O,shaderType:m.type,shaderName:m.name,vertexShader:H,fragmentShader:z,defines:m.defines,customVertexShaderID:Z,customFragmentShaderID:Y,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:X,batchingColor:X&&y._colorsTexture!==null,instancing:$,instancingColor:$&&y.instanceColor!==null,instancingMorph:$&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?r.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Ht,alphaToCoverage:!!m.alphaToCoverage,map:j,matcap:le,envMap:ae,envMapMode:ae&&P.mapping,envMapCubeUVHeight:I,aoMap:se,lightMap:A,bumpMap:w,normalMap:N,displacementMap:d&&D,emissiveMap:R,normalMapObjectSpace:N&&m.normalMapType===1,normalMapTangentSpace:N&&m.normalMapType===0,metalnessMap:U,roughnessMap:T,anisotropy:L,anisotropyMap:oe,clearcoat:k,clearcoatMap:me,clearcoatNormalMap:fe,clearcoatRoughnessMap:_e,dispersion:re,iridescence:F,iridescenceMap:Ae,iridescenceThicknessMap:Xe,sheen:te,sheenColorMap:De,sheenRoughnessMap:ye,specularMap:Ke,specularColorMap:at,specularIntensityMap:gt,transmission:ee,transmissionMap:ve,thicknessMap:ke,gradientMap:rt,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Wr,alphaTest:no,alphaHash:An,combine:m.combine,mapUv:j&&x(m.map.channel),aoMapUv:se&&x(m.aoMap.channel),lightMapUv:A&&x(m.lightMap.channel),bumpMapUv:w&&x(m.bumpMap.channel),normalMapUv:N&&x(m.normalMap.channel),displacementMapUv:D&&x(m.displacementMap.channel),emissiveMapUv:R&&x(m.emissiveMap.channel),metalnessMapUv:U&&x(m.metalnessMap.channel),roughnessMapUv:T&&x(m.roughnessMap.channel),anisotropyMapUv:oe&&x(m.anisotropyMap.channel),clearcoatMapUv:me&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&x(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:De&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:ye&&x(m.sheenRoughnessMap.channel),specularMapUv:Ke&&x(m.specularMap.channel),specularColorMapUv:at&&x(m.specularColorMap.channel),specularIntensityMapUv:gt&&x(m.specularIntensityMap.channel),transmissionMapUv:ve&&x(m.transmissionMap.channel),thicknessMapUv:ke&&x(m.thicknessMap.channel),alphaMapUv:Wr&&x(m.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(N||L),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!b.attributes.uv&&(j||Wr),fog:!!M,useFog:m.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ce,skinning:y.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:J,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&v.length>0,shadowMapType:r.shadowMap.type,toneMapping:or,decodeVideoTexture:j&&m.map.isVideoTexture===!0&&Ne.getTransfer(m.map.colorSpace)===et,decodeVideoTextureEmissive:R&&m.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(m.emissiveMap.colorSpace)===et,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:jn&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jn&&m.extensions.multiDraw===!0||X)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return G.vertexUv1s=c.has(1),G.vertexUv2s=c.has(2),G.vertexUv3s=c.has(3),c.clear(),G},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let v in m.defines)g.push(v),g.push(m.defines[v]);return m.isRawShaderMaterial===!1&&((function(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)})(g,m),(function(v,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),v.push(o.mask)})(g,m),g.push(r.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],v;if(g){let _=Yn[g];v=ei.clone(_.uniforms)}else v=m.uniforms;return v},acquireProgram:function(m,g){let v;for(let _=0,y=h.length;_<y;_++){let M=h[_];if(M.cacheKey===g){v=M,++v.usedTimes;break}}return v===void 0&&(v=new M1(r,g,m,s),h.push(v)),v},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function w1(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function T1(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Gp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Hp(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||T1),n.length>1&&n.sort(o||Gp),i.length>1&&i.sort(o||Gp)}}}function A1(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Hp,r.set(e,[i])):t>=n.length?(i=new Hp,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function E1(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new pe};break;case"SpotLight":t={position:new S,direction:new S,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new S,halfWidth:new S,halfHeight:new S}}return r[e.id]=t,t}}}var C1=0;function R1(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function P1(r){let e=new E1,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new S);let i=new S,s=new Me,a=new Me;return{setup:function(o){let l=0,c=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,d=0,p=0,f=0,x=0,m=0,g=0,v=0,_=0,y=0,M=0;o.sort(R1);for(let C=0,P=o.length;C<P;C++){let I=o[C],O=I.color,V=I.intensity,B=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)l+=O.r*V,c+=O.g*V,h+=O.b*V;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],V);M++}else if(I.isDirectionalLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,Y=t.get(I);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,n.directionalShadow[u]=Y,n.directionalShadowMap[u]=H,n.directionalShadowMatrix[u]=I.shadow.matrix,m++}n.directional[u]=z,u++}else if(I.isSpotLight){let z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(O).multiplyScalar(V),z.distance=B,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[p]=z;let Z=I.shadow;if(I.map&&(n.spotLightMap[_]=I.map,_++,Z.updateMatrices(I),I.castShadow&&y++),n.spotLightMatrix[p]=Z.matrix,I.castShadow){let Y=t.get(I);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,n.spotShadow[p]=Y,n.spotShadowMap[p]=H,v++}p++}else if(I.isRectAreaLight){let z=e.get(I);z.color.copy(O).multiplyScalar(V),z.halfWidth.set(.5*I.width,0,0),z.halfHeight.set(0,.5*I.height,0),n.rectArea[f]=z,f++}else if(I.isPointLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let Z=I.shadow,Y=t.get(I);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,Y.shadowCameraNear=Z.camera.near,Y.shadowCameraFar=Z.camera.far,n.pointShadow[d]=Y,n.pointShadowMap[d]=H,n.pointShadowMatrix[d]=I.shadow.matrix,g++}n.point[d]=z,d++}else if(I.isHemisphereLight){let z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(V),z.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[x]=z,x++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let b=n.hash;b.directionalLength===u&&b.pointLength===d&&b.spotLength===p&&b.rectAreaLength===f&&b.hemiLength===x&&b.numDirectionalShadows===m&&b.numPointShadows===g&&b.numSpotShadows===v&&b.numSpotMaps===_&&b.numLightProbes===M||(n.directional.length=u,n.spot.length=p,n.rectArea.length=f,n.point.length=d,n.hemi.length=x,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=v+_-y,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=M,b.directionalLength=u,b.pointLength=d,b.spotLength=p,b.rectAreaLength=f,b.hemiLength=x,b.numDirectionalShadows=m,b.numPointShadows=g,b.numSpotShadows=v,b.numSpotMaps=_,b.numLightProbes=M,n.version=C1++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let x=0,m=o.length;x<m;x++){let g=o[x];if(g.isDirectionalLight){let v=n.directional[c];v.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(f),c++}else if(g.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(f),u++}else if(g.isRectAreaLight){let v=n.rectArea[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(f),a.identity(),s.copy(g.matrixWorld),s.premultiply(f),a.extractRotation(s),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),d++}else if(g.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let v=n.hemi[p];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(f),p++}}},state:n}}function Wp(r){let e=new P1(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function I1(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new Wp(r),e.set(t,[s])):n>=i.length?(s=new Wp(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}var Dh=class extends tn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oh=class extends tn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function L1(r,e,t){let n=new Es,i=new Q,s=new Q,a=new $e,o=new Dh({depthPacking:3201}),l=new Oh,c={},h=t.maxTextureSize,u={[fu]:1,[yl]:0,[nn]:2},d=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Fe;f.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Be(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function v(b,C){let P=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Zt(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(C,null,P,d,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(C,null,P,p,x,null)}function _(b,C,P,I){let O=null,V=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(V!==void 0)O=V;else if(O=P.isPointLight===!0?l:o,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let B=O.uuid,H=C.uuid,z=c[B];z===void 0&&(z={},c[B]=z);let Z=z[H];Z===void 0&&(Z=O.clone(),z[H]=Z,C.addEventListener("dispose",M)),O=Z}return O.visible=C.visible,O.wireframe=C.wireframe,O.side=I===3?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:u[C.side],O.alphaMap=C.alphaMap,O.alphaTest=C.alphaTest,O.map=C.map,O.clipShadows=C.clipShadows,O.clippingPlanes=C.clippingPlanes,O.clipIntersection=C.clipIntersection,O.displacementMap=C.displacementMap,O.displacementScale=C.displacementScale,O.displacementBias=C.displacementBias,O.wireframeLinewidth=C.wireframeLinewidth,O.linewidth=C.linewidth,P.isPointLight===!0&&O.isMeshDistanceMaterial===!0&&(r.properties.get(O).light=P),O}function y(b,C,P,I,O){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===3)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);let B=e.update(b),H=b.material;if(Array.isArray(H)){let z=B.groups;for(let Z=0,Y=z.length;Z<Y;Z++){let J=z[Z],ne=H[J.materialIndex];if(ne&&ne.visible){let ce=_(b,ne,I,O);b.onBeforeShadow(r,b,C,P,B,ce,J),r.renderBufferDirect(P,null,B,ce,b,J),b.onAfterShadow(r,b,C,P,B,ce,J)}}}else if(H.visible){let z=_(b,H,I,O);b.onBeforeShadow(r,b,C,P,B,z,null),r.renderBufferDirect(P,null,B,z,b,null),b.onAfterShadow(r,b,C,P,B,z,null)}}let V=b.children;for(let B=0,H=V.length;B<H;B++)y(V[B],C,P,I,O)}function M(b){b.target.removeEventListener("dispose",M);for(let C in c){let P=c[C],I=b.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}this.render=function(b,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let I=r.getRenderTarget(),O=r.getActiveCubeFace(),V=r.getActiveMipmapLevel(),B=r.state;B.setBlending(0),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let H=g!==3&&this.type===3,z=g===3&&this.type!==3;for(let Z=0,Y=b.length;Z<Y;Z++){let J=b[Z],ne=J.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;i.copy(ne.mapSize);let ce=ne.getFrameExtents();if(i.multiply(ce),s.copy(ne.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ce.x),i.x=s.x*ce.x,ne.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ce.y),i.y=s.y*ce.y,ne.mapSize.y=s.y)),ne.map===null||H===!0||z===!0){let X=this.type!==3?{minFilter:Qt,magFilter:Qt}:{};ne.map!==null&&ne.map.dispose(),ne.map=new Zt(i.x,i.y,X),ne.map.texture.name=J.name+".shadowMap",ne.camera.updateProjectionMatrix()}r.setRenderTarget(ne.map),r.clear();let $=ne.getViewportCount();for(let X=0;X<$;X++){let j=ne.getViewport(X);a.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),B.viewport(a),ne.updateMatrices(J,X),n=ne.getFrustum(),y(C,P,ne.camera,J,this.type)}ne.isPointLightShadow!==!0&&this.type===3&&v(ne,P),ne.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(I,O,V)}}var U1={[Ug]:1,[Dg]:6,[Bg]:7,[Og]:5,[Ng]:0,[zg]:2,[kg]:4,[Fg]:3};function N1(r,e){let t=new function(){let T=!1,L=new $e,k=null,re=new $e(0,0,0,0);return{setMask:function(F){k===F||T||(r.colorMask(F,F,F,F),k=F)},setLocked:function(F){T=F},setClear:function(F,te,ee,oe,me){me===!0&&(F*=oe,te*=oe,ee*=oe),L.set(F,te,ee,oe),re.equals(L)===!1&&(r.clearColor(F,te,ee,oe),re.copy(L))},reset:function(){T=!1,k=null,re.set(-1,0,0,0)}}},n=new function(){let T=!1,L=!1,k=null,re=null,F=null;return{setReversed:function(te){if(L!==te){let ee=e.get("EXT_clip_control");L?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let oe=F;F=null,this.setClear(oe)}L=te},getReversed:function(){return L},setTest:function(te){te?ae(r.DEPTH_TEST):se(r.DEPTH_TEST)},setMask:function(te){k===te||T||(r.depthMask(te),k=te)},setFunc:function(te){if(L&&(te=U1[te]),re!==te){switch(te){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}re=te}},setLocked:function(te){T=te},setClear:function(te){F!==te&&(L&&(te=1-te),r.clearDepth(te),F=te)},reset:function(){T=!1,k=null,re=null,F=null,L=!1}}},i=new function(){let T=!1,L=null,k=null,re=null,F=null,te=null,ee=null,oe=null,me=null;return{setTest:function(fe){T||(fe?ae(r.STENCIL_TEST):se(r.STENCIL_TEST))},setMask:function(fe){L===fe||T||(r.stencilMask(fe),L=fe)},setFunc:function(fe,_e,Ae){k===fe&&re===_e&&F===Ae||(r.stencilFunc(fe,_e,Ae),k=fe,re=_e,F=Ae)},setOp:function(fe,_e,Ae){te===fe&&ee===_e&&oe===Ae||(r.stencilOp(fe,_e,Ae),te=fe,ee=_e,oe=Ae)},setLocked:function(fe){T=fe},setClear:function(fe){me!==fe&&(r.clearStencil(fe),me=fe)},reset:function(){T=!1,L=null,k=null,re=null,F=null,te=null,ee=null,oe=null,me=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,x=null,m=null,g=null,v=null,_=null,y=new pe(0,0,0),M=0,b=!1,C=null,P=null,I=null,O=null,V=null,B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,z=0,Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(Z)[1]),H=z>=1):Z.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),H=z>=2);let Y=null,J={},ne=r.getParameter(r.SCISSOR_BOX),ce=r.getParameter(r.VIEWPORT),$=new $e().fromArray(ne),X=new $e().fromArray(ce);function j(T,L,k,re){let F=new Uint8Array(4),te=r.createTexture();r.bindTexture(T,te),r.texParameteri(T,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(T,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ee=0;ee<k;ee++)T===r.TEXTURE_3D||T===r.TEXTURE_2D_ARRAY?r.texImage3D(L,0,r.RGBA,1,1,re,0,r.RGBA,r.UNSIGNED_BYTE,F):r.texImage2D(L+ee,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,F);return te}let le={};function ae(T){o[T]!==!0&&(r.enable(T),o[T]=!0)}function se(T){o[T]!==!1&&(r.disable(T),o[T]=!1)}le[r.TEXTURE_2D]=j(r.TEXTURE_2D,r.TEXTURE_2D,1),le[r.TEXTURE_CUBE_MAP]=j(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[r.TEXTURE_2D_ARRAY]=j(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),le[r.TEXTURE_3D]=j(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),ae(r.DEPTH_TEST),n.setFunc(3),D(!1),R(1),ae(r.CULL_FACE),N(0);let A={[xr]:r.FUNC_ADD,[xg]:r.FUNC_SUBTRACT,[_g]:r.FUNC_REVERSE_SUBTRACT};A[103]=r.MIN,A[104]=r.MAX;let w={[yg]:r.ZERO,[Mg]:r.ONE,[bg]:r.SRC_COLOR,[jc]:r.SRC_ALPHA,[Cg]:r.SRC_ALPHA_SATURATE,[Ag]:r.DST_COLOR,[wg]:r.DST_ALPHA,[Sg]:r.ONE_MINUS_SRC_COLOR,[qc]:r.ONE_MINUS_SRC_ALPHA,[Eg]:r.ONE_MINUS_DST_COLOR,[Tg]:r.ONE_MINUS_DST_ALPHA,[Rg]:r.CONSTANT_COLOR,[Pg]:r.ONE_MINUS_CONSTANT_COLOR,[Ig]:r.CONSTANT_ALPHA,[Lg]:r.ONE_MINUS_CONSTANT_ALPHA};function N(T,L,k,re,F,te,ee,oe,me,fe){if(T!==0){if(d===!1&&(ae(r.BLEND),d=!0),T===5)F=F||L,te=te||k,ee=ee||re,L===f&&F===g||(r.blendEquationSeparate(A[L],A[F]),f=L,g=F),k===x&&re===m&&te===v&&ee===_||(r.blendFuncSeparate(w[k],w[re],w[te],w[ee]),x=k,m=re,v=te,_=ee),oe.equals(y)!==!1&&me===M||(r.blendColor(oe.r,oe.g,oe.b,me),y.copy(oe),M=me),p=T,b=!1;else if(T!==p||fe!==b){if(f===xr&&g===xr||(r.blendEquation(r.FUNC_ADD),f=xr,g=xr),fe)switch(T){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}else switch(T){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}x=null,m=null,v=null,_=null,y.set(0,0,0),M=0,p=T,b=fe}}else d===!0&&(se(r.BLEND),d=!1)}function D(T){C!==T&&(T?r.frontFace(r.CW):r.frontFace(r.CCW),C=T)}function R(T){T!==0?(ae(r.CULL_FACE),T!==P&&(T===1?r.cullFace(r.BACK):T===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):se(r.CULL_FACE),P=T}function U(T,L,k){T?(ae(r.POLYGON_OFFSET_FILL),O===L&&V===k||(r.polygonOffset(L,k),O=L,V=k)):se(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:ae,disable:se,bindFramebuffer:function(T,L){return l[T]!==L&&(r.bindFramebuffer(T,L),l[T]=L,T===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=L),T===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=L),!0)},drawBuffers:function(T,L){let k=h,re=!1;if(T){k=c.get(L),k===void 0&&(k=[],c.set(L,k));let F=T.textures;if(k.length!==F.length||k[0]!==r.COLOR_ATTACHMENT0){for(let te=0,ee=F.length;te<ee;te++)k[te]=r.COLOR_ATTACHMENT0+te;k.length=F.length,re=!0}}else k[0]!==r.BACK&&(k[0]=r.BACK,re=!0);re&&r.drawBuffers(k)},useProgram:function(T){return u!==T&&(r.useProgram(T),u=T,!0)},setBlending:N,setMaterial:function(T,L){T.side===2?se(r.CULL_FACE):ae(r.CULL_FACE);let k=T.side===1;L&&(k=!k),D(k),T.blending===1&&T.transparent===!1?N(0):N(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),n.setFunc(T.depthFunc),n.setTest(T.depthTest),n.setMask(T.depthWrite),t.setMask(T.colorWrite);let re=T.stencilWrite;i.setTest(re),re&&(i.setMask(T.stencilWriteMask),i.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),i.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),U(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?ae(r.SAMPLE_ALPHA_TO_COVERAGE):se(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:D,setCullFace:R,setLineWidth:function(T){T!==I&&(H&&r.lineWidth(T),I=T)},setPolygonOffset:U,setScissorTest:function(T){T?ae(r.SCISSOR_TEST):se(r.SCISSOR_TEST)},activeTexture:function(T){T===void 0&&(T=r.TEXTURE0+B-1),Y!==T&&(r.activeTexture(T),Y=T)},bindTexture:function(T,L,k){k===void 0&&(k=Y===null?r.TEXTURE0+B-1:Y);let re=J[k];re===void 0&&(re={type:void 0,texture:void 0},J[k]=re),re.type===T&&re.texture===L||(Y!==k&&(r.activeTexture(k),Y=k),r.bindTexture(T,L||le[T]),re.type=T,re.texture=L)},unbindTexture:function(){let T=J[Y];T!==void 0&&T.type!==void 0&&(r.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},updateUBOMapping:function(T,L){let k=a.get(L);k===void 0&&(k=new WeakMap,a.set(L,k));let re=k.get(T);re===void 0&&(re=r.getUniformBlockIndex(L,T.name),k.set(T,re))},uniformBlockBinding:function(T,L){let k=a.get(L).get(T);s.get(L)!==k&&(r.uniformBlockBinding(L,k,T.__bindingPointIndex),s.set(L,k))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},scissor:function(T){$.equals(T)===!1&&(r.scissor(T.x,T.y,T.z,T.w),$.copy(T))},viewport:function(T){X.equals(T)===!1&&(r.viewport(T.x,T.y,T.z,T.w),X.copy(T))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},Y=null,J={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,x=null,m=null,g=null,v=null,_=null,y=new pe(0,0,0),M=0,b=!1,C=null,P=null,I=null,O=null,V=null,$.set(0,0,r.canvas.width,r.canvas.height),X.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function Xp(r,e,t,n){let i=(function(s){switch(s){case Vi:case Rf:return{byteLength:1,components:1};case wa:case Pf:case zn:return{byteLength:2,components:1};case vu:case xu:return{byteLength:2,components:4};case Mr:case gu:case Nn:return{byteLength:4,components:1};case If:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case Lf:case Nf:return r*e;case Df:return r*e*2;case _u:case yu:return r*e/i.components*i.byteLength;case Of:case Mu:return r*e*2/i.components*i.byteLength;case Uf:return r*e*3/i.components*i.byteLength;case Dn:case bu:return r*e*4/i.components*i.byteLength;case Vo:case Go:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ho:case Wo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Jc:case Qc:return Math.max(r,16)*Math.max(e,8)/4;case Kc:case $c:return Math.max(r,8)*Math.max(e,8)/2;case eh:case th:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case nh:case ih:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case rh:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case sh:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case ah:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case oh:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case lh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ch:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case hh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case uh:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case dh:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ph:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case fh:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case mh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case gh:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Xo:case vh:case xh:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Bf:case _h:return Math.ceil(r/4)*Math.ceil(e/4)*8;case yh:case Mh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D1(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new Q,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,w){return p?new OffscreenCanvas(A,w):Aa("canvas")}function x(A,w,N){let D=1,R=se(A);if((R.width>N||R.height>N)&&(D=N/Math.max(R.width,R.height)),D<1){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let U=Math.floor(D*R.width),T=Math.floor(D*R.height);u===void 0&&(u=f(U,T));let L=w?f(U,T):u;return L.width=U,L.height=T,L.getContext("2d").drawImage(A,0,0,U,T),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+U+"x"+T+")."),L}return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),A}return A}function m(A){return A.generateMipmaps}function g(A){r.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(A,w,N,D,R=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let U=w;if(w===r.RED&&(N===r.FLOAT&&(U=r.R32F),N===r.HALF_FLOAT&&(U=r.R16F),N===r.UNSIGNED_BYTE&&(U=r.R8)),w===r.RED_INTEGER&&(N===r.UNSIGNED_BYTE&&(U=r.R8UI),N===r.UNSIGNED_SHORT&&(U=r.R16UI),N===r.UNSIGNED_INT&&(U=r.R32UI),N===r.BYTE&&(U=r.R8I),N===r.SHORT&&(U=r.R16I),N===r.INT&&(U=r.R32I)),w===r.RG&&(N===r.FLOAT&&(U=r.RG32F),N===r.HALF_FLOAT&&(U=r.RG16F),N===r.UNSIGNED_BYTE&&(U=r.RG8)),w===r.RG_INTEGER&&(N===r.UNSIGNED_BYTE&&(U=r.RG8UI),N===r.UNSIGNED_SHORT&&(U=r.RG16UI),N===r.UNSIGNED_INT&&(U=r.RG32UI),N===r.BYTE&&(U=r.RG8I),N===r.SHORT&&(U=r.RG16I),N===r.INT&&(U=r.RG32I)),w===r.RGB_INTEGER&&(N===r.UNSIGNED_BYTE&&(U=r.RGB8UI),N===r.UNSIGNED_SHORT&&(U=r.RGB16UI),N===r.UNSIGNED_INT&&(U=r.RGB32UI),N===r.BYTE&&(U=r.RGB8I),N===r.SHORT&&(U=r.RGB16I),N===r.INT&&(U=r.RGB32I)),w===r.RGBA_INTEGER&&(N===r.UNSIGNED_BYTE&&(U=r.RGBA8UI),N===r.UNSIGNED_SHORT&&(U=r.RGBA16UI),N===r.UNSIGNED_INT&&(U=r.RGBA32UI),N===r.BYTE&&(U=r.RGBA8I),N===r.SHORT&&(U=r.RGBA16I),N===r.INT&&(U=r.RGBA32I)),w===r.RGB&&N===r.UNSIGNED_INT_5_9_9_9_REV&&(U=r.RGB9_E5),w===r.RGBA){let T=R?wl:Ne.getTransfer(D);N===r.FLOAT&&(U=r.RGBA32F),N===r.HALF_FLOAT&&(U=r.RGBA16F),N===r.UNSIGNED_BYTE&&(U=T===et?r.SRGB8_ALPHA8:r.RGBA8),N===r.UNSIGNED_SHORT_4_4_4_4&&(U=r.RGBA4),N===r.UNSIGNED_SHORT_5_5_5_1&&(U=r.RGB5_A1)}return U!==r.R16F&&U!==r.R32F&&U!==r.RG16F&&U!==r.RG32F&&U!==r.RGBA16F&&U!==r.RGBA32F||e.get("EXT_color_buffer_float"),U}function y(A,w){let N;return A?w===null||w===Mr||w===ys?N=r.DEPTH24_STENCIL8:w===Nn?N=r.DEPTH32F_STENCIL8:w===wa&&(N=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Mr||w===ys?N=r.DEPTH_COMPONENT24:w===Nn?N=r.DEPTH_COMPONENT32F:w===wa&&(N=r.DEPTH_COMPONENT16),N}function M(A,w){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Qt&&A.minFilter!==hn?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function b(A){let w=A.target;w.removeEventListener("dispose",b),(function(N){let D=n.get(N);if(D.__webglInit===void 0)return;let R=N.source,U=d.get(R);if(U){let T=U[D.__cacheKey];T.usedTimes--,T.usedTimes===0&&P(N),Object.keys(U).length===0&&d.delete(R)}n.remove(N)})(w),w.isVideoTexture&&h.delete(w)}function C(A){let w=A.target;w.removeEventListener("dispose",C),(function(N){let D=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(D.__webglFramebuffer[U]))for(let T=0;T<D.__webglFramebuffer[U].length;T++)r.deleteFramebuffer(D.__webglFramebuffer[U][T]);else r.deleteFramebuffer(D.__webglFramebuffer[U]);D.__webglDepthbuffer&&r.deleteRenderbuffer(D.__webglDepthbuffer[U])}else{if(Array.isArray(D.__webglFramebuffer))for(let U=0;U<D.__webglFramebuffer.length;U++)r.deleteFramebuffer(D.__webglFramebuffer[U]);else r.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&r.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&r.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let U=0;U<D.__webglColorRenderbuffer.length;U++)D.__webglColorRenderbuffer[U]&&r.deleteRenderbuffer(D.__webglColorRenderbuffer[U]);D.__webglDepthRenderbuffer&&r.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let R=N.textures;for(let U=0,T=R.length;U<T;U++){let L=n.get(R[U]);L.__webglTexture&&(r.deleteTexture(L.__webglTexture),a.memory.textures--),n.remove(R[U])}n.remove(N)})(w)}function P(A){let w=n.get(A);r.deleteTexture(w.__webglTexture);let N=A.source;delete d.get(N)[w.__cacheKey],a.memory.textures--}let I=0;function O(A,w){let N=n.get(A);if(A.isVideoTexture&&(function(D){let R=a.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())})(A),A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){let D=A.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(D.complete!==!1)return void Y(N,A,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,N.__webglTexture,r.TEXTURE0+w)}let V={[Zn]:r.REPEAT,[yr]:r.CLAMP_TO_EDGE,[Sa]:r.MIRRORED_REPEAT},B={[Qt]:r.NEAREST,[mu]:r.NEAREST_MIPMAP_NEAREST,[us]:r.NEAREST_MIPMAP_LINEAR,[hn]:r.LINEAR,[xa]:r.LINEAR_MIPMAP_NEAREST,[gi]:r.LINEAR_MIPMAP_LINEAR},H={[Hg]:r.NEVER,[Kg]:r.ALWAYS,[Wg]:r.LESS,[jg]:r.LEQUAL,[Xg]:r.EQUAL,[Zg]:r.GEQUAL,[qg]:r.GREATER,[Yg]:r.NOTEQUAL};function z(A,w){if(w.type!==Nn||e.has("OES_texture_float_linear")!==!1||w.magFilter!==hn&&w.magFilter!==xa&&w.magFilter!==us&&w.magFilter!==gi&&w.minFilter!==hn&&w.minFilter!==xa&&w.minFilter!==us&&w.minFilter!==gi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,V[w.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,V[w.wrapT]),A!==r.TEXTURE_3D&&A!==r.TEXTURE_2D_ARRAY||r.texParameteri(A,r.TEXTURE_WRAP_R,V[w.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,B[w.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,B[w.minFilter]),w.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,H[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Qt||w.minFilter!==us&&w.minFilter!==gi||w.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");r.texParameterf(A,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Z(A,w){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",b));let D=w.source,R=d.get(D);R===void 0&&(R={},d.set(D,R));let U=(function(T){let L=[];return L.push(T.wrapS),L.push(T.wrapT),L.push(T.wrapR||0),L.push(T.magFilter),L.push(T.minFilter),L.push(T.anisotropy),L.push(T.internalFormat),L.push(T.format),L.push(T.type),L.push(T.generateMipmaps),L.push(T.premultiplyAlpha),L.push(T.flipY),L.push(T.unpackAlignment),L.push(T.colorSpace),L.join()})(w);if(U!==A.__cacheKey){R[U]===void 0&&(R[U]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,N=!0),R[U].usedTimes++;let T=R[A.__cacheKey];T!==void 0&&(R[A.__cacheKey].usedTimes--,T.usedTimes===0&&P(w)),A.__cacheKey=U,A.__webglTexture=R[U].texture}return N}function Y(A,w,N){let D=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(D=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(D=r.TEXTURE_3D);let R=Z(A,w),U=w.source;t.bindTexture(D,A.__webglTexture,r.TEXTURE0+N);let T=n.get(U);if(U.version!==T.__version||R===!0){t.activeTexture(r.TEXTURE0+N);let L=Ne.getPrimaries(Ne.workingColorSpace),k=w.colorSpace===hs?null:Ne.getPrimaries(w.colorSpace),re=w.colorSpace===hs||L===k?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let F=x(w.image,!1,i.maxTextureSize);F=ae(w,F);let te=s.convert(w.format,w.colorSpace),ee=s.convert(w.type),oe,me=_(w.internalFormat,te,ee,w.colorSpace,w.isVideoTexture);z(D,w);let fe=w.mipmaps,_e=w.isVideoTexture!==!0,Ae=T.__version===void 0||R===!0,Xe=U.dataReady,De=M(w,F);if(w.isDepthTexture)me=y(w.format===Ms,w.type),Ae&&(_e?t.texStorage2D(r.TEXTURE_2D,1,me,F.width,F.height):t.texImage2D(r.TEXTURE_2D,0,me,F.width,F.height,0,te,ee,null));else if(w.isDataTexture)if(fe.length>0){_e&&Ae&&t.texStorage2D(r.TEXTURE_2D,De,me,fe[0].width,fe[0].height);for(let ye=0,Ke=fe.length;ye<Ke;ye++)oe=fe[ye],_e?Xe&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,oe.width,oe.height,te,ee,oe.data):t.texImage2D(r.TEXTURE_2D,ye,me,oe.width,oe.height,0,te,ee,oe.data);w.generateMipmaps=!1}else _e?(Ae&&t.texStorage2D(r.TEXTURE_2D,De,me,F.width,F.height),Xe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,F.width,F.height,te,ee,F.data)):t.texImage2D(r.TEXTURE_2D,0,me,F.width,F.height,0,te,ee,F.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_e&&Ae&&t.texStorage3D(r.TEXTURE_2D_ARRAY,De,me,fe[0].width,fe[0].height,F.depth);for(let ye=0,Ke=fe.length;ye<Ke;ye++)if(oe=fe[ye],w.format!==Dn)if(te!==null)if(_e){if(Xe)if(w.layerUpdates.size>0){let at=Xp(oe.width,oe.height,w.format,w.type);for(let gt of w.layerUpdates){let ve=oe.data.subarray(gt*at/oe.data.BYTES_PER_ELEMENT,(gt+1)*at/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,gt,oe.width,oe.height,1,te,ve)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,oe.width,oe.height,F.depth,te,oe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ye,me,oe.width,oe.height,F.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Xe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,oe.width,oe.height,F.depth,te,ee,oe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ye,me,oe.width,oe.height,F.depth,0,te,ee,oe.data)}else{_e&&Ae&&t.texStorage2D(r.TEXTURE_2D,De,me,fe[0].width,fe[0].height);for(let ye=0,Ke=fe.length;ye<Ke;ye++)oe=fe[ye],w.format!==Dn?te!==null?_e?Xe&&t.compressedTexSubImage2D(r.TEXTURE_2D,ye,0,0,oe.width,oe.height,te,oe.data):t.compressedTexImage2D(r.TEXTURE_2D,ye,me,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Xe&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,oe.width,oe.height,te,ee,oe.data):t.texImage2D(r.TEXTURE_2D,ye,me,oe.width,oe.height,0,te,ee,oe.data)}else if(w.isDataArrayTexture)if(_e){if(Ae&&t.texStorage3D(r.TEXTURE_2D_ARRAY,De,me,F.width,F.height,F.depth),Xe)if(w.layerUpdates.size>0){let ye=Xp(F.width,F.height,w.format,w.type);for(let Ke of w.layerUpdates){let at=F.data.subarray(Ke*ye/F.data.BYTES_PER_ELEMENT,(Ke+1)*ye/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ke,F.width,F.height,1,te,ee,at)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,te,ee,F.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,me,F.width,F.height,F.depth,0,te,ee,F.data);else if(w.isData3DTexture)_e?(Ae&&t.texStorage3D(r.TEXTURE_3D,De,me,F.width,F.height,F.depth),Xe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,te,ee,F.data)):t.texImage3D(r.TEXTURE_3D,0,me,F.width,F.height,F.depth,0,te,ee,F.data);else if(w.isFramebufferTexture){if(Ae)if(_e)t.texStorage2D(r.TEXTURE_2D,De,me,F.width,F.height);else{let ye=F.width,Ke=F.height;for(let at=0;at<De;at++)t.texImage2D(r.TEXTURE_2D,at,me,ye,Ke,0,te,ee,null),ye>>=1,Ke>>=1}}else if(fe.length>0){if(_e&&Ae){let ye=se(fe[0]);t.texStorage2D(r.TEXTURE_2D,De,me,ye.width,ye.height)}for(let ye=0,Ke=fe.length;ye<Ke;ye++)oe=fe[ye],_e?Xe&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,te,ee,oe):t.texImage2D(r.TEXTURE_2D,ye,me,te,ee,oe);w.generateMipmaps=!1}else if(_e){if(Ae){let ye=se(F);t.texStorage2D(r.TEXTURE_2D,De,me,ye.width,ye.height)}Xe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,te,ee,F)}else t.texImage2D(r.TEXTURE_2D,0,me,te,ee,F);m(w)&&g(D),T.__version=U.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function J(A,w,N,D,R,U){let T=s.convert(N.format,N.colorSpace),L=s.convert(N.type),k=_(N.internalFormat,T,L,N.colorSpace),re=n.get(w),F=n.get(N);if(F.__renderTarget=w,!re.__hasExternalTextures){let te=Math.max(1,w.width>>U),ee=Math.max(1,w.height>>U);R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY?t.texImage3D(R,U,k,te,ee,w.depth,0,T,L,null):t.texImage2D(R,U,k,te,ee,0,T,L,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),le(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,D,R,F.__webglTexture,0,j(w)):(R===r.TEXTURE_2D||R>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,D,R,F.__webglTexture,U),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ne(A,w,N){if(r.bindRenderbuffer(r.RENDERBUFFER,A),w.depthBuffer){let D=w.depthTexture,R=D&&D.isDepthTexture?D.type:null,U=y(w.stencilBuffer,R),T=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,L=j(w);le(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,L,U,w.width,w.height):N?r.renderbufferStorageMultisample(r.RENDERBUFFER,L,U,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,U,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,T,r.RENDERBUFFER,A)}else{let D=w.textures;for(let R=0;R<D.length;R++){let U=D[R],T=s.convert(U.format,U.colorSpace),L=s.convert(U.type),k=_(U.internalFormat,T,L,U.colorSpace),re=j(w);N&&le(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,re,k,w.width,w.height):le(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,re,k,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,k,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ce(A){let w=n.get(A),N=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let D=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),D){let R=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,D.removeEventListener("dispose",R)};D.addEventListener("dispose",R),w.__depthDisposeCallback=R}w.__boundDepthTexture=D}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");(function(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,D),!R.depthTexture||!R.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=n.get(R.depthTexture);U.__renderTarget=R,U.__webglTexture&&R.depthTexture.image.width===R.width&&R.depthTexture.image.height===R.height||(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),O(R.depthTexture,0);let T=U.__webglTexture,L=j(R);if(R.depthTexture.format===Ta)le(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,T,0,L):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,T,0);else{if(R.depthTexture.format!==Ms)throw new Error("Unknown depthTexture format");le(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,T,0,L):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,T,0)}})(w.__webglFramebuffer,A)}else if(N){w.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[D]),w.__webglDepthbuffer[D]===void 0)w.__webglDepthbuffer[D]=r.createRenderbuffer(),ne(w.__webglDepthbuffer[D],A,!1);else{let R=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,U=w.__webglDepthbuffer[D];r.bindRenderbuffer(r.RENDERBUFFER,U),r.framebufferRenderbuffer(r.FRAMEBUFFER,R,r.RENDERBUFFER,U)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),ne(w.__webglDepthbuffer,A,!1);else{let D=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,R=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,R),r.framebufferRenderbuffer(r.FRAMEBUFFER,D,r.RENDERBUFFER,R)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let $=[],X=[];function j(A){return Math.min(i.maxSamples,A.samples)}function le(A){let w=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ae(A,w){let N=A.colorSpace,D=A.format,R=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||N!==Ht&&N!==hs&&(Ne.getTransfer(N)===et?D===Dn&&R===Vi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),w}function se(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=function(){let A=I;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),I+=1,A},this.resetTextureUnits=function(){I=0},this.setTexture2D=O,this.setTexture2DArray=function(A,w){let N=n.get(A);A.version>0&&N.__version!==A.version?Y(N,A,w):t.bindTexture(r.TEXTURE_2D_ARRAY,N.__webglTexture,r.TEXTURE0+w)},this.setTexture3D=function(A,w){let N=n.get(A);A.version>0&&N.__version!==A.version?Y(N,A,w):t.bindTexture(r.TEXTURE_3D,N.__webglTexture,r.TEXTURE0+w)},this.setTextureCube=function(A,w){let N=n.get(A);A.version>0&&N.__version!==A.version?(function(D,R,U){if(R.image.length!==6)return;let T=Z(D,R),L=R.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+U);let k=n.get(L);if(L.version!==k.__version||T===!0){t.activeTexture(r.TEXTURE0+U);let re=Ne.getPrimaries(Ne.workingColorSpace),F=R.colorSpace===hs?null:Ne.getPrimaries(R.colorSpace),te=R.colorSpace===hs||re===F?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ee=R.isCompressedTexture||R.image[0].isCompressedTexture,oe=R.image[0]&&R.image[0].isDataTexture,me=[];for(let ve=0;ve<6;ve++)me[ve]=ee||oe?oe?R.image[ve].image:R.image[ve]:x(R.image[ve],!0,i.maxCubemapSize),me[ve]=ae(R,me[ve]);let fe=me[0],_e=s.convert(R.format,R.colorSpace),Ae=s.convert(R.type),Xe=_(R.internalFormat,_e,Ae,R.colorSpace),De=R.isVideoTexture!==!0,ye=k.__version===void 0||T===!0,Ke=L.dataReady,at,gt=M(R,fe);if(z(r.TEXTURE_CUBE_MAP,R),ee){De&&ye&&t.texStorage2D(r.TEXTURE_CUBE_MAP,gt,Xe,fe.width,fe.height);for(let ve=0;ve<6;ve++){at=me[ve].mipmaps;for(let ke=0;ke<at.length;ke++){let rt=at[ke];R.format!==Dn?_e!==null?De?Ke&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke,0,0,rt.width,rt.height,_e,rt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke,Xe,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?Ke&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke,0,0,rt.width,rt.height,_e,Ae,rt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke,Xe,rt.width,rt.height,0,_e,Ae,rt.data)}}}else{if(at=R.mipmaps,De&&ye){at.length>0&&gt++;let ve=se(me[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,gt,Xe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(oe){De?Ke&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,me[ve].width,me[ve].height,_e,Ae,me[ve].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Xe,me[ve].width,me[ve].height,0,_e,Ae,me[ve].data);for(let ke=0;ke<at.length;ke++){let rt=at[ke].image[ve].image;De?Ke&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke+1,0,0,rt.width,rt.height,_e,Ae,rt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke+1,Xe,rt.width,rt.height,0,_e,Ae,rt.data)}}else{De?Ke&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,_e,Ae,me[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Xe,_e,Ae,me[ve]);for(let ke=0;ke<at.length;ke++){let rt=at[ke];De?Ke&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke+1,0,0,_e,Ae,rt.image[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke+1,Xe,_e,Ae,rt.image[ve])}}}m(R)&&g(r.TEXTURE_CUBE_MAP),k.__version=L.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version})(N,A,w):t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+w)},this.rebindTextures=function(A,w,N){let D=n.get(A);w!==void 0&&J(D.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),N!==void 0&&ce(A)},this.setupRenderTarget=function(A){let w=A.texture,N=n.get(A),D=n.get(w);A.addEventListener("dispose",C);let R=A.textures,U=A.isWebGLCubeRenderTarget===!0,T=R.length>1;if(T||(D.__webglTexture===void 0&&(D.__webglTexture=r.createTexture()),D.__version=w.version,a.memory.textures++),U){N.__webglFramebuffer=[];for(let L=0;L<6;L++)if(w.mipmaps&&w.mipmaps.length>0){N.__webglFramebuffer[L]=[];for(let k=0;k<w.mipmaps.length;k++)N.__webglFramebuffer[L][k]=r.createFramebuffer()}else N.__webglFramebuffer[L]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){N.__webglFramebuffer=[];for(let L=0;L<w.mipmaps.length;L++)N.__webglFramebuffer[L]=r.createFramebuffer()}else N.__webglFramebuffer=r.createFramebuffer();if(T)for(let L=0,k=R.length;L<k;L++){let re=n.get(R[L]);re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&le(A)===!1){N.__webglMultisampledFramebuffer=r.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let L=0;L<R.length;L++){let k=R[L];N.__webglColorRenderbuffer[L]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,N.__webglColorRenderbuffer[L]);let re=s.convert(k.format,k.colorSpace),F=s.convert(k.type),te=_(k.internalFormat,re,F,k.colorSpace,A.isXRRenderTarget===!0),ee=j(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,te,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+L,r.RENDERBUFFER,N.__webglColorRenderbuffer[L])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=r.createRenderbuffer(),ne(N.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(U){t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture),z(r.TEXTURE_CUBE_MAP,w);for(let L=0;L<6;L++)if(w.mipmaps&&w.mipmaps.length>0)for(let k=0;k<w.mipmaps.length;k++)J(N.__webglFramebuffer[L][k],A,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+L,k);else J(N.__webglFramebuffer[L],A,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);m(w)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(T){for(let L=0,k=R.length;L<k;L++){let re=R[L],F=n.get(re);t.bindTexture(r.TEXTURE_2D,F.__webglTexture),z(r.TEXTURE_2D,re),J(N.__webglFramebuffer,A,re,r.COLOR_ATTACHMENT0+L,r.TEXTURE_2D,0),m(re)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let L=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(L,D.__webglTexture),z(L,w),w.mipmaps&&w.mipmaps.length>0)for(let k=0;k<w.mipmaps.length;k++)J(N.__webglFramebuffer[k],A,w,r.COLOR_ATTACHMENT0,L,k);else J(N.__webglFramebuffer,A,w,r.COLOR_ATTACHMENT0,L,0);m(w)&&g(L),t.unbindTexture()}A.depthBuffer&&ce(A)},this.updateRenderTargetMipmap=function(A){let w=A.textures;for(let N=0,D=w.length;N<D;N++){let R=w[N];if(m(R)){let U=v(A),T=n.get(R).__webglTexture;t.bindTexture(U,T),g(U),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(A.samples>0){if(le(A)===!1){let w=A.textures,N=A.width,D=A.height,R=r.COLOR_BUFFER_BIT,U=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,T=n.get(A),L=w.length>1;if(L)for(let k=0;k<w.length;k++)t.bindFramebuffer(r.FRAMEBUFFER,T.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,T.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,T.__webglFramebuffer);for(let k=0;k<w.length;k++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(R|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(R|=r.STENCIL_BUFFER_BIT)),L){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,T.__webglColorRenderbuffer[k]);let re=n.get(w[k]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,re,0)}r.blitFramebuffer(0,0,N,D,0,0,N,D,R,r.NEAREST),l===!0&&($.length=0,X.length=0,$.push(r.COLOR_ATTACHMENT0+k),A.depthBuffer&&A.resolveDepthBuffer===!1&&($.push(U),X.push(U),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,X)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),L)for(let k=0;k<w.length;k++){t.bindFramebuffer(r.FRAMEBUFFER,T.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,T.__webglColorRenderbuffer[k]);let re=n.get(w[k]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,re,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,T.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let w=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=J,this.useMultisampledRTT=le}function O1(r,e){return{convert:function(t,n=""){let i,s=Ne.getTransfer(n);if(t===Vi)return r.UNSIGNED_BYTE;if(t===vu)return r.UNSIGNED_SHORT_4_4_4_4;if(t===xu)return r.UNSIGNED_SHORT_5_5_5_1;if(t===If)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Rf)return r.BYTE;if(t===Pf)return r.SHORT;if(t===wa)return r.UNSIGNED_SHORT;if(t===gu)return r.INT;if(t===Mr)return r.UNSIGNED_INT;if(t===Nn)return r.FLOAT;if(t===zn)return r.HALF_FLOAT;if(t===Lf)return r.ALPHA;if(t===Uf)return r.RGB;if(t===Dn)return r.RGBA;if(t===Nf)return r.LUMINANCE;if(t===Df)return r.LUMINANCE_ALPHA;if(t===Ta)return r.DEPTH_COMPONENT;if(t===Ms)return r.DEPTH_STENCIL;if(t===_u)return r.RED;if(t===yu)return r.RED_INTEGER;if(t===Of)return r.RG;if(t===Mu)return r.RG_INTEGER;if(t===bu)return r.RGBA_INTEGER;if(t===Vo||t===Go||t===Ho||t===Wo)if(s===et){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Vo)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Go)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ho)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Wo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Vo)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Go)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ho)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Wo)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Kc||t===Jc||t===$c||t===Qc){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===Kc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Jc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===$c)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Qc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===eh||t===th||t===nh){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===eh||t===th)return s===et?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===nh)return s===et?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===ih||t===rh||t===sh||t===ah||t===oh||t===lh||t===ch||t===hh||t===uh||t===dh||t===ph||t===fh||t===mh||t===gh){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===ih)return s===et?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===rh)return s===et?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===sh)return s===et?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===ah)return s===et?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===oh)return s===et?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===lh)return s===et?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===ch)return s===et?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===hh)return s===et?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===uh)return s===et?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===dh)return s===et?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===ph)return s===et?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===fh)return s===et?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===mh)return s===et?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===gh)return s===et?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Xo||t===vh||t===xh){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Xo)return s===et?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===vh)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===xh)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Bf||t===_h||t===yh||t===Mh){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Xo)return i.COMPRESSED_RED_RGTC1_EXT;if(t===_h)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===yh)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Mh)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ys?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Bh=class extends vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ge=class extends tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},B1={type:"move"},ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Dt;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new je({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new St(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends xi{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,x=new Fh,m=t.getContextAttributes(),g=null,v=null,_=[],y=[],M=new Q,b=null,C=new vt;C.viewport=new $e;let P=new vt;P.viewport=new $e;let I=[C,P],O=new Bh,V=null,B=null;function H(X){let j=y.indexOf(X.inputSource);if(j===-1)return;let le=_[j];le!==void 0&&(le.update(X.inputSource,X.frame,c||a),le.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",Z);for(let X=0;X<_.length;X++){let j=y[X];j!==null&&(y[X]=null,_[X].disconnect(j))}V=null,B=null,x.reset(),e.setRenderTarget(g),p=null,d=null,u=null,i=null,v=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}function Z(X){for(let j=0;j<X.removed.length;j++){let le=X.removed[j],ae=y.indexOf(le);ae>=0&&(y[ae]=null,_[ae].disconnect(le))}for(let j=0;j<X.added.length;j++){let le=X.added[j],ae=y.indexOf(le);if(ae===-1){for(let A=0;A<_.length;A++){if(A>=y.length){y.push(le),ae=A;break}if(y[A]===null){y[A]=le,ae=A;break}}if(ae===-1)break}let se=_[ae];se&&se.connect(le)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=_[X];return j===void 0&&(j=new ya,_[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=_[X];return j===void 0&&(j=new ya,_[X]=j),j.getGripSpace()},this.getHand=function(X){let j=_[X];return j===void 0&&(j=new ya,_[X]=j),j.getHandSpace()},this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",z),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(M),i.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,j),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Zt(p.framebufferWidth,p.framebufferHeight,{format:Dn,type:Vi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,le=null,ae=null;m.depth&&(ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=m.stencil?Ms:Ta,le=m.stencil?ys:Mr);let se={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(se),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Zt(d.textureWidth,d.textureHeight,{format:Dn,type:Vi,depthTexture:new el(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),$.setContext(i),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};let Y=new S,J=new S;function ne(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let j=X.near,le=X.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(le=x.depthFar)),O.near=P.near=C.near=j,O.far=P.far=C.far=le,V===O.near&&B===O.far||(i.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,B=O.far),C.layers.mask=2|X.layers.mask,P.layers.mask=4|X.layers.mask,O.layers.mask=C.layers.mask|P.layers.mask;let ae=X.parent,se=O.cameras;ne(O,ae);for(let A=0;A<se.length;A++)ne(se[A],ae);se.length===2?(function(A,w,N){Y.setFromMatrixPosition(w.matrixWorld),J.setFromMatrixPosition(N.matrixWorld);let D=Y.distanceTo(J),R=w.projectionMatrix.elements,U=N.projectionMatrix.elements,T=R[14]/(R[10]-1),L=R[14]/(R[10]+1),k=(R[9]+1)/R[5],re=(R[9]-1)/R[5],F=(R[8]-1)/R[0],te=(U[8]+1)/U[0],ee=T*F,oe=T*te,me=D/(-F+te),fe=me*-F;if(w.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(fe),A.translateZ(me),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),R[10]===-1)A.projectionMatrix.copy(w.projectionMatrix),A.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let _e=T+me,Ae=L+me,Xe=ee-fe,De=oe+(D-fe),ye=k*L/Ae*_e,Ke=re*L/Ae*_e;A.projectionMatrix.makePerspective(Xe,De,ye,Ke,_e,Ae),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}})(O,C,P):O.projectionMatrix.copy(C.projectionMatrix),(function(A,w,N){N===null?A.matrix.copy(w.matrixWorld):(A.matrix.copy(N.matrixWorld),A.matrix.invert(),A.matrix.multiply(w.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(w.projectionMatrix),A.projectionMatrixInverse.copy(w.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*Ts*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)})(X,O,ae)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(O)};let ce=null,$=new Gf;$.setAnimationLoop((function(X,j){if(h=j.getViewerPose(c||a),f=j,h!==null){let le=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ae=!1;le.length!==O.cameras.length&&(O.cameras.length=0,ae=!0);for(let A=0;A<le.length;A++){let w=le[A],N=null;if(p!==null)N=p.getViewport(w);else{let R=u.getViewSubImage(d,w);N=R.viewport,A===0&&(e.setRenderTargetTextures(v,R.colorTexture,d.ignoreDepthValues?void 0:R.depthStencilTexture),e.setRenderTarget(v))}let D=I[A];D===void 0&&(D=new vt,D.layers.enable(A),D.viewport=new $e,I[A]=D),D.matrix.fromArray(w.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(w.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(N.x,N.y,N.width,N.height),A===0&&(O.matrix.copy(D.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ae===!0&&O.cameras.push(D)}let se=i.enabledFeatures;if(se&&se.includes("depth-sensing")){let A=u.getDepthInformation(le[0]);A&&A.isValid&&A.texture&&x.init(e,A,i.renderState)}}for(let le=0;le<_.length;le++){let ae=y[le],se=_[le];ae!==null&&se!==void 0&&se.update(ae,j,c||a)}ce&&ce(X,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),f=null})),this.setAnimationLoop=function(X){ce=X},this.dispose=function(){}}},gr=new Kn,F1=new Me;function z1(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===1&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===1&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,gr.copy(l),gr.x*=-1,gr.y*=-1,gr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),i.envMapRotation.value.setFromMatrix4(F1.makeRotationFromEuler(gr)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Vf(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function k1(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let x=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof x=="number"||typeof x=="boolean"?x:x.clone(),!0;{let g=f[m];if(typeof x=="number"||typeof x=="boolean"){if(g!==x)return f[m]=x,!0}else if(g.equals(x)===!1)return g.copy(x),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(m){let g=m.uniforms,v=0,_=16;for(let M=0,b=g.length;M<b;M++){let C=Array.isArray(g[M])?g[M]:[g[M]];for(let P=0,I=C.length;P<I;P++){let O=C[P],V=Array.isArray(O.value)?O.value:[O.value];for(let B=0,H=V.length;B<H;B++){let z=c(V[B]),Z=v%_,Y=Z%z.boundary,J=Z+Y;v+=Y,J!==0&&_-J<z.storage&&(v+=_-J),O.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=z.storage}}}let y=v%_;y>0&&(v+=_-y),m.__size=v,m.__cache={}})(u),p=(function(m){let g=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let v=r.createBuffer(),_=m.__size,y=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,_,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,v),v})(u),i[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let x=e.render.frame;s[u.id]!==x&&((function(m){let g=i[m.id],v=m.uniforms,_=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let y=0,M=v.length;y<M;y++){let b=Array.isArray(v[y])?v[y]:[v[y]];for(let C=0,P=b.length;C<P;C++){let I=b[C];if(l(I,y,C,_)===!0){let O=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],B=0;for(let H=0;H<V.length;H++){let z=V[H],Z=c(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,O+B,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,B),B+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=x)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var Cs=class{constructor(e={}){let{canvas:t=Jg(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=0,this.toneMappingExposure=1;let y=this,M=!1,b=0,C=0,P=null,I=-1,O=null,V=new $e,B=new $e,H=null,z=new pe(0),Z=0,Y=t.width,J=t.height,ne=1,ce=null,$=null,X=new $e(0,0,Y,J),j=new $e(0,0,Y,J),le=!1,ae=new Es,se=!1,A=!1,w=new Me,N=new Me,D=new S,R=new $e,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},T=!1;function L(){return P===null?ne:1}let k,re,F,te,ee,oe,me,fe,_e,Ae,Xe,De,ye,Ke,at,gt,ve,ke,rt,Wr,no,An,jn,or,G=n;function ta(E,W){return t.getContext(E,W)}try{let E={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Bd,!1),t.addEventListener("webglcontextrestored",Fd,!1),t.addEventListener("webglcontextcreationerror",zd,!1),G===null){let W="webgl2";if(G=ta(W,E),G===null)throw ta(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}function Od(){k=new M0(G),k.init(),An=new O1(G,k),re=new v0(G,k,e,An),F=new N1(G,k),re.reverseDepthBuffer&&d&&F.buffers.depth.setReversed(!0),te=new w0(G),ee=new w1,oe=new D1(G,k,F,ee,re,An,te),me=new _0(y),fe=new y0(y),_e=new d0(G),jn=new m0(G,_e),Ae=new b0(G,_e,te,jn),Xe=new A0(G,Ae,_e,te),rt=new T0(G,re,oe),gt=new x0(ee),De=new S1(y,me,fe,k,re,jn,gt),ye=new z1(y,ee),Ke=new A1,at=new I1(k),ke=new f0(y,me,fe,F,Xe,p,l),ve=new L1(y,Xe,re),or=new k1(G,te,re,F),Wr=new g0(G,k,te),no=new S0(G,k,te),te.programs=De.programs,y.capabilities=re,y.extensions=k,y.properties=ee,y.renderLists=Ke,y.shadowMap=ve,y.state=F,y.info=te}Od();let Ut=new zh(y,G);function Bd(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Fd(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let E=te.autoReset,W=ve.enabled,K=ve.autoUpdate,ie=ve.needsUpdate,q=ve.type;Od(),te.autoReset=E,ve.enabled=W,ve.autoUpdate=K,ve.needsUpdate=ie,ve.type=q}function zd(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function kd(E){let W=E.target;W.removeEventListener("dispose",kd),(function(K){(function(ie){let q=ee.get(ie).programs;q!==void 0&&(q.forEach((function(he){De.releaseProgram(he)})),ie.isShaderMaterial&&De.releaseShaderCache(ie))})(K),ee.remove(K)})(W)}function Vd(E,W,K){E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=1,E.needsUpdate=!0,ro(E,W,K),E.side=0,E.needsUpdate=!0,ro(E,W,K),E.side=2):ro(E,W,K)}this.xr=Ut,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=k.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=k.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(E){E!==void 0&&(ne=E,this.setSize(Y,J,!1))},this.getSize=function(E){return E.set(Y,J)},this.setSize=function(E,W,K=!0){Ut.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Y=E,J=W,t.width=Math.floor(E*ne),t.height=Math.floor(W*ne),K===!0&&(t.style.width=E+"px",t.style.height=W+"px"),this.setViewport(0,0,E,W))},this.getDrawingBufferSize=function(E){return E.set(Y*ne,J*ne).floor()},this.setDrawingBufferSize=function(E,W,K){Y=E,J=W,ne=K,t.width=Math.floor(E*K),t.height=Math.floor(W*K),this.setViewport(0,0,E,W)},this.getCurrentViewport=function(E){return E.copy(V)},this.getViewport=function(E){return E.copy(X)},this.setViewport=function(E,W,K,ie){E.isVector4?X.set(E.x,E.y,E.z,E.w):X.set(E,W,K,ie),F.viewport(V.copy(X).multiplyScalar(ne).round())},this.getScissor=function(E){return E.copy(j)},this.setScissor=function(E,W,K,ie){E.isVector4?j.set(E.x,E.y,E.z,E.w):j.set(E,W,K,ie),F.scissor(B.copy(j).multiplyScalar(ne).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(E){F.setScissorTest(le=E)},this.setOpaqueSort=function(E){ce=E},this.setTransparentSort=function(E){$=E},this.getClearColor=function(E){return E.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(E=!0,W=!0,K=!0){let ie=0;if(E){let q=!1;if(P!==null){let he=P.texture.format;q=he===bu||he===Mu||he===yu}if(q){let he=P.texture.type,ge=he===Vi||he===Mr||he===wa||he===ys||he===vu||he===xu,xe=ke.getClearColor(),Se=ke.getClearAlpha(),Ce=xe.r,Pe=xe.g,Te=xe.b;ge?(f[0]=Ce,f[1]=Pe,f[2]=Te,f[3]=Se,G.clearBufferuiv(G.COLOR,0,f)):(x[0]=Ce,x[1]=Pe,x[2]=Te,x[3]=Se,G.clearBufferiv(G.COLOR,0,x))}else ie|=G.COLOR_BUFFER_BIT}W&&(ie|=G.DEPTH_BUFFER_BIT),K&&(ie|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Bd,!1),t.removeEventListener("webglcontextrestored",Fd,!1),t.removeEventListener("webglcontextcreationerror",zd,!1),Ke.dispose(),at.dispose(),ee.dispose(),me.dispose(),fe.dispose(),Xe.dispose(),jn.dispose(),or.dispose(),De.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",Gd),Ut.removeEventListener("sessionend",Hd),lr.stop()},this.renderBufferDirect=function(E,W,K,ie,q,he){W===null&&(W=U);let ge=q.isMesh&&q.matrixWorld.determinant()<0,xe=(function(He,jt,Ot,Ue,Ee){jt.isScene!==!0&&(jt=U),oe.resetTextureUnits();let En=jt.fog,nc=Ue.isMeshStandardMaterial?jt.environment:null,na=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ht,Xr=(Ue.isMeshStandardMaterial?fe:me).get(Ue.envMap||nc),ic=Ue.vertexColors===!0&&!!Ot.attributes.color&&Ot.attributes.color.itemSize===4,rc=!!Ot.attributes.tangent&&(!!Ue.normalMap||Ue.anisotropy>0),sc=!!Ot.morphAttributes.position,Ri=!!Ot.morphAttributes.normal,mg=!!Ot.morphAttributes.color,Zd=0;Ue.toneMapped&&(P!==null&&P.isXRRenderTarget!==!0||(Zd=y.toneMapping));let Kd=Ot.morphAttributes.position||Ot.morphAttributes.normal||Ot.morphAttributes.color,gg=Kd!==void 0?Kd.length:0,Ve=ee.get(Ue),vg=g.state.lights;if(se===!0&&(A===!0||He!==O)){let xn=He===O&&Ue.id===I;gt.setState(Ue,He,xn)}let Cn=!1;Ue.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==vg.state.version||Ve.outputColorSpace!==na||Ee.isBatchedMesh&&Ve.batching===!1?Cn=!0:Ee.isBatchedMesh||Ve.batching!==!0?Ee.isBatchedMesh&&Ve.batchingColor===!0&&Ee.colorTexture===null||Ee.isBatchedMesh&&Ve.batchingColor===!1&&Ee.colorTexture!==null||Ee.isInstancedMesh&&Ve.instancing===!1?Cn=!0:Ee.isInstancedMesh||Ve.instancing!==!0?Ee.isSkinnedMesh&&Ve.skinning===!1?Cn=!0:Ee.isSkinnedMesh||Ve.skinning!==!0?Ee.isInstancedMesh&&Ve.instancingColor===!0&&Ee.instanceColor===null||Ee.isInstancedMesh&&Ve.instancingColor===!1&&Ee.instanceColor!==null||Ee.isInstancedMesh&&Ve.instancingMorph===!0&&Ee.morphTexture===null||Ee.isInstancedMesh&&Ve.instancingMorph===!1&&Ee.morphTexture!==null||Ve.envMap!==Xr||Ue.fog===!0&&Ve.fog!==En?Cn=!0:Ve.numClippingPlanes===void 0||Ve.numClippingPlanes===gt.numPlanes&&Ve.numIntersection===gt.numIntersection?(Ve.vertexAlphas!==ic||Ve.vertexTangents!==rc||Ve.morphTargets!==sc||Ve.morphNormals!==Ri||Ve.morphColors!==mg||Ve.toneMapping!==Zd||Ve.morphTargetsCount!==gg)&&(Cn=!0):Cn=!0:Cn=!0:Cn=!0:Cn=!0:(Cn=!0,Ve.__version=Ue.version);let cr=Ve.currentProgram;Cn===!0&&(cr=ro(Ue,jt,Ee));let Jd=!1,ia=!1,ac=!1,Mt=cr.getUniforms(),Pi=Ve.uniforms;if(F.useProgram(cr.program)&&(Jd=!0,ia=!0,ac=!0),Ue.id!==I&&(I=Ue.id,ia=!0),Jd||O!==He){F.buffers.depth.getReversed()?(w.copy(He.projectionMatrix),(function(hr){let dt=hr.elements;dt[2]=.5*dt[2]+.5*dt[3],dt[6]=.5*dt[6]+.5*dt[7],dt[10]=.5*dt[10]+.5*dt[11],dt[14]=.5*dt[14]+.5*dt[15]})(w),(function(hr){let dt=hr.elements;dt[11]===-1?(dt[10]=-dt[10]-1,dt[14]=-dt[14]):(dt[10]=-dt[10],dt[14]=1-dt[14])})(w),Mt.setValue(G,"projectionMatrix",w)):Mt.setValue(G,"projectionMatrix",He.projectionMatrix),Mt.setValue(G,"viewMatrix",He.matrixWorldInverse);let xn=Mt.map.cameraPosition;xn!==void 0&&xn.setValue(G,D.setFromMatrixPosition(He.matrixWorld)),re.logarithmicDepthBuffer&&Mt.setValue(G,"logDepthBufFC",2/(Math.log(He.far+1)/Math.LN2)),(Ue.isMeshPhongMaterial||Ue.isMeshToonMaterial||Ue.isMeshLambertMaterial||Ue.isMeshBasicMaterial||Ue.isMeshStandardMaterial||Ue.isShaderMaterial)&&Mt.setValue(G,"isOrthographic",He.isOrthographicCamera===!0),O!==He&&(O=He,ia=!0,ac=!0)}if(Ee.isSkinnedMesh){Mt.setOptional(G,Ee,"bindMatrix"),Mt.setOptional(G,Ee,"bindMatrixInverse");let xn=Ee.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Mt.setValue(G,"boneTexture",xn.boneTexture,oe))}Ee.isBatchedMesh&&(Mt.setOptional(G,Ee,"batchingTexture"),Mt.setValue(G,"batchingTexture",Ee._matricesTexture,oe),Mt.setOptional(G,Ee,"batchingIdTexture"),Mt.setValue(G,"batchingIdTexture",Ee._indirectTexture,oe),Mt.setOptional(G,Ee,"batchingColorTexture"),Ee._colorsTexture!==null&&Mt.setValue(G,"batchingColorTexture",Ee._colorsTexture,oe));let oc=Ot.morphAttributes;oc.position===void 0&&oc.normal===void 0&&oc.color===void 0||rt.update(Ee,Ot,cr),(ia||Ve.receiveShadow!==Ee.receiveShadow)&&(Ve.receiveShadow=Ee.receiveShadow,Mt.setValue(G,"receiveShadow",Ee.receiveShadow)),Ue.isMeshGouraudMaterial&&Ue.envMap!==null&&(Pi.envMap.value=Xr,Pi.flipEnvMap.value=Xr.isCubeTexture&&Xr.isRenderTargetTexture===!1?-1:1),Ue.isMeshStandardMaterial&&Ue.envMap===null&&jt.environment!==null&&(Pi.envMapIntensity.value=jt.environmentIntensity),ia&&(Mt.setValue(G,"toneMappingExposure",y.toneMappingExposure),Ve.needsLights&&(Rn=ac,(qn=Pi).ambientLightColor.needsUpdate=Rn,qn.lightProbe.needsUpdate=Rn,qn.directionalLights.needsUpdate=Rn,qn.directionalLightShadows.needsUpdate=Rn,qn.pointLights.needsUpdate=Rn,qn.pointLightShadows.needsUpdate=Rn,qn.spotLights.needsUpdate=Rn,qn.spotLightShadows.needsUpdate=Rn,qn.rectAreaLights.needsUpdate=Rn,qn.hemisphereLights.needsUpdate=Rn),En&&Ue.fog===!0&&ye.refreshFogUniforms(Pi,En),ye.refreshMaterialUniforms(Pi,Ue,ne,J,g.state.transmissionRenderTarget[He.id]),vs.upload(G,qd(Ve),Pi,oe));var qn,Rn;if(Ue.isShaderMaterial&&Ue.uniformsNeedUpdate===!0&&(vs.upload(G,qd(Ve),Pi,oe),Ue.uniformsNeedUpdate=!1),Ue.isSpriteMaterial&&Mt.setValue(G,"center",Ee.center),Mt.setValue(G,"modelViewMatrix",Ee.modelViewMatrix),Mt.setValue(G,"normalMatrix",Ee.normalMatrix),Mt.setValue(G,"modelMatrix",Ee.matrixWorld),Ue.isShaderMaterial||Ue.isRawShaderMaterial){let xn=Ue.uniformsGroups;for(let hr=0,dt=xn.length;hr<dt;hr++){let $d=xn[hr];or.update($d,cr),or.bind($d,cr)}}return cr})(E,W,K,ie,q);F.setMaterial(ie,ge);let Se=K.index,Ce=1;if(ie.wireframe===!0){if(Se=Ae.getWireframeAttribute(K),Se===void 0)return;Ce=2}let Pe=K.drawRange,Te=K.attributes.position,Oe=Pe.start*Ce,yt=(Pe.start+Pe.count)*Ce;he!==null&&(Oe=Math.max(Oe,he.start*Ce),yt=Math.min(yt,(he.start+he.count)*Ce)),Se!==null?(Oe=Math.max(Oe,0),yt=Math.min(yt,Se.count)):Te!=null&&(Oe=Math.max(Oe,0),yt=Math.min(yt,Te.count));let ot=yt-Oe;if(ot<0||ot===1/0)return;let Ct;jn.setup(q,ie,xe,K,Se);let lt=Wr;if(Se!==null&&(Ct=_e.get(Se),lt=no,lt.setIndex(Ct)),q.isMesh)ie.wireframe===!0?(F.setLineWidth(ie.wireframeLinewidth*L()),lt.setMode(G.LINES)):lt.setMode(G.TRIANGLES);else if(q.isLine){let He=ie.linewidth;He===void 0&&(He=1),F.setLineWidth(He*L()),q.isLineSegments?lt.setMode(G.LINES):q.isLineLoop?lt.setMode(G.LINE_LOOP):lt.setMode(G.LINE_STRIP)}else q.isPoints?lt.setMode(G.POINTS):q.isSprite&&lt.setMode(G.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)lt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))lt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let He=q._multiDrawStarts,jt=q._multiDrawCounts,Ot=q._multiDrawCount,Ue=Se?_e.get(Se).bytesPerElement:1,Ee=ee.get(ie).currentProgram.getUniforms();for(let En=0;En<Ot;En++)Ee.setValue(G,"_gl_DrawID",En),lt.render(He[En]/Ue,jt[En])}else if(q.isInstancedMesh)lt.renderInstances(Oe,ot,q.count);else if(K.isInstancedBufferGeometry){let He=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,jt=Math.min(K.instanceCount,He);lt.renderInstances(Oe,ot,jt)}else lt.render(Oe,ot)},this.compile=function(E,W,K=null){K===null&&(K=E),g=at.get(K),g.init(W),_.push(g),K.traverseVisible((function(q){q.isLight&&q.layers.test(W.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))})),E!==K&&E.traverseVisible((function(q){q.isLight&&q.layers.test(W.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))})),g.setupLights();let ie=new Set;return E.traverse((function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let he=q.material;if(he)if(Array.isArray(he))for(let ge=0;ge<he.length;ge++){let xe=he[ge];Vd(xe,K,q),ie.add(xe)}else Vd(he,K,q),ie.add(he)})),_.pop(),g=null,ie},this.compileAsync=function(E,W,K=null){let ie=this.compile(E,W,K);return new Promise((q=>{function he(){ie.forEach((function(ge){ee.get(ge).currentProgram.isReady()&&ie.delete(ge)})),ie.size!==0?setTimeout(he,10):q(E)}k.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)}))};let ec=null;function Gd(){lr.stop()}function Hd(){lr.start()}let lr=new Gf;function tc(E,W,K,ie){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ae.intersectsSprite(E)){ie&&R.setFromMatrixPosition(E.matrixWorld).applyMatrix4(N);let he=Xe.update(E),ge=E.material;ge.visible&&m.push(E,he,ge,K,R.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ae.intersectsObject(E))){let he=Xe.update(E),ge=E.material;if(ie&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),R.copy(E.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),R.copy(he.boundingSphere.center)),R.applyMatrix4(E.matrixWorld).applyMatrix4(N)),Array.isArray(ge)){let xe=he.groups;for(let Se=0,Ce=xe.length;Se<Ce;Se++){let Pe=xe[Se],Te=ge[Pe.materialIndex];Te&&Te.visible&&m.push(E,he,Te,K,R.z,Pe)}}else ge.visible&&m.push(E,he,ge,K,R.z,null)}}let q=E.children;for(let he=0,ge=q.length;he<ge;he++)tc(q[he],W,K,ie)}function Wd(E,W,K,ie){let q=E.opaque,he=E.transmissive,ge=E.transparent;g.setupLightsView(K),se===!0&&gt.setGlobalState(y.clippingPlanes,K),ie&&F.viewport(V.copy(ie)),q.length>0&&io(q,W,K),he.length>0&&io(he,W,K),ge.length>0&&io(ge,W,K),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Xd(E,W,K,ie){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ie.id]===void 0&&(g.state.transmissionRenderTarget[ie.id]=new Zt(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?zn:Vi,minFilter:gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));let q=g.state.transmissionRenderTarget[ie.id],he=ie.viewport||V;q.setSize(he.z,he.w);let ge=y.getRenderTarget();y.setRenderTarget(q),y.getClearColor(z),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),T&&ke.render(K);let xe=y.toneMapping;y.toneMapping=0;let Se=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),g.setupLightsView(ie),se===!0&&gt.setGlobalState(y.clippingPlanes,ie),io(E,K,ie),oe.updateMultisampleRenderTarget(q),oe.updateRenderTargetMipmap(q),k.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Pe=0,Te=W.length;Pe<Te;Pe++){let Oe=W[Pe],yt=Oe.object,ot=Oe.geometry,Ct=Oe.material,lt=Oe.group;if(Ct.side===2&&yt.layers.test(ie.layers)){let He=Ct.side;Ct.side=1,Ct.needsUpdate=!0,jd(yt,K,ie,ot,Ct,lt),Ct.side=He,Ct.needsUpdate=!0,Ce=!0}}Ce===!0&&(oe.updateMultisampleRenderTarget(q),oe.updateRenderTargetMipmap(q))}y.setRenderTarget(ge),y.setClearColor(z,Z),Se!==void 0&&(ie.viewport=Se),y.toneMapping=xe}function io(E,W,K){let ie=W.isScene===!0?W.overrideMaterial:null;for(let q=0,he=E.length;q<he;q++){let ge=E[q],xe=ge.object,Se=ge.geometry,Ce=ie===null?ge.material:ie,Pe=ge.group;xe.layers.test(K.layers)&&jd(xe,W,K,Se,Ce,Pe)}}function jd(E,W,K,ie,q,he){E.onBeforeRender(y,W,K,ie,q,he),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(y,W,K,ie,E,he),q.transparent===!0&&q.side===2&&q.forceSinglePass===!1?(q.side=1,q.needsUpdate=!0,y.renderBufferDirect(K,W,ie,q,E,he),q.side=0,q.needsUpdate=!0,y.renderBufferDirect(K,W,ie,q,E,he),q.side=2):y.renderBufferDirect(K,W,ie,q,E,he),E.onAfterRender(y,W,K,ie,q,he)}function ro(E,W,K){W.isScene!==!0&&(W=U);let ie=ee.get(E),q=g.state.lights,he=g.state.shadowsArray,ge=q.state.version,xe=De.getParameters(E,q.state,he,W,K),Se=De.getProgramCacheKey(xe),Ce=ie.programs;ie.environment=E.isMeshStandardMaterial?W.environment:null,ie.fog=W.fog,ie.envMap=(E.isMeshStandardMaterial?fe:me).get(E.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,Ce===void 0&&(E.addEventListener("dispose",kd),Ce=new Map,ie.programs=Ce);let Pe=Ce.get(Se);if(Pe!==void 0){if(ie.currentProgram===Pe&&ie.lightsStateVersion===ge)return Yd(E,xe),Pe}else xe.uniforms=De.getUniforms(E),E.onBeforeCompile(xe,y),Pe=De.acquireProgram(xe,Se),Ce.set(Se,Pe),ie.uniforms=xe.uniforms;let Te=ie.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(Te.clippingPlanes=gt.uniform),Yd(E,xe),ie.needsLights=(function(Oe){return Oe.isMeshLambertMaterial||Oe.isMeshToonMaterial||Oe.isMeshPhongMaterial||Oe.isMeshStandardMaterial||Oe.isShadowMaterial||Oe.isShaderMaterial&&Oe.lights===!0})(E),ie.lightsStateVersion=ge,ie.needsLights&&(Te.ambientLightColor.value=q.state.ambient,Te.lightProbe.value=q.state.probe,Te.directionalLights.value=q.state.directional,Te.directionalLightShadows.value=q.state.directionalShadow,Te.spotLights.value=q.state.spot,Te.spotLightShadows.value=q.state.spotShadow,Te.rectAreaLights.value=q.state.rectArea,Te.ltc_1.value=q.state.rectAreaLTC1,Te.ltc_2.value=q.state.rectAreaLTC2,Te.pointLights.value=q.state.point,Te.pointLightShadows.value=q.state.pointShadow,Te.hemisphereLights.value=q.state.hemi,Te.directionalShadowMap.value=q.state.directionalShadowMap,Te.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Te.spotShadowMap.value=q.state.spotShadowMap,Te.spotLightMatrix.value=q.state.spotLightMatrix,Te.spotLightMap.value=q.state.spotLightMap,Te.pointShadowMap.value=q.state.pointShadowMap,Te.pointShadowMatrix.value=q.state.pointShadowMatrix),ie.currentProgram=Pe,ie.uniformsList=null,Pe}function qd(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=vs.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function Yd(E,W){let K=ee.get(E);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}lr.setAnimationLoop((function(E){ec&&ec(E)})),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(E){ec=E,Ut.setAnimationLoop(E),E===null?lr.stop():lr.start()},Ut.addEventListener("sessionstart",Gd),Ut.addEventListener("sessionend",Hd),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ut.enabled===!0&&Ut.isPresenting===!0&&(Ut.cameraAutoUpdate===!0&&Ut.updateCamera(W),W=Ut.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,W,P),g=at.get(E,_.length),g.init(W),_.push(g),N.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ae.setFromProjectionMatrix(N),A=this.localClippingEnabled,se=gt.init(this.clippingPlanes,A),m=Ke.get(E,v.length),m.init(),v.push(m),Ut.enabled===!0&&Ut.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&tc(he,W,-1/0,y.sortObjects)}tc(E,W,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ce,$),T=Ut.enabled===!1||Ut.isPresenting===!1||Ut.hasDepthSensing()===!1,T&&ke.addToRenderList(m,E),this.info.render.frame++,se===!0&&gt.beginShadows();let K=g.state.shadowsArray;ve.render(K,E,W),se===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,q=m.transmissive;if(g.setupLights(),W.isArrayCamera){let he=W.cameras;if(q.length>0)for(let ge=0,xe=he.length;ge<xe;ge++)Xd(ie,q,E,he[ge]);T&&ke.render(E);for(let ge=0,xe=he.length;ge<xe;ge++){let Se=he[ge];Wd(m,E,Se,Se.viewport)}}else q.length>0&&Xd(ie,q,E,W),T&&ke.render(E),Wd(m,E,W);P!==null&&(oe.updateMultisampleRenderTarget(P),oe.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,W),jn.resetDefaultState(),I=-1,O=null,_.pop(),_.length>0?(g=_[_.length-1],se===!0&&gt.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,v.pop(),m=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,W,K){ee.get(E.texture).__webglTexture=W,ee.get(E.depthTexture).__webglTexture=K;let ie=ee.get(E);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=K===void 0,ie.__autoAllocateDepthBuffer||k.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,W){let K=ee.get(E);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(E,W=0,K=0){P=E,b=W,C=K;let ie=!0,q=null,he=!1,ge=!1;if(E){let xe=ee.get(E);if(xe.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(G.FRAMEBUFFER,null),ie=!1;else if(xe.__webglFramebuffer===void 0)oe.setupRenderTarget(E);else if(xe.__hasExternalTextures)oe.rebindTextures(E,ee.get(E.texture).__webglTexture,ee.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Pe=E.depthTexture;if(xe.__boundDepthTexture!==Pe){if(Pe!==null&&ee.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(E)}}let Se=E.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ge=!0);let Ce=ee.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(q=Array.isArray(Ce[W])?Ce[W][K]:Ce[W],he=!0):q=E.samples>0&&oe.useMultisampledRTT(E)===!1?ee.get(E).__webglMultisampledFramebuffer:Array.isArray(Ce)?Ce[K]:Ce,V.copy(E.viewport),B.copy(E.scissor),H=E.scissorTest}else V.copy(X).multiplyScalar(ne).floor(),B.copy(j).multiplyScalar(ne).floor(),H=le;if(F.bindFramebuffer(G.FRAMEBUFFER,q)&&ie&&F.drawBuffers(E,q),F.viewport(V),F.scissor(B),F.setScissorTest(H),he){let xe=ee.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+W,xe.__webglTexture,K)}else if(ge){let xe=ee.get(E.texture),Se=W||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,xe.__webglTexture,K||0,Se)}I=-1},this.readRenderTargetPixels=function(E,W,K,ie,q,he,ge){if(!E||!E.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(xe=xe[ge]),xe){F.bindFramebuffer(G.FRAMEBUFFER,xe);try{let Se=E.texture,Ce=Se.format,Pe=Se.type;if(!re.textureFormatReadable(Ce))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Pe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");W>=0&&W<=E.width-ie&&K>=0&&K<=E.height-q&&G.readPixels(W,K,ie,q,An.convert(Ce),An.convert(Pe),he)}finally{let Se=P!==null?ee.get(P).__webglFramebuffer:null;F.bindFramebuffer(G.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(E,W,K,ie,q,he,ge){if(!E||!E.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(xe=xe[ge]),xe){let Se=E.texture,Ce=Se.format,Pe=Se.type;if(!re.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=E.width-ie&&K>=0&&K<=E.height-q){F.bindFramebuffer(G.FRAMEBUFFER,xe);let Te=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Te),G.bufferData(G.PIXEL_PACK_BUFFER,he.byteLength,G.STREAM_READ),G.readPixels(W,K,ie,q,An.convert(Ce),An.convert(Pe),0);let Oe=P!==null?ee.get(P).__webglFramebuffer:null;F.bindFramebuffer(G.FRAMEBUFFER,Oe);let yt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await(function(ot,Ct,lt){return new Promise((function(He,jt){setTimeout((function Ot(){switch(ot.clientWaitSync(Ct,ot.SYNC_FLUSH_COMMANDS_BIT,0)){case ot.WAIT_FAILED:jt();break;case ot.TIMEOUT_EXPIRED:setTimeout(Ot,lt);break;default:He()}}),lt)}))})(G,yt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Te),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,he),G.deleteBuffer(Te),G.deleteSync(yt),he}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,W=null,K=0){E.isTexture!==!0&&(va("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1]);let ie=Math.pow(2,-K),q=Math.floor(E.image.width*ie),he=Math.floor(E.image.height*ie),ge=W!==null?W.x:0,xe=W!==null?W.y:0;oe.setTexture2D(E,0),G.copyTexSubImage2D(G.TEXTURE_2D,K,0,0,ge,xe,q,he),F.unbindTexture()},this.copyTextureToTexture=function(E,W,K=null,ie=null,q=0){let he,ge,xe,Se,Ce,Pe,Te,Oe,yt;E.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,E=arguments[1],W=arguments[2],q=arguments[3]||0,K=null);let ot=E.isCompressedTexture?E.mipmaps[q]:E.image;K!==null?(he=K.max.x-K.min.x,ge=K.max.y-K.min.y,xe=K.isBox3?K.max.z-K.min.z:1,Se=K.min.x,Ce=K.min.y,Pe=K.isBox3?K.min.z:0):(he=ot.width,ge=ot.height,xe=ot.depth||1,Se=0,Ce=0,Pe=0),ie!==null?(Te=ie.x,Oe=ie.y,yt=ie.z):(Te=0,Oe=0,yt=0);let Ct=An.convert(W.format),lt=An.convert(W.type),He;W.isData3DTexture?(oe.setTexture3D(W,0),He=G.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(oe.setTexture2DArray(W,0),He=G.TEXTURE_2D_ARRAY):(oe.setTexture2D(W,0),He=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment);let jt=G.getParameter(G.UNPACK_ROW_LENGTH),Ot=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Ue=G.getParameter(G.UNPACK_SKIP_PIXELS),Ee=G.getParameter(G.UNPACK_SKIP_ROWS),En=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,ot.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ot.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Se),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ce),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Pe);let nc=E.isDataArrayTexture||E.isData3DTexture,na=W.isDataArrayTexture||W.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Xr=ee.get(E),ic=ee.get(W),rc=ee.get(Xr.__renderTarget),sc=ee.get(ic.__renderTarget);F.bindFramebuffer(G.READ_FRAMEBUFFER,rc.__webglFramebuffer),F.bindFramebuffer(G.DRAW_FRAMEBUFFER,sc.__webglFramebuffer);for(let Ri=0;Ri<xe;Ri++)nc&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ee.get(E).__webglTexture,q,Pe+Ri),E.isDepthTexture?(na&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ee.get(W).__webglTexture,q,yt+Ri),G.blitFramebuffer(Se,Ce,he,ge,Te,Oe,he,ge,G.DEPTH_BUFFER_BIT,G.NEAREST)):na?G.copyTexSubImage3D(He,q,Te,Oe,yt+Ri,Se,Ce,he,ge):G.copyTexSubImage2D(He,q,Te,Oe,yt+Ri,Se,Ce,he,ge);F.bindFramebuffer(G.READ_FRAMEBUFFER,null),F.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else na?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(He,q,Te,Oe,yt,he,ge,xe,Ct,lt,ot.data):W.isCompressedArrayTexture?G.compressedTexSubImage3D(He,q,Te,Oe,yt,he,ge,xe,Ct,ot.data):G.texSubImage3D(He,q,Te,Oe,yt,he,ge,xe,Ct,lt,ot):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,q,Te,Oe,he,ge,Ct,lt,ot.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,q,Te,Oe,ot.width,ot.height,Ct,ot.data):G.texSubImage2D(G.TEXTURE_2D,q,Te,Oe,he,ge,Ct,lt,ot);G.pixelStorei(G.UNPACK_ROW_LENGTH,jt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ot),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ue),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ee),G.pixelStorei(G.UNPACK_SKIP_IMAGES,En),q===0&&W.generateMipmaps&&G.generateMipmap(He),F.unbindTexture()},this.copyTextureToTexture3D=function(E,W,K=null,ie=null,q=0){return E.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,ie=arguments[1]||null,E=arguments[2],W=arguments[3],q=arguments[4]||0),va('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,W,K,ie,q)},this.initRenderTarget=function(E){ee.get(E).__webglFramebuffer===void 0&&oe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?oe.setTextureCube(E,0):E.isData3DTexture?oe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?oe.setTexture2DArray(E,0):oe.setTexture2D(E,0),F.unbindTexture()},this.resetState=function(){b=0,C=0,P=null,F.reset(),jn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ws}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ne._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ne._getUnpackColorSpace()}},tl=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new pe(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rs=class extends tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ps=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bh,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qt=new S,br=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Un(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),s=nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ra=class extends tn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ss,ha=new S,as=new S,os=new S,ls=new Q,ua=new Q,qf=new Me,Ao=new S,da=new S,Eo=new S,jp=new Q,Dc=new Q,qp=new Q,nl=class extends tt{constructor(e=new Ra){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new Fe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ps(t,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new br(n,3,0,!1)),ss.setAttribute("uv",new br(n,2,3,!1))}this.geometry=ss,this.material=e,this.center=new Q(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),as.setFromMatrixScale(this.matrixWorld),qf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&as.multiplyScalar(-os.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Co(Ao.set(-.5,-.5,0),os,a,as,i,s),Co(da.set(.5,-.5,0),os,a,as,i,s),Co(Eo.set(.5,.5,0),os,a,as,i,s),jp.set(0,0),Dc.set(1,0),qp.set(1,1);let o=e.ray.intersectTriangle(Ao,da,Eo,!1,ha);if(o===null&&(Co(da.set(-.5,.5,0),os,a,as,i,s),Dc.set(0,1),o=e.ray.intersectTriangle(Ao,Eo,da,!1,ha),o===null))return;let l=e.ray.origin.distanceTo(ha);l<e.near||l>e.far||t.push({distance:l,point:ha.clone(),uv:mi.getInterpolation(ha,Ao,da,Eo,jp,Dc,qp,new Q),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Co(r,e,t,n,i,s){ls.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(ua.x=s*ls.x-i*ls.y,ua.y=i*ls.x+s*ls.y):ua.copy(ls),r.copy(e),r.x+=ua.x,r.y+=ua.y,r.applyMatrix4(qf)}var jx=new S,qx=new S;var Yp=new S,Zp=new $e,Kp=new $e,V1=new S,Jp=new Me,Ro=new S,Oc=new en,$p=new Me,Bc=new _i,il=class extends Be{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qd,this.bindMatrix=new Me,this.bindMatrixInverse=new Me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _t),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ro),this.boundingBox.expandByPoint(Ro)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new en),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ro),this.boundingSphere.expandByPoint(Ro)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oc.copy(this.boundingSphere),Oc.applyMatrix4(i),e.ray.intersectsSphere(Oc)!==!1&&($p.copy(i).invert(),Bc.copy(e.ray).applyMatrix4($p),this.boundingBox!==null&&Bc.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Bc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $e,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Zp.fromBufferAttribute(i.attributes.skinIndex,e),Kp.fromBufferAttribute(i.attributes.skinWeight,e),Yp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Kp.getComponent(s);if(a!==0){let o=Zp.getComponent(s);Jp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(V1.copy(Yp).applyMatrix4(Jp),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Pa=class extends tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},rl=class extends Dt{constructor(e=null,t=1,n=1,i,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qp=new Me,G1=new Me,sl=class r{constructor(e=[],t=[]){this.uuid=yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Me)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Me;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:G1;Qp.multiplyMatrices(o,t[s]),Qp.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new rl(t,e,e,Dn,Nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Pa),this.bones.push(a),this.boneInverses.push(new Me().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Sr=class extends it{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cs=new Me,ef=new Me,Po=[],tf=new _t,H1=new Me,pa=new Be,fa=new en,On=class extends Be{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sr(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,H1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _t),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),tf.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),fa.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),e.ray.intersectsSphere(fa)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,cs),ef.multiplyMatrices(n,cs),pa.matrixWorld=ef,pa.raycast(e,Po);for(let a=0,o=Po.length;a<o;a++){let l=Po[a];l.instanceId=s,l.object=this,t.push(l)}Po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Sr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new rl(new Float32Array(i*this.count),i,this.count,_u,Nn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var kh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Yx=new Me,Zx=new pe(1,1,1),Kx=new Es,Jx=new _t,$x=new en,Qx=new S,e_=new S,t_=new S,n_=new kh,i_=new Be;var Hi=class extends tn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},al=new S,ol=new S,nf=new Me,ma=new _i,Io=new en,Fc=new S,rf=new S,Wi=class extends tt{constructor(e=new Fe,t=new Hi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)al.fromBufferAttribute(t,i-1),ol.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=al.distanceTo(ol);e.setAttribute("lineDistance",new we(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(i),Io.radius+=s,e.ray.intersectsSphere(Io)===!1)return;nf.copy(i).invert(),ma.copy(e.ray).applyMatrix4(nf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let f=d,x=p-1;f<x;f+=c){let m=h.getX(f),g=h.getX(f+1),v=Lo(this,e,ma,l,m,g);v&&t.push(v)}if(this.isLineLoop){let f=h.getX(p-1),x=h.getX(d),m=Lo(this,e,ma,l,f,x);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,x=p-1;f<x;f+=c){let m=Lo(this,e,ma,l,f,f+1);m&&t.push(m)}if(this.isLineLoop){let f=Lo(this,e,ma,l,p-1,d);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Lo(r,e,t,n,i,s){let a=r.geometry.attributes.position;if(al.fromBufferAttribute(a,i),ol.fromBufferAttribute(a,s),t.distanceSqToSegment(al,ol,Fc,rf)>n)return;Fc.applyMatrix4(r.matrixWorld);let o=e.ray.origin.distanceTo(Fc);return o<e.near||o>e.far?void 0:{distance:o,point:rf.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var sf=new S,af=new S,Is=class extends Wi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)sf.fromBufferAttribute(t,i),af.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+sf.distanceTo(af);e.setAttribute("lineDistance",new we(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ll=class extends Wi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Mi=class extends tn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},of=new Me,Vh=new _i,Uo=new en,No=new S,Bn=class extends tt{constructor(e=new Fe,t=new Mi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(i),Uo.radius+=s,e.ray.intersectsSphere(Uo)===!1)return;of.copy(i).invert(),Vh.copy(e.ray).applyMatrix4(of);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let p=c.getX(u);No.fromBufferAttribute(h,p),lf(No,p,l,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)No.fromBufferAttribute(h,u),lf(No,u,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function lf(r,e,t,n,i,s,a){let o=Vh.distanceSqToPoint(r);if(o<t){let l=new S;Vh.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Fn=class extends Dt{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new Q:new S);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new S,i=[],s=[],a=[],o=new S,l=new Me;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new S)}s[0]=new S,a[0]=new S;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Rt(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(Rt(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ia=class extends bn{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Q){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gh=class extends Ia{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wu(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Do=new S,zc=new wu,kc=new wu,Vc=new wu,bi=class extends bn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new S){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Do.subVectors(i[0],i[1]).add(i[0]),o=Do);let u=i[c%s],d=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Do.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Do),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),zc.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,x,m),kc.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,x,m),Vc.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,x,m)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),kc.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Vc.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(zc.calc(h),kc.calc(h),Vc.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new S().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cf(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function Ma(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function ba(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var cl=class extends bn{constructor(e=new Q,t=new Q,n=new Q,i=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Q){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ba(e,i.x,s.x,a.x,o.x),ba(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hh=class extends bn{constructor(e=new S,t=new S,n=new S,i=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new S){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ba(e,i.x,s.x,a.x,o.x),ba(e,i.y,s.y,a.y,o.y),ba(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hl=class extends bn{constructor(e=new Q,t=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wh=class extends bn{constructor(e=new S,t=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new S){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new S){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends bn{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Ma(e,i.x,s.x,a.x),Ma(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xi=class extends bn{constructor(e=new S,t=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new S){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Ma(e,i.x,s.x,a.x),Ma(e,i.y,s.y,a.y),Ma(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Q){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(cf(o,l.x,c.x,h.x,u.x),cf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Q().fromArray(i))}return this}},pl=Object.freeze({__proto__:null,ArcCurve:Gh,CatmullRomCurve3:bi,CubicBezierCurve:cl,CubicBezierCurve3:Hh,EllipseCurve:Ia,LineCurve:hl,LineCurve3:Wh,QuadraticBezierCurve:ul,QuadraticBezierCurve3:Xi,SplineCurve:dl}),Xh=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new pl[i.type]().fromJSON(i))}return this}},La=class extends Xh{constructor(e){super(),this.type="Path",this.currentPoint=new Q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new hl(this.currentPoint.clone(),new Q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ul(this.currentPoint.clone(),new Q(e,t),new Q(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new cl(this.currentPoint.clone(),new Q(e,t),new Q(n,i),new Q(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new dl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new Ia(e,t,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fl=class r extends Fe{constructor(e=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Rt(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new S,d=new Q,p=new S,f=new S,x=new S,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-m,p.z=0*g,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-m,p.z=0*g,f.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(f)}for(let v=0;v<=t;v++){let _=n+v*h*i,y=Math.sin(_),M=Math.cos(_);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*M,a.push(u.x,u.y,u.z),d.x=v/t,d.y=b/(e.length-1),o.push(d.x,d.y);let C=l[3*b+0]*y,P=l[3*b+1],I=l[3*b+0]*M;c.push(C,P,I)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let y=_+v*e.length,M=y,b=y+e.length,C=y+e.length+1,P=y+1;s.push(M,b,P),s.push(C,P,b)}this.setIndex(s),this.setAttribute("position",new we(a,3)),this.setAttribute("uv",new we(o,2)),this.setAttribute("normal",new we(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},jh=class r extends fl{constructor(e=1,t=1,n=4,i=8){let s=new La;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Ua=class r extends Fe{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new S,h=new Q;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},un=class r extends Fe{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,x=[],m=n/2,g=0;function v(_){let y=f,M=new Q,b=new S,C=0,P=_===!0?e:t,I=_===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,m*I,0),d.push(0,I,0),p.push(.5,.5),f++;let O=f;for(let V=0;V<=i;V++){let B=V/i*l+o,H=Math.cos(B),z=Math.sin(B);b.x=P*z,b.y=m*I,b.z=P*H,u.push(b.x,b.y,b.z),d.push(0,I,0),M.x=.5*H+.5,M.y=.5*z*I+.5,p.push(M.x,M.y),f++}for(let V=0;V<i;V++){let B=y+V,H=O+V;_===!0?h.push(H,H+1,B):h.push(H+1,H,B),C+=3}c.addGroup(g,C,_===!0?1:2),g+=C}(function(){let _=new S,y=new S,M=0,b=(t-e)/n;for(let C=0;C<=s;C++){let P=[],I=C/s,O=I*(t-e)+e;for(let V=0;V<=i;V++){let B=V/i,H=B*l+o,z=Math.sin(H),Z=Math.cos(H);y.x=O*z,y.y=-I*n+m,y.z=O*Z,u.push(y.x,y.y,y.z),_.set(z,b,Z).normalize(),d.push(_.x,_.y,_.z),p.push(B,1-I),P.push(f++)}x.push(P)}for(let C=0;C<i;C++)for(let P=0;P<s;P++){let I=x[P][C],O=x[P+1][C],V=x[P+1][C+1],B=x[P][C+1];(e>0||P!==0)&&(h.push(I,O,B),M+=3),(t>0||P!==s-1)&&(h.push(O,V,B),M+=3)}c.addGroup(g,M,0),g+=M})(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wr=class r extends un{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tr=class r extends Fe{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(d,p,f,x){let m=x+1,g=[];for(let v=0;v<=m;v++){g[v]=[];let _=d.clone().lerp(f,v/m),y=p.clone().lerp(f,v/m),M=m-v;for(let b=0;b<=M;b++)g[v][b]=b===0&&v===m?_:_.clone().lerp(y,b/M)}for(let v=0;v<m;v++)for(let _=0;_<2*(m-v)-1;_++){let y=Math.floor(_/2);_%2==0?(l(g[v][y+1]),l(g[v+1][y]),l(g[v][y])):(l(g[v][y+1]),l(g[v+1][y+1]),l(g[v+1][y]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,x){x<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=x/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new S,f=new S,x=new S;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],x),o(p,f,x,d)})(i),(function(d){let p=new S;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let d=new S;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let x=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(x,1-m)}var p;(function(){let f=new S,x=new S,m=new S,g=new S,v=new Q,_=new Q,y=new Q;for(let M=0,b=0;M<s.length;M+=9,b+=6){f.set(s[M+0],s[M+1],s[M+2]),x.set(s[M+3],s[M+4],s[M+5]),m.set(s[M+6],s[M+7],s[M+8]),v.set(a[b+0],a[b+1]),_.set(a[b+2],a[b+3]),y.set(a[b+4],a[b+5]),g.copy(f).add(x).add(m).divideScalar(3);let C=u(g);h(v,b+0,f,C),h(_,b+2,x,C),h(y,b+4,m,C)}})(),(function(){for(let f=0;f<a.length;f+=6){let x=a[f+0],m=a[f+2],g=a[f+4],v=Math.max(x,m,g),_=Math.min(x,m,g);v>.9&&_<.1&&(x<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),g<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(s.slice(),3)),this.setAttribute("uv",new we(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},qh=class r extends Tr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Oo=new S,Bo=new S,Gc=new S,Fo=new mi,Yh=class extends Fe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(ms*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:x,b:m,c:g}=Fo;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Fo.getNormal(Gc),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let _=(v+1)%3,y=u[v],M=u[_],b=Fo[h[v]],C=Fo[h[_]],P=`${y}_${M}`,I=`${M}_${y}`;I in d&&d[I]?(Gc.dot(d[I].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(C.x,C.y,C.z)),d[I]=null):P in d||(d[P]={index0:c[v],index1:c[_],normal:Gc.clone()})}}for(let f in d)if(d[f]){let{index0:x,index1:m}=d[f];Oo.fromBufferAttribute(o,x),Bo.fromBufferAttribute(o,m),p.push(Oo.x,Oo.y,Oo.z),p.push(Bo.x,Bo.y,Bo.z)}this.setAttribute("position",new we(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Sn=class extends La{constructor(e){super(e),this.uuid=yn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new La().fromJSON(i))}return this}},W1=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=hf(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(n&&(s=(function(f,x,m,g){let v=[],_,y,M,b,C;for(_=0,y=x.length;_<y;_++)M=x[_]*g,b=_<y-1?x[_+1]*g:f.length,C=hf(f,M,b,g,!1),C===C.next&&(C.steiner=!0),v.push($1(C));for(v.sort(Z1),_=0;_<v.length;_++)m=K1(v[_],m);return m})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<i;f+=t)u=r[f],d=r[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Na(s,a,t,o,l,p,0),a};function hf(r,e,t,n,i){let s,a;if(i===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=uf(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=uf(s,r[s],r[s+1],a);return a&&Al(a,a.next)&&(Oa(a),a=a.next),a}function Ar(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Al(n,n.next)&&xt(n.prev,n,n.next)!==0)n=n.next;else{if(Oa(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Na(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=Zh(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(x){let m,g,v,_,y,M,b,C,P=1;do{for(g=x,x=null,y=null,M=0;g;){for(M++,v=g,b=0,m=0;m<P&&(b++,v=v.nextZ,v);m++);for(C=P;b>0||C>0&&v;)b!==0&&(C===0||!v||g.z<=v.z)?(_=g,g=g.nextZ,b--):(_=v,v=v.nextZ,C--),y?y.nextZ=_:x=_,_.prevZ=y,y=_;g=v}y.nextZ=null,P*=2}while(M>1)})(f)})(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?j1(r,n,i,s):X1(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Oa(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Na(r=q1(Ar(r),e,t),e,t,n,i,s,2):a===2&&Y1(r,e,t,n,i,s):Na(Ar(r),e,t,n,i,s,1);break}}function X1(r){let e=r.prev,t=r,n=r.next;if(xt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=i>s?i>a?i:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&fs(i,o,s,l,a,c,f.x,f.y)&&xt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function j1(r,e,t,n){let i=r.prev,s=r,a=r.next;if(xt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=Zh(p,f,e,t,n),v=Zh(x,m,e,t,n),_=r.prevZ,y=r.nextZ;for(;_&&_.z>=g&&y&&y.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=f&&_.y<=m&&_!==i&&_!==a&&fs(o,h,l,u,c,d,_.x,_.y)&&xt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=x&&y.y>=f&&y.y<=m&&y!==i&&y!==a&&fs(o,h,l,u,c,d,y.x,y.y)&&xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=p&&_.x<=x&&_.y>=f&&_.y<=m&&_!==i&&_!==a&&fs(o,h,l,u,c,d,_.x,_.y)&&xt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=f&&y.y<=m&&y!==i&&y!==a&&fs(o,h,l,u,c,d,y.x,y.y)&&xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function q1(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Al(i,s)&&Yf(i,n,n.next,s)&&Da(i,s)&&Da(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Oa(n),Oa(n.next),n=r=s),n=n.next}while(n!==r);return Ar(n)}function Y1(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Q1(a,o)){let l=Zf(a,o);return a=Ar(a,a.next),l=Ar(l,l.next),Na(a,e,t,n,i,s,0),void Na(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function Z1(r,e){return r.x-e.x}function K1(r,e){let t=(function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,f,x=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&fs(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Da(o,i)&&(f<x||f===x&&(o.x>a.x||o.x===a.x&&J1(a,o)))&&(a=o,x=f)),o=o.next;while(o!==u);return a})(r,e);if(!t)return e;let n=Zf(t,r);return Ar(n,n.next),Ar(t,t.next)}function J1(r,e){return xt(r.prev,r,e.prev)<0&&xt(e.next,r,r.next)<0}function Zh(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function $1(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function fs(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Q1(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Yf(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Da(r,e)&&Da(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(xt(r.prev,r,e.prev)||xt(r,e.prev,e))||Al(r,e)&&xt(r.prev,r,r.next)>0&&xt(e.prev,e,e.next)>0)}function xt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Al(r,e){return r.x===e.x&&r.y===e.y}function Yf(r,e,t,n){let i=ko(xt(r,e,t)),s=ko(xt(r,e,n)),a=ko(xt(t,n,r)),o=ko(xt(t,n,e));return i!==s&&a!==o||!(i!==0||!zo(r,t,e))||!(s!==0||!zo(r,n,e))||!(a!==0||!zo(t,r,n))||!(o!==0||!zo(t,e,n))}function zo(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ko(r){return r>0?1:r<0?-1:0}function Da(r,e){return xt(r.prev,r,r.next)<0?xt(r,e,r.next)>=0&&xt(r,r.prev,e)>=0:xt(r,e,r.prev)<0||xt(r,r.next,e)<0}function Zf(r,e){let t=new Kh(r.i,r.x,r.y),n=new Kh(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function uf(r,e,t,n){let i=new Kh(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Oa(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Kh(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var ki=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];df(e),pf(n,e);let a=e.length;t.forEach(df);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,pf(n,t[l]);let o=W1(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function df(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function pf(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var ji=class r extends Fe{constructor(e=new Sn([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:ev,_,y,M,b,C,P=!1;g&&(_=g.getSpacedPoints(h),P=!0,d=!1,y=g.computeFrenetFrames(h,!1),M=new S,b=new S,C=new S),d||(m=0,p=0,f=0,x=0);let I=o.extractPoints(c),O=I.shape,V=I.holes;if(!ki.isClockWise(O)){O=O.reverse();for(let D=0,R=V.length;D<R;D++){let U=V[D];ki.isClockWise(U)&&(V[D]=U.reverse())}}let B=ki.triangulateShape(O,V),H=O;for(let D=0,R=V.length;D<R;D++){let U=V[D];O=O.concat(U)}function z(D,R,U){return R||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(R,U)}let Z=O.length,Y=B.length;function J(D,R,U){let T,L,k,re=D.x-R.x,F=D.y-R.y,te=U.x-D.x,ee=U.y-D.y,oe=re*re+F*F,me=re*ee-F*te;if(Math.abs(me)>Number.EPSILON){let fe=Math.sqrt(oe),_e=Math.sqrt(te*te+ee*ee),Ae=R.x-F/fe,Xe=R.y+re/fe,De=((U.x-ee/_e-Ae)*ee-(U.y+te/_e-Xe)*te)/(re*ee-F*te);T=Ae+re*De-D.x,L=Xe+F*De-D.y;let ye=T*T+L*L;if(ye<=2)return new Q(T,L);k=Math.sqrt(ye/2)}else{let fe=!1;re>Number.EPSILON?te>Number.EPSILON&&(fe=!0):re<-Number.EPSILON?te<-Number.EPSILON&&(fe=!0):Math.sign(F)===Math.sign(ee)&&(fe=!0),fe?(T=-F,L=re,k=Math.sqrt(oe)):(T=re,L=F,k=Math.sqrt(oe/2))}return new Q(T/k,L/k)}let ne=[];for(let D=0,R=H.length,U=R-1,T=D+1;D<R;D++,U++,T++)U===R&&(U=0),T===R&&(T=0),ne[D]=J(H[D],H[U],H[T]);let ce=[],$,X=ne.concat();for(let D=0,R=V.length;D<R;D++){let U=V[D];$=[];for(let T=0,L=U.length,k=L-1,re=T+1;T<L;T++,k++,re++)k===L&&(k=0),re===L&&(re=0),$[T]=J(U[T],U[k],U[re]);ce.push($),X=X.concat($)}for(let D=0;D<m;D++){let R=D/m,U=p*Math.cos(R*Math.PI/2),T=f*Math.sin(R*Math.PI/2)+x;for(let L=0,k=H.length;L<k;L++){let re=z(H[L],ne[L],T);ae(re.x,re.y,-U)}for(let L=0,k=V.length;L<k;L++){let re=V[L];$=ce[L];for(let F=0,te=re.length;F<te;F++){let ee=z(re[F],$[F],T);ae(ee.x,ee.y,-U)}}}let j=f+x;for(let D=0;D<Z;D++){let R=d?z(O[D],X[D],j):O[D];P?(b.copy(y.normals[0]).multiplyScalar(R.x),M.copy(y.binormals[0]).multiplyScalar(R.y),C.copy(_[0]).add(b).add(M),ae(C.x,C.y,C.z)):ae(R.x,R.y,0)}for(let D=1;D<=h;D++)for(let R=0;R<Z;R++){let U=d?z(O[R],X[R],j):O[R];P?(b.copy(y.normals[D]).multiplyScalar(U.x),M.copy(y.binormals[D]).multiplyScalar(U.y),C.copy(_[D]).add(b).add(M),ae(C.x,C.y,C.z)):ae(U.x,U.y,u/h*D)}for(let D=m-1;D>=0;D--){let R=D/m,U=p*Math.cos(R*Math.PI/2),T=f*Math.sin(R*Math.PI/2)+x;for(let L=0,k=H.length;L<k;L++){let re=z(H[L],ne[L],T);ae(re.x,re.y,u+U)}for(let L=0,k=V.length;L<k;L++){let re=V[L];$=ce[L];for(let F=0,te=re.length;F<te;F++){let ee=z(re[F],$[F],T);P?ae(ee.x,ee.y+_[h-1].y,_[h-1].x+U):ae(ee.x,ee.y,u+U)}}}function le(D,R){let U=D.length;for(;--U>=0;){let T=U,L=U-1;L<0&&(L=D.length-1);for(let k=0,re=h+2*m;k<re;k++){let F=Z*k,te=Z*(k+1);A(R+T+F,R+L+F,R+L+te,R+T+te)}}}function ae(D,R,U){l.push(D),l.push(R),l.push(U)}function se(D,R,U){w(D),w(R),w(U);let T=i.length/3,L=v.generateTopUV(n,i,T-3,T-2,T-1);N(L[0]),N(L[1]),N(L[2])}function A(D,R,U,T){w(D),w(R),w(T),w(R),w(U),w(T);let L=i.length/3,k=v.generateSideWallUV(n,i,L-6,L-3,L-2,L-1);N(k[0]),N(k[1]),N(k[3]),N(k[1]),N(k[2]),N(k[3])}function w(D){i.push(l[3*D+0]),i.push(l[3*D+1]),i.push(l[3*D+2])}function N(D){s.push(D.x),s.push(D.y)}(function(){let D=i.length/3;if(d){let R=0,U=Z*R;for(let T=0;T<Y;T++){let L=B[T];se(L[2]+U,L[1]+U,L[0]+U)}R=h+2*m,U=Z*R;for(let T=0;T<Y;T++){let L=B[T];se(L[0]+U,L[1]+U,L[2]+U)}}else{for(let R=0;R<Y;R++){let U=B[R];se(U[2],U[1],U[0])}for(let R=0;R<Y;R++){let U=B[R];se(U[0]+Z*h,U[1]+Z*h,U[2]+Z*h)}}n.addGroup(D,i.length/3-D,0)})(),(function(){let D=i.length/3,R=0;le(H,R),R+=H.length;for(let U=0,T=V.length;U<T;U++){let L=V[U];le(L,R),R+=L.length}n.addGroup(D,i.length/3-D,1)})()}this.setAttribute("position",new we(i,3)),this.setAttribute("uv",new we(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new pl[i.type]().fromJSON(i)),new r(n,e.options)}},ev={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new Q(s,a),new Q(o,l),new Q(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],f=e[3*i+2],x=e[3*s],m=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new Q(a,1-l),new Q(c,1-u),new Q(d,1-f),new Q(x,1-g)]:[new Q(o,1-l),new Q(h,1-u),new Q(p,1-f),new Q(m,1-g)]}},Er=class r extends Tr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Jh=class r extends Tr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ba=class r extends Fe{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new S,f=new Q;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=s+m/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,_=v,y=v+n+1,M=v+n+2,b=v+1;o.push(_,y,b),o.push(y,M,b)}}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Cr=class r extends Fe{constructor(e=new Sn([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;ki.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let v=f[m];ki.isClockWise(v)===!0&&(f[m]=v.reverse())}let x=ki.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let v=f[m];p=p.concat(v)}for(let m=0,g=p.length;m<g;m++){let v=p[m];i.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],_=v[0]+u,y=v[1]+u,M=v[2]+u;n.push(_,y,M),l+=3}}this.setIndex(n),this.setAttribute("position",new we(i,3)),this.setAttribute("normal",new we(s,3)),this.setAttribute("uv",new we(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},Rr=class r extends Fe{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new S,d=new S,p=[],f=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],_=g/n,y=0;g===0&&a===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let b=M/t;u.x=-e*Math.cos(i+b*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(i+b*s)*Math.sin(a+_*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(b+y,1-_),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let _=h[g][v+1],y=h[g][v],M=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&p.push(_,y,b),(g!==n-1||l<Math.PI)&&p.push(y,M,b)}this.setIndex(p),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},$h=class r extends Tr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Pr=class r extends Fe{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new S,u=new S,d=new S;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let x=f/i*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let x=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,g=(i+1)*(p-1)+f,v=(i+1)*p+f;a.push(x,m,v),a.push(m,g,v)}this.setIndex(a),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Qh=class r extends Fe{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new S,d=new S,p=new S,f=new S,x=new S,m=new S,g=new S;for(let _=0;_<=n;++_){let y=_/n*s*Math.PI*2;v(y,s,a,e,p),v(y+.01,s,a,e,f),m.subVectors(f,p),g.addVectors(f,p),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let M=0;M<=i;++M){let b=M/i*Math.PI*2,C=-t*Math.cos(b),P=t*Math.sin(b);u.x=p.x+(C*g.x+P*x.x),u.y=p.y+(C*g.y+P*x.y),u.z=p.z+(C*g.z+P*x.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(_/n),h.push(M/i)}}for(let _=1;_<=n;_++)for(let y=1;y<=i;y++){let M=(i+1)*(_-1)+(y-1),b=(i+1)*_+(y-1),C=(i+1)*_+y,P=(i+1)*(_-1)+y;o.push(M,b,P),o.push(b,C,P)}function v(_,y,M,b,C){let P=Math.cos(_),I=Math.sin(_),O=M/y*_,V=Math.cos(O);C.x=b*(2+V)*.5*P,C.y=b*(2+V)*I*.5,C.z=b*Math.sin(O)*.5}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},dn=class r extends Fe{constructor(e=new Xi(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new S,l=new S,c=new Q,h=new S,u=[],d=[],p=[],f=[];function x(m){h=e.getPointAt(m/t,h);let g=a.normals[m],v=a.binormals[m];for(let _=0;_<=i;_++){let y=_/i*Math.PI*2,M=Math.sin(y),b=-Math.cos(y);l.x=b*g.x+M*v.x,l.y=b*g.y+M*v.y,l.z=b*g.z+M*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)x(m);x(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=i;g++)c.x=m/t,c.y=g/i,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=i;g++){let v=(i+1)*(m-1)+(g-1),_=(i+1)*m+(g-1),y=(i+1)*m+g,M=(i+1)*(m-1)+g;f.push(v,_,M),f.push(_,y,M)}})()})(),this.setIndex(f),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new pl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},eu=class extends Fe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new S,s=new S;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let x=0;x<3;x++){let m=o.getX(p+x),g=o.getX(p+(x+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,g),ff(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),ff(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new we(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function ff(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var r_=Object.freeze({__proto__:null,BoxGeometry:yi,CapsuleGeometry:jh,CircleGeometry:Ua,ConeGeometry:wr,CylinderGeometry:un,DodecahedronGeometry:qh,EdgesGeometry:Yh,ExtrudeGeometry:ji,IcosahedronGeometry:Er,LatheGeometry:fl,OctahedronGeometry:Jh,PlaneGeometry:St,PolyhedronGeometry:Tr,RingGeometry:Ba,ShapeGeometry:Cr,SphereGeometry:Rr,TetrahedronGeometry:$h,TorusGeometry:Pr,TorusKnotGeometry:Qh,TubeGeometry:dn,WireframeGeometry:eu});var ml=class extends je{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},ht=class extends tn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends ht{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function _r(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Kf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Jf(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort((function(n,i){return r[n]-r[i]})),t}function tu(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function Tu(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var $f={convertArray:_r,isTypedArray:Kf,getKeyframeOrder:Jf,sortedArray:tu,flattenJSON:Tu,subclip:function(r,e,t,n,i=30){let s=r.clone();s.name=e;let a=[];for(let l=0;l<s.tracks.length;++l){let c=s.tracks[l],h=c.getValueSize(),u=[],d=[];for(let p=0;p<c.times.length;++p){let f=c.times[p]*i;if(!(f<t||f>=n)){u.push(c.times[p]);for(let x=0;x<h;++x)d.push(c.values[p*h+x])}}u.length!==0&&(c.times=_r(u,c.times.constructor),c.values=_r(d,c.values.constructor),a.push(c))}s.tracks=a;let o=1/0;for(let l=0;l<s.tracks.length;++l)o>s.tracks[l].times[0]&&(o=s.tracks[l].times[0]);for(let l=0;l<s.tracks.length;++l)s.tracks[l].shift(-1*o);return s.resetDuration(),s},makeClipAdditive:function(r,e=0,t=r,n=30){n<=0&&(n=30);let i=t.tracks.length,s=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=r.tracks.find((function(g){return g.name===o.name&&g.ValueTypeName===l}));if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=p/3);let f=o.times.length-1,x;if(s<=o.times[0]){let g=h,v=u-h;x=o.values.slice(g,v)}else if(s>=o.times[f]){let g=f*u+h,v=g+u-h;x=o.values.slice(g,v)}else{let g=o.createInterpolant(),v=h,_=u-h;g.evaluate(s),x=g.resultBuffer.slice(v,_)}l==="quaternion"&&new bt().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g){let v=g*p+d;if(l==="quaternion")bt.multiplyQuaternionsFlat(c.values,v,x,0,c.values,v);else{let _=p-2*d;for(let y=0;y<_;++y)c.values[v+y]-=x[y]}}}return r.blendMode=bl,r}},qi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(e>=s)break e;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nu=class extends qi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ds,endingEnd:ds}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ps:s=e,o=2*t-n;break;case jo:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ps:a=e,l=2*n-t;break;case jo:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),x=f*f,m=x*f,g=-d*m+2*d*x-d*f,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*f+1,_=(-1-p)*m+(1.5+p)*x+.5*f,y=p*m-p*x;for(let M=0;M!==o;++M)s[M]=g*a[h+M]+v*a[c+M]+_*a[l+M]+y*a[u+M];return s}},gl=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},iu=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_r(t,this.TimeBufferType),this.values=_r(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_r(e.times,Array),values:_r(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case bs:t=this.InterpolantFactoryMethodDiscrete;break;case Ss:t=this.InterpolantFactoryMethodLinear;break;case lc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bs;case this.InterpolantFactoryMethodLinear:return Ss;case this.InterpolantFactoryMethodSmooth:return lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Kf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===lc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Mn.prototype.TimeBufferType=Float32Array,Mn.prototype.ValueBufferType=Float32Array,Mn.prototype.DefaultInterpolation=Ss;var Bi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="bool",Bi.prototype.ValueBufferType=Array,Bi.prototype.DefaultInterpolation=bs,Bi.prototype.InterpolantFactoryMethodLinear=void 0,Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Mn{};vl.prototype.ValueTypeName="color";var Si=class extends Mn{};Si.prototype.ValueTypeName="number";var ru=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)bt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Jn=class extends Mn{InterpolantFactoryMethodLinear(e){return new ru(this.times,this.values,this.getValueSize(),e)}};Jn.prototype.ValueTypeName="quaternion",Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string",Fi.prototype.ValueBufferType=Array,Fi.prototype.DefaultInterpolation=bs,Fi.prototype.InterpolantFactoryMethodLinear=void 0,Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var $n=class extends Mn{};$n.prototype.ValueTypeName="vector";var Ir=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=yn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(tv(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(Mn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=Jf(l);l=tu(l,1,h),c=tu(c,1,h),i||l[0]!==0||(l.push(s),c.push(c[0])),a.push(new Si(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,f){if(d.length!==0){let x=[],m=[];Tu(d,x,m,p),x.length!==0&&f.push(new h(u,x,m))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let f=0;f<u[p].morphTargets.length;f++)d[u[p].morphTargets[f]]=-1;for(let f in d){let x=[],m=[];for(let g=0;g!==u[p].morphTargets.length;++g){let v=u[p];x.push(v.time),m.push(v.morphTarget===f?1:0)}i.push(new Si(".morphTargetInfluence["+f+"]",x,m))}l=d.length*a}else{let d=".bones["+t[h].name+"]";n($n,d+".position",u,"pos",i),n(Jn,d+".quaternion",u,"rot",i),n($n,d+".scale",u,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function tv(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Si;case"vector":case"vector2":case"vector3":case"vector4":return $n;case"color":return vl;case"quaternion":return Jn;case"bool":case"boolean":return Bi;case"string":return Fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];Tu(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var zi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},su=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},nv=new su,wi=class{constructor(e){this.manager=e!==void 0?e:nv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var fi={},au=class extends Error{constructor(e,t){super(e),this.response=t}},Fa=class extends wi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=zi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(s),this.manager.itemEnd(e)}),0),s;if(fi[e]!==void 0)return void fi[e].push({onLoad:t,onProgress:n,onError:i});fi[e]=[],fi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then((c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=fi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0,x=0,m=new ReadableStream({start(g){(function v(){u.read().then((({done:_,value:y})=>{if(_)g.close();else{x+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:f,loaded:x,total:p});for(let b=0,C=h.length;b<C;b++){let P=h[b];P.onProgress&&P.onProgress(M)}g.enqueue(y),v()}}),(_=>{g.error(_)}))})()}});return new Response(m)}throw new au(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)})).then((c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((h=>new DOMParser().parseFromString(h,o)));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then((p=>d.decode(p)))}}})).then((c=>{zi.add(e,c);let h=fi[e];delete fi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}})).catch((c=>{let h=fi[e];if(h===void 0)throw this.manager.itemError(e),c;delete fi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var ou=class extends wi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=zi.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=Aa("img");function l(){h(),zi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Ti=class extends wi{constructor(e){super(e)}load(e,t,n,i){let s=new Dt,a=new ou(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),n,i),s}},Ls=class extends tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Us=class extends Ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hc=new Me,mf=new S,gf=new S,za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(mf),gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gf),t.updateMatrixWorld(),Hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lu=class extends za{constructor(){super(new vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*Ts*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Lr=class extends Ls{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tt.DEFAULT_UP),this.updateMatrix(),this.target=new tt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new lu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},vf=new Me,ga=new S,Wc=new S,cu=class extends za{constructor(){super(new vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Q(4,2),this._viewportCount=6,this._viewports=[new $e(2,1,1,1),new $e(0,1,1,1),new $e(3,1,1,1),new $e(1,1,1,1),new $e(3,0,1,1),new $e(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ga.setFromMatrixPosition(e.matrixWorld),n.position.copy(ga),Wc.copy(n.position),Wc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wc),n.updateMatrixWorld(),i.makeTranslation(-ga.x,-ga.y,-ga.z),vf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vf)}},Kt=class extends Ls{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new cu}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},hu=class extends za{constructor(){super(new Gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qn=class extends Ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tt.DEFAULT_UP),this.updateMatrix(),this.target=new tt,this.shadow=new hu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Yi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var xl=class extends wi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=zi.get(e);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then((c=>{t&&t(c),s.manager.itemEnd(e)})).catch((c=>{i&&i(c)})):(setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then((function(c){return c.blob()})).then((function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))})).then((function(c){return zi.add(e,c),t&&t(c),s.manager.itemEnd(e),c})).catch((function(c){i&&i(c),zi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)}));zi.add(e,l),s.manager.itemStart(e)}};var s_=new Me,a_=new Me,o_=new Me;var _l=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=xf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=xf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function xf(){return performance.now()}var l_=new S,c_=new bt,h_=new S,u_=new S;var d_=new S,p_=new bt,f_=new S,m_=new S;var uu=class{constructor(e,t,n){let i,s,a;switch(this.binding=e,this.valueSize=n,t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=3*this.valueSize;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){bt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let a=this._workIndex*s;bt.multiplyQuaternionsFlat(e,a,e,t,e,n),bt.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){let a=1-i;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},Au="\\[\\]\\.:\\/",iv=new RegExp("["+Au+"]","g"),Xc="[^"+Au+"]",rv="[^"+Au.replace("\\.","")+"]",sv=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Xc)+/(WCOD+)?/.source.replace("WCOD",rv)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc)+"$"),av=["material","materials","bones","map"],st=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(iv,"")}static parseTrackName(e){let t=sv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);av.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=class{constructor(r,e,t){let n=t||st.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray],st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var du=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:ds,endingEnd:ds};for(let c=0;c!==a;++c){let h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled)return void this._updateWeight(e);let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;if(this.blendMode===bl)for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);else for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;n!==null&&(t*=n.evaluate(e)[0],e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t))}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,a=n===2202;if(e===0)return s===-1||!a||1&~s?i:t-i;if(n===2200){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else{if(!(i<0)){this.time=i;break e}i=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&!(1&~s))return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ps,i.endingEnd=ps):(i.endingStart=e?this.zeroSlopeAtStart?ps:ds:jo,i.endingEnd=t?this.zeroSlopeAtEnd?ps:ds:jo)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},ov=new Float32Array(1),ka=class extends xi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let d=i[u],p=d.name,f=h[p];if(f!==void 0)++f.referenceCount,a[u]=f;else{if(f=a[u],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,l,p));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;f=new uu(st.create(n,p,x),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,l,p),a[u]=f}o[u].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++==0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount==0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null,delete o.actionByRoot[(e._localRoot||this._root).uuid],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount==0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new gl(new Float32Array(2),new Float32Array(2),1,ov),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,a=typeof e=="string"?Ir.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(n=a!==null?a.blendMode:Gg),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new du(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?Ir.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions;for(let t=this._nActiveActions-1;t>=0;--t)e[t].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let s in n){let a=n[s].actionByRoot[t];a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let i=this._bindingsByRootAndName[t];if(i!==void 0)for(let s in i){let a=i[s];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var _f=new Me,Va=class{constructor(e,t,n=0,i=1/0){this.ray=new _i(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _f.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_f),this}intersectObject(e,t=!0,n=[]){return pu(e,this,n,t),n.sort(yf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)pu(e[i],this,n,t);return n.sort(yf),n}};function yf(r,e){return r.distance-e.distance}function pu(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)pu(s[a],e,t,!0)}}var g_=new Q;var v_=new S,x_=new S;var __=new S;var y_=new S,M_=new Me,b_=new Me;var S_=new S,w_=new pe,T_=new pe;var A_=new S,E_=new S,C_=new S;var R_=new S,P_=new Ca;var I_=new _t;var L_=new S;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var El={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lv=new Gi(-1,1,1,-1,0,1),Eu=class extends Fe{constructor(){super(),this.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new we([0,2,0,0,2,0],2))}},cv=new Eu,Ki=class{constructor(e){this._mesh=new Be(cv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Cl=class extends fn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof je?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ei.clone(e.uniforms),this.material=new je({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ki(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ha=class extends fn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},Rl=class extends fn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Pl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Q);this._width=n.width,this._height=n.height,t=new Zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cl(El),this.copyPass.material.blending=bf,this.clock=new _l}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ha!==void 0&&(a instanceof Ha?n=!0:a instanceof Rl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Il=class extends fn{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pe}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var Qf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Os=class r extends fn{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Q(e.x,e.y):new Q(256,256),this.clearColor=new pe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Zt(s,a,{type:zn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Zt(s,a,{type:zn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Zt(s,a,{type:zn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),a=Math.round(a/2)}let o=Qf;this.highPassUniforms=ei.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new je({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Q(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=El;this.copyUniforms=ei.clone(h.uniforms),this.blendMaterial=new je({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Jt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pe,this.oldClearAlpha=1,this.basic=new ct,this.fsQuad=new Ki(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new Q(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new je({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new je({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Os.BlurDirectionX=new Q(1,0);Os.BlurDirectionY=new Q(0,1);var em={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ll=class extends fn{constructor(){super();let e=em;this.uniforms=ei.clone(e.uniforms),this.material=new ml({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ki(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ne.getTransfer(this._outputColorSpace)===et&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Tf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ns?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Af?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ef&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var rn={width:1672,height:941,yaw:.11,distance:11.8,elevation:5.48,lookHeight:.47,lookDepth:1.37,fieldWidth:14.94,shiftX:-.0269,shiftY:.0648};function tm(){let r=rn,e=new vt(42,r.width/r.height,.12,100),t=new S(0,r.lookHeight,r.lookDepth);return e.position.set(Math.sin(r.yaw)*r.distance,r.elevation,r.lookDepth+Math.cos(r.yaw)*r.distance),e.fov=pt.radToDeg(2*Math.atan(r.fieldWidth/e.aspect/(2*e.position.distanceTo(t)))),e.lookAt(t),e.setViewOffset(r.width,r.height,r.width*r.shiftX,r.height*r.shiftY,r.width,r.height),e.updateMatrixWorld(),e}function Cu(r,e){if(e===Ff)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Ga||e===Sl){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Ga)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Fs=class extends wi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Du(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Zu(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Yi.extractUrlBase(e);a=Yi.resolveURL(c,this.path)}else a=Yi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Fa(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===am){try{a[ze.KHR_BINARY_GLTF]=new Ku(e)}catch(u){i&&i(u);return}s=JSON.parse(a[ze.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new id(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case ze.KHR_MATERIALS_UNLIT:a[u]=new Uu;break;case ze.KHR_DRACO_MESH_COMPRESSION:a[u]=new Ju(s,this.dracoLoader);break;case ze.KHR_TEXTURE_TRANSFORM:a[u]=new $u;break;case ze.KHR_MESH_QUANTIZATION:a[u]=new Qu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function hv(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Lu=class{constructor(e){this.parser=e,this.name=ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new pe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ht);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Qn(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Kt(h),c.distance=u;break;case"spot":c=new Lr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Uu=class{constructor(){this.name=ze.KHR_MATERIALS_UNLIT}getMaterialType(){return ct}extendParams(e,t,n){let i=[];e.color=new pe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ht),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Je))}return Promise.all(i)}},Nu=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Du=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Q(o,o)}return Promise.all(s)}},Ou=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Bu=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Fu=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ht)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Je)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},zu=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},ku=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(o[0],o[1],o[2],Ht),Promise.all(s)}},Vu=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Gu=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(o[0],o[1],o[2],Ht),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Je)),Promise.all(s)}},Hu=class{constructor(e){this.parser=e,this.name=ze.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},Wu=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Xu=class{constructor(e){this.parser=e,this.name=ze.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},ju=class{constructor(e){this.parser=e,this.name=ze.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},qu=class{constructor(e){this.parser=e,this.name=ze.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Yu=class{constructor(e){this.name=ze.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},Zu=class{constructor(e){this.name=ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==wn.TRIANGLES&&c.mode!==wn.TRIANGLE_STRIP&&c.mode!==wn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let f of u){let x=new Me,m=new S,g=new bt,v=new S(1,1,1),_=new On(f.geometry,f.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),_.setMatrixAt(y,x.compose(m,g,v));for(let y in l)if(y==="_COLOR_0"){let M=l[y];_.instanceColor=new Sr(M.array,M.itemSize,M.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&f.geometry.setAttribute(y,l[y]);tt.prototype.copy.call(_,f),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},am="glTF",Wa=12,nm={JSON:1313821514,BIN:5130562},Ku=class{constructor(e){this.name=ze.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Wa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==am)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Wa,s=new DataView(e,Wa),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===nm.JSON){let c=new Uint8Array(e,Wa+a,o);this.content=n.decode(c)}else if(l===nm.BIN){let c=Wa+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ju=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=td[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=td[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Bs[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let f in p.attributes){let x=p.attributes[f],m=l[f];m!==void 0&&(x.normalized=m)}u(p)},o,c,Ht,d)})})}},$u=class{constructor(){this.name=ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Qu=class{constructor(){this.name=ze.KHR_MESH_QUANTIZATION}},Ul=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,f=e*c,x=f-c,m=-2*p+3*d,g=p-d,v=1-m,_=g-d+u;for(let y=0;y!==o;y++){let M=a[x+y+o],b=a[x+y+l]*h,C=a[f+y+o],P=a[f+y]*h;s[y]=v*M+_*b+m*C+g*P}return s}},uv=new bt,ed=class extends Ul{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return uv.fromArray(s).normalize().toArray(s),s}},wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Bs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},im={9728:Qt,9729:hn,9984:mu,9985:xa,9986:us,9987:gi},rm={33071:yr,33648:Sa,10497:Zn},Ru={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},td={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},dv={CUBICSPLINE:void 0,LINEAR:Ss,STEP:bs},Pu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pv(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ht({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fu})),r.DefaultMaterial}function Ur(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ai(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fv(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function mv(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gv(r){let e,t=r.extensions&&r.extensions[ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Iu(t.attributes):e=r.indices+":"+Iu(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Iu(r.targets[n]);return e}function Iu(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function nd(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vv(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var xv=new Me,id=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Ti(this.options.manager):this.textureLoader=new xl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ur(s,o,i),Ai(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ze.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(Yi.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Ru[i.type],o=Bs[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new it(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Ru[i.type],c=Bs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0,x,m;if(p&&p!==u){let g=Math.floor(d/p),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,_=t.cache.get(v);_||(x=new c(o,g*p,i.count*p/h),_=new Ps(x,p/h),t.cache.add(v,_)),m=new br(_,l,d%p/h,f)}else o===null?x=new c(i.count*l):x=new c(o,d,i.count*l),m=new it(x,l,f);if(i.sparse!==void 0){let g=Ru.SCALAR,v=Bs[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,M=new v(a[1],_,i.sparse.count*g),b=new c(a[2],y,i.sparse.count*l);o!==null&&(m=new it(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,P=M.length;C<P;C++){let I=M[C];if(m.setX(I,b[C*l]),l>=2&&m.setY(I,b[C*l+1]),l>=3&&m.setZ(I,b[C*l+2]),l>=4&&m.setW(I,b[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=f}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=im[d.magFilter]||hn,h.minFilter=im[d.minFilter]||gi,h.wrapS=rm[d.wrapS]||Zn,h.wrapT=rm[d.wrapT]||Zn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qt&&h.minFilter!==hn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let f=d;t.isImageBitmapLoader===!0&&(f=function(x){let m=new Dt(x);m.needsUpdate=!0,d(m)}),t.load(Yi.resolveURL(u,s.path),f,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Ai(u,a),u.userData.mimeType=a.mimeType||vv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ze.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ze.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[ze.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Mi,tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Hi,tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ht}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[ze.KHR_MATERIALS_UNLIT]){let u=i[ze.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new pe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Ht),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Je)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=nn);let h=s.alphaMode||Pu.OPAQUE;if(h===Pu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Pu.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==ct&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Q(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==ct&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==ct){let u=s.emissiveFactor;o.emissive=new pe().setRGB(u[0],u[1],u[2],Ht)}return s.emissiveTexture!==void 0&&a!==ct&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Je)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Ai(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ur(i,u,s),u})}createUniqueName(e){let t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return sm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=gv(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[ze.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=sm(new Fe,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?pv(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,f=h.length;p<f;p++){let x=h[p],m=a[p],g,v=c[p];if(m.mode===wn.TRIANGLES||m.mode===wn.TRIANGLE_STRIP||m.mode===wn.TRIANGLE_FAN||m.mode===void 0)g=s.isSkinnedMesh===!0?new il(x,v):new Be(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===wn.TRIANGLE_STRIP?g.geometry=Cu(g.geometry,Sl):m.mode===wn.TRIANGLE_FAN&&(g.geometry=Cu(g.geometry,Ga));else if(m.mode===wn.LINES)g=new Is(x,v);else if(m.mode===wn.LINE_STRIP)g=new Wi(x,v);else if(m.mode===wn.LINE_LOOP)g=new ll(x,v);else if(m.mode===wn.POINTS)g=new Bn(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&mv(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),Ai(g,s),m.extensions&&Ur(i,g,m),t.assignFinalMaterial(g),u.push(g)}for(let p=0,f=u.length;p<f;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&Ur(i,u[0],s),u[0];let d=new Ge;s.extensions&&Ur(i,d,s),t.associations.set(d,{meshes:e});for(let p=0,f=u.length;p<f;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new vt(pt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Gi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Me;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new sl(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],f=i.samplers[p.sampler],x=p.target,m=x.node,g=i.parameters!==void 0?i.parameters[f.input]:f.input,v=i.parameters!==void 0?i.parameters[f.output]:f.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(f),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],f=u[2],x=u[3],m=u[4],g=[];for(let v=0,_=d.length;v<_;v++){let y=d[v],M=p[v],b=f[v],C=x[v],P=m[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let I=n._createAnimationTracks(y,M,b,C,P);if(I)for(let O=0;O<I.length;O++)g.push(I[O])}return new Ir(s,void 0,g)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,xv)});for(let p=0,f=u.length;p<f;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Pa:c.length>1?h=new Ge:c.length===1?h=c[0]:h=new tt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Ai(h,s),s.extensions&&Ur(n,h,s),s.matrix!==void 0){let u=new Me;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Ge;n.name&&(s.name=i.createUniqueName(n.name)),Ai(s,n),n.extensions&&Ur(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof tn||d instanceof Dt)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];Ji[s.path]===Ji.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Ji[s.path]){case Ji.weights:c=Si;break;case Ji.rotation:c=Jn;break;case Ji.position:case Ji.scale:c=$n;break;default:n.itemSize===1?c=Si:c=$n;break}let h=i.interpolation!==void 0?dv[i.interpolation]:Ss,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let f=new c(l[d]+"."+Ji[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),a.push(f)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=nd(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Jn?ed:Ul;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _v(r,e,t){let n=e.attributes,i=new _t;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new S(l[0],l[1],l[2]),new S(c[0],c[1],c[2])),o.normalized){let h=nd(Bs[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new S,l=new S;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,f=d.max;if(p!==void 0&&f!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),d.normalized){let x=nd(Bs[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new en;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function sm(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=td[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return Ne.workingColorSpace!==Ht&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ne.workingColorSpace}" not supported.`),Ai(r,e),_v(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?fv(r,e.targets,t):r})}function rd(r){let e=new Map,t=new Map,n=r.clone();return om(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=e.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function om(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)om(r.children[n],e.children[n],t)}var lm={pyrrit:{hue:15832677,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},sootling:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},flarrow:{hue:15832677,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},kindra:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},emberhorn:{hue:15832677,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},scoriax:{hue:15832677,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:1.24},tindertusk:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},ashwing:{hue:15832677,reach:.32,leap:.3,profile:"sweep",scale:.92,pace:1.11,hover:.15},forgepup:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},magmole:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},cairnflare:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},vulkit:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},slagmaw:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:.92,pace:.98},pyrelisk:{hue:15832677,reach:.34,leap:.12,profile:"sweep",scale:1,pace:.98},furnax:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},coalossus:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.98},ignarok:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:.98,limb:.5},embermane:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1,pace:.85,limb:.5},solfurn:{hue:15832677,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.85,hover:.15},calderon:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},dribble:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.37,hover:.12},murl:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.37,hover:.12},skimmit:{hue:8506821,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},brinket:{hue:8506821,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},lapwyn:{hue:8506821,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},ondeel:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:1.24},coralump:{hue:8506821,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},swashle:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.11,hover:.12},mistrel:{hue:8506821,reach:.32,leap:.3,profile:"sweep",scale:.92,pace:1.11,hover:.15},tidewhisk:{hue:8506821,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},pearlback:{hue:8506821,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},keluma:{hue:8506821,reach:.31,leap:.06,profile:"ram",scale:.92,pace:.98},surgefin:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1,pace:.98,hover:.12},nautilux:{hue:8506821,reach:.32,leap:.3,profile:"sweep",scale:1,pace:.98,hover:.15},harbrook:{hue:8506821,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},glacielle:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:.98},marrowave:{hue:8506821,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.85},abyssoth:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1.06,pace:.85,hover:.12},thalmora:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.12,pace:.85},leviarch:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1.12,pace:.72,hover:.12},spriggle:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:1.37},mothlet:{hue:11586947,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},budlow:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1,pace:1.37},thornip:{hue:11586947,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},loamy:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},fernwick:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},burrowl:{hue:11586947,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},petalynx:{hue:11586947,reach:.4,leap:.26,profile:"dash",scale:1.06,pace:1.24,limb:.5},barkbit:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},hollo:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:1.11},mulchin:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},briarback:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},willowisp:{hue:11586947,reach:.32,leap:.3,profile:"sweep",scale:1,pace:1.11,hover:.15},grumroot:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:.98},mosshorn:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},thicketusk:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},oldbough:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1.06,pace:.85},sylvara:{hue:11586947,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.85},heartwood:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1.12,pace:.85},yggrum:{hue:11586947,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},wispin:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},noxlet:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},lullamoth:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},duskit:{hue:12886243,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},shadeling:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},veilet:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},hushwing:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},mirrow:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},gloamer:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},inkmaw:{hue:12886243,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.11,hover:.12},umbrette:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},phantusk:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},somnol:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},creptile:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:.92,pace:.98},eclipsa:{hue:12886243,reach:.32,leap:.3,profile:"sweep",scale:1,pace:.98,hover:.15},moonmask:{hue:12886243,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},revenor:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:.98},noctilus:{hue:12886243,reach:.36,leap:.22,profile:"dash",scale:1.06,pace:.85,hover:.12},umbralisk:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:1.12,pace:.85},nihilune:{hue:12886243,reach:.32,leap:.3,profile:"sweep",scale:1.12,pace:.72,hover:.15},cobbit:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.37,limb:.5},rivvet:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.37},tinkit:{hue:11586527,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},gravlet:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},latchkin:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},bulwink:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},slabbo:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},keystone:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},mortarr:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},gatelin:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},anvilon:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},gearling:{hue:11586527,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:1.11,hover:.15},turrum:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:.92,pace:.98,limb:.5},cragmaw:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},buttress:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},wardstone:{hue:11586527,reach:.31,leap:.06,profile:"ram",scale:1.06,pace:.98},colossum:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.98},rampor:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:.92,pace:.85,limb:.5},bastior:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.85},citadrel:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},twinkit:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.37,limb:.5},lumlet:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.37},zipzap:{hue:15455643,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},dawnlet:{hue:15455643,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},beamish:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},prismew:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},voltik:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},solette:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},raylynx:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},glintor:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},stellit:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1,pace:1.11,hover:.15},auroram:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},lanternaut:{hue:15455643,reach:.34,leap:.1,profile:"ram",scale:.92,pace:.98},thundrum:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},corusk:{hue:15455643,reach:.34,leap:.12,profile:"sweep",scale:1,pace:.98},heliora:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.98,hover:.15},zenithar:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.85,hover:.15},astralon:{hue:15455643,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.85},solarch:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1.12,pace:.85,limb:.5},novaryn:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.12,pace:.72,hover:.15}};var cm=["ombi","tuffel","skifer","mossum"],Lt={...lm,ombi:{hue:16741430,reach:.39,leap:.39,profile:"dash",scale:1.02,pace:1.3,limb:.5},tuffel:{hue:10213119,reach:.3,leap:0,profile:"slam",scale:1.1,pace:.75},skifer:{hue:9815800,reach:.32,leap:.054},mossum:{hue:10211674,reach:.33,leap:.12,profile:"sweep",scale:1,pace:1},askefroe:{hue:16746289,reach:.36,leap:.15,profile:"jab",scale:.94,pace:1.28},revling:{hue:6810872,reach:.43,leap:.23,profile:"dash",scale:1.03,pace:1.45},rillik:{hue:5433287,reach:.37,leap:.25,profile:"dash",scale:1.03,pace:1.31},brontik:{hue:11632895,reach:.33,leap:.17,profile:"ram",scale:1.05,pace:.92},glintfin:{hue:10479103,reach:.4,leap:.28,profile:"jab",scale:1,pace:1.42},cindervale:{hue:15707490,reach:.34,leap:.29,profile:"sweep",scale:1.02,pace:1.19,hover:.11},plumm:{hue:11830522,reach:.36,leap:.28,profile:"sweep",scale:.99,pace:1.08,hover:.17},bulo:{hue:3727089,reach:.29,leap:.19,profile:"roll",scale:1.09,pace:.72,hover:.2},olumo:{hue:16042359,reach:.3,leap:.37,profile:"dive",scale:1.06,pace:1.43,hover:.14},agerly:{hue:11460203,reach:.36,leap:.085,profile:"sweep",scale:1.03,pace:.88},vexara:{hue:8816637,reach:.28,leap:.17,profile:"sweep",scale:1.03,pace:.73,hover:.12},kazrith:{hue:16738106,reach:.29,leap:.2,profile:"slam",scale:1.12,pace:.77},cindrel:{hue:16747068,reach:.4,leap:.27,profile:"dash",scale:.92,pace:1.48},brazik:{hue:16742958,reach:.34,leap:.14,profile:"jab",scale:.98,pace:1.12},pipple:{hue:6284274,reach:.35,leap:.2,profile:"jab",scale:.98,pace:1.36},nubbin:{hue:11130983,reach:.33,leap:.16,profile:"jab",scale:.9,pace:1.3},verdantler:{hue:10474588,reach:.36,leap:.2,profile:"ram",scale:1.1,pace:.86},murkit:{hue:10517503,reach:.4,leap:.3,profile:"dash",scale:.92,pace:1.4},nyxie:{hue:11832575,reach:.33,leap:.3,profile:"dive",scale:.96,pace:1.22,hover:.16},lunessa:{hue:9403903,reach:.3,leap:.12,profile:"sweep",scale:1.08,pace:.78,hover:.06},pebblo:{hue:9422066,reach:.31,leap:.08,profile:"ram",scale:.94,pace:.9},ironhide:{hue:9288168,reach:.32,leap:.1,profile:"ram",scale:1.06,pace:.8},aegisaur:{hue:10276341,reach:.3,leap:.06,profile:"ram",scale:1.12,pace:.7},glimmo:{hue:16767370,reach:.33,leap:.32,profile:"dive",scale:.92,pace:1.38,hover:.15},halowl:{hue:16174972,reach:.32,leap:.22,profile:"sweep",scale:1,pace:1.02},prismane:{hue:16769704,reach:.36,leap:.24,profile:"ram",scale:1.1,pace:1.05}};var wt={ombi:{seconds:2.37,pattern:0,stride:.1,sway:.34,reach:1.23,crossing:.3},tuffel:{seconds:2.37,pattern:0,stride:.055,sway:.14,reach:1.23,crossing:.3},skifer:{seconds:2.48,pattern:1,stride:.027,sway:.11,reach:1.07,crossing:.32},mossum:{seconds:2.4,pattern:2,stride:.158,sway:.43,reach:1.02,crossing:.29},askefroe:{seconds:2.35,pattern:3,stride:.21,sway:.28,reach:.89,crossing:.28,motion:"hop",beats:5,head:.31,limbs:.5,crouch:.13,bank:.22,accent:16756305,echo:15092260,trail:.12},revling:{seconds:2.41,pattern:4,stride:.085,sway:-.52,reach:.96,crossing:.27,motion:"swim",beats:2,head:.12,limbs:.54,crouch:.055,bank:.37,accent:10354670,echo:2533090,trail:.25},plumm:{seconds:2.48,pattern:5,stride:.12,sway:.74,reach:.88,crossing:.32,motion:"unfurl",beats:2,head:.21,limbs:.65,crouch:.11,bank:-.47,accent:14263807,echo:8802805,trail:.27},bulo:{seconds:2.53,pattern:6,stride:.071,sway:-.27,reach:.93,crossing:.3,motion:"roll",beats:2,head:.23,limbs:.7,crouch:.12,bank:1.32,accent:10284799,echo:2466779,trail:.25},olumo:{seconds:2.45,pattern:7,stride:.19,sway:.35,reach:.96,crossing:.27,motion:"glide",beats:3,head:.2,limbs:.89,crouch:.075,bank:.41,accent:16770705,echo:16360503,trail:.52},agerly:{seconds:2.57,pattern:8,stride:.047,sway:-.28,reach:.83,crossing:.33,motion:"root",beats:2,head:.35,limbs:.67,crouch:.32,bank:-.13,accent:13235591,echo:6666342,trail:.045},vexara:{seconds:2.47,pattern:9,stride:.065,sway:.61,reach:.89,crossing:.29,motion:"veil",beats:2,head:.19,limbs:.81,crouch:.14,bank:.59,accent:13220351,echo:6973672,trail:.33},kazrith:{seconds:2.65,pattern:10,stride:.054,sway:-.33,reach:1.15,crossing:.31,motion:"stomp",beats:2,head:.27,limbs:1.02,crouch:.21,bank:-.21,accent:16755543,echo:15813668,trail:.1}},yv={hop:{seconds:2.35,stride:.21,sway:.28,reach:.89,crossing:.28,beats:5,head:.31,limbs:.5,crouch:.13,bank:.22,trail:.12},swim:{seconds:2.41,stride:.085,sway:-.52,reach:.96,crossing:.27,beats:2,head:.12,limbs:.54,crouch:.055,bank:.37,trail:.25},unfurl:{seconds:2.48,stride:.12,sway:.74,reach:.88,crossing:.32,beats:2,head:.21,limbs:.65,crouch:.11,bank:-.47,trail:.27},roll:{seconds:2.53,stride:.071,sway:-.27,reach:.93,crossing:.3,beats:2,head:.23,limbs:.7,crouch:.12,bank:.62,trail:.25},glide:{seconds:2.45,stride:.19,sway:.35,reach:.96,crossing:.27,beats:3,head:.2,limbs:.89,crouch:.075,bank:.41,trail:.52},root:{seconds:2.57,stride:.047,sway:-.28,reach:.83,crossing:.33,beats:2,head:.35,limbs:.67,crouch:.32,bank:-.13,trail:.045},veil:{seconds:2.47,stride:.065,sway:.61,reach:.89,crossing:.29,beats:2,head:.19,limbs:.81,crouch:.14,bank:.59,trail:.33},stomp:{seconds:2.65,stride:.054,sway:-.33,reach:1.15,crossing:.31,beats:2,head:.27,limbs:1.02,crouch:.21,bank:-.21,trail:.1}},Mv={ember:{motion:["hop","stomp"],pattern:[3,10],accent:16756305,echo:15092260},tide:{motion:["swim","roll"],pattern:[4,6],accent:10354670,echo:2533090},grove:{motion:["unfurl","root"],pattern:[2,8],accent:13235591,echo:6666342},veil:{motion:["veil","unfurl"],pattern:[9,5],accent:14263807,echo:8802805},bastion:{motion:["roll","stomp"],pattern:[1,6],accent:14084607,echo:7314372},lumen:{motion:["glide","hop"],pattern:[7,3],accent:16770705,echo:16360503}};function bv(r){let e=2166136261;for(let t of r)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return()=>(e=Math.imul(e^e>>>15,2246822507)>>>0,e=Math.imul(e^e>>>13,3266489909)>>>0,((e^=e>>>16)>>>0)/4294967296)}for(let[r,e]of Object.entries(globalThis.Animyth?.cards??{})){let t=Mv[e.faction];if(wt[r]||!t)continue;let n=bv(r),i=e.cost>=4?1:0,s=t.motion[i],a=yv[s],o=(c,h=.14)=>+(c*(1+(n()*2-1)*h)).toFixed(3),l=n()<.5?-1:1;wt[r]={auto:!0,motion:s,pattern:t.pattern[i],beats:a.beats,seconds:+(a.seconds+(i?.08:-.06)+(n()-.5)*.1).toFixed(2),stride:o(a.stride),sway:o(Math.abs(a.sway))*l,reach:o(a.reach,.07),crossing:o(a.crossing,.06),head:o(a.head),limbs:o(a.limbs),crouch:o(a.crouch),bank:o(Math.abs(a.bank))*l,trail:o(a.trail),accent:t.accent,echo:t.echo}}function hm(r,e,t){let n=e*Math.PI,i=Math.sin(n),s=Math.sin(Math.min(1,e*1.65)*Math.PI),a=Math.sin(n*r.beats)*i,o=s*r.crouch,l=i*r.limbs;return{fold:o,open:l,rhythm:a,turn:r.bank*t*s,head:s*r.head}}var od=new Map,Nl=new Map,um=new Fs,ld=r=>od.has(r),zs={askefroe:{yaw:-Math.PI/2,attack:{contact:.625,end:1.7},hit:[0,1.29],hitWeight:.55,wake:[1.5,3.9],wakeWeight:.45,fall:[0,1.5],fallWeight:.5}};for(let r of["brazik","pipple","pebblo","agerly"])zs[r]={...zs.askefroe};for(let r of["mossum","tuffel"])zs[r]={...zs.askefroe};var cd=new Map,Sv=(()=>{try{return new URLSearchParams(location.search).get("rig")??localStorage.getItem("animyth.rig")??"full"}catch{return"full"}})()!=="classic";function wv(r){return ld(r)?Promise.resolve():(Nl.has(r)||Nl.set(r,um.loadAsync("assets/"+r+"-tripo.glb?v=roster-6").then(({scene:e})=>{if(!e.getObjectByName("head")?.isBone||!e.getObjectByName("fore_L")?.isBone)throw new Error("Missing combat joints: "+r);if(od.set(r,e),!(!Sv||!zs[r]))return um.loadAsync("assets/"+r+"-full.glb?v=full-5").then(t=>{t.animations.some(n=>n.name==="idle")&&t.animations.some(n=>n.name==="attack")&&cd.set(r,t)},()=>{})}).finally(()=>Nl.delete(r))),Nl.get(r))}function ks(r){return Promise.all(r.filter(e=>Object.hasOwn(Lt,e)).map(wv))}function dm(r,e,t,n){if(r.map&&(r.map.anisotropy=8),r.normalMap&&r.normalScale.set(.82,.82),r.roughness=.86,r.metalness=.08,Lt[e].profile&&e!=="kazrith"){r.roughness=.73,r.metalness=["revling","bulo","vexara"].includes(e)?.17:.055,e==="agerly"&&r.color.set(10926188),r.emissive.set(Lt[e].hue),r.emissiveIntensity=.015;return}r.onBeforeCompile=i=>{i.uniforms.animythHeat=t,i.uniforms.animythBreath=n,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBindStone;
uniform float animythBreath;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBindStone = position;
${e==="ombi"||e==="tuffel"?`
vec3 ribs = position - ${e==="ombi"?"vec3(0.,.70,-.06)":"vec3(0.,.83,-.12)"};
float ribVolume = 1.0-smoothstep(.22,1.0,length(ribs / vec3(.63,.42,.71)));
transformed += vec3(ribs.x*.095, .035 + ribs.y*.063, ribs.z*.057) * ribVolume * animythBreath;
`:""}`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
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
`)},r.customProgramCacheKey=()=>"animyth-tripo-finish-"+e}var $i=(r,e,t)=>{let n=Math.min(1,Math.abs(r-e)/t);return(1-n*n)**2},sd=r=>Math.min(1,Math.max(0,r)),ad=r=>{let e=sd(r);return e*e*(3-2*e)},Dl=r=>ad(r/.28)*(1-ad((r-.44)/.07)),Xa=r=>{let e=sd((r-.47)/.11);return e*e*(3-2*e)*(1+.28*Math.sin(sd((r-.58)/.1)*Math.PI))*(1-ad((r-.68)/.26))};function Nr(r,e){let t=r.getObjectByName(e);if(!t)throw new Error("Missing combat joint: "+e);return t}function Ol(r,{classic:e=!1}={}){let t=rd(od.get(r)),n=new Map,i={value:0},s={value:0},o=wt[r]?new cn(new S(0,0,1),1e3):null;if(t.traverse(v=>{if(v.isMesh){if(!n.has(v.material)){let _=v.material.clone();dm(_,r,i,s),o&&(_.clippingPlanes=[o],_.clipShadows=!0),n.set(v.material,_)}v.material=n.get(v.material),v.castShadow=!0,v.receiveShadow=!0}}),cd.has(r)&&!e)return Tv(r,t,i,s,o);let l=new Ge;l.add(t);let c=r==="tuffel",h=Nr(t,"body"),u=Nr(t,"head"),d=["L","R"].map(v=>Nr(t,"fore_"+v)),p=["L","R"].map(v=>Nr(t,"paw_"+v)),f=["L","R"].map(v=>Nr(t,"hind_"+v));if(Lt[r].profile)return Cv(r,l,o,t,h,u,d,f,n,i);let x=r!=="ombi"?[]:Array.from({length:6},(v,_)=>Nr(t,"tail_"+_)),m=u.position.y,g=h.position.y;return r==="skifer"?Av(l,o,h,u,d,p,f,i):r==="mossum"?Ev(l,o,h,u,d,f,Nr(t,"mantle"),i):{root:l,threshold:o,scale:c?1.06:1.07,pose({t:v,action:_,progress:y,charged:M,facing:b,recoil:C=0,look:P=0,tilt:I=0}){let O=_==="enter"?Math.sin(Math.PI*y):0,V=_==="attack",B=V?Dl(y):0,H=V?Xa(y):0,z=_==="wake"?$i(y,.57,.53):0,Z=_==="hit"?Math.sin(y*Math.PI):C,Y=_==="fall"?y:0,J=(v+.62)%(c?4.9:3.8)/(c?4.9:3.8);s.value=v===0?0:pt.smoothstep(J,0,.39)*(1-pt.smoothstep(J,.39,.96));let ne=s.value,ce=y*(c?7.65:9.4),$=_==="enter"?$i(y,.33,.24):0;h.position.y=g+O*Math.abs(Math.sin(ce))*(c?.053:.092)+B*.09+z*.13-H*(c?.13:-.04)-Y*.55,h.rotation.set((c?.108:.04)-B*.13+H*(c?.26:.13)-z*.17-Z*.1-Y*.15,-b*B*.13+b*H*.16+Z*.07,-b*Z*.14-Y*.91),u.position.y=m+z*.02,u.rotation.set(.013-ne*.018-$*.12+H*.088-z*.19,Math.sin(v*1.12)*.043+b*(H*.1-Z*.1)+P,(c?-.091:-.023)+Z*.07+B*.046+I),d.forEach((X,j)=>{let le=j===0?-1:1,ae=O*Math.sin(ce+j*Math.PI),se=j===0?B:B*.52,A=j===0?$*(c?.48:.69):-$*.19;X.rotation.set((j===0?-.232:-.098)-ae*.52-A-se*(c?1.53:.83)+H*(c?.21:-.69)*(j===0?1:.35)-z*.27,(c?-.06:-.13)*le+le*(H*.1-se*.13),le*(.08+B*.19-z*.07)),p[j].rotation.set(ae*.31+se*.34+H*(c?-.17:.4),le*se*.08,0),f[j].rotation.set(ae*.47+B*.25-H*.22,c?le*.04:0,le*(.012+z*.11))}),x.forEach((X,j)=>{X.rotation.y=Math.sin(v*3.1-j*.6)*(.062+H*.1)+B*.083,X.rotation.x=Math.cos(v*2.2-j*.53)*.039+z*.079-H*.066}),i.value=.46+z*1.63+Number(M)*.42+H*.32}}}function Tv(r,e,t,n,i){let s=cd.get(r),a=zs[r],o=rd(s.scene),l=new Map;o.traverse(M=>{if(M.isMesh){if(!l.has(M.material)){let b=M.material.clone();dm(b,r,t,n),i&&(b.clippingPlanes=[i],b.clipShadows=!0),l.set(M.material,b)}M.material=l.get(M.material),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1}});let c=new _t().setFromObject(e),h=new _t().setFromObject(o),u=new Ge;u.rotation.y=a.yaw??0,u.add(o);let d=(c.max.y-c.min.y)/(h.max.y-h.min.y);u.scale.setScalar(d);let p=h.getCenter(new S);o.position.set(-p.x,-h.min.y,-p.z);let f=new Ge,x=new Ge;x.add(u),f.add(x);let m=new ka(o),g={};for(let M of s.animations){let b=M.clone(),C=b.tracks.find(I=>I.name.endsWith(".position"));if(C)for(let I=0;I<C.values.length;I+=3)C.values[I]=C.values[0],C.values[I+2]=C.values[2];$f.makeClipAdditive(b,0,b,24);let P=m.clipAction(b);P.blendMode=bl,P.play(),P.setEffectiveWeight(0),P.paused=!0,g[M.name]={action:P,length:M.duration,weight:0}}g.idle.weight=1;let v=o.getObjectByName("Head")??o.getObjectByName("head"),_=Lt[r].scale??(r==="tuffel"?1.06:1.07),y=0;return{root:f,threshold:i,scale:_,full:!0,pose({t:M,action:b,progress:C=0,charged:P,recoil:I=0,look:O=0,tilt:V=0}){let B=Math.min(.1,Math.max(0,M-y));y=M;let H="idle",z=M%g.idle.length;if(b==="attack"&&g.attack){let{contact:ce,end:$}=a.attack,X=.53;H="attack",z=C<X?ce*(C/X)**1.35:ce+($-ce)*((C-X)/(1-X))}else b==="hit"&&g.hit?(H="hit",z=a.hit[0]+(a.hit[1]-a.hit[0])*C):b==="wake"&&g.wake?(H="wake",z=a.wake[0]+(a.wake[1]-a.wake[0])*C):b==="fall"&&g.fall&&(H="fall",z=a.fall[0]+(a.fall[1]-a.fall[0])*C);let Z=M===0?1:1-Math.exp(-B*16);for(let[ce,$]of Object.entries(g)){let X=+(ce===H)*(a[ce+"Weight"]??1);I&&g.hit&&H==="attack"&&(X=ce==="hit"?I*.6:ce==="attack"?1-I*.6:0),$.weight+=(X-$.weight)*Z,$.action.setEffectiveWeight($.weight),ce===H?$.action.time=Math.min($.length-.001,Math.max(0,z)):ce==="hit"&&I?$.action.time=a.hit[0]+(a.hit[1]-a.hit[0])*.3:ce==="idle"&&($.action.time=M%$.length)}m.update(0),v&&(v.rotation.y+=O,v.rotation.z+=V);let Y=b==="attack"?Xa(C):0,J=b==="wake"?$i(C,.57,.45):0,ne=b==="fall"?C:0;u.position.y=J*.12*d-ne*.38*d,u.rotation.set(0,a.yaw??0,0),x.rotation.z=ne*.76,t.value=.29+J*1.12+Y*.35+Number(P)*.17;for(let ce of l.values())ce.emissiveIntensity=.015+J*.15+Y*.033+Number(P)*.026}}}function Av(r,e,t,n,i,s,a,o){let l=t.position.y;return{root:r,threshold:e,scale:1.15,pose({t:c,action:h,progress:u,recoil:d}){let p=h==="attack"?Dl(u):0,f=h==="attack"?Xa(u):0,x=h==="wake"?$i(u,.55,.44):0,m=h==="enter"?Math.sin(Math.PI*u):0,g=h==="hit"?Math.sin(u*Math.PI):d,v=h==="fall"?u:0,_=Math.sin(c*2.7)*.011;o.value=.4+x*.84+f*.19,t.position.y=l+_+m*.033-p*.097+f*.034+x*.043-v*.19,t.rotation.set(p*.122-f*.185+g*.115,Math.sin(c*1.1)*.025,_*.4+g*.12-v*.67),n.rotation.set(p*.15-f*.12-x*.21,Math.sin(c*1.5)*.045,0);for(let y=0;y<2;y++){let M=m*Math.sin(u*27+y*Math.PI);i[y].rotation.set(-M*.2+p*.2-f*.39,0,(y?.07:-.07)*x),s[y].rotation.x=M*.16-p*.16+f*.28,a[y].rotation.x=M*.24-p*.21+f*.15}}}}function Ev(r,e,t,n,i,s,a,o){let l=t.position.y;return{root:r,threshold:e,scale:1.07,pose({t:c,action:h,progress:u,recoil:d,facing:p}){let f=h==="enter"?Math.sin(Math.PI*u):0,x=h==="enter"?$i(u,.31,.28):0,m=h==="enter"?$i(u,.71,.22):0,g=h==="attack"?Dl(u):0,v=h==="attack"?Xa(u):0,_=h==="wake"?$i(u,.56,.45):0,y=h==="hit"?Math.sin(u*Math.PI):d,M=h==="fall"?u:0,b=Math.sin(c*2.2)*.012;o.value=.42+_*.85+v*.17,t.position.y=l+f*Math.abs(Math.sin(u*13))*.092-m*.055-g*.054+v*.051+_*.12-M*.51,t.rotation.set(g*.08-v*.17-_*.19+y*.14-x*.14+m*.14,p*(g*.49-v*.58)+f*Math.cos(u*13)*.145,p*(g*.15-v*.11+y*.1)-M*.68),n.rotation.set(b*1.2-g*.077+v*.12-_*.13-x*.1,p*(v*.27-g*.22)+Math.sin(c*1.4)*.06,y*.095),a.rotation.set(Math.sin(c*3.2)*.049+x*.33+f*.12+v*.25+_*.18,Math.sin(c*2.1)*.052+p*g*.14-p*v*.17,Math.cos(c*2.3)*.035+v*.1);for(let[C,P]of s.entries()){let I=C?1:-1,O=f*Math.sin(u*13+C*Math.PI);P.rotation.set(O*.51+g*.12-v*(C?.2:-.17),-p*(g*.22-v*.21),_*I*.055),i[C].rotation.set(-x*.42-O*.39-g*.31+v*(C?-.23:-.58),I*(x*.34+v*.31),I*(x*.43+g*.19-_*.06))}}}}function Cv(r,e,t,n,i,s,a,o,l,c){let{profile:h,scale:u,pace:d,hover:p=0,limb:f=1}=Lt[r],x=i.position.y,m=n.getObjectByName("mantle"),g=Array.from({length:3},(C,P)=>n.getObjectByName("tail_"+P)).filter(Boolean),v=["roll","dive","slam"].includes(h),_=h==="sweep",y=["slam","roll","ram"].includes(h),M=[...l.values()],b=wt[r];return{root:e,threshold:t,scale:u,pose({t:C,action:P,progress:I,facing:O,recoil:V=0,charged:B,look:H=0,tilt:z=0}){let Z=P==="attack"?Dl(I):0,Y=P==="attack"?Xa(I):0,J=P==="wake"?$i(I,.57,.45):0,ne=P==="enter"?Math.sin(Math.PI*I):0,ce=ne&&b?hm(b,I,O):null,$=P==="fall"?I:0,X=P==="hit"?Math.sin(Math.PI*I):V,j=Math.sin(C*2.7*d);c.value=.29+J*1.12+Y*.35+Number(B)*.17;let le=p?(p+j*.033)*(1-$):Math.abs(Math.sin(I*22*d))*ne*.064;i.position.y=x+le+j*.011-(ce?.fold??0)*.62-Z*(y?.1:.045)+J*.12-$*.38,i.rotation.set(Z*(y?-.24:.095)+Y*(h==="ram"?.6:h==="dive"?.4:.2)-J*.14+X*.16+(ce?.fold??0)*1.24,O*(Z*.2-Y*(_?.64:.28))+(ce?.turn??0)*.41,O*(j*.022+Y*(h==="roll"?.49:.12))+$*.76+(ce?.rhythm??0)*.12),s.rotation.set(-Z*.12+Y*(h==="ram"?-.28:.13)-J*.19-(ce?.head??0),Math.sin(C*1.41*d)*.046+O*(Y*.17-X*.1)-(ce?.turn??0)*.34+H,X*.12+z);for(let ae=0;ae<2;ae++){let se=ae===0?-1:1,A=ce?ce.rhythm*se:Math.sin(I*24*d+ae*Math.PI)*ne,w=Math.sin(C*5.7*d+se*.4)*(p?.14:.052),N=ce?.open??0;if(v){let D=N*(b?.motion==="roll"?-.59:.34+A*.74);a[ae].rotation.set(Z*.14-Y*.2-N*.17,se*(Y*.28+N*.3),se*(w+D+Z*.26-Y*.45+J*.46))}else{let D=ae===0==(O===1)?1:.4;a[ae].rotation.set(-A*.54-N*.78*D+Z*.43*D-Y*.78*D-J*.37,se*(Y*.22+N*.26),se*(N*.34+Z*.12+J*.4)),a[ae].rotation.x*=f}o[ae].rotation.set(A*.38-Z*.16+Y*.13,0,se*(.04+J*.12))}m&&m.rotation.set(j*.055+Y*.31+(ce?.open??0)*.28,Z*.24-Y*.32+(ce?.turn??0)*.61,J*.18);for(let[ae,se]of g.entries())se.rotation.y=Math.sin(C*3.24*d-ae*.61)*.1+O*Y*.29+(ce?.rhythm??0)*.36*(ae+1)/3,se.rotation.x=j*.043+J*.14-Y*.065;for(let ae of M)ae.emissiveIntensity=.015+J*.15+Y*.033+Number(B)*.026}}}var Or={side:.42,top:.2},Rv=.13,Pv=.72,Iv=1.2,Lv=.058,Uv={},pm=matchMedia("(prefers-reduced-motion: reduce)"),er,Qi,Dr,Br,Fr,ja=0,Et=null;function Nv(){Fr=document.createElement("canvas"),Fr.className="live-legend",Fr.setAttribute("aria-hidden","true"),er=new Cs({canvas:Fr,antialias:!0,alpha:!0,powerPreference:"low-power"}),er.outputColorSpace=Je,er.toneMapping=Ns,er.toneMappingExposure=1.02,Qi=new Rs,Qi.add(new Us(15134719,3811870,1));let r=new Qn(16773336,2);r.position.set(1.6,3.2,4),Qi.add(r),Br=new Qn(16777215,2.2),Br.position.set(-2.5,2.2,-3),Qi.add(Br);let e=new Kt(16777215,0,6);e.position.set(0,.15,1.2),Qi.add(e),Br.userData.under=e,Dr=new vt(22,1,.1,60)}function fm(){if(!Et)return;let r=Et.host.getBoundingClientRect();if(!r.width)return;let e=r.width*(1+Or.side*2),t=r.height*(1+Or.top);er.setPixelRatio(Math.min(devicePixelRatio,2)),er.setSize(e,t,!1);let n=1+Or.top,i=n/2/Math.tan(pt.degToRad(Dr.fov/2));Dr.aspect=e/t,Dr.position.set(0,n/2,i),Dr.lookAt(0,n/2,0),Dr.updateProjectionMatrix()}function mm(r){ja=0;let e=Et;if(!e||!e.host.isConnected)return Fl();if(e.host.offsetParent!==null||e.host.getClientRects().length){let t=r/1e3-e.start;e.look+=(e.aim.x-e.look)*.08,e.lean+=(e.aim.y-e.lean)*.08,!pm.matches&&t>e.next&&(e.flourish=t,e.next=t+9+Math.random()*5);let n=t-e.flourish,i=n>=0&&n<2.2;e.rig.pose({t,action:i?"wake":"idle",progress:i?n/2.2:0,charged:i,facing:1,recoil:0,look:e.look*.5,tilt:e.look*-.06}),e.turn.rotation.y=e.face+e.look*.34,e.turn.rotation.x=.07+e.lean*.09,er.render(Qi,Dr)}(!pm.matches||!e.drawn)&&(ja=requestAnimationFrame(mm)),e.drawn=!0}function Fl(){cancelAnimationFrame(ja),ja=0,Et&&(Qi.remove(Et.turn),Et.host.classList.remove("is-alive"),Et.host.removeEventListener("pointermove",Et.move),Et.host.removeEventListener("pointerleave",Et.leave),Et.host.removeEventListener("pointerdown",Et.press),Et.sizes.disconnect(),Fr.remove(),Et=null)}async function Bl(r,e){if(Et?.host===r&&Et.id===e||(Fl(),!Lt[e]))return;let t=Bl.ticket=Symbol();try{await ks([e])}catch{return}if(Bl.ticket!==t||!r.isConnected)return;er||Nv();let n=Ol(e);n.threshold&&(n.threshold.constant=1e3),n.pose({t:0,action:"idle",progress:0,charged:!1,facing:1,recoil:0}),n.root.scale.setScalar(1),n.root.updateMatrixWorld(!0);let i=new _t().setFromObject(n.root).getSize(new S),s=Math.min(Pv/i.y,2/3*Iv/Math.max(i.x,.01));n.root.scale.setScalar(s);let a=new Ge;a.position.set(0,Rv,0),a.add(n.root),Qi.add(a);let o=new pe(Lt[e].hue??16763274);Br.color.copy(o).lerp(new pe(16777215),.25),Br.userData.under.color.copy(o),Br.userData.under.intensity=.7;let l=Et={host:r,id:e,rig:n,turn:a,start:performance.now()/1e3,flourish:-9,next:7,face:Uv[e]??0,look:0,lean:0,aim:{x:0,y:0},drawn:!1};l.move=c=>{let h=r.getBoundingClientRect();l.aim.x=Math.max(-1,Math.min(1,((c.clientX-h.left)/h.width-.5)*2)),l.aim.y=Math.max(-1,Math.min(1,((c.clientY-h.top)/h.height-.5)*2)),r.style.setProperty("--tilt-x",l.aim.x.toFixed(3)),r.style.setProperty("--tilt-y",l.aim.y.toFixed(3))},l.leave=()=>{l.aim.x=l.aim.y=0,r.style.setProperty("--tilt-x",0),r.style.setProperty("--tilt-y",0)},l.press=()=>{l.flourish=performance.now()/1e3-l.start},r.addEventListener("pointermove",l.move),r.addEventListener("pointerleave",l.leave),r.addEventListener("pointerdown",l.press),Fr.style.cssText=`left:${-Or.side*100}%;right:${-Or.side*100}%;top:${-Or.top*100}%;bottom:0;clip-path:inset(0 0 ${(Lv/(1+Or.top)*100).toFixed(2)}% 0)`,r.append(Fr),l.sizes=new ResizeObserver(fm),l.sizes.observe(r),fm(),r.classList.add("is-alive"),ja=requestAnimationFrame(mm)}function hd(){let r=document.querySelector("[data-live]");r?Bl(r,r.dataset.live):Et&&!Et.host.isConnected&&Fl()}new MutationObserver(hd).observe(document.body,{childList:!0,subtree:!0});window.addEventListener("animyth:live-card",hd);hd();window.Animyth.liveCard={mount:Bl,clear:Fl,peek:()=>Et};var Dv=`
  varying vec2 field;
  void main() {
    field = (uv - .5) * 2.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
  }
`,Ov=`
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
`,Fv=`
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
`;function zv(){let e=new Fe,t=new Float32Array(210),n=new Float32Array(280);for(let i=0;i<70;i++){let s=i*.61803398875%1,a=(i+1)*.4718%1,o=(i+1)*.7236%1,l=i%4!==0,c=i%2===0,h=i%8<4?-1:1,u=c||!l?(s-.5)*2.68:h*(1.16+o*.2),d=!c||!l?(a-.5)*1.71:h*(.63+o*.16);n.set([u,d,a,o],i*4)}return e.setAttribute("position",new it(t,3)),e.setAttribute("ember",new it(n,4)),e}function gm(r){let e=new St(3.19,2.16).rotateX(-Math.PI/2),t=zv(),n=new Kt(16755256,0,3.8,2);r.add(n);let i=Array.from({length:3},(l,c)=>{let h={available:{value:new S(.08,.77,.79)},aimed:{value:new S(1,.41,.047)},focus:{value:0},shadowed:{value:0},wave:{value:1},drift:{value:0},pixelRatio:{value:Math.min(devicePixelRatio||1,1.35)}},u=new Ge,d=new Be(e,new je({uniforms:h,vertexShader:Dv,fragmentShader:Ov,transparent:!0,depthWrite:!1,blending:Jt,toneMapped:!1})),p=new Bn(t,new je({uniforms:h,vertexShader:Bv,fragmentShader:Fv,transparent:!0,depthWrite:!1,blending:Jt,toneMapped:!1}));return d.renderOrder=2,p.renderOrder=3,p.frustumCulled=!1,u.add(d,p),u.visible=p.visible=!1,r.add(u),{lane:c,holder:u,stars:p,uniforms:h,button:null,landedAt:-1/0,aimedAt:-1/0,wasAiming:!1}});function s(l){for(let c of i){let h=l.find(u=>u.dropLane===c.lane);c.button=h?.element.firstElementChild??null,c.holder.visible=!!h,h?c.holder.position.copy(h.point):(c.wasAiming=!1,c.uniforms.focus.value=0)}}function a(l,c,h){let u=null;for(let p of i){let{button:f,uniforms:x}=p;if(!f)continue;let m=h===p.lane;m&&!p.wasAiming&&(p.aimedAt=l),p.wasAiming=m;let g=f.getAttribute("aria-pressed")==="true",v=c?1:.24,_=m?1:g&&h===null?.86:0;x.focus.value+=(_-x.focus.value)*v;let y=h!==null&&!m&&!g;x.shadowed.value+=(Number(y)-x.shadowed.value)*v;let M=Math.max(p.landedAt,p.aimedAt);x.wave.value=c?1:Math.min(1,Math.max(0,(l-M)/.62)),x.drift.value=c?0:l,p.stars.visible=!c&&x.focus.value>.025,(!u||_>u.brightness)&&(u={position:p.holder.position,brightness:_})}u?.brightness&&(n.position.copy(u.position),n.position.y+=.44);let d=(u?.brightness??0)*6.2;n.intensity+=(d-n.intensity)*(c?1:.22)}function o(l,c){let h=i[l];return h?.button?(h.landedAt=c,h.holder.position):null}return{sync:s,update:a,land:o}}var vm=`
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
`;function xm(r,e){let t=new Be(new Rr(77,32,14),new je({side:yl,depthWrite:!1,vertexShader:`
      varying vec3 direction;
      void main() {
        direction = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
      }
    `,fragmentShader:`
      varying vec3 direction;
      void main() {
        float sky = smoothstep(-.05,.53,normalize(direction).y);
        vec3 color = mix(vec3(.045,.079,.123),vec3(.012,.036,.076),sky);
        gl_FragColor = vec4(color,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));if(t.renderOrder=-10,r.add(t),!e)return;e.colorSpace=Je,e.anisotropy=4;let n=new un(56,56,30,44,1,!0,Math.PI*.61,Math.PI*.78),i=new Be(n,new je({side:yl,transparent:!0,depthWrite:!1,uniforms:{skyline:{value:e}},vertexShader:`
      varying vec2 mural;
      void main() {
        mural = uv;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }
    `,fragmentShader:`
      uniform sampler2D skyline;
      varying vec2 mural;
      void main() {
        vec3 distant = texture2D(skyline,mural).rgb;
        float vignette = smoothstep(0.0,.13,mural.x)*(1.0-smoothstep(.87,1.0,mural.x));
        float bottom = smoothstep(.045,.32,mural.y);
        float top = 1.0-smoothstep(.94,1.0,mural.y);
        gl_FragColor = vec4(distant*1.07,vignette*bottom*top);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));i.position.y=-4.5,i.renderOrder=-9,r.add(i)}function kv(r,e){let t=new St(1,1),n=[[-2.04,-1.44,.42,2.1,.69,.15],[-2.21,-.78,-3.96,2.6,.57,.17],[-2.29,-1.82,-5.43,2.9,.95,.2],[2.1,-1.61,-4.88,2.73,.86,.27],[2.2,-2.36,-3.71,2.52,1.02,.27],[2.03,-1.38,1.32,2.15,.84,.21],[6.61,-2.41,.4,2.62,1.03,.22],[6.49,-1.27,-1.96,1.75,.61,.16]];for(let[i,[s,a,o,l,c,h]]of n.entries()){let u=new Be(t,new je({transparent:!0,depthWrite:!1,uniforms:{time:e,breath:{value:h},showSize:{value:new Q(l,c)},seed:{value:i*1.72}},vertexShader:`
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
        uniform float time;
        uniform float seed;
        uniform float breath;
        varying vec2 mist;
        ${vm}
        void main() {
          vec2 stretch = (mist-.5)*vec2(2.0,2.0);
          vec2 wind = mist*vec2(5.1,2.9) + vec2(seed-time*.38,time*.075);
          float billow = clouds(wind+vec2(clouds(wind*.67),clouds(wind*.75+5.4)));
          float radial = clamp(1.0-dot(stretch,stretch),0.0,1.0);
          float alpha = pow(radial,1.7)*smoothstep(.15,.80,billow)*breath;
          vec3 spray = mix(vec3(.18,.36,.51),vec3(.46,.60,.71),billow);
          gl_FragColor = vec4(spray,alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}));u.position.set(s,a,o),u.frustumCulled=!1,u.renderOrder=-3,r.add(u)}}function _m(r){let e={value:0},t=new St(1,1),n=new Ge;r.add(n);let i=[{center:[-2.15,-2.57,.22],span:[2.68,16.3],depth:3.26,density:.43,count:10},{center:[2.23,-2.7,-.06],span:[2.81,15.8],depth:3.47,density:.54,count:11},{center:[6.64,-3.31,-.86],span:[4.14,16.2],depth:2.86,density:.38,count:8},{center:[-8.34,-3.35,-1.24],span:[3.92,16.2],depth:2.79,density:.32,count:7},{center:[-1.1,-3.82,-19.5],span:[34,21],depth:2.6,density:.24,count:7}];for(let[s,{center:a,span:o,depth:l,density:c,count:h}]of i.entries())for(let u=0;u<h;u++){let d=u/(h-1),p=new Be(t,new je({side:nn,transparent:!0,depthWrite:!1,uniforms:{time:e,seed:{value:s*1.41+u*.183},glow:{value:d},strength:{value:c*.67/h}},vertexShader:`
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
          varying vec2 mistUV;
          varying vec3 mistPosition;
          ${vm}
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
            vec3 color = mix(bottom,crest,cloud*.74+glow*.19);
            gl_FragColor = vec4(color,min(.33,cloud*falloff*strength*4.6));
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `}));p.rotation.set(-Math.PI/2+Math.sin(u*2.7+s)*.105,0,Math.sin(u*2.2+s)*.044),p.position.set(a[0]+Math.sin(u*1.93+s)*.18,a[1]+(d-.5)*l,a[2]),p.scale.set(o[0]*(.93+d*.09),o[1],1),p.renderOrder=-4+u*.06,n.add(p)}return kv(n,e),e}var Gs=tm(),Vv=new Me().multiplyMatrices(Gs.projectionMatrix,Gs.matrixWorldInverse),Gv=new S(0,1,0);function Mm(r,e,t){let n=new Me().makeBasis(e,Gv,t).setPosition(r),i=new cn().setFromNormalAndCoplanarPoint(t,r);return{transform:n,point([s,a]){let l=new S(s/rn.width*2-1,1-a/rn.height*2,.4).unproject(Gs).sub(Gs.position).normalize(),c=new _i(Gs.position,l).intersectPlane(i,new S).sub(r);return[c.dot(e),c.y]}}}function Hs(r){return Mm(new S(0,0,r),new S(1,0,0),new S(0,0,1))}function Hv(r,e,t){let n=Hs(t);return new S(...n.point([r,e]),0).applyMatrix4(n.transform)}function Vs(r){return Mm(new S(r,0,0),new S(0,0,1),new S(-1,0,0))}function Wv(r,e){let t=r.clone();return t.onBeforeCompile=n=>{r.onBeforeCompile(n),n.uniforms.ruinSurface={value:e},n.uniforms.referenceView={value:Vv},n.uniforms.referenceEye={value:Gs.position},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ruinSurface;
uniform mat4 referenceView;
uniform vec3 referenceEye;`).replace("#include <opaque_fragment>",`vec4 surveyed = referenceView*vec4(vStonePosition,1.0);
vec2 original = surveyed.xy/max(surveyed.w,.001)*.5+.5;
vec4 stoneInk = texture2D(ruinSurface,clamp(original,0.0,1.0));
float inside = step(0.0,original.x)*step(original.x,1.0)*step(0.0,original.y)*step(original.y,1.0);
float straightOn = 1.0-smoothstep(.22,4.2,distance(cameraPosition,referenceEye));
outgoingLight = mix(outgoingLight,stoneInk.rgb*1.04,stoneInk.a*inside*straightOn*.90);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"reference-masonry-v1",t}function ti(r,e,t,n,i,s=.024){let a=new Sn(n.map(c=>new Q(...t.point(c)))),o=new ji(a,{depth:i,bevelEnabled:s>0,bevelSize:s,bevelThickness:s*.63,bevelSegments:2});o.translate(0,0,-i),o.applyMatrix4(t.transform);let l=new Be(o,e);return l.castShadow=!0,l.receiveShadow=!0,r.add(l),l}var Xv=[[-2.77,1.48,[[-24,79],[13,71],[41,75],[52,96],[28,132],[-24,153]]],[-2.84,1.46,[[49,75],[80,67],[112,71],[119,87],[104,109],[63,117],[46,107]]],[-2.95,1.62,[[105,72],[143,68],[174,76],[188,92],[170,110],[121,114],[115,94]]],[-2.91,1.46,[[165,78],[210,88],[236,99],[232,123],[208,124],[181,110]]],[-2.92,1.42,[[226,92],[254,92],[275,109],[279,134],[250,132],[230,121]]],[-3.06,1.42,[[276,111],[300,116],[310,140],[313,185],[284,176],[271,146]]],[-3.18,1.72,[[302,134],[329,140],[338,161],[335,200],[307,204],[299,181]]],[-3.35,1.68,[[330,146],[360,153],[372,174],[377,219],[350,235],[332,205]]],[-3.42,1.4,[[369,179],[381,185],[387,213],[392,235],[382,251],[360,250],[364,219]]],[-2.61,1.6,[[-24,148],[25,130],[51,137],[57,174],[40,194],[-24,208]]],[-2.54,1.53,[[43,123],[75,113],[106,113],[119,129],[116,163],[81,170],[61,160]]],[-2.55,1.44,[[70,166],[110,156],[126,174],[122,211],[106,225],[75,226],[62,203]]],[-2.49,1.55,[[-24,209],[32,194],[61,207],[68,243],[41,272],[-24,273]]],[-2.46,1.56,[[52,233],[72,219],[113,221],[125,247],[113,281],[76,290],[48,275]]],[-2.47,1.45,[[-28,272],[35,258],[61,278],[53,314],[24,344],[-28,349]]],[-2.38,1.45,[[39,294],[71,285],[106,288],[113,313],[105,350],[65,376],[33,356]]],[-2.4,1.56,[[-29,352],[34,331],[57,346],[66,380],[41,402],[3,407],[-28,417]]],[-2.35,1.54,[[49,371],[75,350],[115,352],[135,374],[134,402],[111,418],[62,423]]],[-2.31,1.4,[[106,347],[150,335],[180,353],[176,376],[153,393],[115,386]]],[-2.67,1.25,[[141,103],[167,106],[189,125],[174,153],[158,178],[132,178],[127,140]]],[-2.67,1.25,[[137,172],[174,168],[181,191],[178,222],[161,243],[133,234],[125,209]]],[-2.65,1.25,[[137,229],[175,221],[182,254],[174,286],[160,308],[128,300],[124,262]]],[-2.62,1.2,[[134,285],[175,278],[185,300],[201,312],[174,338],[151,350],[125,328]]],[-2.79,1.36,[[272,163],[297,157],[312,185],[318,208],[293,222],[270,205]]],[-2.71,1.32,[[276,204],[302,199],[318,221],[319,246],[301,264],[273,252]]],[-2.68,1.23,[[273,247],[302,241],[318,258],[316,281],[305,297],[273,292],[259,272]]],[-2.66,1.2,[[273,284],[305,278],[321,296],[303,321],[267,331],[243,314],[253,292]]],[-1.33,1.19,[[-29,449],[22,419],[69,413],[91,439],[78,473],[35,490],[-29,481]]],[-.63,1.03,[[-24,512],[36,484],[82,485],[109,511],[91,532],[45,559],[-27,564]]],[.25,1.03,[[48,529],[79,513],[105,511],[145,528],[152,551],[132,573],[91,579],[59,562]]],[.91,1.11,[[106,572],[141,557],[167,568],[184,590],[165,607],[127,616],[102,600]]],[1.32,1.1,[[-25,579],[27,557],[68,568],[79,602],[53,633],[-27,637]]],[2.91,1.4,[[-31,610],[-8,575],[27,570],[60,579],[75,593],[92,633],[74,670],[34,700],[-30,709]]],[3.91,1.3,[[-11,699],[35,668],[82,650],[123,640],[166,642],[201,659],[214,680],[191,703],[140,718],[71,727],[21,719]]],[4.23,1.1,[[189,672],[216,651],[253,651],[281,660],[304,684],[303,707],[273,724],[223,721],[195,705]]]];function ym(r){return new bi(r.map(([e,t])=>new S(e,t,0)))}function qa(r,e,t,n,i,s,a){let o=ym(n),l=ym(i);for(let c=0;c<s;c++){let h=c/s+.003,u=(c+1)/s-.003,d=(h+u)*.5,p=[o.getPoint(h),o.getPoint(d),o.getPoint(u)],f=[l.getPoint(u),l.getPoint(d),l.getPoint(h)];ti(r,e,t,[...p,...f].map(x=>[x.x,x.y]),a,.021)}}function jv(r,e,t){let n=new Ge;r.add(n);for(let[c,h,u]of Xv){let d=u[0][1]<252?.44:.66;ti(n,e,Hs(c),u,h*d,.036)}let i=Hs(-2.51);qa(n,e,i,[[158,207],[158,177],[169,147],[192,129],[224,125],[250,135],[271,153],[283,182],[287,237]],[[177,207],[178,183],[188,161],[206,149],[225,147],[245,153],[257,170],[265,191],[269,237]],13,.89);let s=Hs(-2.84);for(let[c,h]of[182,196,211,226,240,254].entries()){let u=[176,157,150,149,157,169][c];ti(n,t,s,[[h-3,u],[h+2,u-1],[h+2,231],[h-1,248-c*1.35],[h-5,229]],.077,.009)}for(let c of[177,200,224])ti(n,t,s,[[179,c],[258,c+1],[260,c+7],[177,c+8]],.098,.01);let a=[[[9,522,.27],[43,499,.13],[60,474,-.12],[77,448,-.57],[90,433,-.67],[108,413,-1.14],[112,395,-1.29]],[[74,453,-.53],[68,434,-.85],[68,418,-1.04],[76,409,-1.29]],[[58,477,-.04],[87,470,.02],[111,454,-.19],[132,426,-.68],[161,411,-1.02]],[[10,553,.68],[40,537,.61],[58,533,.56],[95,525,.43],[123,510,.28]]],o=new ht({color:3742480,emissive:16597774,emissiveIntensity:1.75,roughness:.83}),l=new ct({color:16756262,toneMapped:!1});for(let c of a){let h=new bi(c.map(u=>Hv(...u)));n.add(new Be(new dn(h,22,.031,5,!1),o)),n.add(new Be(new dn(h,22,.01,5,!1),l))}}var qv=[{top:[[1380,177],[1404,170],[1413,182],[1411,190],[1380,200],[1375,192]],shaft:[[1381,198],[1407,187],[1404,234],[1397,259],[1380,265],[1378,247]],foot:[[1375,257],[1402,248],[1410,259],[1408,277],[1371,282],[1367,268]]},{top:[[1427,182],[1460,177],[1467,185],[1465,195],[1428,204],[1421,195]],shaft:[[1430,200],[1460,194],[1457,232],[1447,291],[1421,298],[1424,249]],foot:[[1416,286],[1451,282],[1463,292],[1457,311],[1418,317],[1409,303]]},{top:[[1495,180],[1541,170],[1553,179],[1550,192],[1517,201],[1489,198],[1487,188]],shaft:[[1496,194],[1537,191],[1531,247],[1525,280],[1514,320],[1484,335],[1481,311],[1489,254]],foot:[[1474,320],[1511,313],[1523,321],[1516,343],[1478,351],[1468,339]]},{top:[[1608,142],[1660,132],[1682,134],[1688,147],[1662,163],[1604,167],[1601,156]],shaft:[[1607,162],[1663,154],[1662,214],[1658,253],[1649,315],[1639,366],[1608,397],[1591,381],[1598,325],[1602,253]],foot:[[1580,371],[1633,362],[1648,371],[1649,393],[1634,411],[1591,416],[1576,402]]}];function Yv(r,e){let t=new Ge;r.add(t);let n=Vs(6.76);for(let a of qv)ti(t,e,Vs(6.65),a.top,.63,.029),ti(t,e,Vs(6.76),a.shaft,.57,.031),ti(t,e,Vs(6.53),a.foot,.73,.027);qa(t,e,n,[[1372,186],[1377,165],[1387,147],[1402,139],[1420,139],[1435,147],[1446,161],[1455,187]],[[1386,188],[1390,170],[1400,157],[1411,153],[1423,153],[1435,163],[1441,173],[1444,190]],9,.44),qa(t,e,n,[[1422,195],[1426,165],[1441,137],[1457,121],[1476,116],[1491,124],[1504,144],[1517,182]],[[1438,196],[1442,173],[1451,153],[1464,140],[1476,136],[1488,145],[1499,163],[1504,188]],11,.54),qa(t,e,n,[[1482,198],[1487,158],[1504,114],[1530,78],[1553,63],[1577,58],[1600,66],[1621,90],[1635,151]],[[1507,197],[1515,170],[1537,136],[1556,115],[1577,103],[1595,105],[1606,115],[1616,129],[1621,153]],15,.64);let i=[[[1358,276],[1398,273],[1412,283],[1409,304],[1371,310],[1351,299]],[[1406,304],[1449,294],[1464,308],[1461,329],[1420,338],[1403,326]],[[1458,334],[1503,323],[1517,333],[1511,362],[1470,363],[1453,350]],[[1556,391],[1604,383],[1630,402],[1634,434],[1622,459],[1585,453],[1555,434]],[[1606,419],[1653,407],[1688,422],[1690,483],[1668,510],[1620,490],[1598,464]]];for(let a of i)ti(t,e,Vs(6.47),a,.78,.041);let s=[[[1518,348],[1535,340],[1571,338],[1592,348],[1597,363],[1576,372],[1530,372],[1515,363]],[[1515,367],[1544,372],[1576,368],[1590,375],[1583,395],[1568,406],[1531,400],[1514,387]],[[1507,393],[1537,396],[1567,404],[1574,428],[1545,439],[1512,425],[1500,409]]];for(let a of s)ti(t,e,Vs(6.04),a,.86,.036)}function Zv(r,e){let t=new Ge;r.add(t),qa(t,e,Hs(3.61),[[536,688],[559,646],[594,606],[644,577],[706,556],[777,546],[845,548],[913,554],[973,575],[1020,603],[1064,651],[1080,685]],[[567,687],[588,650],[623,618],[662,600],[722,583],[784,574],[845,575],[907,578],[961,595],[1e3,620],[1034,660],[1041,686]],20,.82);let n=[[[542,548],[551,528],[608,508],[627,522],[624,556],[606,576],[548,580]],[[547,574],[610,566],[616,588],[605,615],[554,622],[543,602]],[[551,610],[605,603],[608,631],[596,657],[551,659],[544,639]],[[1032,535],[1052,512],[1103,513],[1121,532],[1124,556],[1111,579],[1050,572]],[[1047,566],[1109,572],[1124,593],[1109,620],[1068,623],[1048,605]],[[1066,613],[1119,615],[1128,646],[1112,667],[1070,663],[1059,644]]];for(let[i,s]of n.entries())ti(t,e,Hs(3.48+i%3*.06),s,.92,.037)}function bm(r,e,t){let n=Wv(e,t),i=new ht({color:3221278,metalness:.61,roughness:.72});jv(r,n,i),Yv(r,n),Zv(r,n)}var ni=[{far:[-5.03,-5.14],near:[-4.62,3.74],width:3.52,elevation:.03,seats:[[2.03,3.13],[-3.94,-4.76]],offset:[[-.18,.39],[-.11,.12]]},{far:[-.43,-6.18],near:[-.11,3.3],width:4.24,elevation:.15,seats:[[.88,2.58],[-4.67,-5.61]],offset:[[-.35,-.07],[-.07,.21]]},{far:[4,-7.51],near:[4.76,2.31],width:3.44,elevation:-.14,seats:[[.52,1.66],[-4.96,-6.52]],offset:[[.29,-.25],[.12,.14]]}],ue=(r,e,t)=>new S(r,e,t);function zr(r,e){let t=(e-r.far[1])/(r.near[1]-r.far[1]);return pt.lerp(r.far[0],r.near[0],t)}var Tm=[15245924,9619944],pd=ni.map(r=>zr(r,0));function zl(r,e,t){let n=ni[e],i=n.seats[r][t];return ue(zr(n,i)+n.offset[r][t],n.elevation,i)}function Am(r,e){let t=ni[r],n=t.near[1]+e;return ue(zr(t,n),t.elevation,n)}function Em(){let r=document.createElement("canvas");r.width=r.height=96;let e=r.getContext("2d"),t=e.createRadialGradient(48,48,2,48,48,48);return t.addColorStop(0,"#fff"),t.addColorStop(.24,"#ffffffcf"),t.addColorStop(.52,"#fff5"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,96,96),new Fn(r)}function Cm(){let r=document.createElement("canvas");r.width=r.height=96;let e=r.getContext("2d"),t=e.createRadialGradient(48,48,6,48,48,48);return t.addColorStop(0,"#040507e9"),t.addColorStop(.42,"#03050999"),t.addColorStop(1,"#0000"),e.fillStyle=t,e.fillRect(0,0,96,96),new Fn(r)}function Tn(r,e,t=.08){let n=new Sn;for(let[s,[a,o]]of r.entries())s===0?n.moveTo(a,-o):n.lineTo(a,-o);n.closePath();let i=new ji(n,{depth:e,steps:1,bevelEnabled:t>0,bevelSize:t,bevelThickness:t*.62,bevelSegments:2});return i.rotateX(-Math.PI/2),i}function Ws(r,e,t=8,n=Math.PI/t){return Array.from({length:t},(i,s)=>{let a=s*Math.PI*2/t+n;return[Math.cos(a)*r,Math.sin(a)*e]})}function Le(r,e,t,n,i,s,a=!0){let o=new Be(t,e);return o.position.set(n,i,s),o.castShadow=a,o.receiveShadow=!0,r.add(o),o}function mn(r,e,t,n){let i=new nl(new Ra({map:r,color:e,transparent:!0,opacity:n,depthWrite:!1,blending:Jt,toneMapped:!1}));return i.scale.setScalar(t),i}function Ye(r,e=0){let t=Math.sin(r*19.312+e*392.56)*7331.8293;return t-Math.floor(t)}async function Rm(){let r=new Fs,[e,t,n,i,s,a,o]=await Promise.all([r.loadAsync("assets/askebroen-tripo.glb?v=2"),r.loadAsync("assets/askekammeret-gate-tripo.glb?v=2"),r.loadAsync("assets/world-tripo.glb?v=1"),r.loadAsync("assets/askekammeret-rampart-tripo.glb?v=2").catch(()=>null),new Ti().loadAsync("assets/askekammeret-skyline.webp").catch(()=>null),new Ti().loadAsync("assets/askekammeret-basalt.webp"),new Ti().loadAsync("assets/askekammeret-murvaerk.webp")]);return{bridge:e.scene,gate:t.scene,world:n.scene,rampart:i?.scene,skyline:s,stoneDetail:a,masonry:o}}function Pm(r,e,t){return r.onBeforeCompile=n=>{n.uniforms.stoneDetail={value:e},t&&(n.uniforms.ruinAtlas={value:t}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
${t?"uniform sampler2D ruinAtlas;":""}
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
`:`
vec3 weather = clamp(grain*3.85+vec3(.55),.55,1.43);
diffuseColor.rgb *= mix(vec3(1.0),weather,.68);
`}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (0.13-relief)*1.10,.66,.97);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = chipNormal(-vViewPosition,normal,relief*${t?".056":".048"});`)},r.customProgramCacheKey=()=>t?"ruin-world-stone":"ruin-tripo-stone",r}function Kv(r,e){let t=new ht({color:11641750,roughness:.89,metalness:.035,side:nn});return Pm(t,e,r)}function Im(r,e,t=ue(0,0,0)){let n=new Ge;n.add(r);let i=new _t().setFromObject(n),s=i.getSize(ue(0,0,0)),a=i.getCenter(ue(0,0,0));return n.scale.set(e.x/s.x,e.y/s.y,e.z/s.z),n.position.set(-a.x*n.scale.x,-i.min.y*n.scale.y,-a.z*n.scale.z).add(t),n.updateMatrixWorld(!0),n}var Sm=-4.55;function dd(r,e,t){r.traverse(n=>{n.isMesh&&(n.material=n.material.clone(),n.material.color.multiply(new pe(e)),n.material.roughnessMap=null,n.material.metalnessMap=null,n.material.roughness=.92,n.material.metalness=.02,n.material.map&&(n.material.map.anisotropy=8),n.material.normalMap&&n.material.normalScale.set(.91,.91),t&&Pm(n.material,t),n.receiveShadow=!0,n.castShadow=!0)})}function Jv(r,e,t){let n=new Ge;n.add(e);let i=new _t().setFromObject(e).getSize(new S);i.x>i.z&&(e.rotation.y+=Math.PI/2);let s=new Va(ue(0,5,0),ue(0,-1,0),0,7),a=18,o=[],l=ni.map((h,u)=>{let{far:d,near:p,width:f,elevation:x}=h,m=p[0]-d[0],g=p[1]-d[1],v=n.clone(!0);v.rotation.y=u===1?0:Math.PI,dd(v,[14400655,13156012,11387862][u],t);let _=new Ge;_.add(Im(v,ue(f,3.98,Math.hypot(m,g)),ue(0,-3.93,0))),_.position.set((p[0]+d[0])*.5,0,(p[1]+d[1])*.5),_.rotation.y=Math.atan2(m,g);function y(b){let C=zr(h,b),P=[-.52,0,.52].map(I=>(s.ray.origin.set(C+I,5,b),s.intersectObject(_,!0)[0]?.point.y)).filter(Number.isFinite).sort((I,O)=>I-O);return P[Math.floor(P.length/2)]??-.21}_.updateMatrixWorld(!0),_.position.y+=x-y((d[1]+p[1])*.5),_.updateMatrixWorld(!0);let M=Array.from({length:a+1},(b,C)=>{let P=pt.lerp(d[1]+.17,p[1]-.17,C/a);return pt.clamp(y(P),x-.24,x+.2)});return r.add(_),o.push(_),M});function c(h,u){let d=0;for(let g=1;g<ni.length;g++)Math.abs(zr(ni[g],u)-h)<Math.abs(zr(ni[d],u)-h)&&(d=g);let{near:p,far:f}=ni[d],x=a*pt.clamp((u-f[1]-.17)/(p[1]-f[1]-.34),0,1),m=Math.floor(x);return pt.lerp(l[d][m],l[d][Math.min(a,m+1)],x-m)}return{heightAt:c,foundations:o}}function wm(r){return new je({transparent:r,depthWrite:!r,side:nn,fog:!0,uniforms:{...ei.clone(de.fog),time:{value:0}},vertexShader:`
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
        ${r?`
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
        gl_FragColor = vec4(base,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `})}function $v(r,e,t){let n=new Sn;n.moveTo(-.71,0),n.lineTo(-.71,1.52),n.quadraticCurveTo(-.71,2.14,0,2.65),n.quadraticCurveTo(.71,2.14,.71,1.52),n.lineTo(.71,0),n.closePath();let i=new je({side:nn,vertexShader:`
      varying vec2 surface;
      void main() {
        surface=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }
    `,fragmentShader:`
      varying vec2 surface;
      void main() {
        float beam=exp(-abs(surface.x)*2.8);
        float columns=pow(sin(surface.x*132.0+surface.y*2.3)*.5+.5,5.0)*.36;
        float pool=exp(-surface.y*1.72);
        vec3 blue=vec3(.004,.105,.32)+vec3(.025,.31,.90)*(beam+columns+pool*.83);
        gl_FragColor=vec4(blue,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});Le(r,i,new Cr(n,28),t.x,.27,t.z+.47,!1).scale.set(.69,.46,1);let a=mn(e,2461439,4.4,.51);a.scale.y=3.1,a.position.set(t.x,1.02,t.z+.58),r.add(a);let o=new Kt(3647231,75,11,1.8);return o.position.set(t.x,.92,t.z+1.49),r.add(o),a}function ud(r,e,t,n,i,s=!1){let a=document.createElement("canvas");a.width=128,a.height=192;let o=a.getContext("2d"),l=o.createLinearGradient(0,0,128,20);l.addColorStop(0,i?"#173148":"#361713"),l.addColorStop(.5,i?"#304754":"#78321c"),l.addColorStop(1,i?"#152c43":"#291211"),o.fillStyle=l,o.fillRect(0,0,128,192),o.strokeStyle="#b59159",o.lineWidth=3,o.strokeRect(9,8,110,175),o.fillStyle="#d7aa69",o.beginPath(),o.moveTo(64,51),o.bezierCurveTo(93,92,95,118,64,142),o.bezierCurveTo(34,116,32,93,64,51),o.fill(),o.fillStyle=i?"#304754":"#672b1c",o.beginPath(),o.moveTo(65,75),o.quadraticCurveTo(85,106,64,128),o.quadraticCurveTo(50,103,65,75),o.fill();let c=new Fn(a);c.colorSpace=Je;let h=s?.66:.83,u=s?1.36:1.48,d=new St(h,u,10,16),p=new ht({map:c,roughness:1,side:nn}),f=Le(r,p,d,e,t,n,!1);f.rotation.set(0,i?-.24:.24,s?-.18:0);let x=new ht({color:6836799,metalness:.43,roughness:.74}),m=new Ge;r.add(m),m.position.copy(f.position),m.rotation.copy(f.rotation);let g=Le(m,x,new un(.036,.036,h+.25,7),0,u*.52,0);g.rotation.z=Math.PI/2;let v=(i?1:-1)*(h*.5+.1);s||Le(m,x,new un(.041,.077,t+.79,7),v,(.76-t)*.5,-.05),Le(m,x,new Rr(.068,8,6),v,u*.52,-.05);let _=d.attributes.position;return y=>{for(let M=0;M<_.count;M++){let b=.5-_.getY(M)/u,C=Math.sin(y*2.3+_.getX(M)*3.1+b*2.8);_.setZ(M,b*.14*C)}_.needsUpdate=!0,d.computeVertexNormals()}}var Qv=new St(.89,1.075);function ex(r,e,t,n,i,s){let a={value:i},o=new je({transparent:!0,depthWrite:!1,uniforms:{phase:a,size:{value:s}},vertexShader:`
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
    `}),l=Le(r,o,Qv,e,t+.52*s,n,!1);return l.receiveShadow=!1,l.frustumCulled=!1,a}function Ya(r,e,t,n,i=0){let s=new Ge;return s.add(Im(e,t)),s.position.copy(n),s.rotation.y=i,r.add(s),s}function tx(r,e,t){let n=Tn([[-.59,-.41],[.36,-.45],[.56,-.3],[.53,.39],[.19,.47],[-.51,.43]],.13,.027),i=new On(n,e,76),s=new tt,a=0;for(let l=0;l<76;l++){let c=Math.floor(l/14),h=(l%14-6.5)*.995+c%2*.34,u=-5.15-c*.72+(Ye(l,7)-.5)*.15,d=h<-2.45?0:h>2?2:1;u>ni[d].far[1]-.31||(s.position.set(h,-.239+Ye(l,6)*.035,u),s.rotation.set((Ye(l,8)-.5)*.05,Ye(l,9)*.26-.13,(Ye(l,10)-.5)*.058),s.scale.set(.73+Ye(l,11)*.36,.71+Ye(l,12)*.36,.7+Ye(l,13)*.38),s.updateMatrix(),i.setMatrixAt(a++,s.matrix))}i.count=a,i.castShadow=!0,i.receiveShadow=!0,r.add(i);let o=Tn([[-1.42,-.22],[1.37,-.23],[1.32,.29],[-1.34,.26]],.16,.045);for(let l=0;l<4;l++)Le(r,e,o,t-.17,-.27+l*.055,-6.46-l*.34)}function nx(r,e,t,n,i,s){for(let o=0;o<15;o++){let l=o*Math.PI/15+.011,c=(o+1)*Math.PI/15-.011,h=1.18+Ye(o,23)*.035,u=new Sn;u.moveTo(n*Math.cos(l),i+t*Math.sin(l)),u.lineTo(n*h*Math.cos(l),i+t*h*Math.sin(l)),u.lineTo(n*h*Math.cos(c),i+t*h*Math.sin(c)),u.lineTo(n*Math.cos(c),i+t*Math.sin(c)),u.closePath();let d=new ji(u,{depth:s,bevelEnabled:!0,bevelSize:.038,bevelThickness:.033,bevelSegments:2});Le(r,e,d,0,0,0)}}function ix(r,e){let t=new Ge;t.position.set(1.95,-.16,-4.04),nx(t,e,.7,.72,-1.36,.36),r.add(t)}function rx(r,e,t){let i=new Er(1,0),s=new On(i,e,108),a=new On(i,new ht({roughness:.98}),108),o=[6517051,5463858,9533242].map(d=>new pe(d)),l=new tt,c=new Va(ue(0,5,0),ue(0,-1,0),0,7),h=0,u=0;for(let[d,p]of ni.entries())for(let f of[-1,1])for(let x=0;x<18;x++){let m=x+d*37+f*5,g=Ye(m,34),v=pt.lerp(p.far[1]+.3,p.near[1]-.26,g),_=zr(p,v)+f*(p.width*.45+Ye(m,18)*.14);c.ray.origin.set(_,5,v);let y=c.intersectObject(t[d],!0)[0];if(!y||y.point.y<p.elevation-.15)continue;let M=.046+Ye(m,12)*.095;l.position.copy(y.point),l.position.y+=M*.15,l.scale.set(M*(.8+Ye(m,5)*1.5),M*.69,M*(1+Ye(m,9))),l.rotation.set(Ye(m,14)*3.1,Ye(m,15)*6.26,Ye(m,19)*3.8),l.updateMatrix(),s.setMatrixAt(h++,l.matrix),Ye(m,31)<.47&&(l.position.y+=M*.44,l.scale.set(M*1.41,M*.36,M*1.55),l.updateMatrix(),a.setMatrixAt(u,l.matrix),a.setColorAt(u++,o[Math.floor(Ye(m,16)*o.length)]))}s.count=h,a.count=u,s.receiveShadow=!0,s.castShadow=!0,a.receiveShadow=!0,r.add(s,a)}function sx(r){let e=new ht({color:4797480,roughness:.72,metalness:.64}),t=new Pr(.075,.018,7,12),n=new tt,i=new bt,s=ue(1,0,0),a=[[ue(-9.24,1.97,-2.21),ue(-10.19,.81,-2.15),ue(-10.15,-.05,-1.11)],[ue(-8.02,1.67,-2.23),ue(-7.29,1.3,-1.5),ue(-6.57,1.14,-1.06),ue(-5.89,.9,-.8)]];for(let o of a){let l=new bi(o),c=Math.ceil(l.getLength()/.088),h=new On(t,e,c);for(let u=0;u<c;u++){let d=u/(c-1);n.position.copy(l.getPointAt(d)),n.quaternion.setFromUnitVectors(s,l.getTangentAt(d)),i.setFromAxisAngle(s,u%2?1.28:.23),n.quaternion.multiply(i),n.scale.set(1.18,.81,1),n.updateMatrix(),h.setMatrixAt(u,n.matrix)}h.castShadow=!0,r.add(h)}}function ax(r,e,t,n,i,s){Le(r,e,new un(.123,.15,.09,6),n,i+.055,s),Le(r,t,new un(.103,.118,.275,5),n,i+.228,s,!1);let a=new un(.017,.015,.313,5);for(let o=0;o<5;o++){let l=o*Math.PI*2/5;Le(r,e,a,n+Math.sin(l)*.118,i+.225,s+Math.cos(l)*.118)}Le(r,e,new wr(.184,.19,5),n,i+.423,s),Le(r,e,new Pr(.044,.014,6,9),n,i+.543,s)}function ox(r,e,t){let n=new ct({color:16751143,toneMapped:!1}),i=new ht({color:4205090,emissive:16726304,emissiveIntensity:1.55,roughness:.72}),s=Tn([[-1,-.38],[-.59,-.76],[.71,-.68],[.98,-.25],[.64,.63],[-.55,.6]],.18,.081);for(let[o,[l,c]]of[[4.7,-.49],[3.36,-.56],[2.12,-.7],[.85,-.76]].entries()){let h=-6.42-o*.06;Le(r,t,s,h,c-.22,l).rotation.y=.26+o*.17;let u=new bi([ue(h-.56,c,l+.48),ue(h-.24,c+.006,l+.22),ue(h-.35,c+.009,l),ue(h-.11,c+.014,l-.22),ue(h-.2,c+.009,l-.43)]);Le(r,i,new dn(u,10,.031,5,!1),0,0,0,!1),Le(r,n,new dn(u,10,.012,4,!1),0,0,0,!1);let d=mn(e,16738338,1.1,.29);d.scale.y=.46,d.position.copy(u.getPoint(.55)),r.add(d)}let a=new Kt(16739869,40,6.6,1.83);a.position.set(-6.07,-.49,2.4),r.add(a)}function Lm(r,e,t){r.background=new pe(1716814),r.fog=new tl(4218490,.023),xm(r,t.skyline);let n=_m(r),i=new Ti().load("assets/battle-terrain.webp");i.colorSpace=Je,i.wrapS=i.wrapT=Zn,i.anisotropy=6;let s=t.stoneDetail;s.colorSpace=Je,s.wrapS=s.wrapT=Zn,s.anisotropy=8;let a=Kv(i,s),{heightAt:o,foundations:l}=Jv(r,t.bridge,s);t.world.traverse($=>{$.isMesh&&($.material=a,$.receiveShadow=!0)});let c=[[ue(21,8,12),ue(-17,-5.85,-23),.27],[ue(21,7.92,12),ue(16,-5.65,-25),-.38],[ue(35,9.5,17),ue(-8,-8,-38),.39]];for(let[$,X,j]of c)Ya(r,t.world.clone(!0),$,X,j);dd(t.gate,11123405,s),t.gate.rotation.y=-Math.PI/2;let h=ue(3.64,-.19,-8.74);if(Ya(r,t.gate,ue(7.46,5.08,3.79),h),t.masonry.colorSpace=Je,bm(r,a,t.masonry),t.rampart){let $=t.rampart,X=new _t().setFromObject($).getSize(new S);X.z>X.x&&($.rotation.y=-Math.PI/2),dd($,11577755,s),Ya(r,$.clone(!0),ue(12.1,5.6,3.4),ue(-5.4,-3.3,-22.2),-.24),Ya(r,$.clone(!0),ue(10.9,5.1,3.7),ue(15.1,-2.22,-14.5),.76),Ya(r,$,ue(15.1,6.45,3.8),ue(-19.1,-3.69,-28.1),.34)}let u=$v(r,e,h),d=[[-8,-2.14],[7.81,-2.14],[8.65,-.31],[7.51,2.18],[-7.35,2.1],[-8.23,.54]];for(let[$,X,j]of[[-8.35,-1.23,1.47],[6.06,-2.08,.88]]){let le=Le(r,a,Tn(d,1,.12),0,X,$);le.scale.z=j}tx(r,a,h.x),ix(r,a),rx(r,a,l),sx(r);for(let $ of[-1,1]){let X=Tn(Ws(.49,.31,7),.23,.1);for(let j=0;j<11;j++){let le=$*(4.78+Ye(j,6+$)*2.66),ae=j<6?-6.32-Ye(j,3)*2.85:-9.9-Ye(j,9)*2.35,se=Le(r,a,X,le,-.06,ae);se.rotation.y=Ye(j,7)*6,se.scale.setScalar(.52+Ye(j,11)*.72)}}for(let[$,X]of[-7.8,7.8].entries())for(let j=0;j<13;j++){let le=j*1.24-8,ae=1.3+Ye(j,6+$)*2.1,se=j+$*23,A=Tn(Ws(ae,.8+Ye(se,2)*.62,6),2.1+Ye(se,4)*2.6,.21),w=Le(r,a,A,X+($?1:-1)*Ye(se,8)*2.18,-4.6,le);w.rotation.y=Ye(se,9)*1.4}let p=wm(!1),f=Le(r,p,new St(34,43),0,Sm,-3,!1);f.rotation.x=-Math.PI/2;let x=wm(!0);for(let[$,X,j,le,ae,se]of[[2.12,-2.52,-5.8,.84,4.04,.18],[6.82,-2.51,.21,1.21,4.1,-.58],[-6.42,-2.66,-7.7,.62,3.85,.9],[-9.1,-1.47,-17.2,1.51,6,-.24]]){let A=Le(r,x,new St(le,ae),$,X,j,!1);A.rotation.y=se,A.rotation.x=-.085;let w=mn(e,8240330,2.35,.17);w.position.set($,Sm+.2,j+.31),w.scale.y=.48,r.add(w)}ox(r,e,a),r.add(new Us(12111343,9200455,1.51));let m=new Qn(16766372,3.45);m.position.set(-7.3,7.7,4.27),m.castShadow=!0,Object.assign(m.shadow.camera,{left:-12,right:12,top:11,bottom:-11,near:.4,far:34}),m.shadow.mapSize.set(1536,1536),m.shadow.bias=-25e-5,m.shadow.normalBias=.044,r.add(m);let g=new Qn(8567551,2.05);g.position.set(6,6,-8),r.add(g);let v=new Kt(3710975,52,9.3,1.84);v.position.set(5.85,1.11,-1.76),r.add(v);let _=new ht({color:10254673,metalness:.53,roughness:.71}),y=[ud(r,-8.97,1.16,-2.22,!1,!0),ud(r,-4.3,1.66,-8.95,!1),ud(r,5.65,1.77,-9.6,!0)],M=[],b=new un(.275,.16,.13,12),C=new Pr(.267,.02,8,18),P=Tn(Ws(.33,.31,8),.29,.047),I=Tn(Ws(.255,.24,8),.11,.029),O=Tn([[-.62,-.48],[.54,-.58],[.72,-.27],[.63,.43],[.37,.59],[-.64,.5],[-.73,.11]],.64,.079),V=new Ua(.253,18),B=new ht({color:6171156,emissive:16738846,emissiveIntensity:1.04,roughness:.89}),H=new ht({color:1789539,emissive:1489151,emissiveIntensity:1.1,roughness:.61}),z=new ht({color:1452084,metalness:.61,roughness:.64}),Z=[[-8.05,.27,.12],[6.26,-.21,.66,!0],[-5.56,-4.04,.24],[5.66,-3.8,.12,!0],[-3.32,-8.22,.13],[6.35,-8.2,.25]];for(let[$,[X,j,le,ae=!1]]of Z.entries()){let se=ae?6273791:16751170,A=$*1.57;if($===0)for(let R=0;R<3;R++){let U=Le(r,a,O,X-.075*R,le-(R+1)*.31,j+.09*R);U.rotation.y=Math.sin(R*6.9)*.19,U.scale.set(.55+.16*R,.52,.52+.11*R)}Le(r,a,P,X,le,j),Le(r,_,I,X,le+.24,j);let w=new Kt(se,ae?12:23,ae?4.1:7,1.73);w.position.set(X,le+(ae?.64:.77),j),r.add(w),ae?ax(r,z,H,X,le+.38,j):(Le(r,_,b,X,le+.34,j),Le(r,_,C,X,le+.397,j).rotation.x=-Math.PI/2,Le(r,B,V,X,le+.392,j,!1).rotation.x=-Math.PI/2);let N=mn(e,se,ae?.56:1.16,ae?.22:.25);N.position.copy(w.position),r.add(N);let D=ae?void 0:ex(r,X,le+.38,j,A,[1,.9,.96,1,.79,.79][$]);M.push({lantern:w,aura:N,flame:D,seed:A,cold:ae})}let Y=95,J=new Fe;J.setAttribute("position",new it(new Float32Array(Y*3),3));let ne=Array.from({length:Y},($,X)=>ue((Ye(X,4)-.5)*20,Ye(X,2)*4.5,(Ye(X,5)-.57)*26)),ce=new Bn(J,new Mi({size:.075,color:16172172,map:e,transparent:!0,opacity:.73,depthWrite:!1,blending:Jt,toneMapped:!1}));return ce.frustumCulled=!1,r.add(ce),{heightAt:o,update($,X){if(ce.visible=!X,!X){p.uniforms.time.value=$,x.uniforms.time.value=$,n.value=$,u.material.opacity=.36+Math.sin($*1.6)*.056;for(let j of y)j($);ne.forEach((j,le)=>{let ae=$*(.043+Ye(le,2)*.24);J.attributes.position.setXYZ(le,j.x+Math.sin(ae+le)*.59,(j.y+ae*.56)%5.1,j.z+Math.cos(ae*.32)*1.07)}),J.attributes.position.needsUpdate=!0;for(let{lantern:j,aura:le,flame:ae,seed:se,cold:A}of M){ae&&(ae.value=$+se);let w=Math.sin($*7.7+se)*1.8+Math.cos($*10.2+se)*.86;j.intensity=A?12:23+w,le.material.opacity=A?.29:.26+w*.026}}}}}var Qe=document.getElementById("arenaStage"),fd=document.getElementById("arenaCanvas"),md=document.getElementById("boardStatus"),Hm=document.querySelector(".player-panel"),Ks=document.getElementById("orbitCamera"),Ad=document.getElementById("cameraAngle"),{cards:Xn,factions:jl}=window.Animyth,{t:ir,move:wd,card:lx}=window.AnimythLocale,be=matchMedia("(prefers-reduced-motion: reduce)"),oi=ld,Wt=r=>Lt[r]?.hue??jl[Xn[r].faction].color,zt=r=>pt.clamp(r,0,1),ut=r=>pt.smootherstep(zt(r),0,1),an=()=>performance.now()/1e3,Ed=1.25,ql=an(),Um=ql,$a=0,Cd=0,Wm=1;function Kl(){let r=an();return r>=$a&&(ql+=(r-Um)*Ed*(r<Cd?Wm:1)),Um=r,ql}function cx(r){be.matches||($a=Math.max($a,an()+r))}function Yl(r,e=.3){be.matches||(Cd=an()+r,Wm=e)}var Js=(navigator.deviceMemory??8)<=4||(navigator.hardwareConcurrency??8)<=4,kl=0,gd=0,Gn=r=>Js?Math.ceil(r*.5):r,Xs=0,js=0,Nm=an(),rr=0;function si(r,e=r*.6){be.matches||(Xs=Math.min(1,Xs+r),js=Math.min(1,js+e))}var Jl=Kl(),Xm={reveal:580,awaken:820,clash:820,score:510},hx={reveal:1850,awaken:1480,clash:1340,score:510},ux=3180,jm=2.56,qm=!1,Ym=[["ombi","tuffel"],["skifer","mossum"]],Rd=r=>r&&Ym.find(e=>e.every(t=>r.ids.includes(t)));function Zm(r){let e=0,t=r.events.filter(n=>n.type==="play"&&Object.hasOwn(wt,n.id)&&oi(n.id));return t.map(n=>{let i=e;return e+=t.length>2?1.15:wt[n.id].seconds-.15,{event:n,offset:i}})}var vd=[{yaw:.88,label:"sideAngle"},{yaw:2.08,label:"rearAngle"},{yaw:3.47,label:"backAngle"},{yaw:4.96,label:"otherAngle"}],xd=new Map,_d=new Map,yd=new Map,Tt=new Map,Vl=[],mt=new Rs,Pd=gm(mt),ri=new vt(42,1,.12,100),Ka=new Lr(16770758,0,12,.62,.75,2),Ja=new Lr(12175583,0,12,.73,.77,2);mt.add(Ka,Ka.target,Ja,Ja.target);var Za=ue(0,0,0),tr=ue(0,0,0),li=Em(),Km=Cm(),dx=new ct({map:Km,transparent:!0,opacity:.73,depthWrite:!1}),px=new ht({color:8743245,metalness:.69,roughness:.48}),Dm=new ht({color:2959400,metalness:.2,roughness:.78}),fx=Tn(Ws(.68,.095,6),.076,.035),mx=Tn([[-.21,-.19],[.15,-.21],[.23,-.09],[.19,.18],[-.16,.19],[-.24,.11]],.71,.052),gx=new Er(.1,0),vx=new ht({color:6583937,roughness:.88,metalness:.16}),xx=new Ba(.69,1,80),Jm=new Mi({size:.1,map:li,transparent:!0,depthWrite:!1,blending:Jt,toneMapped:!1}),ft,qs,vn,Td=[],Om,kn,$t,Hn=1,nr=1,$m=1,Qm=rn.yaw,Md=0,Vn=Qm,bd=rn.lookDepth,ii=0,sn=null,Gl=0,We=Jl,Qa=!1,Ei=-1,$l=0,$s=0,Ys=null;function eg(r){return r?.events.some(e=>e.id&&oi(e.id)||e.ids?.some(oi))??!1}function tg(r){return be.matches?80:_x(r)/Ed+(r.name==="clash"?r.events.length*110:0)}function _x(r){let e=ng(r);if(e.length)return(e.length-1)*jm*1e3+(Rd(e.at(-1))?3470:ux);if(r.name==="reveal"){let t=Zm(r).at(-1);if(t)return(t.offset+wt[t.event.id].seconds+.23)*1e3}return(eg(r)?hx:Xm)[r.name]}function ng(r){if(r.name!=="clash")return[];function e(t){let n=Ym.indexOf(Rd(t));return n>=0?n:t.lane===$s?2:3}return r.events.filter(t=>t.ids.every(oi)&&t.damage.some(Boolean)).sort((t,n)=>e(t)-e(n))}function Id(){return!sn||We>=sn.until||be.matches?null:sn.duels.findLast(r=>We>=r.start)}function ig(r){let e="clash-"+(Rd(r)??r.ids).join("-");Qe.dataset.shot!==e&&(Qe.dataset.shot=e,kr(r.ids.filter(oi).map(t=>wd(t,"strike")).join(" \xB7 ")))}function eo(r,e){return[...Tt.values()].find(t=>t.side===r&&t.lane===e&&t.row===0)}function Qs(){let e=[eo(0,$s),...Tt.values()];for(let t of e){if(!t?.rig||t.side!==0||t.row!==0)continue;let n=eo(1,t.lane);if(n?.rig)return[t,n]}return null}function yx(r){r!==$s&&($s=r,to())}function to(){Ei=-1,$l=0,Ys=null,Qe.removeAttribute("data-orbit"),Ks.setAttribute("aria-pressed","false"),Ad.textContent=""}Ks.addEventListener("click",()=>{if(!Qs())return;if(Ei+=1,Ei>=vd.length){to();return}Qe.dataset.orbit=String(Ei+1),$l=vd[Ei].yaw,Ks.setAttribute("aria-pressed","true");let r=new Intl.ListFormat(document.documentElement.lang).format(Qs().map(e=>Xn[e.id].name));Ad.textContent=ir(vd[Ei].label)+" \xB7 "+r});Qe.addEventListener("pointerdown",r=>{Ei<0||r.button!==0||r.target.closest("button")||(Ys={pointer:r.pointerId,x:r.clientX},Qe.setPointerCapture(r.pointerId))});Qe.addEventListener("pointermove",r=>{if(Ys?.pointer!==r.pointerId)return;let e=r.clientX-Ys.x;e!==0&&($l-=e*.014,Ys.x=r.clientX,Ad.textContent=ir("freeAngle"))});Qe.addEventListener("lostpointercapture",()=>{Ys=null});function kr(r){document.getElementById("cinemaLabel").textContent=r,Qe.classList.toggle("cinematic",!!r)}function Mx(r){if(!ft||Qa||!eg(r)||r.name==="score")return!1;let e=r.events.filter(t=>!oi(t.id)&&!t.ids?.some(oi));return window.Animyth.soundscape?.play({name:r.name,events:e}),!0}function Bm(r){return new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src="assets/"+r})}function rg(r){if(_d.has(r))return _d.get(r);let e=Xn[r],t=document.createElement("canvas");t.width=528,t.height=792;let n=t.getContext("2d");n.scale(1.5,1.5),n.fillStyle="#171616",n.fillRect(0,0,352,528);let i=new Fn(t);i.colorSpace=Je,i.anisotropy=4,_d.set(r,i);let s=jl[e.faction].color,a=Bm(e.faction==="ember"?"duel-frame-ombi.webp":"duel-frame-tuffel.webp");return Promise.all([a,Bm(e.art)]).then(([o,l])=>{o?n.drawImage(o,0,0,352,528):(n.fillStyle="#332d28",n.fillRect(5,5,342,518),n.strokeStyle=s,n.lineWidth=2.8,n.strokeRect(10,10,332,508),n.strokeStyle="#171614",n.strokeRect(17,17,318,493)),n.save();let c=[23,78,306,293];if(n.beginPath(),n.moveTo(40,78),n.lineTo(312,78),n.lineTo(329,94),n.lineTo(329,350),n.lineTo(312,367),n.lineTo(40,367),n.lineTo(23,350),n.lineTo(23,96),n.closePath(),n.clip(),l){let{x:p,y:f,zoom:x}=e.portrait,m=c[2]/c[3],g=Math.min(l.width,l.height*m)/x,v=g/m;n.drawImage(l,(l.width-g)*p,(l.height-v)*f,g,v,...c)}let h=n.createLinearGradient(0,76,0,373);h.addColorStop(0,"#1a131145"),h.addColorStop(.21,"#06050400"),h.addColorStop(.82,"#06050400"),h.addColorStop(1,"#0e0a09b8"),n.fillStyle=h,n.fillRect(...c),n.restore();let u=(p,f,x,m,g)=>{n.beginPath(),n.moveTo(p+g,f),n.lineTo(p+x-g,f),n.lineTo(p+x,f+g),n.lineTo(p+x,f+m-g),n.lineTo(p+x-g,f+m),n.lineTo(p+g,f+m),n.lineTo(p,f+m-g),n.lineTo(p,f+g),n.closePath(),n.fillStyle="#241e1b",n.strokeStyle="#a38063",n.lineWidth=1.7,n.fill(),n.stroke()};u(26,21,49,48,8),u(271,412,49,68,8),n.fillStyle="#f3e5d0",n.font="bold 41px Georgia",n.textAlign="center",n.fillText(e.cost,50,59),n.fillText(e.power,296,461),n.textAlign="left",n.font="bold 34px Georgia",n.fillText(e.name.toUpperCase(),85,57,222),n.fillStyle=s,n.font="bold 13px system-ui",n.fillText(jl[e.faction].name.toUpperCase(),41,410),n.fillStyle="#f3e5d0",n.font="bold 24px Georgia";let d=lx(r).ability;if(n.fillText((d?.name??ir("baseCard")).toLocaleUpperCase(document.documentElement.lang),40,441,221),d){n.font="14px Georgia";let p=d.text.split(" "),f="",x=461;for(let m of p)n.measureText(f+" "+m).width>220&&(n.fillText(f,40,x),f="",x+=16),f=f?f+" "+m:m;f&&x<514&&n.fillText(f,40,x)}i.needsUpdate=!0}),i}var bx=new St(1.37,2.06),Sx=new yi(1.38,2.08,.12),wx=new yi(1.405,2.102,.045);function Tx(r,e,t){let n={value:0},i={value:0};return r.onBeforeCompile=s=>{s.uniforms.gateOpening=n,s.uniforms.gateFlow=i,s.uniforms.gateColor={value:new pe(e)},s.uniforms.gatePattern={value:t},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec2 gateUV;`).replace("#include <uv_vertex>",`#include <uv_vertex>
gateUV = uv;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
diffuseColor.rgb += (gateColor*(seam*1.6+edge*.69) + vec3(1.,.79,.52)*seam*.38) * windowMask * gateOpening;`)},r.customProgramCacheKey=()=>"animyth-solid-card-threshold",{opening:n,flow:i}}function Ax(r){let e=new Ge;mt.add(e);let t=Le(e,px,wx,0,1.076,.023),n=Le(e,Dm,Sx,0,1.072,-.02),i=new ct({map:rg(r),toneMapped:!1,transparent:!0}),s=wt[r]?Tx(i,Wt(r),wt[r].pattern):null,a=Le(e,i,bx,0,1.075,.061,!1);a.receiveShadow=!1;let o=Le(e,Dm,fx,0,.033,.02),l=mn(li,Wt(r),1.82,.14);return l.position.set(0,1.08,.111),l.scale.y=2.34,e.add(l),{group:e,front:a,glowFace:l,rear:n,trim:t,base:o,gate:s}}function sg(r,e){let t=e+"-"+r;if(!xd.has(t)){let n=Ol(r);mt.add(n.root),xd.set(t,n)}return xd.get(t)}function Zs(r,e,t){let n=zl(r,e,t);return n.y=vn.heightAt(n.x,n.z)+.018,n}function ag(r,e){let t=Zs(0,r,e);return e===0&&(t.x+=[-.02,.23,-.26][r],t.z-=[.79,.52,.79][r],t.y=vn.heightAt(t.x,t.z)+.018),t.add(ue(0,.064,0))}function Ex(r,e){let t=Ax(r),n=oi(r)?sg(r,e):null,i=new Be(new St(1.66,1.38),dx.clone());return i.rotation.x=-Math.PI/2,mt.add(i),{id:r,side:e,card:t,rig:n,contact:i,wanted:ue(0,0,0),home:ue(0,0,0),current:ue(0,0,0),unit:null,motion:null,hit:null}}function Fm(r){r.card.group.removeFromParent(),r.card.front.material.dispose(),r.card.glowFace.material.dispose(),r.contact.removeFromParent(),r.contact.geometry.dispose(),r.contact.material.dispose(),r.rig&&(r.rig.root.visible=!1),r.rig?.threshold&&(r.rig.threshold.constant=1e3)}function Xt(r){Vl.push({start:We,...r})}function qe(r,e,t=1.4,n=.75){let i={hue:{value:new pe(e)},opacity:{value:.67},age:{value:0}},s=new je({uniforms:i,transparent:!0,depthWrite:!1,blending:Jt,side:nn,vertexShader:`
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
    `}),a=Le(mt,s,xx,r.x,Math.max(.055,r.y+.041),r.z,!1);a.receiveShadow=!1,a.rotation.x=-Math.PI/2,Xt({duration:n,render(o){a.scale.setScalar(.095+(1-(1-o)**2.4)*t),i.opacity.value=.89*(1-o)**1.2,i.age.value=o},clear(){a.removeFromParent(),s.dispose()}})}function Ci(r){if(be.matches)return;let e=vx.clone();e.transparent=!0;let t=Array.from({length:9},(n,i)=>{let s=i*2.39,a=.68+Math.random()*.83,o=Le(mt,e,gx,r.x,.08,r.z,!1);return o.scale.setScalar(.38+Math.random()*.62),{object:o,x:Math.cos(s)*a,z:Math.sin(s)*a,apex:.24+Math.random()*.53}});Xt({duration:.76,render(n){for(let{object:i,x:s,z:a,apex:o}of t)i.position.set(r.x+s*n,.075+Math.max(0,4*n*(.86-n)*o),r.z+a*n),i.rotation.set(n*8+s,n*5+a,n*9);e.opacity=Math.min(1,(1-n)*4)},clear(){for(let{object:n}of t)n.removeFromParent();e.dispose()}})}function Hr(r,e,t,n){let i=mn(li,e,t,.83);i.position.copy(r),mt.add(i);let s=new Kt(e,12,4.2,1.7);s.position.copy(r),mt.add(s),Xt({duration:n,render(a){i.scale.setScalar(t*(.36+.64*a)),i.material.opacity=.74*(1-a)**2,s.intensity=14*(1-a)**2},clear(){i.removeFromParent(),s.removeFromParent(),i.material.dispose()}})}function kt(r,e,t,n,i){if(be.matches)return;let s=Array.from({length:t},()=>ue((Math.random()-.5)*n*1.65,.27+Math.random()*n,(Math.random()-.5)*n*1.48)),a=new it(new Float32Array(t*3),3),o=new Fe().setAttribute("position",a),l=Jm.clone();l.color.set(e);let c=new Bn(o,l);c.frustumCulled=!1,mt.add(c),Xt({duration:i,render(h){s.forEach((u,d)=>a.setXYZ(d,r.x+u.x*h,Math.max(.06,r.y+u.y*h-1.6*h*h),r.z+u.z*h)),a.needsUpdate=!0,l.opacity=.94*(1-h)**.8},clear(){c.removeFromParent(),o.dispose(),l.dispose()}})}var Ql=new Sn;Ql.moveTo(-.056,0);Ql.quadraticCurveTo(-.03,.04,.066,.015);Ql.quadraticCurveTo(.019,-.044,-.056,0);var Cx=new Cr(Ql,5),Rx=new ct({color:16777215,side:nn});function Wn(r,e,t=!1){if(be.matches)return;let n=18,i=new On(Cx,Rx,n),s=(t?[16770723,15244097,15318873,16767865]:[10602845,12627274,5733689,12046716]).map(l=>new pe(l)),a=Array.from({length:n},(l,c)=>(i.setColorAt(c,s[c%s.length]),pt.randFloat(.38,1.1))),o=new tt;i.frustumCulled=!1,mt.add(i),Xt({duration:.83,render(l){for(let c=0;c<n;c++){let h=c*2.39996+l*1.6,u=(1-Math.pow(1-l,2))*a[c]*e;o.position.copy(r).add(ue(Math.cos(h)*u,Math.sin(l*Math.PI)*a[c]*.52-l*.43,Math.sin(h)*u)),o.rotation.set(h+l*4,c+l*8,h-l*3),o.scale.setScalar((.8+a[c]*.53)*(1-ut((l-.64)/.36))),o.updateMatrix(),i.setMatrixAt(c,o.matrix)}i.instanceMatrix.needsUpdate=!0},clear(){i.removeFromParent(),i.dispose()}})}function gn(r,e,t,n,i,s,a=0){if(be.matches)return;let o=r.clone().lerp(e,.49).add(ue(a,n,0)),l=new Xi(r,o,e),c=new je({uniforms:{ink:{value:new pe(t)},travel:{value:0}},transparent:!0,depthWrite:!1,blending:Jt,toneMapped:!1,vertexShader:`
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
    `}),h=new Be(new dn(l,24,i,7,!1),c);mt.add(h),Xt({duration:s,render(u){c.uniforms.travel.value=u},clear(){h.removeFromParent(),h.geometry.dispose(),c.dispose()}})}function Px(r,e,t,n){let{motion:i,accent:s,echo:a}=wt[r.id],o=c=>e.clone().addScaledVector(t,c),l=c=>e.clone().addScaledVector(n,c);switch(i){case"hop":kt(e,s,37,1.13,.61),gn(o(-.35),l(.77),a,.65,.025,.62);break;case"swim":gn(o(-.66),l(1.06),s,.16,.054,.77,-.32),gn(o(.72),l(.84),a,-.2,.039,.86,.27);break;case"unfurl":gn(o(-.58),o(.59),a,.75,.052,.74,.36),kt(e,s,18,.64,.9);break;case"roll":gn(o(-.61),o(.66),s,-.56,.079,.81,.21),qe(r.home,a,1.17,.73);break;case"glide":gn(o(-.86),l(.88),s,.49,.032,.87),gn(o(.84),l(.88),a,.49,.032,.86),kt(e,s,42,1.03,.82);break;case"root":gn(r.home.clone(),e,a,.32,.034,.79,-.56),gn(l(.37).setY(r.home.y+.045),e,s,.19,.027,.91,.41),Wn(e,.72);break;case"veil":gn(o(-.82),o(.75),a,.28,.039,.82,.39),gn(l(.53),o(-.57),s,-.34,.027,.71,-.25);break;case"stomp":gn(o(-.98),o(.91),s,.92,.075,.68),kt(e,a,48,1.53,.81),Ci(r.home);break}}function ea(r,e,t){if(be.matches)return;let n=new Xi(r,r.clone().lerp(e,.5).add(ue(0,.6,0)),e),i=new Fe().setFromPoints(n.getPoints(25)),s=new Hi({color:t,transparent:!0,opacity:1,depthWrite:!1,blending:Jt}),a=new Wi(i,s),o=mn(li,t,.45,.91);mt.add(a,o),Xt({duration:.54,render(l){let c=zt(l*1.7),h=Math.max(1,Math.floor(c*25));i.setDrawRange(Math.max(0,h-7),Math.min(7,h)+1),n.getPoint(c,o.position),s.opacity=Math.min(1,(1-l)*2.1),o.material.opacity=s.opacity},clear(){a.removeFromParent(),o.removeFromParent(),i.dispose(),s.dispose(),o.material.dispose()}})}function Ld(r,e,t=.82){if(be.matches)return;let n=new Ge,i=new ht({color:4543325,emissive:5403276,emissiveIntensity:.12,transparent:!0,depthWrite:!1,roughness:.72});n.position.copy(r).add(ue(0,0,e?.51:-.51)),mt.add(n);for(let s=-2;s<=2;s++){let a=Le(n,i,mx,s*.34,0,Math.abs(s)*.068,!1);a.rotation.y=s*.22,a.scale.set(1,.62+Math.cos(s*.81)*.3,.85+(s+2)*.057)}Xt({duration:t,render(s){n.scale.y=Math.max(.02,ut(s*3.8)),i.opacity=.91*Math.min(1,(1-s)*2.15)},clear(){n.removeFromParent(),i.dispose()}})}function Ft(r,e){window.Animyth.soundscape?.duelCue?.(r,e)}var zm=(()=>{let r=document.createElement("canvas");r.width=r.height=128;let e=r.getContext("2d");e.translate(64,64);for(let n=0;n<10;n++){let i=n%2===0,s=i?62:36,a=i?5.5:4;e.rotate(Math.PI/5+n%3*.07);let o=e.createLinearGradient(0,0,s,0);o.addColorStop(0,"#fff"),o.addColorStop(.35,"#ffffffb0"),o.addColorStop(1,"#fff0"),e.fillStyle=o,e.beginPath(),e.moveTo(0,-a),e.lineTo(s,0),e.lineTo(0,a),e.closePath(),e.fill()}let t=e.createRadialGradient(0,0,0,0,0,26);return t.addColorStop(0,"#fff"),t.addColorStop(.5,"#ffffffd0"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.beginPath(),e.arc(0,0,26,0,Math.PI*2),e.fill(),new Fn(r)})();function Vr(r,e,t,n){let i=mn(zm,e,t,1),s=mn(zm,16777215,t*.5,1);i.material.rotation=Math.random()*Math.PI,s.material.rotation=i.material.rotation+.4;for(let a of[i,s])a.position.copy(r),a.renderOrder=6,mt.add(a);Xt({duration:n,render(a){let o=1-(1-a)**4;i.scale.setScalar(t*(.22+.78*o)),s.scale.setScalar(t*.5*(.3+.7*o)*(1-a*.5)),i.material.opacity=(1-a)**1.6,s.material.opacity=(1-a)**3},clear(){for(let a of[i,s])a.removeFromParent(),a.material.dispose()}})}function ar(r,e,t,n,i,s=.35){if(be.matches)return;t=Gn(t);let a=Array.from({length:t},()=>{let u=Math.random()*Math.PI*2,d=(Math.random()-.5+s)*1.3;return ue(Math.cos(u)*Math.cos(d),Math.sin(d),Math.sin(u)*Math.cos(d)).multiplyScalar(n*(.55+Math.random()*.6))}),o=new it(new Float32Array(t*6),3),l=new Fe().setAttribute("position",o),c=new Hi({color:e,transparent:!0,depthWrite:!1,blending:Jt,toneMapped:!1}),h=new Is(l,c);h.frustumCulled=!1,mt.add(h),Xt({duration:i,render(u){let d=1-(1-u)**3,p=1-(1-Math.max(0,u-.22))**3;a.forEach((f,x)=>{o.setXYZ(x*2,r.x+f.x*p,r.y+f.y*p,r.z+f.z*p),o.setXYZ(x*2+1,r.x+f.x*d,r.y+f.y*d,r.z+f.z*d)}),o.needsUpdate=!0,c.opacity=(1-u)**1.3},clear(){h.removeFromParent(),l.dispose(),c.dispose()}})}function ai(r,e,t,n,{spread:i=.6,rise:s=1,gravity:a=3,size:o=.1}={}){if(be.matches)return;t=Gn(t);let l=Array.from({length:t},()=>ue((Math.random()-.5)*i*2,s*(.4+Math.random()*.6),(Math.random()-.5)*i*2)),c=l.map(()=>Math.random()*6.28),h=new it(new Float32Array(t*3),3),u=new Fe().setAttribute("position",h),d=Jm.clone();d.color.set(e),d.size=o;let p=new Bn(u,d);p.frustumCulled=!1,mt.add(p),Xt({duration:n,render(f){let x=f*n;l.forEach((m,g)=>h.setXYZ(g,r.x+m.x*x+Math.sin(c[g]+x*5)*.03,Math.max(.06,r.y+m.y*x-.5*a*x*x),r.z+m.z*x+Math.cos(c[g]+x*4)*.03)),h.needsUpdate=!0,d.opacity=Math.min(1,f*12)*(1-f)**1.1},clear(){p.removeFromParent(),u.dispose(),d.dispose()}})}function Hl(r,e,t,n,i=.7){if(be.matches||Js)return;let s=Array.from({length:t},(a,o)=>{let l=mn(li,e,.5,0),c=o/t*Math.PI*2+Math.random();return mt.add(l),{sprite:l,drift:ue(Math.cos(c)*i,.35+Math.random()*.5,Math.sin(c)*i),size:.45+Math.random()*.4}});Xt({duration:n,render(a){let o=1-(1-a)**2;for(let{sprite:l,drift:c,size:h}of s)l.position.copy(r).addScaledVector(c,o),l.scale.setScalar(h*(.5+o)),l.material.opacity=.5*Math.sin(Math.min(1,a*5)*Math.PI/2)*(1-a)},clear(){for(let{sprite:a}of s)a.removeFromParent(),a.material.dispose()}})}function Gr(r,e,t){if(be.matches)return;let n=mn(li,e,1,0),i=mn(li,16777215,1,0);for(let s of[n,i])mt.add(s);Xt({duration:t,render(s){let a=1-(1-Math.min(1,s*3.2))**3,o=(1-s)**1.4;n.scale.set(1.1-.5*s,5.6*a,1),i.scale.set(.34-.2*s,5.2*a,1),n.position.copy(r).add(ue(0,2.5*a,0)),i.position.copy(n.position),n.material.opacity=.62*o,i.material.opacity=.8*o},clear(){for(let s of[n,i])s.removeFromParent(),s.material.dispose()}})}var km=new St(1,1);function og(r,e,t){let n=new Be(km,new ct({map:Km,transparent:!0,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-2})),i=new Be(km,new ct({map:li,color:e,transparent:!0,depthWrite:!1,opacity:0,blending:Jt,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3}));for(let s of[n,i])s.rotation.x=-Math.PI/2,s.rotation.z=Math.random()*6.28,s.position.set(r.x,vn.heightAt(r.x,r.z)+.03,r.z),mt.add(s);n.scale.setScalar(t*1.5),i.scale.setScalar(t*1.1),Xt({duration:7,render(s){n.material.opacity=.62*Math.min(1,s*40)*(1-ut((s-.6)/.4)),i.material.opacity=.5*(1-zt(s/.3))**2},clear(){for(let s of[n,i])s.removeFromParent(),s.material.dispose()}})}function Ud(r,e,t,n,i){switch(r){case"ember":ai(e,16757575,18+Math.round(n*16),1.5,{spread:.5,rise:1.1,gravity:-.9,size:.085}),ai(e,16734751,10,1,{spread:.9,rise:1.6,gravity:2.4,size:.12});break;case"tide":ai(e,12578815,22+Math.round(n*14),.8,{spread:1.1,rise:2.3,gravity:7.5,size:.09}),qe(t,13169919,1.5+n*.6,.7),Hl(e,9428223,3,.6,.5);break;case"grove":Wn(e,.8+n*.5),ai(e,14284186,10,1.2,{spread:.6,rise:.9,gravity:.6,size:.07});break;case"bastion":Ci(t),Hl(e.clone().setY(t.y+.25),10335432,4,.75,.9);break;case"lumen":ar(e,16773826,9,2+n,.42,.5),Gr(t,i,.45);break;case"veil":Hl(e,8015830,6,1,.85),ai(e,14137599,12,1.1,{spread:.7,rise:.5,gravity:-.4,size:.075});break}}function Ix(r,e,t,n){let i=Wt(r.id),s=zt((t+(n?2:0))/5),a=Ze(e).lerp(Ze(r),.3);Vr(a,i,1+s*1.1,.2+s*.08),Hr(a,i,1+s*.5,.3),ar(a,i,10+Math.round(s*10),1.1+s*.9,.3),kt(a,i,14+Math.round(s*14),1.06,.61),qe(e.home,i,.84+s*.6,.55),s>.5&&qe(e.home,16777215,1.3+s*.5,.38),Ud(Xn[r.id].faction,a,e.home,s,i),og(e.home,i,.7+s*.5)}function lg(r,e){let t=Qe.querySelector('[data-pawn="'+e+"-"+r.ids[e]+'"]');if(!t)return;let n=t.querySelector("[data-hp]");n&&(n.textContent=n.dataset.hp);let i=t.querySelector(".damage-flag");i&&(i.hidden=!1),t.classList.toggle("unit-hit",r.damage[e]>0),t.classList.toggle("unit-lost",r.fallen[e])}function Bt(r,e,t,n){!t||r.events.has(e)||(r.events.add(e),n())}function Wl(r,e,t=0,n=null,i=null){r.motion={type:e,start:We+t,events:new Set,target:n,hit:i}}function Ze(r){return r.current.clone().add(ue(0,.67,0))}function Lx(r,e,t){let n=r.side===0?1:-1,i=r.home.clone().add(ue(-.53,0,n*.94));i.y=vn.heightAt(i.x,i.z)+.025;let s=ut((t-.16)/.65),a=i.clone().lerp(r.home,s);if(a.x+=Math.sin(s*Math.PI)*.23,a.z+=(1-s)*.14,a.y=vn.heightAt(a.x,a.z)+.023,r.card.group.position.copy(i),r.card.group.rotation.y=Vn*.72+.18,r.card.group.scale.setScalar(1.1-.25*s),r.card.glowFace.material.opacity=.24+.48*Math.sin(Math.PI*t),r.card.front.material.color.setScalar(1-s*.4),r.card.group.visible=t<.935,t>.16){let o=.35+.65*ut((t-.16)/.55),c=be.matches?0:Math.max(0,Math.sin(s*Math.PI*4))*.105;sr(r,a,"enter",zt((t-.16)/.76),o,.72+n*.2,c+(1-o)*.24)}Bt(e,"portal",t>.11,()=>{Hr(i.clone().add(ue(0,.84,.18)),Wt(r.id),1.25,.47),Ft("portal",r.id)}),Bt(e,"steps",t>.52,()=>Ft("land",r.id)),Bt(e,"land",t>.79,()=>{qe(r.home,Wt(r.id),.95,.58),kt(r.home,Wt(r.id),19,.89,.64),Ft("land",r.id),ug(r)})}function cg(r,e){return(r===2?-.43:.56)+(e?-.19:.06)}function hg(r){let e=cg(r.lane,r.side),t=ue(Math.sin(e),0,Math.cos(e)),n=ue(t.z,0,-t.x),i=r.home.clone().addScaledVector(t,-.97).addScaledVector(n,r.side?.46:-.36);return i.y=vn.heightAt(i.x,i.z)+.037,{angle:e,forward:t,across:n,origin:i,profile:wt[r.id]}}function Ux(r,e,t){let{angle:n,forward:i,across:s,origin:a,profile:o}=e.entrance,{card:l,rig:c,home:h}=r,u=r.id==="skifer",d=r.id==="mossum",p=r.id==="tuffel"||u||o.motion==="stomp",f=o.motion;if(be.matches){l.group.visible=!1,sr(r,h,"idle",0);return}let x=ut(t/(u?.33:.3)),m=ut((t-o.crossing)/(u?.58:.54)),g=ut((t-.76)/.22),v=ut((t-.16)/.27)*(1-ut((t-.71)/.27));l.group.position.copy(h).lerp(a,x),l.group.rotation.set(-1.43*(1-x)+Math.sin(t*(d?13:19))*.025*(1-x),n+(d?-.35:.24)*g,(d?.085:-.04)*Math.sin(x*Math.PI)-.17*g),l.group.scale.setScalar(.85+.26*x-.91*g),l.group.visible=t<.975,l.base.visible=!1,l.gate.opening.value=v,l.gate.flow.value=We-e.start,l.glowFace.material.opacity=.08+v*.3;let _=a.clone().add(ue(0,.92,0)).addScaledVector(i,.14),y=Wt(r.id);if(t>=o.crossing){let M=a.clone().addScaledVector(i,-o.reach).lerp(h,m),b=Math.sin(m*Math.PI);M.addScaledVector(s,b*o.sway),f==="swim"&&M.addScaledVector(s,Math.sin(m*Math.PI*2)*b*.31),f==="veil"&&M.addScaledVector(s,-Math.sin(m*Math.PI*2)*b*.32),M.y=vn.heightAt(M.x,M.z)+.023;let C=a.clone().addScaledVector(i,.105-2*ut((t-.59)/.22));c.threshold.setFromNormalAndCoplanarPoint(i,C);let P=ut((t-.7)/.27),I=Nd(r),O=n+Math.atan2(Math.sin(I-n),Math.cos(I-n))*P,V=Math.max(0,Math.sin(m*Math.PI*(o.beats??(p?2:3))))*o.stride,B=f?b*o.bank:0,H=f==="roll"?b*.65:f==="glide"?-b*.29:b*.11*+!!f;sr(r,M,"enter",zt((t-o.crossing)/.63),1,O,V+b*(o.trail??0),H,B)}Bt(e,"inscription",t>.11,()=>{qe(h,y,.76,.55),Ft(u||d||f?"entrance-charge":"charge",r.id)}),Bt(e,"split",t>.32,()=>{Hr(_,y,u?.86:.98,.44),f?Px(r,_,s,i):d?Wn(_,1.12):kt(_,y,p?23:36,.91,.72),Ft(u||d||f?"entrance-open":"portal",r.id)}),Bt(e,"first-foot",t>(u?.66:.6),()=>{let M=r.current.clone().addScaledVector(i,.46);M.y=vn.heightAt(M.x,M.z)+.028,qe(M,y,p?.9:.63,.48),u||f==="stomp"?Ci(M):d||f==="root"||f==="glide"?Wn(M,.68,f==="glide"):kt(M,y,p?11:17,.73,.59),(f==="hop"||f==="swim")&&qe(M,o.echo,.59,.55),Ft(u||d||f?"entrance-step":"land",r.id)}),Bt(e,"settled",t>.84,()=>{qe(h,y,p?1.15:.88,.58),d||f==="root"?Wn(h.clone().add(ue(0,.35,0)),1.02):p?Ci(h):kt(h,o.accent??y,25,f==="unfurl"||f==="veil"?.74:1.15,.7),Ft(u||d||f?"entrance-settle":"land",r.id),ug(r)}),t>=1&&(c.threshold.constant=1e3)}function Nd(r){if(r.row===0){let t=eo(1-r.side,r.lane);if(t){let n=Id()?.hit.lane===r.lane;if(!n&&r.side===0&&r.id!=="mossum")return r.lane===2?-.91:1.04;if(n||r.side===0)return Math.atan2(t.home.x-r.home.x,t.home.z-r.home.z)}}let e=r.lane===0?.5:r.lane===2?-.51:.36;return r.side===0?e:-e}var Nx=new pe(16777215);function Dx(r,e){if(r.skin||(r.skin=[],r.root.traverse(t=>{for(let n of[].concat(t.material??[]))n.emissive&&!r.skin.some(i=>i.material===n)&&r.skin.push({material:n,color:n.emissive.clone(),strength:n.emissiveIntensity})})),!(!e&&!r.glaring)){r.glaring=e>0;for(let{material:t,color:n,strength:i}of r.skin)t.emissive.copy(n).lerp(Nx,e),t.emissiveIntensity=i+e*1.5}}function sr(r,e,t,n,i=1,s=Nd(r),a=0,o=0,l=0){let c=r.rig;if(!c)return;c.root.visible=!0,c.root.position.copy(e).add(ue(0,a,0));let[h,u,d]=r.stretch??[1,1,1],p=0;if(t==="idle"&&!be.matches){let _=We*2.3+r.home.x*3.1+r.side*1.7,y=Math.sin(_),M=Math.sin(_*.41);u*=1+.014*y,h*=1-.007*y,d*=1-.007*y,l+=M*.018,r.row===0&&eo(1-r.side,r.lane)&&(o+=.045+.012*y)}if(r.hit&&!be.matches){let _=(We-r.hit.start)/.5;if(_>=0&&_<1){let y=Math.exp(-6*_)*Math.cos(17*_);if(d*=1-.2*y,u*=1+.11*y,h*=1+.07*y,p=1-zt(_/.17),r.hit.from){let M=e.clone().sub(r.hit.from).setY(0).normalize();c.root.position.addScaledVector(M,.2*Math.exp(-7*_)*Math.sin(Math.min(1,_*9)*Math.PI/2))}if(an()<$a){let M=an();c.root.position.x+=Math.sin(M*211)*.022,c.root.position.z+=Math.cos(M*173)*.018}}}Dx(c,p),c.root.scale.set(h,u,d).multiplyScalar(c.scale*.82*i);let f=r.heading??s,x=Math.atan2(Math.sin(s-f),Math.cos(s-f));r.heading=f+x*(be.matches?1:.22),c.root.rotation.set(o,r.heading+(r.spin??0),l,"YXZ"),r.current.copy(e).add(ue(0,a,0));let m=t==="attack"&&r.hit&&!be.matches?Math.sin(zt((We-r.hit.start)/.27)*Math.PI):0,g=0,v=0;if(t==="idle"&&!be.matches){let _=eo(1-r.side,r.lane)??Qs()?.find(M=>M.side!==r.side);if(_&&_!==r){let M=Math.atan2(_.current.x-e.x,_.current.z-e.z);g=pt.clamp(Math.atan2(Math.sin(M-r.heading),Math.cos(M-r.heading)),-.55,.55)}let y=Math.sin(We*.37+r.home.x*5.3+r.side*2.1);v=y>.93?(y-.93)*2.4:0}r.look=(r.look??0)+(g-(r.look??0))*.08,c.pose({t:be.matches?0:We-Jl,action:t,progress:n,recoil:m,charged:r.unit.awake,facing:r.side?-1:1,look:r.look,tilt:v}),r.contact.position.copy(e).add(ue(0,.016,0)),r.contact.scale.setScalar(i),r.contact.material.opacity=.75*(1-Math.min(.6,a*1.58)),r.contact.visible=!0}function Ox(r,e){let{motion:t,accent:n,echo:i}=wt[r.id],s=Ze(r),a=Ze(e),o=(l,c,h,u,d,p=0,f=n)=>gn(l,c,f,h,u,d,p);switch(t){case"hop":o(s,a,.23,.041,.44,.17),o(s,a,.46,.026,.55,-.24,i),kt(s,i,26,.76,.47);break;case"swim":o(s,a,-.64,.073,.58,-.34),o(s,a,-.27,.028,.65,.36,i);break;case"unfurl":o(s,a,1.03,.064,.66,.54),kt(a,i,29,.92,.72);break;case"roll":o(s,a,-.48,.093,.65),qe(r.current,i,1.27,.6),qe(e.current,n,1.49,.72);break;case"glide":o(s,a,1.15,.048,.58,-.32),o(s,a,.78,.027,.69,.32,i),Wn(a,.79,!0);break;case"root":o(r.current.clone(),a,-.33,.047,.69,.51),o(r.current.clone(),a,-.22,.037,.77,-.49,i),Wn(a,1.09);break;case"veil":o(s,a,.62,.05,.6,-.72),o(s,a,.12,.038,.66,.72,i),Hr(s,i,.65,.3);break;case"stomp":o(s,a,.58,.087,.59),qe(r.current,i,1.84,.77),Ci(r.current),kt(s,n,43,1.42,.71),si(.55);break}Ft("strike-accent",r.id)}var Vm={core:{pull:.17},jab:{pull:.09},dash:{pull:.14,side:.36},ram:{pull:.3,pitch:.34},sweep:{pull:.15,side:-.3,spin:!0},roll:{pull:.2,tumble:!0},dive:{pull:.12,lift:2.3,pitch:.7},slam:{pull:.22,lift:2.7,pitch:.38}},Sd={kazrith(r,e,t){Gr(e.home,16742954,1),ar(Ze(e),16757575,Gn(30),2.6,.6,.6),og(e.home,t,1.6),ai(Ze(e),16765562,Gn(40),1.2,{rise:1.7,spread:.8})},cindervale(r,e,t){Wn(Ze(e),1.8,!0),ai(Ze(e),16769162,Gn(34),1.4,{rise:1.2,gravity:1.4,spread:.9}),qe(e.home,10216314,2,.7),ea(Ze(r),Ze(e),16769162)},aegisaur(r,e,t){Ld(e.home,r.side),Ci(e.home),qe(e.home,t,2.2,.7),qe(e.home,16777215,1.5,.5),si(.4)},prismane(r,e){let t=Ze(e);for(let[n,i]of[16739179,16765286,8054146,7329535,12165375].entries())ea(t.clone().add(ue((n-2)*.5,2.4,-.3)),t,i);Hr(t,16777215,2.2,.5),ar(t,16774084,Gn(28),2.4,.5,.2)},lunessa(r,e){let t=Ze(e);Hl(t,12165375,Gn(26),1.2,1.5),Vr(t,15129855,2,.55),qe(e.home,7032790,2.2,.8),Gr(e.home,12165375,.9)},bulo(r,e){for(let t of[1.4,2.1,2.9])qe(e.home,7329535,t,.5+t*.12);ai(Ze(e),13234687,Gn(44),1.1,{rise:2.2,gravity:5,spread:1,size:.08}),Vr(Ze(e),10479359,1.9,.45)}};function ug(r){let e=Xn[r.id].rarity,t=Wt(r.id);e==="legendary"?(be.matches||(Qe.dataset.awakening="",rr=an()+1.1),Yl(.3,.35),si(.5,.6),Gr(r.home,t,1.2),Vr(Ze(r),t,2.3,.5),ar(Ze(r),t,Gn(24),2.2,.55),qe(r.home,16777215,2.2,.55),Ud(Xn[r.id].faction,Ze(r),r.home,1,t)):e==="epic"?(si(.25,.3),Gr(r.home,t,.9),qe(r.home,t,1.7,.6),ar(Ze(r),t,Gn(12),1.5,.45)):e==="rare"&&qe(r.home,t,1.35,.55)}function Bx(r,e,t){let n=e.target,i=r.id,s=Wt(i),a=O=>wt[O]?.motion&&!wt[O].auto,o=a(i)||a(n.id),l=r.home.distanceTo(n.home),c=o?.19:0,h=e.close?.5+(((Lt[i]?.reach??.18)-.5)*2.67-c)/l:i==="ombi"?.4:i==="tuffel"?.11:(Lt[i]?.reach??.24)*.81,u=Vm[Lt[i]?.profile]??Vm.core,d=ut(t/.3),p=zt((t-.46)/.13),f=p*p*(3-2*p)*p,x=Math.sin(zt((t-.59)/.09)*Math.PI),m=ut((t-.68)/.3),g=(f*(1+.06*x)-u.pull*d*(1-f))*(1-m),v=be.matches?0:h*g,_=Math.sin(p*Math.PI);r.stretch=be.matches?null:[1+.07*d*(1-p)-.09*_+.05*x,1-.12*d*(1-p)-.07*_+.07*x,1+.05*d*(1-p)+.24*_-.15*x];let y=r.home.clone().lerp(n.home,v);y.y=vn.heightAt(y.x,y.z)+.023;let M=Math.atan2(n.home.x-r.home.x,n.home.z-r.home.z);if(i==="ombi"&&!be.matches&&(y.x+=Math.cos(M)*g*.27,y.z-=Math.sin(M)*g*.27),u.side&&!be.matches){let O=Math.sin(zt((t-.4)/.22)*Math.PI)*u.side*(r.side?-1:1);y.x+=Math.cos(M)*O,y.z-=Math.sin(M)*O}let b=Nd(r),C=ut(t/.3)*(1-ut((t-.67)/.33)),P=Math.atan2(Math.sin(M-b),Math.cos(M-b)),I=b+P*C;if(r.rig){let O=be.matches?0:Math.sin(zt((t-.43)/.24)*Math.PI)*Math.max(Lt[i].leap,u.lift?.16:0)*(u.lift??1),V=ut(p);r.spin=be.matches||!u.spin?0:Math.PI*2*V*(r.side?-1:1);let B=be.matches?0:(u.pitch??0)*_-.1*d*(1-p)+(u.tumble?Math.PI*2*V:0);sr(r,y,"attack",t,1,I,O,B)}else r.card.group.position.copy(y),r.card.group.rotation.x=.03+g*.46*(r.side?1:-1);Bt(e,"swing",t>=.24,()=>{r.rig&&Ft("swing",i),i!=="tuffel"&&i!=="skifer"&&!e.close&&ea(Ze(r),Ze(n),s)}),Bt(e,"slam",t>=.56&&i==="tuffel",()=>{qe(y,s,1.77,.63),qe(y,12642047,2.12,.7),kt(y,s,31,1.52,.72),Ci(y),si(.55),Ft("slam",i)}),Bt(e,"shale",t>=.53&&i==="skifer",()=>{qe(y,s,1.22,.45),Ci(y),Ft("slam",i)}),Bt(e,"branches",t>=.42&&i==="mossum",()=>{let O=y.clone().lerp(n.current,.45).add(ue(0,.64,0));Wn(O,1.04)}),Bt(e,"signature",t>=.49&&!!Lt[i]?.profile,()=>{if(wt[i]?.motion&&!wt[i].auto){Ox(r,n);return}let O=Lt[i].profile,V=Ze(r);O==="roll"||O==="slam"?(qe(y,s,O==="slam"?1.73:1.32,.68),kt(V,s,29,1.31,.66),Ft("slam",i)):i==="agerly"?Wn(V,1.04):ea(V,Ze(n),s)}),Bt(e,"grand",t>=.3&&!!Sd[i]&&r.rig,()=>{be.matches||(Qe.dataset.awakening="",rr=an()+1.15),Yl(.34,.4),Gr(r.home,s,.9),qe(r.home,s,1.5,.6)}),Bt(e,"contact",t>=.59,()=>{n.hit={start:We,fallen:e.hit.fallen[n.side],from:r.home.clone()},Sd[i]&&r.rig&&(Sd[i](r,n,s),si(.45,.5)),e.finale&&(be.matches||(Qe.dataset.awakening="",rr=an()+1.3),Yl(.85,.16),si(.9,1),Vr(Ze(n),16777215,2.2,.45),ar(Ze(n),s,Gn(26),2.4,.55),qe(n.home,16777215,2.6,.6));let O=e.hit.damage[n.side];cx(n.hit.fallen?.13:O>=3?.09:.06),si(n.hit.fallen?.8:.22+O*.13,n.hit.fallen?.9:.25+O*.12),Ix(r,n,O,n.hit.fallen),window.Animyth.soundscape?.impactLayer?.(zt((O+(n.hit.fallen?2:0))/5)),u.lift>2.5&&(si(.35),Ci(n.home)),r.rig&&Ft("impact",i),n.rig&&n.hit.fallen&&Ft("fall",n.id),lg(e.hit,n.side)})}function Fx(r,e,t){let n=Wt(r.id);if(r.rig?sr(r,r.home,"wake",t):r.card.glowFace.material.opacity=.1+Math.sin(Math.PI*t)*.52,Bt(e,"charge",t>.11,()=>{qe(r.home,n,1.17,.73),r.rig&&Ft("charge",r.id)}),Bt(e,"dim",t>.05,()=>{be.matches||(Qe.dataset.awakening="",rr=an()+1.25)}),!be.matches&&t>.11&&t<.53){let i=ut((t-.11)/.42);r.stretch=[1+.05*i,1-.07*i,1+.05*i],sr(r,r.home.clone().add(ue(Math.sin(We*83)*.012*i,0,0)),"wake",t)}else if(!be.matches&&t>=.53){let i=Math.exp(-7*(t-.53))*Math.cos(28*(t-.53));r.stretch=[1-.1*i,1+.22*i,1-.1*i],sr(r,r.home,"wake",t)}Bt(e,"awake",t>.53,()=>{let i=Ze(r);Yl(.42,.22),si(.7,1),Vr(i,n,2.6,.5),Gr(r.home,n,1.1),ar(i,n,22,2.2,.5),Ud(Xn[r.id].faction,i,r.home,1,n),qe(r.home,16777215,2.3,.5),qe(r.home,n,1.65,.69),Hr(i,n,1.75,.65),kt(i,n,37,1.36,.74),r.id==="tuffel"&&Ld(r.home,r.side),r.id==="mossum"&&Wn(Ze(r),1.42),r.rig&&Ft("awake",r.id);for(let s of e.neighbours??[])ea(Ze(r),Ze(s),n)})}function zx(r){r.home.lerp(r.wanted,be.matches?1:.22),r.current.copy(r.home),r.stretch=null,r.spin=0;let{card:e,contact:t,rig:n,motion:i,unit:s}=r;if(e.group.position.copy(r.home),e.group.scale.setScalar(n?1:.7),e.group.rotation.set(.025,r.side===0?.1:-.095,0),e.glowFace.material.opacity=s.awake?.22:.057,e.front.material.color.setScalar(1),e.group.visible=!n,n?.threshold&&!i?.entrance&&(n.threshold.constant=1e3),n&&i?.type==="enter")e.group.visible=We>=i.start,n.root.visible=!1,t.visible=!1;else if(n){let c=r.hit?zt((We-r.hit.start)/.48):0,h=r.hit?.fallen?ut((We-r.hit.start)/.47):0,u=r.hit?.fallen?"fall":c>0&&c<1?"hit":"idle",d=u==="fall"&&!be.matches?ut((h-.45)/.55):0;if(d>0&&!r.hit.released){r.hit.released=!0;let p=Wt(r.id),f=Ze(r);Vr(f,p,1.5,.42),ai(f,p,34,1.25,{spread:.55,rise:1.5,gravity:-.5}),ai(f,16777215,12,.9,{spread:.3,rise:2.1,gravity:-.8,size:.07})}sr(r,r.home,u,u==="fall"?h:c,1-d,void 0,d*.5)}else t.position.copy(r.home).add(ue(0,.013,0)),t.scale.setScalar(.77),t.visible=!0;if(!i||We<i.start)return;let a=We-i.start,o=i.type==="enter"?i.entrance?i.entrance.profile.seconds:1.63:i.type==="attack"?n?i.close?1.5:1.14:.73:n?1.28:.7,l=be.matches?1:zt(a/o);i.entrance?Ux(r,i,l):i.type==="enter"&&Lx(r,i,l),i.type==="attack"&&Bx(r,i,l),i.type==="wake"&&Fx(r,i,l),l>=1&&(r.motion=null)}function kx(r,e){let t=null,n=null,i=[],s=[];if(kr(""),r.name==="reveal"){let o=Zm(r);for(let l of r.events.filter(c=>c.type==="play")){let c=Tt.get(l.side+"-"+l.id);if(c)if(c.rig){let h=o.find(u=>u.event===l);Wl(c,"enter",be.matches?0:h?.offset??l.side*.09),h&&(c.motion.entrance=hg(c),s.push({piece:c,entrance:c.motion.entrance,start:c.motion.start})),(!t||c.lane===$s)&&(t=c)}else qe(c.home,Wt(c.id),.68,.54),kt(Ze(c),Wt(c.id),12,.59,.55)}t&&kr(ir("stepsOut",{card:Xn[s[0]?.piece.id??t.id].name}));for(let l of r.events.filter(c=>c.type==="ability")){let c=Tt.get(l.side+"-"+l.id);if(c){if(l.id==="tuffel"){let h=c.motion?.entrance,u=h?c.motion.start-We+2.1:.89;Xt({duration:u,render(){},clear(){let d=h?c.home.clone().addScaledVector(h.across,1.04):c.home;Ld(d,c.side,.72),Ft("guard",c.id)}})}if(l.id==="bulo"&&qe(c.home,Wt(c.id),1.22,.72),l.id==="brontik"&&qe(c.home,Wt(c.id),1.25,.78),l.id==="rillik"||l.id==="cindervale"){let h=Tt.get(l.side+"-"+l.target);h&&Xt({duration:1.17,render(){},clear(){let u=Wt(c.id);ea(Ze(c),Ze(h),u),qe(h.home,u,1.16,.65)}})}}}}else if(r.name==="awaken"){for(let o of r.events.filter(l=>l.type==="wake")){let l=Tt.get(o.side+"-"+o.id);l&&(Wl(l,"wake",.025),l.motion.neighbours=r.events.filter(c=>c.id===o.id&&c.side===o.side&&c.target).map(c=>Tt.get(o.side+"-"+c.target)).filter(Boolean),l.rig&&(!t||l.lane===$s)&&(t=l))}t&&kr(Xn[t.id].name+" \xB7 "+wd(t.id,"wake"))}else if(r.name==="clash"){i=(be.matches?[]:ng(r)).map((l,c)=>({hit:l,start:We+c*jm,pieces:l.ids.map((h,u)=>Tt.get(u+"-"+h)).filter(Boolean)}));let o=i[0]?.hit??r.events.find(l=>l.ids.some(oi));o&&(n=o.lane,kr(o.ids.filter(oi).map(l=>wd(l,"strike")).join(" \xB7 ")));for(let l of r.events){let c=l.ids.map((h,u)=>Tt.get(u+"-"+h));for(let[h,u]of c.entries()){let d=c[1-h];if((be.matches||!l.damage[1-h])&&lg(l,1-h),!u||!d||!l.damage[1-h])continue;let p=i.find(x=>x.hit===l),f=be.matches?0:(p?p.start-We+.46:0)+(u.rig&&u.id==="ombi"?.04:0);Wl(u,"attack",f,d,l),u.motion.close=!!p,u.motion.finale=qm&&!!p&&p===i.at(-1)}}}else if(r.name==="score")for(let[o,l]of(e?.lanes??[]).entries()){let c=pd[o];l.winner&&qe(ue(c,vn.heightAt(c,0)+.04,0),Tm[l.winner===1?0:1],1.28,.63)}s=s.sort((o,l)=>o.start-l.start);let a=n===null?0:(zl(0,n,0).z+zl(1,n,0).z)*.5;i.length&&!be.matches?ig(i[0].hit):s.length||delete Qe.dataset.shot,sn=t||n!==null?{lane:t?.lane??n,depth:t?t.home.z+(r.name==="reveal"?t.side?-.31:.31:0):a,phase:r.name,duels:i,arrivals:s,began:We,until:We+tg(r)/1e3-.2}:null}function Vx(r){if(yd.has(r))return yd.get(r);let e=document.createElement("canvas");e.width=200,e.height=300;let t=e.getContext("2d"),n=jl[Xn[r].faction].color,i=t.createLinearGradient(0,0,180,270);i.addColorStop(0,"#705a3c"),i.addColorStop(.24,"#171b21"),i.addColorStop(.74,"#131822"),i.addColorStop(1,"#695137"),t.fillStyle=i,t.fillRect(0,0,200,300);for(let[a,o,l]of[[4,7,"#705130"],[10,3,"#f1bc72"],[20,2,n]])t.lineWidth=o,t.strokeStyle=l,t.beginPath(),t.roundRect(a,a,200-a*2,300-a*2,9),t.stroke();t.save(),t.translate(100,150);for(let a of[0,Math.PI/4])t.save(),t.rotate(a),t.strokeStyle=n,t.lineWidth=2,t.strokeRect(-33,-33,66,66),t.restore();t.strokeStyle="#ffdda3",t.lineWidth=4,t.beginPath(),t.moveTo(0,-29),t.quadraticCurveTo(22,-6,0,26),t.quadraticCurveTo(-30,9,0,-29),t.moveTo(0,-10),t.quadraticCurveTo(10,4,0,21),t.quadraticCurveTo(-12,10,0,-10),t.stroke(),t.restore();let s=new Fn(e);return s.colorSpace=Je,yd.set(r,s),s}function Gx(r,e){if(kn&&(kn.removeFromParent(),kn.traverse(m=>{m.geometry?.dispose(),m.material?.map!==li&&!m.userData.sharedMap&&m.material?.map?.dispose(),m.material?.dispose()}),kn=null),!e||!wt[e.id]&&e.id!=="bulo")return;let{id:t,lane:n}=e,i=ag(n,r.sides[0].board[n].length),s=2617853;kn=new Ge,mt.add(kn);let a=(m,g)=>new ct({color:m,opacity:g,transparent:!0,side:nn,depthWrite:!1,toneMapped:!1});if(wt[t]){let m=Le(kn,new ct({map:Vx(t),toneMapped:!1}),new St(.69,1.04),i.x,i.y+.011,i.z,!1);m.rotation.set(-Math.PI/2,0,cg(n,0)),m.userData.sharedMap=!0}if(t!=="bulo")return;let o=document.createElement("canvas");o.width=o.height=96;let l=o.getContext("2d");l.strokeStyle="#9ffff4",l.lineWidth=6,l.lineCap="round",l.beginPath(),l.moveTo(10,55),l.bezierCurveTo(32,61,24,24,50,24),l.bezierCurveTo(70,24,62,54,86,52),l.moveTo(10,71),l.bezierCurveTo(30,77,30,58,47,63),l.bezierCurveTo(63,68,70,78,87,68),l.stroke();let c=new Fn(o);c.colorSpace=Je;let h=Le(kn,new ct({map:c,transparent:!0,depthWrite:!1,toneMapped:!1}),new St(.79,.71),i.x,i.y+.057,i.z,!1);h.rotation.x=-Math.PI/2;let u=Animyth.battle.waveDestination(r.sides[1].board,n);if(u===void 0)return;let d=Zs(1,n,0).add(ue(0,.62,0)),p=Zs(1,u,0).add(ue(0,.15,0)),f=new Xi(d,d.clone().lerp(p,.5).add(ue(0,1.08,-.35)),p);Le(kn,a(s,.21),new dn(f,32,.057,6,!1),0,0,0,!1),Le(kn,a(s,.89),new dn(f,32,.021,6,!1),0,0,0,!1),Le(kn,a(s,.87),new wr(.115,.3,4),p.x,p.y,p.z,!1).quaternion.setFromUnitVectors(ue(0,1,0),f.getTangent(1))}function Zl(r,e,t,n=null){if($t={view:r,phase:e,score:t,planned:n},qm=r.round>=(r.rounds??6),!ft)return;We=Kl();let i=new Set;for(let[s,a]of r.sides.entries())for(let[o,l]of a.board.entries())for(let[c,h]of l.entries()){let u=s+"-"+h.id;if(i.add(u),!Tt.has(u)){let p=Ex(h.id,s);p.home.copy(Zs(s,o,c)),p.rig&&(p.rig.root.visible=!1),Tt.set(u,p),!p.rig&&Object.hasOwn(Lt,h.id)&&ks([h.id]).then(function f(){let x=Tt.get(u);if(!x||x.rig||x!==p)return;if(x.motion||$t.phase){setTimeout(f,900);return}Fm(x),Tt.delete(u),Zl($t.view,$t.phase,$t.score,$t.planned);let m=Tt.get(u);m?.rig&&(Wl(m,"enter",.1),wt[m.id]&&(m.motion.entrance=hg(m)))}).catch(()=>{})}let d=Tt.get(u);d.unit=h,d.lane=o,d.row=c,d.wanted.copy(Zs(s,o,c))}for(let[s,a]of Tt)i.has(s)||(Fm(a),Tt.delete(s));Td=[...Qe.querySelectorAll("[data-anchor]")].map(s=>{let[a,o,l,c]=s.dataset.anchor.split("-"),h=a==="drop",u=h?ag(Number(o),Number(l)):a==="seat"?Zs(Number(o),Number(l),Number(c)).add(ue(0,.05,o==="0"?.43:.37)):Am(Number(o),[-.02,.12,.46][Number(o)]);return a==="lane"&&(u.y=vn.heightAt(u.x,u.z)+.065),{element:s,point:u,clearance:h?61:a==="lane"?27:o==="0"?79:0,dropLane:h?Number(o):null,piece:Tt.get(s.dataset.pawn),gutter:s.offsetWidth/2+8,half:s.offsetHeight/2,own:a==="seat"&&o==="0"?Number(l):a==="lane"?Number(o):null,rank:a==="lane"?-1:Number(c)}}),Pd.sync(Td),Qe.dataset.phase=e?.name??"idle",Qe.dataset.legends=[...Tt.values()].filter(s=>s.rig).map(s=>s.side+"-"+s.id).join(" "),Ks.disabled=!!e||r.outcome!==null||!Qs(),Ks.disabled&&to(),Qe.toggleAttribute("data-plan",!!n),(!e||e.name==="score")&&(kr(""),delete Qe.dataset.shot),e&&e!==Om&&kx(e,t),Om=e,Gx(r,n),Dd()}function Xl(){let r=Qe.getBoundingClientRect();!r.width||!r.height||(Hn=r.width,nr=r.height,ft.setSize(Hn,nr,!1),qs.setSize(Hn,nr),dg(),Dd())}function dg(){$m=Hm.getBoundingClientRect().top}function pg(){if(Ei>=0)return Qs()?.[0].lane;if(!sn||We>=sn.until||be.matches)return;let r=Id();return r?r.hit.lane:sn.arrivals.findLast(e=>We>=e.start)?.piece.lane}function Dd(r=pg()){let e=[];for(let t of Td){let{element:n,point:i,clearance:s,piece:a,gutter:o}=t,l=r===void 0||!a||a.lane===r;if(n.toggleAttribute("data-off-camera",!l),!l)continue;Za.copy(i),r!==void 0&&a?.rig&&Za.copy(a.current).add(ue(0,.05,.33)),Za.project(ri);let c=pt.clamp((Za.x+1)*Hn*.5,o,Hn-o),h=(1-Za.y)*nr*.5,u=s&&r===void 0?Math.min(h,$m-s):h;e.push({entry:t,x:c,y:u})}if(r===void 0)for(let t of[0,1,2]){let n=e.filter(s=>s.entry.own===t&&s.entry.half).sort((s,a)=>s.entry.rank<0?-1:a.entry.rank<0?1:a.entry.rank-s.entry.rank),i=1/0;for(let s of n)s.entry.rank>=0&&(s.y=Math.min(s.y,i-s.entry.half-3)),i=Math.min(i,s.y-s.entry.half)}for(let{entry:t,x:n,y:i}of e)t.element.style.setProperty("--pin-x",n.toFixed(1)+"px"),t.element.style.setProperty("--pin-y",i.toFixed(1)+"px")}var Gm=0;function Hx(){let r=Hn/nr,e=Hn<900||r<.85,t=Ei<0?null:Qs(),n=!be.matches&&sn&&sn.until>We,i=n&&sn.arrivals.findLast(w=>We>=w.start),s=Id(),a=t||s,o=!t&&s?s.pieces:[],l=s?.hit.lane===1,c=i&&(i.piece.lane===1||i.piece.id==="kazrith"),h=n?We-(s?.start??sn.began):0,u=t?t[0].lane:i?i.piece.lane:s?.hit.lane??sn?.lane,d=n?1:0,p=an(),f=pt.clamp((p-Gm)*60,.25,12);Gm=p;let x=be.matches?1:i?.15:e?.13:.092,m=1-Math.pow(1-x,f);if(ii+=((t?1:d)-ii)*m,i){let w="entry-"+i.piece.id;Qe.dataset.shot!==w&&(Qe.dataset.shot=w,kr(ir("stepsOut",{card:Xn[i.piece.id].name})))}s&&ig(s.hit);let g=i?i.entrance.origin.clone().lerp(i.piece.home,.52+.29*ut((We-i.start-.97)/.69)):null,v=o.length===2?o[0].current.clone().lerp(o[1].current,.5):null,_=g?.x??v?.x??(t||n?pd[u]*(e?.99:.94):0);Md+=(_-Md)*m;let y=a&&!t?ut(h/2.62):0,M=t?$l:i?i.entrance.angle-.25+.3*ut((We-i.start)/1.9):a?l?-1.39-.16*y:u===2?-1.01-.32*y:.8+.69*y:n&&sn.phase==="clash"?u===2?-.53:.58:n?.56:Qm;Vn+=Math.atan2(Math.sin(M-Vn),Math.cos(M-Vn))*m;let b=an(),C=Math.min(.1,b-Nm);Nm=b,Xs=Math.max(0,Xs-C*1.7),js=Math.max(0,js-C*3.4);let P=be.matches?0:Xs*Xs;bd+=((t?.02:g?.z??v?.z??(n?sn.depth:e?.6:rn.lookDepth))-bd)*m;let I=e?0:zt((1.72-r)/.36),O=(e?13.45:r>2.05?16.3:rn.fieldWidth)*(1+.3*I),V=v?ut((h-.37)/.93)*(1-.83*ut((h-1.83)/1.2)):0,B=v?o[0].current.clone().sub(o[1].current):null,H=B?Math.abs(B.x*Math.cos(Vn)-B.z*Math.sin(Vn)):0,z=0;if(v)for(let w of Tt.values()){if(w.lane!==s.hit.lane)continue;let N=w.current??w.home;z=Math.max(z,Math.abs((N.x-v.x)*Math.cos(Vn)-(N.z-v.z)*Math.sin(Vn)))}let Z=Math.max(e?5.85-1.28*V:6.75-1.97*V,H+(e?2.92:3.12),(1-V)*(z*2+(e?1.5:1.9))),ne=(O-ii*(O-(i?e?4.65:5.5:a?Z:e?6.7:8)))*(1-.055*js*js)/r,ce=be.matches?0:Math.sin((We-Jl)*.29)*.09,$=Md,X=bd,j=(e?9.75:rn.elevation)-ii*(i?e?6:2.74:a?e?5.15+V*.48:2.08+V*1:e?3.45:1.98),le=l?6.12+(1-ii)*5.68:rn.distance;ri.position.set($+Math.sin(Vn)*le+ce+(Math.sin(b*61)+Math.sin(b*97.3+1.3))*.05*P,j+(l?.35*ii:0)+(Math.sin(b*73+2.1)+Math.sin(b*113.7))*.055*P,X+Math.cos(Vn)*le),tr.set($,(e?.58:rn.lookHeight)+ii*(c?.9:i?.61:.48),X),ri.aspect=r,ri.fov=pt.radToDeg(2*Math.atan(ne/(2*ri.position.distanceTo(tr)))),ri.lookAt(tr);let ae=e?0:1-ii;ri.setViewOffset(Hn,nr,Hn*rn.shiftX*ae,nr*rn.shiftY*ae,Hn,nr),ri.updateMatrixWorld();let se=Vn+.4,A=tr.x;Ka.position.set(A+Math.sin(se)*3.7,3.8,tr.z+Math.cos(se)*4.4),Ka.target.position.set(A,.93,tr.z+.18),Ka.intensity=24+60*ii,Ja.position.set(A-Math.sin(se)*3.3,3.4,tr.z-Math.cos(se)*3.4),Ja.target.position.set(A,1.12,tr.z-.28),Ja.intensity=8+30*ii}function fg(r){if(Gl=requestAnimationFrame(fg),!ft||Qa||document.hidden||document.body.classList.contains("world-open"))return;if(!Js&&gd){let t=r-gd;kl=t>30&&t<1500?kl+1:t>=1500?kl:0,kl>=20&&(Js=!0,ft.setPixelRatio(1),Xl())}gd=r,We=Kl(),rr&&an()>rr&&(rr=0,delete Qe.dataset.awakening),Hx();let e=pg();for(let t of Tt.values())zx(t),e===void 0||t.lane===e||(t.rig&&(t.rig.root.visible=!1),t.contact.visible=!1,t.card.group.visible=!1);for(let t=Vl.length-1;t>=0;t--){let n=Vl[t],i=zt((We-n.start)/n.duration);n.render(i),i>=1&&(Vl.splice(t,1),n.clear())}Pd.update(We,be.matches,Animyth.placement?.aimedLane()??null),vn.update(We-Jl,be.matches),Dd(e),ft.info.reset(),Hn<790||be.matches?ft.render(mt,ri):qs.render(),Qe.dataset.live||(Qe.dataset.live="1")}async function Wx(){try{let r=cm,[,e]=await Promise.all([ks(r),Rm()]);ft=new Cs({canvas:fd,antialias:!0,alpha:!1,powerPreference:"high-performance"}),ft.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35)),ft.localClippingEnabled=!0,ft.info.autoReset=!1,ft.toneMapping=Ns,ft.toneMappingExposure=1.28,ft.shadowMap.enabled=!0,ft.shadowMap.type=Mf,qs=new Pl(ft),qs.addPass(new Il(mt,ri)),qs.addPass(new Os(new Q(320,180),.29,.5,.92)),qs.addPass(new Ll),vn=Lm(mt,li,e);for(let t of r){rg(t);for(let n of[0,1]){let i=sg(t,n);i.root.visible=!1}}document.body.classList.add("battle-live"),Qe.dataset.renderer="ready",fd.addEventListener("webglcontextlost",t=>{t.preventDefault(),Qa=!0,delete Qe.dataset.renderer,document.body.classList.remove("battle-live"),Ks.disabled=!0,to(),md.textContent=ir("flatBoard")}),fd.addEventListener("webglcontextrestored",()=>{Qa=!1,document.body.classList.add("battle-live"),Qe.dataset.renderer="ready",md.textContent=ir("frontFight"),$t&&Zl($t.view,void 0,$t.score,$t.planned),Xl()}),new ResizeObserver(Xl).observe(Qe),new ResizeObserver(dg).observe(Hm),Xl(),$t&&Zl($t.view,$t.phase,$t.score,$t.planned),Gl=requestAnimationFrame(fg)}catch(r){ft=void 0,Gl&&cancelAnimationFrame(Gl),md.textContent=ir("flatBoard"),console.warn("The 3D arena could not start.",r)}}window.Animyth.arena={sync:Zl,skip(){ql+=1.6,Cd=0,$a=0,rr=0,delete Qe.dataset.awakening},resetOrbit:to,preferLane:yx,placeAt(r){let e=Pd.land(r,Kl());!ft||!e||be.matches||(kt(e.clone().add(ue(0,.09,0)),16761708,24,1.05,.59),Hr(e.clone().add(ue(0,.075,0)),16760167,1.47,.38))},async prepare(r){let e=await Promise.allSettled([...new Set(r.filter(Boolean))].map(t=>ks([t])));for(let t of e)t.status==="rejected"&&console.warn("Could not load a combat model.",t.reason)},duration:r=>ft&&!Qa?tg(r):Xm[r.name],setSpeed(r){Ed=1.25*r},tier:()=>Js?"light":"full",stats:()=>ft?{calls:ft.info.render.calls,triangles:ft.info.render.triangles,textures:ft.info.memory.textures,geometries:ft.info.memory.geometries,tier:Js?"light":"full"}:null,audio:Mx};Wx();})();
