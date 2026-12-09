(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var em=1;var Yu=0,nc=1,xn=2,tm=0;var cn=2;var Wr=100,u0=101,d0=102;var p0=200,f0=201,m0=202,g0=203,Eh=204,Rh=205,b0=206,v0=207,x0=208,y0=209,_0=210,M0=211,w0=212,S0=213,T0=214,A0=0,E0=1,R0=2,C0=3,P0=4,I0=5,L0=6,D0=7;var nm=1,im=2,rm=3,ns=4;var am=6,sm=7,Lp="attached",U0="detached",om=300,Va=301,Ha=302,Ch=303,Ph=304,ic=306,ri=1e3,qr=1001,Zs=1002,mn=1003,Ju=1004;var Na=1005;var En=1006,qs=1007;var Ui=1008;var hr=1009,lm=1010,cm=1011,Qs=1012,Zu=1013,Xr=1014,ni=1015,oi=1016,Qu=1017,$u=1018,Wa=1020,hm=35902,um=1021,dm=1022,ii=1023,pm=1024,fm=1025,$s=1026,ja=1027,ed=1028,td=1029,mm=1030,nd=1031;var id=1033,wl=33776,Sl=33777,Tl=33778,Al=33779,Ih=35840,Lh=35841,Dh=35842,Uh=35843,Nh=36196,kh=37492,Oh=37496,Fh=37808,Bh=37809,zh=37810,Gh=37811,Vh=37812,Hh=37813,Wh=37814,jh=37815,qh=37816,Xh=37817,Kh=37818,Yh=37819,Jh=37820,Zh=37821,El=36492,Qh=36494,$h=36495,gm=36283,eu=36284,tu=36285,nu=36286;var qa=2300,Xa=2301,Hc=2302,ka=2400,Oa=2401,Rl=2402,N0=2500,rc=2501,bm=0,ac=1,bo=2;var Ua="",Qe="srgb",wt="srgb-linear",sc="linear",ot="srgb";var ga=7680;var k0=512,O0=513,F0=514,B0=515,z0=516,G0=517,V0=518,H0=519,iu=35044;var Dp="300 es",Ka=2e3,Cl=2001,ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,a=n.length;i<a;i++)n[i].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Up=1234567,Ba=Math.PI/180,Ya=180/Math.PI;function zn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return($t[255&r]+$t[r>>8&255]+$t[r>>16&255]+$t[r>>24&255]+"-"+$t[255&e]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[63&t|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[255&n]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function Ft(r,e,t){return Math.max(e,Math.min(t,r))}function ru(r,e){return(r%e+e)%e}function Xs(r,e,t){return(1-t)*r+t*e}function ti(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ct(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var yt={DEG2RAD:Ba,RAD2DEG:Ya,generateUUID:zn,clamp:Ft,euclideanModulo:ru,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Xs,damp:function(r,e,t,n){return Xs(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(ru(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Up=r);let e=Up+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Ba},radToDeg:function(r){return r*Ya},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),h=s((e+n)/2),u=a((e-n)/2),d=s((e-n)/2),p=a((n-e)/2),f=s((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:ct,denormalize:ti},ie=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*i+e.x,this.y=a*i+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oe=class r{constructor(e,t,n,i,a,s,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,s,o,l,c)}set(e,t,n,i,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],v=i[0],m=i[3],g=i[6],b=i[1],x=i[4],y=i[7],w=i[2],M=i[5],S=i[8];return a[0]=s*v+o*b+l*w,a[3]=s*m+o*x+l*M,a[6]=s*g+o*y+l*S,a[1]=c*v+h*b+u*w,a[4]=c*m+h*x+u*M,a[7]=c*g+h*y+u*S,a[2]=d*v+p*b+f*w,a[5]=d*m+p*x+f*M,a[8]=d*g+p*y+f*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-n*a*h+n*o*l+i*a*c-i*s*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,p=c*a-s*l,f=t*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*s)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*a-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(s*t-n*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-i*c,i*l,-i*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new Oe;function vm(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function eo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function W0(){let r=eo("canvas");return r.style.display="block",r}var Np={};function js(r){r in Np||(Np[r]=!0,console.warn(r))}var Xe={enabled:!0,workingColorSpace:wt,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===ot&&(r.r=Ni(r.r),r.g=Ni(r.g),r.b=Ni(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ot&&(r.r=za(r.r),r.g=za(r.g),r.b=za(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ua?sc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Ni(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function za(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var kp=[.64,.33,.3,.6,.15,.06],Op=[.2126,.7152,.0722],Fp=[.3127,.329],Bp=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zp=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ba;Xe.define({[wt]:{primaries:kp,whitePoint:Fp,transfer:sc,toXYZ:Bp,fromXYZ:zp,luminanceCoefficients:Op,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:kp,whitePoint:Fp,transfer:ot,toXYZ:Bp,fromXYZ:zp,luminanceCoefficients:Op,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}});var au=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ba===void 0&&(ba=eo("canvas")),ba.width=e.width,ba.height=e.height;let n=ba.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ba}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=eo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let s=0;s<a.length;s++)a[s]=255*Ni(a[s]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Ni(t[n]/255)):t[n]=Ni(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},j0=0,Pl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?a.push(jc(i[s].image)):a.push(jc(i[s]))}else a=jc(i);n.url=a}return t||(e.images[this.uuid]=n),n}};function jc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?au.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var q0=0,Ht=class r extends ki{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,a=1006,s=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=zn(),this.name="",this.source=new Pl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==om)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case qr:e.x=e.x<0?0:1;break;case Zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case qr:e.y=e.y<0?0:1;break;case Zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null,Ht.DEFAULT_MAPPING=om,Ht.DEFAULT_ANISOTROPY=1;var it=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*i+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*i+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*i+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(p+1)/2,w=(g+1)/2,M=(h+d)/4,S=(u+v)/4,P=(f+m)/4;return x>y&&x>w?x<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(x),i=M/n,a=S/n):y>w?y<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(y),n=M/i,a=P/i):w<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(w),n=S/a,i=P/a),this.set(n,i,a,t),this}let b=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-f)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},su=class extends ki{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let a=new Ht(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Pl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends su{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Il=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=mn,this.minFilter=mn,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ou=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=mn,this.minFilter=mn,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,s,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=a[s+0],p=a[s+1],f=a[s+2],v=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=v);if(u!==v||l!==d||c!==p||h!==f){let m=1-o,g=l*d+c*p+h*f+u*v,b=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let w=Math.sqrt(x),M=Math.atan2(w,g*b);m=Math.sin(m*M)/w,o=Math.sin(o*M)/w}let y=o*b;if(l=l*m+d*y,c=c*m+p*y,h=h*m+f*y,u=u*m+v*y,m===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,a,s){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=a[s],d=a[s+1],p=a[s+2],f=a[s+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(a/2),d=l(n/2),p=l(i/2),f=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+s)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(a-c)/p,this._x=(i+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(s-i)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+s*o+i*c-a*l,this._y=i*h+s*l+a*o-n*c,this._z=a*h+s*c+n*l-i*o,this._w=s*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,a=this._z,s=this._w,o=s*e._w+n*e._x+i*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=i,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*i-o*n),h=2*(o*t-a*i),u=2*(a*n-s*t);return this.x=t+l*c+s*u-o*h,this.y=n+l*h+o*c-a*u,this.z=i+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=i*l-a*o,this.y=a*s-n*l,this.z=n*o-i*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qc.copy(this).projectOnVector(e),this.sub(qc)}reflect(e){return this.sub(qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new T,Gp=new gt,ft=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Qn):Qn.fromBufferAttribute(a,s),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vo.copy(n.boundingBox)),Vo.applyMatrix4(e.matrixWorld),this.union(Vo)}let i=e.children;for(let a=0,s=i.length;a<s;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),Ho.subVectors(this.max,Ls),va.subVectors(e.a,Ls),xa.subVectors(e.b,Ls),ya.subVectors(e.c,Ls),er.subVectors(xa,va),tr.subVectors(ya,xa),Or.subVectors(va,ya);let t=[0,-er.z,er.y,0,-tr.z,tr.y,0,-Or.z,Or.y,er.z,0,-er.x,tr.z,0,-tr.x,Or.z,0,-Or.x,-er.y,er.x,0,-tr.y,tr.x,0,-Or.y,Or.x,0];return!!Xc(t,va,xa,ya,Ho)&&(t=[1,0,0,0,1,0,0,0,1],!!Xc(t,va,xa,ya,Ho)&&(Wo.crossVectors(er,tr),t=[Wo.x,Wo.y,Wo.z],Xc(t,va,xa,ya,Ho)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Qn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ei=[new T,new T,new T,new T,new T,new T,new T,new T],Qn=new T,Vo=new ft,va=new T,xa=new T,ya=new T,er=new T,tr=new T,Or=new T,Ls=new T,Ho=new T,Wo=new T,Fr=new T;function Xc(r,e,t,n,i){for(let a=0,s=r.length-3;a<=s;a+=3){Fr.fromArray(r,a);let o=i.x*Math.abs(Fr.x)+i.y*Math.abs(Fr.y)+i.z*Math.abs(Fr.z),l=e.dot(Fr),c=t.dot(Fr),h=n.dot(Fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var X0=new ft,Ds=new T,Kc=new T,gn=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):X0.setFromPoints(e).getCenter(n);let i=0;for(let a=0,s=e.length;a<s;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ds.subVectors(e,this.center);let t=Ds.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Ds,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ds.copy(e.center).add(Kc)),this.expandByPoint(Ds.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new T,Yc=new T,jo=new T,nr=new T,Jc=new T,qo=new T,Zc=new T,Oi=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Yc.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),nr.copy(this.origin).sub(Yc);let a=.5*e.distanceTo(t),s=-this.direction.dot(jo),o=nr.dot(this.direction),l=-nr.dot(jo),c=nr.lengthSq(),h=Math.abs(1-s*s),u,d,p,f;if(h>0)if(u=s*l-o,d=s*o-l,f=a*h,u>=0)if(d>=-f)if(d<=f){let v=1/h;u*=v,d*=v,p=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Yc).addScaledVector(jo,d),p}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),i=Ri.dot(Ri)-n*n,a=e.radius*e.radius;if(i>a)return null;let s=Math.sqrt(a-i),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),n>s||a>i?null:((a>n||isNaN(n))&&(n=a),(s<i||isNaN(i))&&(i=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,i,a){Jc.subVectors(t,e),qo.subVectors(n,e),Zc.crossVectors(Jc,qo);let s,o=this.direction.dot(Zc);if(o>0){if(i)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}nr.subVectors(this.origin,e);let l=s*this.direction.dot(qo.crossVectors(nr,qo));if(l<0)return null;let c=s*this.direction.dot(Jc.cross(nr));if(c<0||l+c>o)return null;let h=-s*nr.dot(Zc);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class r{constructor(e,t,n,i,a,s,o,l,c,h,u,d,p,f,v,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,s,o,l,c,h,u,d,p,f,v,m)}set(e,t,n,i,a,s,o,l,c,h,u,d,p,f,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/_a.setFromMatrixColumn(e,0).length(),a=1/_a.setFromMatrixColumn(e,1).length(),s=1/_a.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,f=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=f+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,v=c*u;t[0]=d+v*o,t[4]=f*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-f,t[6]=v+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,v=c*u;t[0]=d-v*o,t[4]=-s*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,f=o*h,v=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=f*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,p=s*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=s*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(K0,e,Y0)}lookAt(e,t,n){let i=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),ir.crossVectors(n,Sn),ir.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),ir.crossVectors(n,Sn)),ir.normalize(),Xo.crossVectors(Sn,ir),i[0]=ir.x,i[4]=Xo.x,i[8]=Sn.x,i[1]=ir.y,i[5]=Xo.y,i[9]=Sn.y,i[2]=ir.z,i[6]=Xo.z,i[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],v=n[6],m=n[10],g=n[14],b=n[3],x=n[7],y=n[11],w=n[15],M=i[0],S=i[4],P=i[8],I=i[12],F=i[1],H=i[5],G=i[9],W=i[13],z=i[2],Y=i[6],X=i[10],te=i[14],ne=i[3],oe=i[7],ge=i[11],Q=i[15];return a[0]=s*M+o*F+l*z+c*ne,a[4]=s*S+o*H+l*Y+c*oe,a[8]=s*P+o*G+l*X+c*ge,a[12]=s*I+o*W+l*te+c*Q,a[1]=h*M+u*F+d*z+p*ne,a[5]=h*S+u*H+d*Y+p*oe,a[9]=h*P+u*G+d*X+p*ge,a[13]=h*I+u*W+d*te+p*Q,a[2]=f*M+v*F+m*z+g*ne,a[6]=f*S+v*H+m*Y+g*oe,a[10]=f*P+v*G+m*X+g*ge,a[14]=f*I+v*W+m*te+g*Q,a[3]=b*M+x*F+y*z+w*ne,a[7]=b*S+x*H+y*Y+w*oe,a[11]=b*P+x*G+y*X+w*ge,a[15]=b*I+x*W+y*te+w*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*l*u-i*c*u-a*o*d+n*c*d+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+a*s*d-i*s*p+i*c*h-a*l*h)+e[11]*(+t*c*u-t*o*p-a*s*u+n*s*p+a*o*h-n*c*h)+e[15]*(-i*o*h-t*l*u+t*o*d+i*s*u-n*s*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],v=e[13],m=e[14],g=e[15],b=u*m*c-v*d*c+v*l*p-o*m*p-u*l*g+o*d*g,x=f*d*c-h*m*c-f*l*p+s*m*p+h*l*g-s*d*g,y=h*v*c-f*u*c+f*o*p-s*v*p-h*o*g+s*u*g,w=f*u*l-h*v*l-f*o*d+s*v*d+h*o*m-s*u*m,M=t*b+n*x+i*y+a*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=b*S,e[1]=(v*d*a-u*m*a-v*i*p+n*m*p+u*i*g-n*d*g)*S,e[2]=(o*m*a-v*l*a+v*i*c-n*m*c-o*i*g+n*l*g)*S,e[3]=(u*l*a-o*d*a-u*i*c+n*d*c+o*i*p-n*l*p)*S,e[4]=x*S,e[5]=(h*m*a-f*d*a+f*i*p-t*m*p-h*i*g+t*d*g)*S,e[6]=(f*l*a-s*m*a-f*i*c+t*m*c+s*i*g-t*l*g)*S,e[7]=(s*d*a-h*l*a+h*i*c-t*d*c-s*i*p+t*l*p)*S,e[8]=y*S,e[9]=(f*u*a-h*v*a-f*n*p+t*v*p+h*n*g-t*u*g)*S,e[10]=(s*v*a-f*o*a+f*n*c-t*v*c-s*n*g+t*o*g)*S,e[11]=(h*o*a-s*u*a-h*n*c+t*u*c+s*n*p-t*o*p)*S,e[12]=w*S,e[13]=(h*v*i-f*u*i+f*n*d-t*v*d-h*n*m+t*u*m)*S,e[14]=(f*o*i-s*v*i-f*n*l+t*v*l+s*n*m-t*o*m)*S,e[15]=(s*u*i-h*o*i+h*n*l-t*u*l-s*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*s,0,c*l-i*o,h*l+i*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,s){return this.set(1,n,a,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,p=a*h,f=a*u,v=s*h,m=s*u,g=o*u,b=l*c,x=l*h,y=l*u,w=n.x,M=n.y,S=n.z;return i[0]=(1-(v+g))*w,i[1]=(p+y)*w,i[2]=(f-x)*w,i[3]=0,i[4]=(p-y)*M,i[5]=(1-(d+g))*M,i[6]=(m+b)*M,i[7]=0,i[8]=(f+x)*S,i[9]=(m-b)*S,i[10]=(1-(d+v))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,a=_a.set(i[0],i[1],i[2]).length(),s=_a.set(i[4],i[5],i[6]).length(),o=_a.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),e.x=i[12],e.y=i[13],e.z=i[14],$n.copy(this);let l=1/a,c=1/s,h=1/o;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=c,$n.elements[5]*=c,$n.elements[6]*=c,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,t.setFromRotationMatrix($n),n.x=a,n.y=s,n.z=o,this}makePerspective(e,t,n,i,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,f;if(o===Ka)p=-(s+a)/(s-a),f=-2*s*a/(s-a);else{if(o!==Cl)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),f=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(s-a),d=(t+e)*c,p=(n+i)*h,f,v;if(o===Ka)f=(s+a)*u,v=-2*u;else{if(o!==Cl)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=a*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_a=new T,$n=new Te,K0=new T(0,0,0),Y0=new T(1,1,1),ir=new T,Xo=new T,Sn=new T,Vp=new Te,Hp=new gt,bi=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,a=i[0],s=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ft(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hp.setFromEuler(this),this.setFromQuaternion(Hp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},J0=0,Wp=new T,Ma=new gt,Ci=new Te,Ko=new T,Us=new T,Z0=new T,Q0=new gt,jp=new T(1,0,0),qp=new T(0,1,0),Xp=new T(0,0,1),Kp={type:"added"},$0={type:"removed"},wa={type:"childadded",child:null},Qc={type:"childremoved",child:null},rt=class r extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new T,t=new bi,n=new gt,i=new T(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Te},normalMatrix:{value:new Oe}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.multiply(Ma),this}rotateOnWorldAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.premultiply(Ma),this}rotateX(e){return this.rotateOnAxis(jp,e)}rotateY(e){return this.rotateOnAxis(qp,e)}rotateZ(e){return this.rotateOnAxis(Xp,e)}translateOnAxis(e,t){return Wp.copy(e).applyQuaternion(this.quaternion),this.position.add(Wp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jp,e)}translateY(e){return this.translateOnAxis(qp,e)}translateZ(e){return this.translateOnAxis(Xp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ko.copy(e):Ko.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Us,Ko,this.up):Ci.lookAt(Ko,Us,this.up),this.quaternion.setFromRotationMatrix(Ci),i&&(Ci.extractRotation(i.matrixWorld),Ma.setFromRotationMatrix(Ci),this.quaternion.premultiply(Ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kp),wa.child=e,this.dispatchEvent(wa),wa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($0),Qc.child=e,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kp),wa.child=e,this.dispatchEvent(wa),wa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,Z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Q0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),f=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};rt.DEFAULT_UP=new T(0,1,0),rt.DEFAULT_MATRIX_AUTO_UPDATE=!0,rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new T,Pi=new T,$c=new T,Ii=new T,Sa=new T,Ta=new T,Yp=new T,eh=new T,th=new T,nh=new T,ih=new it,rh=new it,ah=new it,Di=class r{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ei.subVectors(e,t),i.cross(ei);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){ei.subVectors(i,t),Pi.subVectors(n,t),$c.subVectors(e,t);let s=ei.dot(ei),o=ei.dot(Pi),l=ei.dot($c),c=Pi.dot(Pi),h=Pi.dot($c),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(s*h-o*l)*d;return a.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ii)!==null&&Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,i,a,s,o,l){return this.getBarycoord(e,t,n,i,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ii.x),l.addScaledVector(s,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(e,t,n,i,a,s){return ih.setScalar(0),rh.setScalar(0),ah.setScalar(0),ih.fromBufferAttribute(e,t),rh.fromBufferAttribute(e,n),ah.fromBufferAttribute(e,i),s.setScalar(0),s.addScaledVector(ih,a.x),s.addScaledVector(rh,a.y),s.addScaledVector(ah,a.z),s}static isFrontFacing(e,t,n,i){return ei.subVectors(n,t),Pi.subVectors(e,t),ei.cross(Pi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),.5*ei.cross(Pi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,a=this.c,s,o;Sa.subVectors(i,n),Ta.subVectors(a,n),eh.subVectors(e,n);let l=Sa.dot(eh),c=Ta.dot(eh);if(l<=0&&c<=0)return t.copy(n);th.subVectors(e,i);let h=Sa.dot(th),u=Ta.dot(th);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(n).addScaledVector(Sa,s);nh.subVectors(e,a);let p=Sa.dot(nh),f=Ta.dot(nh);if(f>=0&&p<=f)return t.copy(a);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Ta,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Yp.subVectors(a,i),o=(u-h)/(u-h+(p-f)),t.copy(i).addScaledVector(Yp,o);let g=1/(m+v+d);return s=v*g,o=d*g,t.copy(n).addScaledVector(Sa,s).addScaledVector(Ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function sh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Xe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Xe.workingColorSpace){if(e=ru(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=sh(s,a,e+1/3),this.g=sh(s,a,e),this.b=sh(s,a,e-1/3)}return Xe.toWorkingColorSpace(this,i),this}setStyle(e,t=Qe){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qe){let n=xm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=za(e.r),this.g=za(e.g),this.b=za(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qe){return Xe.fromWorkingColorSpace(en.copy(this),e),65536*Math.round(Ft(255*en.r,0,255))+256*Math.round(Ft(255*en.g,0,255))+Math.round(Ft(255*en.b,0,255))}getHexString(e=Qe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.fromWorkingColorSpace(en.copy(this),t);let n=en.r,i=en.g,a=en.b,s=Math.max(n,i,a),o=Math.min(n,i,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case n:l=(i-a)/u+(i<a?6:0);break;case i:l=(a-n)/u+2;break;case a:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Qe){Xe.fromWorkingColorSpace(en.copy(this),e);let t=en.r,n=en.g,i=en.b;return e!==Qe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+t,rr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rr),e.getHSL(Yo);let n=Xs(rr.h,Yo.h,t),i=Xs(rr.s,Yo.s,t),a=Xs(rr.l,Yo.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new me;me.NAMES=xm;var e1=0,bn=class extends ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=zn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Rh,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Eh&&(n.blendSrc=this.blendSrc),this.blendDst!==Rh&&(n.blendDst=this.blendDst),this.blendEquation!==Wr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ga&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ga&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ga&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=i(e.textures),s=i(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bt=class extends bn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jx=t1();function t1(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:a,exponentTable:s,offsetTable:o}}var Dt=new T,Jo=new ie,nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=iu,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jo.fromBufferAttribute(this,t),Jo.applyMatrix3(e),this.setXY(t,Jo.x,Jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),a=ct(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==iu&&(e.usage=this.usage),e}};var Ll=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Dl=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Re=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},n1=0,Bn=new Te,oh=new rt,Aa=new T,Tn=new ft,Ns=new ft,Vt=new T,Ne=class r extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vm(e)?Dl:Ll)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Oe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Aa).negate(),this.translate(Aa.x,Aa.y,Aa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,a=e.length;i<a;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Re(n,3))}else{for(let n=0,i=t.count;n<i;n++){let a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ft);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let a=t[n];Tn.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new T,1/0);if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(Tn.min,Ns.min),Tn.expandByPoint(Vt),Vt.addVectors(Tn.max,Ns.max),Tn.expandByPoint(Vt)):(Tn.expandByPoint(Ns.min),Tn.expandByPoint(Ns.max))}Tn.getCenter(n);let i=0;for(let a=0,s=e.count;a<s;a++)Vt.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(Vt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Vt.fromBufferAttribute(o,c),l&&(Aa.fromBufferAttribute(e,c),Vt.add(Aa)),i=Math.max(i,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nt(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new T,l[P]=new T;let c=new T,h=new T,u=new T,d=new ie,p=new ie,f=new ie,v=new T,m=new T;function g(P,I,F){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,F),d.fromBufferAttribute(a,P),p.fromBufferAttribute(a,I),f.fromBufferAttribute(a,F),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let H=1/(p.x*f.y-f.x*p.y);isFinite(H)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(H),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(H),o[P].add(v),o[I].add(v),o[F].add(v),l[P].add(m),l[I].add(m),l[F].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,I=b.length;P<I;++P){let F=b[P],H=F.start;for(let G=H,W=H+F.count;G<W;G+=3)g(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let x=new T,y=new T,w=new T,M=new T;function S(P){w.fromBufferAttribute(i,P),M.copy(w);let I=o[P];x.copy(I),x.sub(w.multiplyScalar(w.dot(I))).normalize(),y.crossVectors(M,I);let F=y.dot(l[P])<0?-1:1;s.setXYZW(P,x.x,x.y,x.z,F)}for(let P=0,I=b.length;P<I;++P){let F=b[P],H=F.start;for(let G=H,W=H+F.count;G<W;G+=3)S(e.getX(G+0)),S(e.getX(G+1)),S(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new T,a=new T,s=new T,o=new T,l=new T,c=new T,h=new T,u=new T;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,f),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,m),h.subVectors(s,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(i,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new nt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jp=new Te,Br=new Oi,Zo=new gn,Zp=new T,Qo=new T,$o=new T,el=new T,lh=new T,tl=new T,Qp=new T,nl=new T,He=class extends rt{constructor(e=new Ne,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=n.length;i<a;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(a&&o){tl.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(lh.fromBufferAttribute(u,e),s?tl.addScaledVector(lh,h):tl.addScaledVector(lh.sub(t),h))}t.add(tl)}return t}raycast(e,t){let n=this.geometry,i=this.material,a=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(a),Br.copy(e.ray).recast(e.near),Zo.containsPoint(Br.origin)===!1&&(Br.intersectSphere(Zo,Zp)===null||Br.origin.distanceToSquared(Zp)>(e.far-e.near)**2))return;Jp.copy(a).invert(),Br.copy(e.ray).applyMatrix4(Jp),n.boundingBox!==null&&Br.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Br)}}_computeIntersections(e,t,n){let i,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=s[m.materialIndex];for(let b=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));b<x;b+=3)i=il(this,g,e,n,c,h,u,o.getX(b),o.getX(b+1),o.getX(b+2)),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);f<v;f+=3)i=il(this,s,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(s))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=s[m.materialIndex];for(let b=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));b<x;b+=3)i=il(this,g,e,n,c,h,u,b,b+1,b+2),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);f<v;f+=3)i=il(this,s,e,n,c,h,u,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function il(r,e,t,n,i,a,s,o,l,c){r.getVertexPosition(o,Qo),r.getVertexPosition(l,$o),r.getVertexPosition(c,el);let h=(function(u,d,p,f,v,m,g,b){let x;if(x=d.side===1?f.intersectTriangle(g,m,v,!0,b):f.intersectTriangle(v,m,g,d.side===0,b),x===null)return null;nl.copy(b),nl.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(nl);return y<p.near||y>p.far?null:{distance:y,point:nl.clone(),object:u}})(r,e,t,n,Qo,$o,el,Qp);if(h){let u=new T;Di.getBarycoord(Qp,Qo,$o,el,u),i&&(h.uv=Di.getInterpolatedAttribute(i,o,l,c,u,new ie)),a&&(h.uv1=Di.getInterpolatedAttribute(a,o,l,c,u,new ie)),s&&(h.normal=Di.getInterpolatedAttribute(s,o,l,c,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new T,materialIndex:0};Di.getNormal(Qo,$o,el,d.normal),h.face=d,h.barycoord=u}return h}var Fi=class r extends Ne{constructor(e=1,t=1,n=1,i=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:s};let o=this;i=Math.floor(i),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;function f(v,m,g,b,x,y,w,M,S,P,I){let F=y/S,H=w/P,G=y/2,W=w/2,z=M/2,Y=S+1,X=P+1,te=0,ne=0,oe=new T;for(let ge=0;ge<X;ge++){let Q=ge*H-W;for(let re=0;re<Y;re++){let ue=re*F-G;oe[v]=ue*b,oe[m]=Q*x,oe[g]=z,c.push(oe.x,oe.y,oe.z),oe[v]=0,oe[m]=0,oe[g]=M>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(re/S),u.push(1-ge/P),te+=1}}for(let ge=0;ge<P;ge++)for(let Q=0;Q<S;Q++){let re=d+Q+Y*ge,ue=d+Q+Y*(ge+1),pe=d+(Q+1)+Y*(ge+1),fe=d+(Q+1)+Y*ge;l.push(re,ue,fe),l.push(ue,pe,fe),ne+=6}o.addGroup(p,ne,I),p+=ne,d+=te}f("z","y","x",-1,-1,n,t,e,s,a,0),f("z","y","x",1,-1,n,t,-e,s,a,1),f("x","z","y",1,1,e,n,t,i,s,2),f("x","z","y",1,-1,e,n,-t,i,s,3),f("x","y","z",1,-1,e,t,n,i,a,4),f("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ja(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function on(r){let e={};for(let t=0;t<r.length;t++){let n=Ja(r[t]);for(let i in n)e[i]=n[i]}return e}function ym(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var _i={clone:Ja,merge:on},et=class extends bn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ja(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},no=class extends rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Ka}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ar=new T,$p=new ie,ef=new ie,_t=class extends no{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ya*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ba*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ya*Math.atan(Math.tan(.5*Ba*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ar.x,ar.y).multiplyScalar(-e/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ar.x,ar.y).multiplyScalar(-e/ar.z)}getViewSize(e,t){return this.getViewBounds(e,$p,ef),t.subVectors(ef,$p)}setViewOffset(e,t,n,i,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ba*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*i/l,t-=s.offsetY*n/c,i*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ea=-90,lu=class extends rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _t(Ea,1,e,t);i.layers=this.layers,this.add(i);let a=new _t(Ea,1,e,t);a.layers=this.layers,this.add(a);let s=new _t(Ea,1,e,t);s.layers=this.layers,this.add(s);let o=new _t(Ea,1,e,t);o.layers=this.layers,this.add(o);let l=new _t(Ea,1,e,t);l.layers=this.layers,this.add(l);let c=new _t(Ea,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Ka)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Cl)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,a),e.setRenderTarget(n,1,i),e.render(t,s),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ul=class extends Ht{constructor(e,t,n,i,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Va,n,i,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cu=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ul(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:En}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fi(5,5,5),a=new et({name:"CubemapFromEquirect",uniforms:Ja(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new He(i,a),o=t.minFilter;return t.minFilter===Ui&&(t.minFilter=En),new lu(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,i){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,i);e.setRenderTarget(a)}},ch=new T,i1=new T,r1=new Oe,An=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ch.subVectors(n,t).cross(i1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ch),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||r1.getNormalMatrix(e),i=this.coplanarPoint(ch).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zr=new gn,rl=new T,Za=class{constructor(e=new An,t=new An,n=new An,i=new An,a=new An,s=new An){this.planes=[e,t,n,i,a,s]}set(e,t,n,i,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,a=i[0],s=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],f=i[9],v=i[10],m=i[11],g=i[12],b=i[13],x=i[14],y=i[15];if(n[0].setComponents(l-a,d-c,m-p,y-g).normalize(),n[1].setComponents(l+a,d+c,m+p,y+g).normalize(),n[2].setComponents(l+s,d+h,m+f,y+b).normalize(),n[3].setComponents(l-s,d-h,m-f,y-b).normalize(),n[4].setComponents(l-o,d-u,m-v,y-x).normalize(),t===Ka)n[5].setComponents(l+o,d+u,m+v,y+x).normalize();else{if(t!==Cl)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(e){return zr.center.set(0,0,0),zr.radius=.7071067811865476,zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(rl.x=i.normal.x>0?e.max.x:e.min.x,rl.y=i.normal.y>0?e.max.y:e.min.y,rl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _m(){let r=null,e=!1,t=null,n=null;function i(a,s){t(a,s),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function a1(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(s,h),r.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(r.bindBuffer(o,a),c.length===0)r.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var Pt=class r extends Ne{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let b=g*d-s;for(let x=0;x<c;x++){let y=x*u-a;f.push(y,-b,0),v.push(0,0,1),m.push(x/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let x=b+c*g,y=b+c*(g+1),w=b+1+c*(g+1),M=b+1+c*g;p.push(x,y,M),p.push(y,w,M)}this.setIndex(p),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ve={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},be={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},gi={basic:{uniforms:on([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:on([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new me(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:on([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:on([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:on([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new me(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:on([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:on([be.points,be.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:on([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:on([be.common,be.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:on([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:on([be.sprite,be.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:on([be.common,be.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:on([be.lights,be.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};gi.physical={uniforms:on([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var al={r:0,b:0,g:0},Gr=new bi,s1=new Te;function o1(r,e,t,n,i,a,s){let o=new me(0),l,c,h=a===!0?0:1,u=null,d=0,p=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB(al,ym(r)),n.buffers.color.setClear(al.r,al.g,al.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let g=!1,b=f(m);b===null?v(o,h):b&&b.isColor&&(v(b,1),g=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(r.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,g){let b=f(g);b&&(b.isCubeTexture||b.mapping===ic)?(c===void 0&&(c=new He(new Fi(1,1,1),new et({name:"BackgroundCubeMaterial",uniforms:Ja(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,y,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Gr.copy(g.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(s1.makeRotationFromEuler(Gr)),c.material.toneMapped=Xe.getTransfer(b.colorSpace)!==ot,u===b&&d===b.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=b,d=b.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new He(new Pt(2,2),new et({name:"BackgroundMaterial",uniforms:Ja(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(b.colorSpace)!==ot,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),u===b&&d===b.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=b,d=b.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function l1(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),a=i,s=!1;function o(g){return r.bindVertexArray(g)}function l(g){return r.deleteVertexArray(g)}function c(g){let b=[],x=[],y=[];for(let w=0;w<t;w++)b[w]=0,x[w]=0,y[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:x,attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let b=0,x=g.length;b<x;b++)g[b]=0}function u(g){d(g,0)}function d(g,b){let x=a.newAttributes,y=a.enabledAttributes,w=a.attributeDivisors;x[g]=1,y[g]===0&&(r.enableVertexAttribArray(g),y[g]=1),w[g]!==b&&(r.vertexAttribDivisor(g,b),w[g]=b)}function p(){let g=a.newAttributes,b=a.enabledAttributes;for(let x=0,y=b.length;x<y;x++)b[x]!==g[x]&&(r.disableVertexAttribArray(x),b[x]=0)}function f(g,b,x,y,w,M,S){S===!0?r.vertexAttribIPointer(g,b,x,w,M):r.vertexAttribPointer(g,b,x,y,w,M)}function v(){m(),s=!0,a!==i&&(a=i,o(a.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(g,b,x,y,w){let M=!1,S=(function(P,I,F){let H=F.wireframe===!0,G=n[P.id];G===void 0&&(G={},n[P.id]=G);let W=G[I.id];W===void 0&&(W={},G[I.id]=W);let z=W[H];return z===void 0&&(z=c(r.createVertexArray()),W[H]=z),z})(y,x,b);a!==S&&(a=S,o(a.object)),M=(function(P,I,F,H){let G=a.attributes,W=I.attributes,z=0,Y=F.getAttributes();for(let X in Y)if(Y[X].location>=0){let te=G[X],ne=W[X];if(ne===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor)),te===void 0||te.attribute!==ne||ne&&te.data!==ne.data)return!0;z++}return a.attributesNum!==z||a.index!==H})(g,y,x,w),M&&(function(P,I,F,H){let G={},W=I.attributes,z=0,Y=F.getAttributes();for(let X in Y)if(Y[X].location>=0){let te=W[X];te===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(te=P.instanceColor));let ne={};ne.attribute=te,te&&te.data&&(ne.data=te.data),G[X]=ne,z++}a.attributes=G,a.attributesNum=z,a.index=H})(g,y,x,w),w!==null&&e.update(w,r.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(P,I,F,H){h();let G=H.attributes,W=F.getAttributes(),z=I.defaultAttributeValues;for(let Y in W){let X=W[Y];if(X.location>=0){let te=G[Y];if(te===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(te=P.instanceColor)),te!==void 0){let ne=te.normalized,oe=te.itemSize,ge=e.get(te);if(ge===void 0)continue;let Q=ge.buffer,re=ge.type,ue=ge.bytesPerElement,pe=re===r.INT||re===r.UNSIGNED_INT||te.gpuType===Zu;if(te.isInterleavedBufferAttribute){let fe=te.data,E=fe.stride,A=te.offset;if(fe.isInstancedInterleavedBuffer){for(let O=0;O<X.locationSize;O++)d(X.location+O,fe.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let O=0;O<X.locationSize;O++)u(X.location+O);r.bindBuffer(r.ARRAY_BUFFER,Q);for(let O=0;O<X.locationSize;O++)f(X.location+O,oe/X.locationSize,re,ne,E*ue,(A+oe/X.locationSize*O)*ue,pe)}else{if(te.isInstancedBufferAttribute){for(let fe=0;fe<X.locationSize;fe++)d(X.location+fe,te.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let fe=0;fe<X.locationSize;fe++)u(X.location+fe);r.bindBuffer(r.ARRAY_BUFFER,Q);for(let fe=0;fe<X.locationSize;fe++)f(X.location+fe,oe/X.locationSize,re,ne,oe*ue,oe/X.locationSize*fe*ue,pe)}}else if(z!==void 0){let ne=z[Y];if(ne!==void 0)switch(ne.length){case 2:r.vertexAttrib2fv(X.location,ne);break;case 3:r.vertexAttrib3fv(X.location,ne);break;case 4:r.vertexAttrib4fv(X.location,ne);break;default:r.vertexAttrib1fv(X.location,ne)}}}}p()})(g,b,x,y),w!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in n){let b=n[g];for(let x in b){let y=b[x];for(let w in y)l(y[w].object),delete y[w];delete b[x]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let b=n[g.id];for(let x in b){let y=b[x];for(let w in y)l(y[w].object),delete y[w];delete b[x]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let b in n){let x=n[b];if(x[g.id]===void 0)continue;let y=x[g.id];for(let w in y)l(y[w].object),delete y[w];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function c1(r,e,t){let n;function i(a,s,o){o!==0&&(r.drawArraysInstanced(n,a,s,o),t.update(s,n,o))}this.setMode=function(a){n=a},this.render=function(a,s){r.drawArrays(n,a,s),t.update(s,n,1)},this.renderInstances=i,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)i(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,n,1)}}}function h1(r,e,t,n){let i;function a(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(d){return d===ii||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==hr&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==ni&&!p)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function u1(r){let e=this,t=null,n=0,i=!1,a=!1,s=new An,o=new Oe,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,p!==!0||v===null){let m=d+4*f,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let b=0,x=d;b!==f;++b,x+=4)s.copy(h[b]).applyMatrix4(g,o),s.normal.toArray(v,x),v[x+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=r.get(h);if(!i||p===null||p.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=a?0:n,b=4*g,x=m.clippingState||null;l.value=x,x=c(p,u,b,d);for(let y=0;y!==b;++y)x[y]=t[y];m.clippingState=x,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function d1(r){let e=new WeakMap;function t(i,a){return a===Ch?i.mapping=Va:a===Ph&&(i.mapping=Ha),i}function n(i){let a=i.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===Ch||a===Ph){if(e.has(i))return t(e.get(i).texture,i.mapping);{let s=i.image;if(s&&s.height>0){let o=new cu(s.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var vi=class extends no{constructor(e=-1,t=1,n=1,i=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=n-e,s=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tf=[.125,.215,.35,.446,.526,.582],ks=20,hh=new vi,nf=new me,uh=null,dh=0,ph=0,fh=!1,Hr=(1+Math.sqrt(5))/2,Ra=1/Hr,rf=[new T(-Hr,Ra,0),new T(Hr,Ra,0),new T(-Ra,0,Hr),new T(Ra,0,Hr),new T(0,Hr,-Ra),new T(0,Hr,Ra),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],Nl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){uh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,i,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uh,dh,ph),this._renderer.xr.enabled=fh,e.scissorTest=!1,sl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Va||e.mapping===Ha?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:oi,format:ii,colorSpace:wt,depthBuffer:!1},i=af(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(e,t,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+tf.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>s-4?f=tf[d-s+4-1]:d===0&&(f=0),c.push(f);let v=1/(p-2),m=-v,g=1+v,b=[m,m,g,m,g,g,m,m,g,g,m,g],x=6,y=6,w=3,M=2,S=1,P=new Float32Array(w*y*x),I=new Float32Array(M*y*x),F=new Float32Array(S*y*x);for(let G=0;G<x;G++){let W=G%3*2/3-1,z=G>2?0:-1,Y=[W,z,0,W+2/3,z,0,W+2/3,z+1,0,W,z,0,W+2/3,z+1,0,W,z+1,0];P.set(Y,w*y*G),I.set(b,M*y*G);let X=[G,G,G,G,G,G];F.set(X,S*y*G)}let H=new Ne;H.setAttribute("position",new nt(P,w)),H.setAttribute("uv",new nt(I,M)),H.setAttribute("faceIndex",new nt(F,S)),o.push(H),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(ks),h=new T(0,1,0);return new et({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:rd(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return i}_compileMaterial(e){let t=new He(this._lodPlanes[0],e);this._renderer.compile(t,hh)}_sceneToCubeUV(e,t,n,i){let a=new _t(90,1,t,n),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(nf),l.toneMapping=0,l.autoClear=!1;let u=new bt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new He(new Fi,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(nf),p=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):m===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let g=this._cubeSize;sl(i,m*g,v>2?g:0,g,g),l.setRenderTarget(i),p&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Va||e.mapping===Ha;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sf());let a=i?this._cubemapMaterial:this._equirectMaterial,s=new He(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;sl(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(s,hh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let a=1;a<i;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=rf[(i-a-1)%rf.length];this._blur(e,a-1,a,s,o)}t.autoClear=n}_blur(e,t,n,i,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,i,"latitudinal",a),this._halfBlur(s,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new He(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,f=a/p,v=isFinite(a)?1+Math.floor(3*f):ks;v>ks&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let y=0;y<ks;++y){let w=y/f,M=Math.exp(-w*w/2);m.push(M),y===0?g+=M:y<v&&(g+=2*M)}for(let y=0;y<m.length;y++)m[y]=m[y]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=p,u.mipInt.value=b-n;let x=this._sizeLods[i];sl(t,3*x*(i>b-4?i-b+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,hh)}};function af(r,e,t){let n=new Kt(r,e,t);return n.texture.mapping=ic,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sl(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function sf(){return new et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rd(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function of(){return new et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function rd(){return`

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
	`}function p1(r){let e=new WeakMap,t=null;function n(i){let a=i.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping,s=a===Ch||a===Ph,o=a===Va||a===Ha;if(s||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new Nl(r)),l=s?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Nl(r)),l=s?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function f1(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function m1(r,e,t,n){let i={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",s),delete i[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let m=0,g=v.length;m<g;m+=3){let b=v[m+0],x=v[m+1],y=v[m+2];c.push(b,x,x,y,y,b)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let b=m+0,x=m+1,y=m+2;c.push(b,x,x,y,y,b)}}}let p=new(vm(c)?Dl:Ll)(c,1);p.version=d;let f=a.get(l);f&&e.remove(f),a.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",s),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function g1(r,e,t){let n,i,a;function s(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*a,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,a=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*a),t.update(l,n,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function b1(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function v1(r,e,t){let n=new WeakMap,i=new it;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(s);if(u===void 0||u.count!==h){let P=function(){M.dispose(),n.delete(s),s.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,f=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],m=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),f===!0&&(b=3);let x=s.attributes.position.count*b,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*y*4*h),M=new Il(w,x,y,h);M.type=ni,M.needsUpdate=!0;let S=4*b;for(let I=0;I<h;I++){let F=v[I],H=m[I],G=g[I],W=x*y*4*I;for(let z=0;z<F.count;z++){let Y=z*S;d===!0&&(i.fromBufferAttribute(F,z),w[W+Y+0]=i.x,w[W+Y+1]=i.y,w[W+Y+2]=i.z,w[W+Y+3]=0),p===!0&&(i.fromBufferAttribute(H,z),w[W+Y+4]=i.x,w[W+Y+5]=i.y,w[W+Y+6]=i.z,w[W+Y+7]=0),f===!0&&(i.fromBufferAttribute(G,z),w[W+Y+8]=i.x,w[W+Y+9]=i.y,w[W+Y+10]=i.z,w[W+Y+11]=G.itemSize===4?i.w:1)}}u={count:h,texture:M,size:new ie(x,y)},n.set(s,u),s.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function x1(r,e,t,n){let i=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=n.render.frame,l=s.geometry,c=e.get(s,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),i.get(s)!==o&&(t.update(s.instanceMatrix,r.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,r.ARRAY_BUFFER),i.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var kl=class extends Ht{constructor(e,t,n,i,a,s,o,l,c,h=1026){if(h!==$s&&h!==ja)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$s&&(n=Xr),n===void 0&&h===ja&&(n=Wa),super(null,i,a,s,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mm=new Ht,lf=new kl(1,1),wm=new Il,Sm=new ou,Tm=new Ul,cf=[],hf=[],uf=new Float32Array(16),df=new Float32Array(9),pf=new Float32Array(4);function is(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,a=cf[i];if(a===void 0&&(a=new Float32Array(i),cf[i]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function Bt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function zt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function oc(r,e){let t=hf[e];t===void 0&&(t=new Int32Array(e),hf[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function y1(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function _1(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;r.uniform2fv(this.addr,e),zt(t,e)}}function M1(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;r.uniform3fv(this.addr,e),zt(t,e)}}function w1(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;r.uniform4fv(this.addr,e),zt(t,e)}}function S1(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;pf.set(n),r.uniformMatrix2fv(this.addr,!1,pf),zt(t,n)}}function T1(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;df.set(n),r.uniformMatrix3fv(this.addr,!1,df),zt(t,n)}}function A1(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;uf.set(n),r.uniformMatrix4fv(this.addr,!1,uf),zt(t,n)}}function E1(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function R1(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;r.uniform2iv(this.addr,e),zt(t,e)}}function C1(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;r.uniform3iv(this.addr,e),zt(t,e)}}function P1(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;r.uniform4iv(this.addr,e),zt(t,e)}}function I1(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function L1(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;r.uniform2uiv(this.addr,e),zt(t,e)}}function D1(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;r.uniform3uiv(this.addr,e),zt(t,e)}}function U1(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;r.uniform4uiv(this.addr,e),zt(t,e)}}function N1(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),a;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(lf.compareFunction=515,a=lf):a=Mm,t.setTexture2D(e||a,i)}function k1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Sm,i)}function O1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Tm,i)}function F1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||wm,i)}function B1(r,e){r.uniform1fv(this.addr,e)}function z1(r,e){let t=is(e,this.size,2);r.uniform2fv(this.addr,t)}function G1(r,e){let t=is(e,this.size,3);r.uniform3fv(this.addr,t)}function V1(r,e){let t=is(e,this.size,4);r.uniform4fv(this.addr,t)}function H1(r,e){let t=is(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function W1(r,e){let t=is(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function j1(r,e){let t=is(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function q1(r,e){r.uniform1iv(this.addr,e)}function X1(r,e){r.uniform2iv(this.addr,e)}function K1(r,e){r.uniform3iv(this.addr,e)}function Y1(r,e){r.uniform4iv(this.addr,e)}function J1(r,e){r.uniform1uiv(this.addr,e)}function Z1(r,e){r.uniform2uiv(this.addr,e)}function Q1(r,e){r.uniform3uiv(this.addr,e)}function $1(r,e){r.uniform4uiv(this.addr,e)}function eb(r,e,t){let n=this.cache,i=e.length,a=oc(t,i);Bt(n,a)||(r.uniform1iv(this.addr,a),zt(n,a));for(let s=0;s!==i;++s)t.setTexture2D(e[s]||Mm,a[s])}function tb(r,e,t){let n=this.cache,i=e.length,a=oc(t,i);Bt(n,a)||(r.uniform1iv(this.addr,a),zt(n,a));for(let s=0;s!==i;++s)t.setTexture3D(e[s]||Sm,a[s])}function nb(r,e,t){let n=this.cache,i=e.length,a=oc(t,i);Bt(n,a)||(r.uniform1iv(this.addr,a),zt(n,a));for(let s=0;s!==i;++s)t.setTextureCube(e[s]||Tm,a[s])}function ib(r,e,t){let n=this.cache,i=e.length,a=oc(t,i);Bt(n,a)||(r.uniform1iv(this.addr,a),zt(n,a));for(let s=0;s!==i;++s)t.setTexture2DArray(e[s]||wm,a[s])}var hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return y1;case 35664:return _1;case 35665:return M1;case 35666:return w1;case 35674:return S1;case 35675:return T1;case 35676:return A1;case 5124:case 35670:return E1;case 35667:case 35671:return R1;case 35668:case 35672:return C1;case 35669:case 35673:return P1;case 5125:return I1;case 36294:return L1;case 36295:return D1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return N1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return F1}})(t.type)}},uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return B1;case 35664:return z1;case 35665:return G1;case 35666:return V1;case 35674:return H1;case 35675:return W1;case 35676:return j1;case 5124:case 35670:return q1;case 35667:case 35671:return X1;case 35668:case 35672:return K1;case 35669:case 35673:return Y1;case 5125:return J1;case 36294:return Z1;case 36295:return Q1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return eb;case 35679:case 36299:case 36307:return tb;case 35680:case 36300:case 36308:case 36293:return nb;case 36289:case 36303:case 36311:case 36292:return ib}})(t.type)}},du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let a=0,s=i.length;a!==s;++a){let o=i[a];o.setValue(e,t[o.id],n)}}},mh=/(\w+)(\])?(\[|\.)?/g;function ff(r,e){r.seq.push(e),r.map[e.id]=e}function rb(r,e,t){let n=r.name,i=n.length;for(mh.lastIndex=0;;){let a=mh.exec(n),s=mh.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===i){ff(t,c===void 0?new hu(o,r,e):new uu(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new du(o),ff(t,h)),t=h}}}var Ga=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let a=e.getActiveUniform(t,i);rb(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,n,i){let a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,a=e.length;i!==a;++i){let s=e[i];s.id in t&&n.push(s)}return n}};function mf(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var ab=0,gf=new Oe;function bf(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let a=/ERROR: 0:(\d+)/.exec(i);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),s)}return i}function sb(r,e){let t=(function(n){Xe._getMatrix(gf,Xe.workingColorSpace,n);let i=`mat3( ${gf.elements.map((a=>a.toFixed(4)))} )`;switch(Xe.getTransfer(n)){case sc:return[i,"LinearTransferOETF"];case ot:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ob(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ol=new T;function lb(){return Xe.getLuminanceCoefficients(ol),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${ol.x.toFixed(4)}, ${ol.y.toFixed(4)}, ${ol.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Os(r){return r!==""}function vf(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xf(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cb=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(r){return r.replace(cb,ub)}var hb=new Map;function ub(r,e){let t=Ve[e];if(t===void 0){let n=hb.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return pu(t)}var db=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(r){return r.replace(db,pb)}function pb(r,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function _f(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function fb(r,e,t,n){let i=r.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(H){let G="SHADOWMAP_TYPE_BASIC";return H.shadowMapType===1?G="SHADOWMAP_TYPE_PCF":H.shadowMapType===2?G="SHADOWMAP_TYPE_PCF_SOFT":H.shadowMapType===3&&(G="SHADOWMAP_TYPE_VSM"),G})(t),c=(function(H){let G="ENVMAP_TYPE_CUBE";if(H.envMap)switch(H.envMapMode){case Va:case Ha:G="ENVMAP_TYPE_CUBE";break;case ic:G="ENVMAP_TYPE_CUBE_UV"}return G})(t),h=(function(H){let G="ENVMAP_MODE_REFLECTION";return H.envMap&&H.envMapMode===Ha&&(G="ENVMAP_MODE_REFRACTION"),G})(t),u=(function(H){let G="ENVMAP_BLENDING_NONE";if(H.envMap)switch(H.combine){case 0:G="ENVMAP_BLENDING_MULTIPLY";break;case 1:G="ENVMAP_BLENDING_MIX";break;case 2:G="ENVMAP_BLENDING_ADD"}return G})(t),d=(function(H){let G=H.envMapCubeUVHeight;if(G===null)return null;let W=Math.log2(G)-2,z=1/G;return{texelWidth:1/(3*Math.max(Math.pow(2,W),112)),texelHeight:z,maxMip:W}})(t),p=(function(H){return[H.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",H.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)})(t),f=(function(H){let G=[];for(let W in H){let z=H[W];z!==!1&&G.push("#define "+W+" "+z)}return G.join(`
`)})(a),v=i.createProgram(),m,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Os).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Os).join(`
`),g.length>0&&(g+=`
`)):(m=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),g=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ve.tonemapping_pars_fragment:"",t.toneMapping!==0?ob("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,sb("linearToOutputTexel",t.outputColorSpace),lb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Os).join(`
`)),s=pu(s),s=vf(s,t),s=xf(s,t),o=pu(o),o=vf(o,t),o=xf(o,t),s=yf(s),o=yf(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Dp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=b+m+s,y=b+g+o,w=mf(i,i.VERTEX_SHADER,x),M=mf(i,i.FRAGMENT_SHADER,y);function S(H){if(r.debug.checkShaderErrors){let G=i.getProgramInfoLog(v).trim(),W=i.getShaderInfoLog(w).trim(),z=i.getShaderInfoLog(M).trim(),Y=!0,X=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,w,M);else{let te=bf(i,w,"vertex"),ne=bf(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+G+`
`+te+`
`+ne)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):W!==""&&z!==""||(X=!1);X&&(H.diagnostics={runnable:Y,programLog:G,vertexShader:{log:W,prefix:m},fragmentShader:{log:z,prefix:g}})}i.deleteShader(w),i.deleteShader(M),P=new Ga(i,v),I=(function(G,W){let z={},Y=G.getProgramParameter(W,G.ACTIVE_ATTRIBUTES);for(let X=0;X<Y;X++){let te=G.getActiveAttrib(W,X),ne=te.name,oe=1;te.type===G.FLOAT_MAT2&&(oe=2),te.type===G.FLOAT_MAT3&&(oe=3),te.type===G.FLOAT_MAT4&&(oe=4),z[ne]={type:te.type,location:G.getAttribLocation(W,ne),locationSize:oe}}return z})(i,v)}let P,I;i.attachShader(v,w),i.attachShader(v,M),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v),this.getUniforms=function(){return P===void 0&&S(this),P},this.getAttributes=function(){return I===void 0&&S(this),I};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(v,37297)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ab++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=M,this}var mb=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mu(e),t.set(e,n)),n}},mu=class{constructor(e){this.id=mb++,this.code=e,this.usedTimes=0}};function gb(r,e,t,n,i,a,s){let o=new to,l=new fu,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,b,x,y){let w=x.fog,M=y.geometry,S=m.isMeshStandardMaterial?x.environment:null,P=(m.isMeshStandardMaterial?t:e).get(m.envMap||S),I=P&&P.mapping===ic?P.image.height:null,F=f[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let H=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,G=H!==void 0?H.length:0,W,z,Y,X,te=0;if(M.morphAttributes.position!==void 0&&(te=1),M.morphAttributes.normal!==void 0&&(te=2),M.morphAttributes.color!==void 0&&(te=3),F){let Cr=gi[F];W=Cr.vertexShader,z=Cr.fragmentShader}else W=m.vertexShader,z=m.fragmentShader,l.update(m),Y=l.getVertexShaderID(m),X=l.getFragmentShaderID(m);let ne=r.getRenderTarget(),oe=r.state.buffers.depth.getReversed(),ge=y.isInstancedMesh===!0,Q=y.isBatchedMesh===!0,re=!!m.map,ue=!!m.matcap,pe=!!P,fe=!!m.aoMap,E=!!m.lightMap,A=!!m.bumpMap,O=!!m.normalMap,U=!!m.displacementMap,L=!!m.emissiveMap,N=!!m.metalnessMap,_=!!m.roughnessMap,R=m.anisotropy>0,D=m.clearcoat>0,Z=m.dispersion>0,B=m.iridescence>0,ee=m.sheen>0,V=m.transmission>0,k=R&&!!m.anisotropyMap,K=D&&!!m.clearcoatMap,se=D&&!!m.clearcoatNormalMap,he=D&&!!m.clearcoatRoughnessMap,ce=B&&!!m.iridescenceMap,we=B&&!!m.iridescenceThicknessMap,ye=ee&&!!m.sheenColorMap,xe=ee&&!!m.sheenRoughnessMap,Ae=!!m.specularMap,Be=!!m.specularColorMap,ze=!!m.specularIntensityMap,ve=V&&!!m.transmissionMap,Ue=V&&!!m.thicknessMap,st=!!m.gradientMap,pi=!!m.alphaMap,Ai=m.alphaTest>0,rn=!!m.alphaHash,jt=!!m.extensions,On=0;m.toneMapped&&(ne!==null&&ne.isXRRenderTarget!==!0||(On=r.toneMapping));let j={shaderID:F,shaderType:m.type,shaderName:m.name,vertexShader:W,fragmentShader:z,defines:m.defines,customVertexShaderID:Y,customFragmentShaderID:X,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:Q,batchingColor:Q&&y._colorsTexture!==null,instancing:ge,instancingColor:ge&&y.instanceColor!==null,instancingMorph:ge&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?r.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:wt,alphaToCoverage:!!m.alphaToCoverage,map:re,matcap:ue,envMap:pe,envMapMode:pe&&P.mapping,envMapCubeUVHeight:I,aoMap:fe,lightMap:E,bumpMap:A,normalMap:O,displacementMap:d&&U,emissiveMap:L,normalMapObjectSpace:O&&m.normalMapType===1,normalMapTangentSpace:O&&m.normalMapType===0,metalnessMap:N,roughnessMap:_,anisotropy:R,anisotropyMap:k,clearcoat:D,clearcoatMap:K,clearcoatNormalMap:se,clearcoatRoughnessMap:he,dispersion:Z,iridescence:B,iridescenceMap:ce,iridescenceThicknessMap:we,sheen:ee,sheenColorMap:ye,sheenRoughnessMap:xe,specularMap:Ae,specularColorMap:Be,specularIntensityMap:ze,transmission:V,transmissionMap:ve,thicknessMap:Ue,gradientMap:st,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:pi,alphaTest:Ai,alphaHash:rn,combine:m.combine,mapUv:re&&v(m.map.channel),aoMapUv:fe&&v(m.aoMap.channel),lightMapUv:E&&v(m.lightMap.channel),bumpMapUv:A&&v(m.bumpMap.channel),normalMapUv:O&&v(m.normalMap.channel),displacementMapUv:U&&v(m.displacementMap.channel),emissiveMapUv:L&&v(m.emissiveMap.channel),metalnessMapUv:N&&v(m.metalnessMap.channel),roughnessMapUv:_&&v(m.roughnessMap.channel),anisotropyMapUv:k&&v(m.anisotropyMap.channel),clearcoatMapUv:K&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:we&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:xe&&v(m.sheenRoughnessMap.channel),specularMapUv:Ae&&v(m.specularMap.channel),specularColorMapUv:Be&&v(m.specularColorMap.channel),specularIntensityMapUv:ze&&v(m.specularIntensityMap.channel),transmissionMapUv:ve&&v(m.transmissionMap.channel),thicknessMapUv:Ue&&v(m.thicknessMap.channel),alphaMapUv:pi&&v(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(O||R),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!M.attributes.uv&&(re||pi),fog:!!w,useFog:m.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:oe,skinning:y.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:te,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&b.length>0,shadowMapType:r.shadowMap.type,toneMapping:On,decodeVideoTexture:re&&m.map.isVideoTexture===!0&&Xe.getTransfer(m.map.colorSpace)===ot,decodeVideoTextureEmissive:L&&m.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(m.emissiveMap.colorSpace)===ot,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:jt&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&m.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return j.vertexUv1s=c.has(1),j.vertexUv2s=c.has(2),j.vertexUv3s=c.has(3),c.clear(),j},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let b in m.defines)g.push(b),g.push(m.defines[b]);return m.isRawShaderMaterial===!1&&((function(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)})(g,m),(function(b,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),b.push(o.mask)})(g,m),g.push(r.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],b;if(g){let x=gi[g];b=_i.clone(x.uniforms)}else b=m.uniforms;return b},acquireProgram:function(m,g){let b;for(let x=0,y=h.length;x<y;x++){let w=h[x];if(w.cacheKey===g){b=w,++b.usedTimes;break}}return b===void 0&&(b=new fb(r,g,m,a),h.push(b)),b},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function bb(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function vb(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Mf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function wf(){let r=[],e=0,t=[],n=[],i=[];function a(s,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},r[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=r.length;s<o;s++){let l=r[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||vb),n.length>1&&n.sort(o||Mf),i.length>1&&i.sort(o||Mf)}}}function xb(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new wf,r.set(e,[i])):t>=n.length?(i=new wf,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function yb(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new me};break;case"SpotLight":t={position:new T,direction:new T,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new T,halfWidth:new T,halfHeight:new T}}return r[e.id]=t,t}}}var _b=0;function Mb(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function wb(r){let e=new yb,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new T);let i=new T,a=new Te,s=new Te;return{setup:function(o){let l=0,c=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,d=0,p=0,f=0,v=0,m=0,g=0,b=0,x=0,y=0,w=0;o.sort(Mb);for(let S=0,P=o.length;S<P;S++){let I=o[S],F=I.color,H=I.intensity,G=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)l+=F.r*H,c+=F.g*H,h+=F.b*H;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],H);w++}else if(I.isDirectionalLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,X=t.get(I);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,n.directionalShadow[u]=X,n.directionalShadowMap[u]=W,n.directionalShadowMatrix[u]=I.shadow.matrix,m++}n.directional[u]=z,u++}else if(I.isSpotLight){let z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(F).multiplyScalar(H),z.distance=G,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[p]=z;let Y=I.shadow;if(I.map&&(n.spotLightMap[x]=I.map,x++,Y.updateMatrices(I),I.castShadow&&y++),n.spotLightMatrix[p]=Y.matrix,I.castShadow){let X=t.get(I);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,n.spotShadow[p]=X,n.spotShadowMap[p]=W,b++}p++}else if(I.isRectAreaLight){let z=e.get(I);z.color.copy(F).multiplyScalar(H),z.halfWidth.set(.5*I.width,0,0),z.halfHeight.set(0,.5*I.height,0),n.rectArea[f]=z,f++}else if(I.isPointLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let Y=I.shadow,X=t.get(I);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,X.shadowCameraNear=Y.camera.near,X.shadowCameraFar=Y.camera.far,n.pointShadow[d]=X,n.pointShadowMap[d]=W,n.pointShadowMatrix[d]=I.shadow.matrix,g++}n.point[d]=z,d++}else if(I.isHemisphereLight){let z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(H),z.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[v]=z,v++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let M=n.hash;M.directionalLength===u&&M.pointLength===d&&M.spotLength===p&&M.rectAreaLength===f&&M.hemiLength===v&&M.numDirectionalShadows===m&&M.numPointShadows===g&&M.numSpotShadows===b&&M.numSpotMaps===x&&M.numLightProbes===w||(n.directional.length=u,n.spot.length=p,n.rectArea.length=f,n.point.length=d,n.hemi.length=v,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=b+x-y,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=w,M.directionalLength=u,M.pointLength=d,M.spotLength=p,M.rectAreaLength=f,M.hemiLength=v,M.numDirectionalShadows=m,M.numPointShadows=g,M.numSpotShadows=b,M.numSpotMaps=x,M.numLightProbes=w,n.version=_b++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let g=o[v];if(g.isDirectionalLight){let b=n.directional[c];b.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(f),c++}else if(g.isSpotLight){let b=n.spot[u];b.position.setFromMatrixPosition(g.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(f),u++}else if(g.isRectAreaLight){let b=n.rectArea[d];b.position.setFromMatrixPosition(g.matrixWorld),b.position.applyMatrix4(f),s.identity(),a.copy(g.matrixWorld),a.premultiply(f),s.extractRotation(a),b.halfWidth.set(.5*g.width,0,0),b.halfHeight.set(0,.5*g.height,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(g.matrixWorld),b.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(g.matrixWorld),b.direction.transformDirection(f),p++}}},state:n}}function Sf(r){let e=new wb(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){i.camera=a,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){n.push(a)}}}function Sb(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),a;return i===void 0?(a=new Sf(r),e.set(t,[a])):n>=i.length?(a=new Sf(r),i.push(a)):a=i[n],a},dispose:function(){e=new WeakMap}}}var gu=class extends bn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bu=class extends bn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tb(r,e,t){let n=new Za,i=new ie,a=new ie,s=new it,o=new gu({depthPacking:3201}),l=new bu,c={},h=t.maxTextureSize,u={[Yu]:1,[nc]:0,[xn]:2},d=new et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Ne;f.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new He(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function b(M,S){let P=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Kt(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(S,null,P,d,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(S,null,P,p,v,null)}function x(M,S,P,I){let F=null,H=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(H!==void 0)F=H;else if(F=P.isPointLight===!0?l:o,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let G=F.uuid,W=S.uuid,z=c[G];z===void 0&&(z={},c[G]=z);let Y=z[W];Y===void 0&&(Y=F.clone(),z[W]=Y,S.addEventListener("dispose",w)),F=Y}return F.visible=S.visible,F.wireframe=S.wireframe,F.side=I===3?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:u[S.side],F.alphaMap=S.alphaMap,F.alphaTest=S.alphaTest,F.map=S.map,F.clipShadows=S.clipShadows,F.clippingPlanes=S.clippingPlanes,F.clipIntersection=S.clipIntersection,F.displacementMap=S.displacementMap,F.displacementScale=S.displacementScale,F.displacementBias=S.displacementBias,F.wireframeLinewidth=S.wireframeLinewidth,F.linewidth=S.linewidth,P.isPointLight===!0&&F.isMeshDistanceMaterial===!0&&(r.properties.get(F).light=P),F}function y(M,S,P,I,F){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===3)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let G=e.update(M),W=M.material;if(Array.isArray(W)){let z=G.groups;for(let Y=0,X=z.length;Y<X;Y++){let te=z[Y],ne=W[te.materialIndex];if(ne&&ne.visible){let oe=x(M,ne,I,F);M.onBeforeShadow(r,M,S,P,G,oe,te),r.renderBufferDirect(P,null,G,oe,M,te),M.onAfterShadow(r,M,S,P,G,oe,te)}}}else if(W.visible){let z=x(M,W,I,F);M.onBeforeShadow(r,M,S,P,G,z,null),r.renderBufferDirect(P,null,G,z,M,null),M.onAfterShadow(r,M,S,P,G,z,null)}}let H=M.children;for(let G=0,W=H.length;G<W;G++)y(H[G],S,P,I,F)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],I=M.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}this.render=function(M,S,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let I=r.getRenderTarget(),F=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),G=r.state;G.setBlending(0),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let W=g!==3&&this.type===3,z=g===3&&this.type!==3;for(let Y=0,X=M.length;Y<X;Y++){let te=M[Y],ne=te.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;i.copy(ne.mapSize);let oe=ne.getFrameExtents();if(i.multiply(oe),a.copy(ne.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/oe.x),i.x=a.x*oe.x,ne.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/oe.y),i.y=a.y*oe.y,ne.mapSize.y=a.y)),ne.map===null||W===!0||z===!0){let Q=this.type!==3?{minFilter:mn,magFilter:mn}:{};ne.map!==null&&ne.map.dispose(),ne.map=new Kt(i.x,i.y,Q),ne.map.texture.name=te.name+".shadowMap",ne.camera.updateProjectionMatrix()}r.setRenderTarget(ne.map),r.clear();let ge=ne.getViewportCount();for(let Q=0;Q<ge;Q++){let re=ne.getViewport(Q);s.set(a.x*re.x,a.y*re.y,a.x*re.z,a.y*re.w),G.viewport(s),ne.updateMatrices(te,Q),n=ne.getFrustum(),y(S,P,ne.camera,te,this.type)}ne.isPointLightShadow!==!0&&this.type===3&&b(ne,P),ne.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(I,F,H)}}var Ab={[A0]:1,[R0]:6,[P0]:7,[C0]:5,[E0]:0,[L0]:2,[D0]:4,[I0]:3};function Eb(r,e){let t=new function(){let _=!1,R=new it,D=null,Z=new it(0,0,0,0);return{setMask:function(B){D===B||_||(r.colorMask(B,B,B,B),D=B)},setLocked:function(B){_=B},setClear:function(B,ee,V,k,K){K===!0&&(B*=k,ee*=k,V*=k),R.set(B,ee,V,k),Z.equals(R)===!1&&(r.clearColor(B,ee,V,k),Z.copy(R))},reset:function(){_=!1,D=null,Z.set(-1,0,0,0)}}},n=new function(){let _=!1,R=!1,D=null,Z=null,B=null;return{setReversed:function(ee){if(R!==ee){let V=e.get("EXT_clip_control");R?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT);let k=B;B=null,this.setClear(k)}R=ee},getReversed:function(){return R},setTest:function(ee){ee?pe(r.DEPTH_TEST):fe(r.DEPTH_TEST)},setMask:function(ee){D===ee||_||(r.depthMask(ee),D=ee)},setFunc:function(ee){if(R&&(ee=Ab[ee]),Z!==ee){switch(ee){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}Z=ee}},setLocked:function(ee){_=ee},setClear:function(ee){B!==ee&&(R&&(ee=1-ee),r.clearDepth(ee),B=ee)},reset:function(){_=!1,D=null,Z=null,B=null,R=!1}}},i=new function(){let _=!1,R=null,D=null,Z=null,B=null,ee=null,V=null,k=null,K=null;return{setTest:function(se){_||(se?pe(r.STENCIL_TEST):fe(r.STENCIL_TEST))},setMask:function(se){R===se||_||(r.stencilMask(se),R=se)},setFunc:function(se,he,ce){D===se&&Z===he&&B===ce||(r.stencilFunc(se,he,ce),D=se,Z=he,B=ce)},setOp:function(se,he,ce){ee===se&&V===he&&k===ce||(r.stencilOp(se,he,ce),ee=se,V=he,k=ce)},setLocked:function(se){_=se},setClear:function(se){K!==se&&(r.clearStencil(se),K=se)},reset:function(){_=!1,R=null,D=null,Z=null,B=null,ee=null,V=null,k=null,K=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,v=null,m=null,g=null,b=null,x=null,y=new me(0,0,0),w=0,M=!1,S=null,P=null,I=null,F=null,H=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,z=0,Y=r.getParameter(r.VERSION);Y.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=z>=1):Y.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=z>=2);let X=null,te={},ne=r.getParameter(r.SCISSOR_BOX),oe=r.getParameter(r.VIEWPORT),ge=new it().fromArray(ne),Q=new it().fromArray(oe);function re(_,R,D,Z){let B=new Uint8Array(4),ee=r.createTexture();r.bindTexture(_,ee),r.texParameteri(_,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(_,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let V=0;V<D;V++)_===r.TEXTURE_3D||_===r.TEXTURE_2D_ARRAY?r.texImage3D(R,0,r.RGBA,1,1,Z,0,r.RGBA,r.UNSIGNED_BYTE,B):r.texImage2D(R+V,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,B);return ee}let ue={};function pe(_){o[_]!==!0&&(r.enable(_),o[_]=!0)}function fe(_){o[_]!==!1&&(r.disable(_),o[_]=!1)}ue[r.TEXTURE_2D]=re(r.TEXTURE_2D,r.TEXTURE_2D,1),ue[r.TEXTURE_CUBE_MAP]=re(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[r.TEXTURE_2D_ARRAY]=re(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ue[r.TEXTURE_3D]=re(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),pe(r.DEPTH_TEST),n.setFunc(3),U(!1),L(1),pe(r.CULL_FACE),O(0);let E={[Wr]:r.FUNC_ADD,[u0]:r.FUNC_SUBTRACT,[d0]:r.FUNC_REVERSE_SUBTRACT};E[103]=r.MIN,E[104]=r.MAX;let A={[p0]:r.ZERO,[f0]:r.ONE,[m0]:r.SRC_COLOR,[Eh]:r.SRC_ALPHA,[_0]:r.SRC_ALPHA_SATURATE,[x0]:r.DST_COLOR,[b0]:r.DST_ALPHA,[g0]:r.ONE_MINUS_SRC_COLOR,[Rh]:r.ONE_MINUS_SRC_ALPHA,[y0]:r.ONE_MINUS_DST_COLOR,[v0]:r.ONE_MINUS_DST_ALPHA,[M0]:r.CONSTANT_COLOR,[w0]:r.ONE_MINUS_CONSTANT_COLOR,[S0]:r.CONSTANT_ALPHA,[T0]:r.ONE_MINUS_CONSTANT_ALPHA};function O(_,R,D,Z,B,ee,V,k,K,se){if(_!==0){if(d===!1&&(pe(r.BLEND),d=!0),_===5)B=B||R,ee=ee||D,V=V||Z,R===f&&B===g||(r.blendEquationSeparate(E[R],E[B]),f=R,g=B),D===v&&Z===m&&ee===b&&V===x||(r.blendFuncSeparate(A[D],A[Z],A[ee],A[V]),v=D,m=Z,b=ee,x=V),k.equals(y)!==!1&&K===w||(r.blendColor(k.r,k.g,k.b,K),y.copy(k),w=K),p=_,M=!1;else if(_!==p||se!==M){if(f===Wr&&g===Wr||(r.blendEquation(r.FUNC_ADD),f=Wr,g=Wr),se)switch(_){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",_)}else switch(_){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",_)}v=null,m=null,b=null,x=null,y.set(0,0,0),w=0,p=_,M=se}}else d===!0&&(fe(r.BLEND),d=!1)}function U(_){S!==_&&(_?r.frontFace(r.CW):r.frontFace(r.CCW),S=_)}function L(_){_!==0?(pe(r.CULL_FACE),_!==P&&(_===1?r.cullFace(r.BACK):_===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):fe(r.CULL_FACE),P=_}function N(_,R,D){_?(pe(r.POLYGON_OFFSET_FILL),F===R&&H===D||(r.polygonOffset(R,D),F=R,H=D)):fe(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:pe,disable:fe,bindFramebuffer:function(_,R){return l[_]!==R&&(r.bindFramebuffer(_,R),l[_]=R,_===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=R),_===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=R),!0)},drawBuffers:function(_,R){let D=h,Z=!1;if(_){D=c.get(R),D===void 0&&(D=[],c.set(R,D));let B=_.textures;if(D.length!==B.length||D[0]!==r.COLOR_ATTACHMENT0){for(let ee=0,V=B.length;ee<V;ee++)D[ee]=r.COLOR_ATTACHMENT0+ee;D.length=B.length,Z=!0}}else D[0]!==r.BACK&&(D[0]=r.BACK,Z=!0);Z&&r.drawBuffers(D)},useProgram:function(_){return u!==_&&(r.useProgram(_),u=_,!0)},setBlending:O,setMaterial:function(_,R){_.side===2?fe(r.CULL_FACE):pe(r.CULL_FACE);let D=_.side===1;R&&(D=!D),U(D),_.blending===1&&_.transparent===!1?O(0):O(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),n.setFunc(_.depthFunc),n.setTest(_.depthTest),n.setMask(_.depthWrite),t.setMask(_.colorWrite);let Z=_.stencilWrite;i.setTest(Z),Z&&(i.setMask(_.stencilWriteMask),i.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),i.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),N(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?pe(r.SAMPLE_ALPHA_TO_COVERAGE):fe(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:U,setCullFace:L,setLineWidth:function(_){_!==I&&(W&&r.lineWidth(_),I=_)},setPolygonOffset:N,setScissorTest:function(_){_?pe(r.SCISSOR_TEST):fe(r.SCISSOR_TEST)},activeTexture:function(_){_===void 0&&(_=r.TEXTURE0+G-1),X!==_&&(r.activeTexture(_),X=_)},bindTexture:function(_,R,D){D===void 0&&(D=X===null?r.TEXTURE0+G-1:X);let Z=te[D];Z===void 0&&(Z={type:void 0,texture:void 0},te[D]=Z),Z.type===_&&Z.texture===R||(X!==D&&(r.activeTexture(D),X=D),r.bindTexture(_,R||ue[_]),Z.type=_,Z.texture=R)},unbindTexture:function(){let _=te[X];_!==void 0&&_.type!==void 0&&(r.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},updateUBOMapping:function(_,R){let D=s.get(R);D===void 0&&(D=new WeakMap,s.set(R,D));let Z=D.get(_);Z===void 0&&(Z=r.getUniformBlockIndex(R,_.name),D.set(_,Z))},uniformBlockBinding:function(_,R){let D=s.get(R).get(_);a.get(R)!==D&&(r.uniformBlockBinding(R,D,_.__bindingPointIndex),a.set(R,D))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(_){console.error("THREE.WebGLState:",_)}},scissor:function(_){ge.equals(_)===!1&&(r.scissor(_.x,_.y,_.z,_.w),ge.copy(_))},viewport:function(_){Q.equals(_)===!1&&(r.viewport(_.x,_.y,_.z,_.w),Q.copy(_))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},X=null,te={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,v=null,m=null,g=null,b=null,x=null,y=new me(0,0,0),w=0,M=!1,S=null,P=null,I=null,F=null,H=null,ge.set(0,0,r.canvas.width,r.canvas.height),Q.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function Tf(r,e,t,n){let i=(function(a){switch(a){case hr:case lm:return{byteLength:1,components:1};case Qs:case cm:case oi:return{byteLength:2,components:1};case Qu:case $u:return{byteLength:2,components:4};case Xr:case Zu:case ni:return{byteLength:4,components:1};case hm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(n);switch(t){case um:case pm:return r*e;case fm:return r*e*2;case ed:case td:return r*e/i.components*i.byteLength;case mm:case nd:return r*e*2/i.components*i.byteLength;case dm:return r*e*3/i.components*i.byteLength;case ii:case id:return r*e*4/i.components*i.byteLength;case wl:case Sl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Tl:case Al:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Lh:case Uh:return Math.max(r,16)*Math.max(e,8)/4;case Ih:case Dh:return Math.max(r,8)*Math.max(e,8)/2;case Nh:case kh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Oh:case Fh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Bh:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case zh:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case jh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case qh:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Yh:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Jh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Zh:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case El:case Qh:case $h:return Math.ceil(r/4)*Math.ceil(e/4)*16;case gm:case eu:return Math.ceil(r/4)*Math.ceil(e/4)*8;case tu:case nu:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rb(r,e,t,n,i,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,A){return p?new OffscreenCanvas(E,A):eo("canvas")}function v(E,A,O){let U=1,L=fe(E);if((L.width>O||L.height>O)&&(U=O/Math.max(L.width,L.height)),U<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let N=Math.floor(U*L.width),_=Math.floor(U*L.height);u===void 0&&(u=f(N,_));let R=A?f(N,_):u;return R.width=N,R.height=_,R.getContext("2d").drawImage(E,0,0,N,_),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+N+"x"+_+")."),R}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),E}return E}function m(E){return E.generateMipmaps}function g(E){r.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?r.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(E,A,O,U,L=!1){if(E!==null){if(r[E]!==void 0)return r[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let N=A;if(A===r.RED&&(O===r.FLOAT&&(N=r.R32F),O===r.HALF_FLOAT&&(N=r.R16F),O===r.UNSIGNED_BYTE&&(N=r.R8)),A===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(N=r.R8UI),O===r.UNSIGNED_SHORT&&(N=r.R16UI),O===r.UNSIGNED_INT&&(N=r.R32UI),O===r.BYTE&&(N=r.R8I),O===r.SHORT&&(N=r.R16I),O===r.INT&&(N=r.R32I)),A===r.RG&&(O===r.FLOAT&&(N=r.RG32F),O===r.HALF_FLOAT&&(N=r.RG16F),O===r.UNSIGNED_BYTE&&(N=r.RG8)),A===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(N=r.RG8UI),O===r.UNSIGNED_SHORT&&(N=r.RG16UI),O===r.UNSIGNED_INT&&(N=r.RG32UI),O===r.BYTE&&(N=r.RG8I),O===r.SHORT&&(N=r.RG16I),O===r.INT&&(N=r.RG32I)),A===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(N=r.RGB8UI),O===r.UNSIGNED_SHORT&&(N=r.RGB16UI),O===r.UNSIGNED_INT&&(N=r.RGB32UI),O===r.BYTE&&(N=r.RGB8I),O===r.SHORT&&(N=r.RGB16I),O===r.INT&&(N=r.RGB32I)),A===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(N=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(N=r.RGBA16UI),O===r.UNSIGNED_INT&&(N=r.RGBA32UI),O===r.BYTE&&(N=r.RGBA8I),O===r.SHORT&&(N=r.RGBA16I),O===r.INT&&(N=r.RGBA32I)),A===r.RGB&&O===r.UNSIGNED_INT_5_9_9_9_REV&&(N=r.RGB9_E5),A===r.RGBA){let _=L?sc:Xe.getTransfer(U);O===r.FLOAT&&(N=r.RGBA32F),O===r.HALF_FLOAT&&(N=r.RGBA16F),O===r.UNSIGNED_BYTE&&(N=_===ot?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(N=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(N=r.RGB5_A1)}return N!==r.R16F&&N!==r.R32F&&N!==r.RG16F&&N!==r.RG32F&&N!==r.RGBA16F&&N!==r.RGBA32F||e.get("EXT_color_buffer_float"),N}function y(E,A){let O;return E?A===null||A===Xr||A===Wa?O=r.DEPTH24_STENCIL8:A===ni?O=r.DEPTH32F_STENCIL8:A===Qs&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Xr||A===Wa?O=r.DEPTH_COMPONENT24:A===ni?O=r.DEPTH_COMPONENT32F:A===Qs&&(O=r.DEPTH_COMPONENT16),O}function w(E,A){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==mn&&E.minFilter!==En?Math.log2(Math.max(A.width,A.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?A.mipmaps.length:1}function M(E){let A=E.target;A.removeEventListener("dispose",M),(function(O){let U=n.get(O);if(U.__webglInit===void 0)return;let L=O.source,N=d.get(L);if(N){let _=N[U.__cacheKey];_.usedTimes--,_.usedTimes===0&&P(O),Object.keys(N).length===0&&d.delete(L)}n.remove(O)})(A),A.isVideoTexture&&h.delete(A)}function S(E){let A=E.target;A.removeEventListener("dispose",S),(function(O){let U=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(U.__webglFramebuffer[N]))for(let _=0;_<U.__webglFramebuffer[N].length;_++)r.deleteFramebuffer(U.__webglFramebuffer[N][_]);else r.deleteFramebuffer(U.__webglFramebuffer[N]);U.__webglDepthbuffer&&r.deleteRenderbuffer(U.__webglDepthbuffer[N])}else{if(Array.isArray(U.__webglFramebuffer))for(let N=0;N<U.__webglFramebuffer.length;N++)r.deleteFramebuffer(U.__webglFramebuffer[N]);else r.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&r.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&r.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let N=0;N<U.__webglColorRenderbuffer.length;N++)U.__webglColorRenderbuffer[N]&&r.deleteRenderbuffer(U.__webglColorRenderbuffer[N]);U.__webglDepthRenderbuffer&&r.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let L=O.textures;for(let N=0,_=L.length;N<_;N++){let R=n.get(L[N]);R.__webglTexture&&(r.deleteTexture(R.__webglTexture),s.memory.textures--),n.remove(L[N])}n.remove(O)})(A)}function P(E){let A=n.get(E);r.deleteTexture(A.__webglTexture);let O=E.source;delete d.get(O)[A.__cacheKey],s.memory.textures--}let I=0;function F(E,A){let O=n.get(E);if(E.isVideoTexture&&(function(U){let L=s.render.frame;h.get(U)!==L&&(h.set(U,L),U.update())})(E),E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){let U=E.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(U.complete!==!1)return void X(O,E,A);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+A)}let H={[ri]:r.REPEAT,[qr]:r.CLAMP_TO_EDGE,[Zs]:r.MIRRORED_REPEAT},G={[mn]:r.NEAREST,[Ju]:r.NEAREST_MIPMAP_NEAREST,[Na]:r.NEAREST_MIPMAP_LINEAR,[En]:r.LINEAR,[qs]:r.LINEAR_MIPMAP_NEAREST,[Ui]:r.LINEAR_MIPMAP_LINEAR},W={[k0]:r.NEVER,[H0]:r.ALWAYS,[O0]:r.LESS,[B0]:r.LEQUAL,[F0]:r.EQUAL,[V0]:r.GEQUAL,[z0]:r.GREATER,[G0]:r.NOTEQUAL};function z(E,A){if(A.type!==ni||e.has("OES_texture_float_linear")!==!1||A.magFilter!==En&&A.magFilter!==qs&&A.magFilter!==Na&&A.magFilter!==Ui&&A.minFilter!==En&&A.minFilter!==qs&&A.minFilter!==Na&&A.minFilter!==Ui||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(E,r.TEXTURE_WRAP_S,H[A.wrapS]),r.texParameteri(E,r.TEXTURE_WRAP_T,H[A.wrapT]),E!==r.TEXTURE_3D&&E!==r.TEXTURE_2D_ARRAY||r.texParameteri(E,r.TEXTURE_WRAP_R,H[A.wrapR]),r.texParameteri(E,r.TEXTURE_MAG_FILTER,G[A.magFilter]),r.texParameteri(E,r.TEXTURE_MIN_FILTER,G[A.minFilter]),A.compareFunction&&(r.texParameteri(E,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(E,r.TEXTURE_COMPARE_FUNC,W[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===mn||A.minFilter!==Na&&A.minFilter!==Ui||A.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");r.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Y(E,A){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,A.addEventListener("dispose",M));let U=A.source,L=d.get(U);L===void 0&&(L={},d.set(U,L));let N=(function(_){let R=[];return R.push(_.wrapS),R.push(_.wrapT),R.push(_.wrapR||0),R.push(_.magFilter),R.push(_.minFilter),R.push(_.anisotropy),R.push(_.internalFormat),R.push(_.format),R.push(_.type),R.push(_.generateMipmaps),R.push(_.premultiplyAlpha),R.push(_.flipY),R.push(_.unpackAlignment),R.push(_.colorSpace),R.join()})(A);if(N!==E.__cacheKey){L[N]===void 0&&(L[N]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,O=!0),L[N].usedTimes++;let _=L[E.__cacheKey];_!==void 0&&(L[E.__cacheKey].usedTimes--,_.usedTimes===0&&P(A)),E.__cacheKey=N,E.__webglTexture=L[N].texture}return O}function X(E,A,O){let U=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(U=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(U=r.TEXTURE_3D);let L=Y(E,A),N=A.source;t.bindTexture(U,E.__webglTexture,r.TEXTURE0+O);let _=n.get(N);if(N.version!==_.__version||L===!0){t.activeTexture(r.TEXTURE0+O);let R=Xe.getPrimaries(Xe.workingColorSpace),D=A.colorSpace===Ua?null:Xe.getPrimaries(A.colorSpace),Z=A.colorSpace===Ua||R===D?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let B=v(A.image,!1,i.maxTextureSize);B=pe(A,B);let ee=a.convert(A.format,A.colorSpace),V=a.convert(A.type),k,K=x(A.internalFormat,ee,V,A.colorSpace,A.isVideoTexture);z(U,A);let se=A.mipmaps,he=A.isVideoTexture!==!0,ce=_.__version===void 0||L===!0,we=N.dataReady,ye=w(A,B);if(A.isDepthTexture)K=y(A.format===ja,A.type),ce&&(he?t.texStorage2D(r.TEXTURE_2D,1,K,B.width,B.height):t.texImage2D(r.TEXTURE_2D,0,K,B.width,B.height,0,ee,V,null));else if(A.isDataTexture)if(se.length>0){he&&ce&&t.texStorage2D(r.TEXTURE_2D,ye,K,se[0].width,se[0].height);for(let xe=0,Ae=se.length;xe<Ae;xe++)k=se[xe],he?we&&t.texSubImage2D(r.TEXTURE_2D,xe,0,0,k.width,k.height,ee,V,k.data):t.texImage2D(r.TEXTURE_2D,xe,K,k.width,k.height,0,ee,V,k.data);A.generateMipmaps=!1}else he?(ce&&t.texStorage2D(r.TEXTURE_2D,ye,K,B.width,B.height),we&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,B.width,B.height,ee,V,B.data)):t.texImage2D(r.TEXTURE_2D,0,K,B.width,B.height,0,ee,V,B.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){he&&ce&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ye,K,se[0].width,se[0].height,B.depth);for(let xe=0,Ae=se.length;xe<Ae;xe++)if(k=se[xe],A.format!==ii)if(ee!==null)if(he){if(we)if(A.layerUpdates.size>0){let Be=Tf(k.width,k.height,A.format,A.type);for(let ze of A.layerUpdates){let ve=k.data.subarray(ze*Be/k.data.BYTES_PER_ELEMENT,(ze+1)*Be/k.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,ze,k.width,k.height,1,ee,ve)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,0,k.width,k.height,B.depth,ee,k.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,xe,K,k.width,k.height,B.depth,0,k.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?we&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,0,k.width,k.height,B.depth,ee,V,k.data):t.texImage3D(r.TEXTURE_2D_ARRAY,xe,K,k.width,k.height,B.depth,0,ee,V,k.data)}else{he&&ce&&t.texStorage2D(r.TEXTURE_2D,ye,K,se[0].width,se[0].height);for(let xe=0,Ae=se.length;xe<Ae;xe++)k=se[xe],A.format!==ii?ee!==null?he?we&&t.compressedTexSubImage2D(r.TEXTURE_2D,xe,0,0,k.width,k.height,ee,k.data):t.compressedTexImage2D(r.TEXTURE_2D,xe,K,k.width,k.height,0,k.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?we&&t.texSubImage2D(r.TEXTURE_2D,xe,0,0,k.width,k.height,ee,V,k.data):t.texImage2D(r.TEXTURE_2D,xe,K,k.width,k.height,0,ee,V,k.data)}else if(A.isDataArrayTexture)if(he){if(ce&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ye,K,B.width,B.height,B.depth),we)if(A.layerUpdates.size>0){let xe=Tf(B.width,B.height,A.format,A.type);for(let Ae of A.layerUpdates){let Be=B.data.subarray(Ae*xe/B.data.BYTES_PER_ELEMENT,(Ae+1)*xe/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ae,B.width,B.height,1,ee,V,Be)}A.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,ee,V,B.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,K,B.width,B.height,B.depth,0,ee,V,B.data);else if(A.isData3DTexture)he?(ce&&t.texStorage3D(r.TEXTURE_3D,ye,K,B.width,B.height,B.depth),we&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,ee,V,B.data)):t.texImage3D(r.TEXTURE_3D,0,K,B.width,B.height,B.depth,0,ee,V,B.data);else if(A.isFramebufferTexture){if(ce)if(he)t.texStorage2D(r.TEXTURE_2D,ye,K,B.width,B.height);else{let xe=B.width,Ae=B.height;for(let Be=0;Be<ye;Be++)t.texImage2D(r.TEXTURE_2D,Be,K,xe,Ae,0,ee,V,null),xe>>=1,Ae>>=1}}else if(se.length>0){if(he&&ce){let xe=fe(se[0]);t.texStorage2D(r.TEXTURE_2D,ye,K,xe.width,xe.height)}for(let xe=0,Ae=se.length;xe<Ae;xe++)k=se[xe],he?we&&t.texSubImage2D(r.TEXTURE_2D,xe,0,0,ee,V,k):t.texImage2D(r.TEXTURE_2D,xe,K,ee,V,k);A.generateMipmaps=!1}else if(he){if(ce){let xe=fe(B);t.texStorage2D(r.TEXTURE_2D,ye,K,xe.width,xe.height)}we&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ee,V,B)}else t.texImage2D(r.TEXTURE_2D,0,K,ee,V,B);m(A)&&g(U),_.__version=N.version,A.onUpdate&&A.onUpdate(A)}E.__version=A.version}function te(E,A,O,U,L,N){let _=a.convert(O.format,O.colorSpace),R=a.convert(O.type),D=x(O.internalFormat,_,R,O.colorSpace),Z=n.get(A),B=n.get(O);if(B.__renderTarget=A,!Z.__hasExternalTextures){let ee=Math.max(1,A.width>>N),V=Math.max(1,A.height>>N);L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?t.texImage3D(L,N,D,ee,V,A.depth,0,_,R,null):t.texImage2D(L,N,D,ee,V,0,_,R,null)}t.bindFramebuffer(r.FRAMEBUFFER,E),ue(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,U,L,B.__webglTexture,0,re(A)):(L===r.TEXTURE_2D||L>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,U,L,B.__webglTexture,N),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ne(E,A,O){if(r.bindRenderbuffer(r.RENDERBUFFER,E),A.depthBuffer){let U=A.depthTexture,L=U&&U.isDepthTexture?U.type:null,N=y(A.stencilBuffer,L),_=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,R=re(A);ue(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,R,N,A.width,A.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,R,N,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,N,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,_,r.RENDERBUFFER,E)}else{let U=A.textures;for(let L=0;L<U.length;L++){let N=U[L],_=a.convert(N.format,N.colorSpace),R=a.convert(N.type),D=x(N.internalFormat,_,R,N.colorSpace),Z=re(A);O&&ue(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Z,D,A.width,A.height):ue(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Z,D,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,D,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function oe(E){let A=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==E.depthTexture){let U=E.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),U){let L=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,U.removeEventListener("dispose",L)};U.addEventListener("dispose",L),A.__depthDisposeCallback=L}A.__boundDepthTexture=U}if(E.depthTexture&&!A.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");(function(U,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,U),!L.depthTexture||!L.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=n.get(L.depthTexture);N.__renderTarget=L,N.__webglTexture&&L.depthTexture.image.width===L.width&&L.depthTexture.image.height===L.height||(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),F(L.depthTexture,0);let _=N.__webglTexture,R=re(L);if(L.depthTexture.format===$s)ue(L)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,_,0,R):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,_,0);else{if(L.depthTexture.format!==ja)throw new Error("Unknown depthTexture format");ue(L)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,_,0,R):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,_,0)}})(A.__webglFramebuffer,E)}else if(O){A.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[U]),A.__webglDepthbuffer[U]===void 0)A.__webglDepthbuffer[U]=r.createRenderbuffer(),ne(A.__webglDepthbuffer[U],E,!1);else{let L=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,N=A.__webglDepthbuffer[U];r.bindRenderbuffer(r.RENDERBUFFER,N),r.framebufferRenderbuffer(r.FRAMEBUFFER,L,r.RENDERBUFFER,N)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),ne(A.__webglDepthbuffer,E,!1);else{let U=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,L=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,L),r.framebufferRenderbuffer(r.FRAMEBUFFER,U,r.RENDERBUFFER,L)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let ge=[],Q=[];function re(E){return Math.min(i.maxSamples,E.samples)}function ue(E){let A=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function pe(E,A){let O=E.colorSpace,U=E.format,L=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==wt&&O!==Ua&&(Xe.getTransfer(O)===ot?U===ii&&L===hr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),A}function fe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=I;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),I+=1,E},this.resetTextureUnits=function(){I=0},this.setTexture2D=F,this.setTexture2DArray=function(E,A){let O=n.get(E);E.version>0&&O.__version!==E.version?X(O,E,A):t.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+A)},this.setTexture3D=function(E,A){let O=n.get(E);E.version>0&&O.__version!==E.version?X(O,E,A):t.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+A)},this.setTextureCube=function(E,A){let O=n.get(E);E.version>0&&O.__version!==E.version?(function(U,L,N){if(L.image.length!==6)return;let _=Y(U,L),R=L.source;t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+N);let D=n.get(R);if(R.version!==D.__version||_===!0){t.activeTexture(r.TEXTURE0+N);let Z=Xe.getPrimaries(Xe.workingColorSpace),B=L.colorSpace===Ua?null:Xe.getPrimaries(L.colorSpace),ee=L.colorSpace===Ua||Z===B?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,L.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,L.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let V=L.isCompressedTexture||L.image[0].isCompressedTexture,k=L.image[0]&&L.image[0].isDataTexture,K=[];for(let ve=0;ve<6;ve++)K[ve]=V||k?k?L.image[ve].image:L.image[ve]:v(L.image[ve],!0,i.maxCubemapSize),K[ve]=pe(L,K[ve]);let se=K[0],he=a.convert(L.format,L.colorSpace),ce=a.convert(L.type),we=x(L.internalFormat,he,ce,L.colorSpace),ye=L.isVideoTexture!==!0,xe=D.__version===void 0||_===!0,Ae=R.dataReady,Be,ze=w(L,se);if(z(r.TEXTURE_CUBE_MAP,L),V){ye&&xe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ze,we,se.width,se.height);for(let ve=0;ve<6;ve++){Be=K[ve].mipmaps;for(let Ue=0;Ue<Be.length;Ue++){let st=Be[Ue];L.format!==ii?he!==null?ye?Ae&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,0,0,st.width,st.height,he,st.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,we,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?Ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,0,0,st.width,st.height,he,ce,st.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,we,st.width,st.height,0,he,ce,st.data)}}}else{if(Be=L.mipmaps,ye&&xe){Be.length>0&&ze++;let ve=fe(K[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ze,we,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(k){ye?Ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,K[ve].width,K[ve].height,he,ce,K[ve].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,we,K[ve].width,K[ve].height,0,he,ce,K[ve].data);for(let Ue=0;Ue<Be.length;Ue++){let st=Be[Ue].image[ve].image;ye?Ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,0,0,st.width,st.height,he,ce,st.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,we,st.width,st.height,0,he,ce,st.data)}}else{ye?Ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,he,ce,K[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,we,he,ce,K[ve]);for(let Ue=0;Ue<Be.length;Ue++){let st=Be[Ue];ye?Ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,0,0,he,ce,st.image[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,we,he,ce,st.image[ve])}}}m(L)&&g(r.TEXTURE_CUBE_MAP),D.__version=R.version,L.onUpdate&&L.onUpdate(L)}U.__version=L.version})(O,E,A):t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+A)},this.rebindTextures=function(E,A,O){let U=n.get(E);A!==void 0&&te(U.__webglFramebuffer,E,E.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&oe(E)},this.setupRenderTarget=function(E){let A=E.texture,O=n.get(E),U=n.get(A);E.addEventListener("dispose",S);let L=E.textures,N=E.isWebGLCubeRenderTarget===!0,_=L.length>1;if(_||(U.__webglTexture===void 0&&(U.__webglTexture=r.createTexture()),U.__version=A.version,s.memory.textures++),N){O.__webglFramebuffer=[];for(let R=0;R<6;R++)if(A.mipmaps&&A.mipmaps.length>0){O.__webglFramebuffer[R]=[];for(let D=0;D<A.mipmaps.length;D++)O.__webglFramebuffer[R][D]=r.createFramebuffer()}else O.__webglFramebuffer[R]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){O.__webglFramebuffer=[];for(let R=0;R<A.mipmaps.length;R++)O.__webglFramebuffer[R]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(_)for(let R=0,D=L.length;R<D;R++){let Z=n.get(L[R]);Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture(),s.memory.textures++)}if(E.samples>0&&ue(E)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let R=0;R<L.length;R++){let D=L[R];O.__webglColorRenderbuffer[R]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[R]);let Z=a.convert(D.format,D.colorSpace),B=a.convert(D.type),ee=x(D.internalFormat,Z,B,D.colorSpace,E.isXRRenderTarget===!0),V=re(E);r.renderbufferStorageMultisample(r.RENDERBUFFER,V,ee,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+R,r.RENDERBUFFER,O.__webglColorRenderbuffer[R])}r.bindRenderbuffer(r.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),ne(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(N){t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture),z(r.TEXTURE_CUBE_MAP,A);for(let R=0;R<6;R++)if(A.mipmaps&&A.mipmaps.length>0)for(let D=0;D<A.mipmaps.length;D++)te(O.__webglFramebuffer[R][D],E,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+R,D);else te(O.__webglFramebuffer[R],E,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+R,0);m(A)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_){for(let R=0,D=L.length;R<D;R++){let Z=L[R],B=n.get(Z);t.bindTexture(r.TEXTURE_2D,B.__webglTexture),z(r.TEXTURE_2D,Z),te(O.__webglFramebuffer,E,Z,r.COLOR_ATTACHMENT0+R,r.TEXTURE_2D,0),m(Z)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let R=r.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(R=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(R,U.__webglTexture),z(R,A),A.mipmaps&&A.mipmaps.length>0)for(let D=0;D<A.mipmaps.length;D++)te(O.__webglFramebuffer[D],E,A,r.COLOR_ATTACHMENT0,R,D);else te(O.__webglFramebuffer,E,A,r.COLOR_ATTACHMENT0,R,0);m(A)&&g(R),t.unbindTexture()}E.depthBuffer&&oe(E)},this.updateRenderTargetMipmap=function(E){let A=E.textures;for(let O=0,U=A.length;O<U;O++){let L=A[O];if(m(L)){let N=b(E),_=n.get(L).__webglTexture;t.bindTexture(N,_),g(N),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(ue(E)===!1){let A=E.textures,O=E.width,U=E.height,L=r.COLOR_BUFFER_BIT,N=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_=n.get(E),R=A.length>1;if(R)for(let D=0;D<A.length;D++)t.bindFramebuffer(r.FRAMEBUFFER,_.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,_.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,_.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,_.__webglFramebuffer);for(let D=0;D<A.length;D++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(L|=r.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(L|=r.STENCIL_BUFFER_BIT)),R){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,_.__webglColorRenderbuffer[D]);let Z=n.get(A[D]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Z,0)}r.blitFramebuffer(0,0,O,U,0,0,O,U,L,r.NEAREST),l===!0&&(ge.length=0,Q.length=0,ge.push(r.COLOR_ATTACHMENT0+D),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ge.push(N),Q.push(N),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Q)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),R)for(let D=0;D<A.length;D++){t.bindFramebuffer(r.FRAMEBUFFER,_.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,_.__webglColorRenderbuffer[D]);let Z=n.get(A[D]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,_.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.TEXTURE_2D,Z,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,_.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let A=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}},this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ue}function Cb(r,e){return{convert:function(t,n=""){let i,a=Xe.getTransfer(n);if(t===hr)return r.UNSIGNED_BYTE;if(t===Qu)return r.UNSIGNED_SHORT_4_4_4_4;if(t===$u)return r.UNSIGNED_SHORT_5_5_5_1;if(t===hm)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===lm)return r.BYTE;if(t===cm)return r.SHORT;if(t===Qs)return r.UNSIGNED_SHORT;if(t===Zu)return r.INT;if(t===Xr)return r.UNSIGNED_INT;if(t===ni)return r.FLOAT;if(t===oi)return r.HALF_FLOAT;if(t===um)return r.ALPHA;if(t===dm)return r.RGB;if(t===ii)return r.RGBA;if(t===pm)return r.LUMINANCE;if(t===fm)return r.LUMINANCE_ALPHA;if(t===$s)return r.DEPTH_COMPONENT;if(t===ja)return r.DEPTH_STENCIL;if(t===ed)return r.RED;if(t===td)return r.RED_INTEGER;if(t===mm)return r.RG;if(t===nd)return r.RG_INTEGER;if(t===id)return r.RGBA_INTEGER;if(t===wl||t===Sl||t===Tl||t===Al)if(a===ot){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===wl)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Sl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Tl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Al)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===wl)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Sl)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Tl)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Al)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Ih||t===Lh||t===Dh||t===Uh){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===Ih)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Lh)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Dh)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Uh)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Nh||t===kh||t===Oh){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Nh||t===kh)return a===ot?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Oh)return a===ot?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Fh||t===Bh||t===zh||t===Gh||t===Vh||t===Hh||t===Wh||t===jh||t===qh||t===Xh||t===Kh||t===Yh||t===Jh||t===Zh){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Fh)return a===ot?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Bh)return a===ot?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===zh)return a===ot?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Gh)return a===ot?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Vh)return a===ot?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Hh)return a===ot?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Wh)return a===ot?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===jh)return a===ot?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===qh)return a===ot?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Xh)return a===ot?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Kh)return a===ot?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Yh)return a===ot?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Jh)return a===ot?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Zh)return a===ot?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===El||t===Qh||t===$h){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===El)return a===ot?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Qh)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===$h)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===gm||t===eu||t===tu||t===nu){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===El)return i.COMPRESSED_RED_RGTC1_EXT;if(t===eu)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===tu)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===nu)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Wa?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var vu=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},De=class extends rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pb={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pb)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Ht;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new et({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new Pt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends ki{constructor(e,t){super();let n=this,i=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,v=new xu,m=t.getContextAttributes(),g=null,b=null,x=[],y=[],w=new ie,M=null,S=new _t;S.viewport=new it;let P=new _t;P.viewport=new it;let I=[S,P],F=new vu,H=null,G=null;function W(Q){let re=y.indexOf(Q.inputSource);if(re===-1)return;let ue=x[re];ue!==void 0&&(ue.update(Q.inputSource,Q.frame,c||s),ue.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",Y);for(let Q=0;Q<x.length;Q++){let re=y[Q];re!==null&&(y[Q]=null,x[Q].disconnect(re))}H=null,G=null,v.reset(),e.setRenderTarget(g),p=null,d=null,u=null,i=null,b=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}function Y(Q){for(let re=0;re<Q.removed.length;re++){let ue=Q.removed[re],pe=y.indexOf(ue);pe>=0&&(y[pe]=null,x[pe].disconnect(ue))}for(let re=0;re<Q.added.length;re++){let ue=Q.added[re],pe=y.indexOf(ue);if(pe===-1){for(let E=0;E<x.length;E++){if(E>=y.length){y.push(ue),pe=E;break}if(y[E]===null){y[E]=ue,pe=E;break}}if(pe===-1)break}let fe=x[pe];fe&&fe.connect(ue)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let re=x[Q];return re===void 0&&(re=new Ks,x[Q]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Q){let re=x[Q];return re===void 0&&(re=new Ks,x[Q]=re),re.getGripSpace()},this.getHand=function(Q){let re=x[Q];return re===void 0&&(re=new Ks,x[Q]=re),re.getHandSpace()},this.setFramebufferScaleFactor=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",z),i.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(w),i.renderState.layers===void 0){let re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Kt(p.framebufferWidth,p.framebufferHeight,{format:ii,type:hr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,ue=null,pe=null;m.depth&&(pe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?ja:$s,ue=m.stencil?Wa:Xr);let fe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:a};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(fe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Kt(d.textureWidth,d.textureHeight,{format:ii,type:hr,depthTexture:new kl(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await i.requestReferenceSpace(o),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let X=new T,te=new T;function ne(Q,re){re===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(re.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let re=Q.near,ue=Q.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),F.near=P.near=S.near=re,F.far=P.far=S.far=ue,H===F.near&&G===F.far||(i.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,G=F.far),S.layers.mask=2|Q.layers.mask,P.layers.mask=4|Q.layers.mask,F.layers.mask=S.layers.mask|P.layers.mask;let pe=Q.parent,fe=F.cameras;ne(F,pe);for(let E=0;E<fe.length;E++)ne(fe[E],pe);fe.length===2?(function(E,A,O){X.setFromMatrixPosition(A.matrixWorld),te.setFromMatrixPosition(O.matrixWorld);let U=X.distanceTo(te),L=A.projectionMatrix.elements,N=O.projectionMatrix.elements,_=L[14]/(L[10]-1),R=L[14]/(L[10]+1),D=(L[9]+1)/L[5],Z=(L[9]-1)/L[5],B=(L[8]-1)/L[0],ee=(N[8]+1)/N[0],V=_*B,k=_*ee,K=U/(-B+ee),se=K*-B;if(A.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(se),E.translateZ(K),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),L[10]===-1)E.projectionMatrix.copy(A.projectionMatrix),E.projectionMatrixInverse.copy(A.projectionMatrixInverse);else{let he=_+K,ce=R+K,we=V-se,ye=k+(U-se),xe=D*R/ce*he,Ae=Z*R/ce*he;E.projectionMatrix.makePerspective(we,ye,xe,Ae,he,ce),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(F,S,P):F.projectionMatrix.copy(S.projectionMatrix),(function(E,A,O){O===null?E.matrix.copy(A.matrixWorld):(E.matrix.copy(O.matrixWorld),E.matrix.invert(),E.matrix.multiply(A.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(A.projectionMatrix),E.projectionMatrixInverse.copy(A.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*Ya*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(Q,F,pe)},this.getCamera=function(){return F},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(F)};let oe=null,ge=new _m;ge.setAnimationLoop((function(Q,re){if(h=re.getViewerPose(c||s),f=re,h!==null){let ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let pe=!1;ue.length!==F.cameras.length&&(F.cameras.length=0,pe=!0);for(let E=0;E<ue.length;E++){let A=ue[E],O=null;if(p!==null)O=p.getViewport(A);else{let L=u.getViewSubImage(d,A);O=L.viewport,E===0&&(e.setRenderTargetTextures(b,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(b))}let U=I[E];U===void 0&&(U=new _t,U.layers.enable(E),U.viewport=new it,I[E]=U),U.matrix.fromArray(A.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(A.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(O.x,O.y,O.width,O.height),E===0&&(F.matrix.copy(U.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),pe===!0&&F.cameras.push(U)}let fe=i.enabledFeatures;if(fe&&fe.includes("depth-sensing")){let E=u.getDepthInformation(ue[0]);E&&E.isValid&&E.texture&&v.init(e,E,i.renderState)}}for(let ue=0;ue<x.length;ue++){let pe=y[ue],fe=x[ue];pe!==null&&fe!==void 0&&fe.update(pe,re,c||s)}oe&&oe(Q,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),f=null})),this.setAnimationLoop=function(Q){oe=Q},this.dispose=function(){}}},Vr=new bi,Ib=new Te;function Lb(r,e){function t(i,a){i.matrixAutoUpdate===!0&&i.updateMatrix(),a.value.copy(i.matrix)}function n(i,a){i.opacity.value=a.opacity,a.color&&i.diffuse.value.copy(a.color),a.emissive&&i.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(i.map.value=a.map,t(a.map,i.mapTransform)),a.alphaMap&&(i.alphaMap.value=a.alphaMap,t(a.alphaMap,i.alphaMapTransform)),a.bumpMap&&(i.bumpMap.value=a.bumpMap,t(a.bumpMap,i.bumpMapTransform),i.bumpScale.value=a.bumpScale,a.side===1&&(i.bumpScale.value*=-1)),a.normalMap&&(i.normalMap.value=a.normalMap,t(a.normalMap,i.normalMapTransform),i.normalScale.value.copy(a.normalScale),a.side===1&&i.normalScale.value.negate()),a.displacementMap&&(i.displacementMap.value=a.displacementMap,t(a.displacementMap,i.displacementMapTransform),i.displacementScale.value=a.displacementScale,i.displacementBias.value=a.displacementBias),a.emissiveMap&&(i.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,i.emissiveMapTransform)),a.specularMap&&(i.specularMap.value=a.specularMap,t(a.specularMap,i.specularMapTransform)),a.alphaTest>0&&(i.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(i.envMap.value=o,Vr.copy(l),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),i.envMapRotation.value.setFromMatrix4(Ib.makeRotationFromEuler(Vr)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=a.reflectivity,i.ior.value=a.ior,i.refractionRatio.value=a.refractionRatio),a.lightMap&&(i.lightMap.value=a.lightMap,i.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,i.lightMapTransform)),a.aoMap&&(i.aoMap.value=a.aoMap,i.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,a){a.color.getRGB(i.fogColor.value,ym(r)),a.isFog?(i.fogNear.value=a.near,i.fogFar.value=a.far):a.isFogExp2&&(i.fogDensity.value=a.density)},refreshMaterialUniforms:function(i,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?n(i,a):a.isMeshToonMaterial?(n(i,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,a)):a.isMeshPhongMaterial?(n(i,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,a)):a.isMeshStandardMaterial?(n(i,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,a,l)):a.isMeshMatcapMaterial?(n(i,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,a)):a.isMeshDepthMaterial?n(i,a):a.isMeshDistanceMaterial?(n(i,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,a)):a.isMeshNormalMaterial?n(i,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,a)):a.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,a):a.isShadowMaterial?(i.color.value.copy(a.color),i.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Db(r,e,t,n){let i={},a={},s=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let v=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=f[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return f[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(m){let g=m.uniforms,b=0,x=16;for(let w=0,M=g.length;w<M;w++){let S=Array.isArray(g[w])?g[w]:[g[w]];for(let P=0,I=S.length;P<I;P++){let F=S[P],H=Array.isArray(F.value)?F.value:[F.value];for(let G=0,W=H.length;G<W;G++){let z=c(H[G]),Y=b%x,X=Y%z.boundary,te=Y+X;b+=X,te!==0&&x-te<z.storage&&(b+=x-te),F.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=z.storage}}}let y=b%x;y>0&&(b+=x-y),m.__size=b,m.__cache={}})(u),p=(function(m){let g=(function(){for(let w=0;w<o;w++)if(s.indexOf(w)===-1)return s.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let b=r.createBuffer(),x=m.__size,y=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,x,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,b),b})(u),i[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let v=e.render.frame;a[u.id]!==v&&((function(m){let g=i[m.id],b=m.uniforms,x=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let y=0,w=b.length;y<w;y++){let M=Array.isArray(b[y])?b[y]:[b[y]];for(let S=0,P=M.length;S<P;S++){let I=M[S];if(l(I,y,S,x)===!0){let F=I.__offset,H=Array.isArray(I.value)?I.value:[I.value],G=0;for(let W=0;W<H.length;W++){let z=H[W],Y=c(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,F+G,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,G),G+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);s=[],i={},a={}}}}var Qa=class{constructor(e={}){let{canvas:t=W0(),context:n=null,depth:i=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let f=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this.toneMapping=0,this.toneMappingExposure=1;let y=this,w=!1,M=0,S=0,P=null,I=-1,F=null,H=new it,G=new it,W=null,z=new me(0),Y=0,X=t.width,te=t.height,ne=1,oe=null,ge=null,Q=new it(0,0,X,te),re=new it(0,0,X,te),ue=!1,pe=new Za,fe=!1,E=!1,A=new Te,O=new Te,U=new T,L=new it,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_=!1;function R(){return P===null?ne:1}let D,Z,B,ee,V,k,K,se,he,ce,we,ye,xe,Ae,Be,ze,ve,Ue,st,pi,Ai,rn,jt,On,j=n;function Cr(C,q){return t.getContext(C,q)}try{let C={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Oo,!1),t.addEventListener("webglcontextrestored",Fo,!1),t.addEventListener("webglcontextcreationerror",dt,!1),j===null){let q="webgl2";if(j=Cr(q,C),j===null)throw Cr(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function Pr(){D=new f1(j),D.init(),rn=new Cb(j,D),Z=new h1(j,D,e,rn),B=new Eb(j,D),Z.reverseDepthBuffer&&d&&B.buffers.depth.setReversed(!0),ee=new b1(j),V=new bb,k=new Rb(j,D,B,V,Z,rn,ee),K=new d1(y),se=new p1(y),he=new a1(j),jt=new l1(j,he),ce=new m1(j,he,ee,jt),we=new x1(j,ce,he,ee),st=new v1(j,Z,k),ze=new u1(V),ye=new gb(y,K,se,D,Z,jt,ze),xe=new Lb(y,V),Ae=new xb,Be=new Sb(D),Ue=new o1(y,K,se,B,we,p,l),ve=new Tb(y,we,Z),On=new Db(j,ee,Z,B),pi=new c1(j,D,ee),Ai=new g1(j,D,ee),ee.programs=ye.programs,y.capabilities=Z,y.extensions=D,y.properties=V,y.renderLists=Ae,y.shadowMap=ve,y.state=B,y.info=ee}Pr();let Tt=new yu(y,j);function Oo(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Fo(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=ee.autoReset,q=ve.enabled,$=ve.autoUpdate,ae=ve.needsUpdate,J=ve.type;Pr(),ee.autoReset=C,ve.enabled=q,ve.autoUpdate=$,ve.needsUpdate=ae,ve.type=J}function dt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function vt(C){let q=C.target;q.removeEventListener("dispose",vt),(function($){(function(ae){let J=V.get(ae).programs;J!==void 0&&(J.forEach((function(de){ye.releaseProgram(de)})),ae.isShaderMaterial&&ye.releaseShaderCache(ae))})($),V.remove($)})(q)}function fn(C,q,$){C.transparent===!0&&C.side===2&&C.forceSinglePass===!1?(C.side=1,C.needsUpdate=!0,fa(C,q,$),C.side=0,C.needsUpdate=!0,fa(C,q,$),C.side=2):fa(C,q,$)}this.xr=Tt,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let C=D.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=D.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(C){C!==void 0&&(ne=C,this.setSize(X,te,!1))},this.getSize=function(C){return C.set(X,te)},this.setSize=function(C,q,$=!0){Tt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(X=C,te=q,t.width=Math.floor(C*ne),t.height=Math.floor(q*ne),$===!0&&(t.style.width=C+"px",t.style.height=q+"px"),this.setViewport(0,0,C,q))},this.getDrawingBufferSize=function(C){return C.set(X*ne,te*ne).floor()},this.setDrawingBufferSize=function(C,q,$){X=C,te=q,ne=$,t.width=Math.floor(C*$),t.height=Math.floor(q*$),this.setViewport(0,0,C,q)},this.getCurrentViewport=function(C){return C.copy(H)},this.getViewport=function(C){return C.copy(Q)},this.setViewport=function(C,q,$,ae){C.isVector4?Q.set(C.x,C.y,C.z,C.w):Q.set(C,q,$,ae),B.viewport(H.copy(Q).multiplyScalar(ne).round())},this.getScissor=function(C){return C.copy(re)},this.setScissor=function(C,q,$,ae){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,q,$,ae),B.scissor(G.copy(re).multiplyScalar(ne).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(C){B.setScissorTest(ue=C)},this.setOpaqueSort=function(C){oe=C},this.setTransparentSort=function(C){ge=C},this.getClearColor=function(C){return C.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(C=!0,q=!0,$=!0){let ae=0;if(C){let J=!1;if(P!==null){let de=P.texture.format;J=de===id||de===nd||de===td}if(J){let de=P.texture.type,_e=de===hr||de===Xr||de===Qs||de===Wa||de===Qu||de===$u,Se=Ue.getClearColor(),Ee=Ue.getClearAlpha(),ke=Se.r,Ge=Se.g,Ce=Se.b;_e?(f[0]=ke,f[1]=Ge,f[2]=Ce,f[3]=Ee,j.clearBufferuiv(j.COLOR,0,f)):(v[0]=ke,v[1]=Ge,v[2]=Ce,v[3]=Ee,j.clearBufferiv(j.COLOR,0,v))}else ae|=j.COLOR_BUFFER_BIT}q&&(ae|=j.DEPTH_BUFFER_BIT),$&&(ae|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Oo,!1),t.removeEventListener("webglcontextrestored",Fo,!1),t.removeEventListener("webglcontextcreationerror",dt,!1),Ae.dispose(),Be.dispose(),V.dispose(),K.dispose(),se.dispose(),we.dispose(),jt.dispose(),On.dispose(),ye.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Bo),Tt.removeEventListener("sessionend",Cs),fi.stop()},this.renderBufferDirect=function(C,q,$,ae,J,de){q===null&&(q=N);let _e=J.isMesh&&J.matrixWorld.determinant()<0,Se=(function(Ze,an,Xt,je,Le){an.isScene!==!0&&(an=N),k.resetTextureUnits();let Yn=an.fog,Oc=je.isMeshStandardMaterial?an.environment:null,Ps=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:wt,ma=(je.isMeshStandardMaterial?se:K).get(je.envMap||Oc),Fc=je.vertexColors===!0&&!!Xt.attributes.color&&Xt.attributes.color.itemSize===4,Bc=!!Xt.attributes.tangent&&(!!je.normalMap||je.anisotropy>0),zc=!!Xt.morphAttributes.position,Qi=!!Xt.morphAttributes.normal,l0=!!Xt.morphAttributes.color,Rp=0;je.toneMapped&&(P!==null&&P.isXRRenderTarget!==!0||(Rp=y.toneMapping));let Cp=Xt.morphAttributes.position||Xt.morphAttributes.normal||Xt.morphAttributes.color,c0=Cp!==void 0?Cp.length:0,Je=V.get(je),h0=g.state.lights;if(fe===!0&&(E===!0||Ze!==F)){let Fn=Ze===F&&je.id===I;ze.setState(je,Ze,Fn)}let Jn=!1;je.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==h0.state.version||Je.outputColorSpace!==Ps||Le.isBatchedMesh&&Je.batching===!1?Jn=!0:Le.isBatchedMesh||Je.batching!==!0?Le.isBatchedMesh&&Je.batchingColor===!0&&Le.colorTexture===null||Le.isBatchedMesh&&Je.batchingColor===!1&&Le.colorTexture!==null||Le.isInstancedMesh&&Je.instancing===!1?Jn=!0:Le.isInstancedMesh||Je.instancing!==!0?Le.isSkinnedMesh&&Je.skinning===!1?Jn=!0:Le.isSkinnedMesh||Je.skinning!==!0?Le.isInstancedMesh&&Je.instancingColor===!0&&Le.instanceColor===null||Le.isInstancedMesh&&Je.instancingColor===!1&&Le.instanceColor!==null||Le.isInstancedMesh&&Je.instancingMorph===!0&&Le.morphTexture===null||Le.isInstancedMesh&&Je.instancingMorph===!1&&Le.morphTexture!==null||Je.envMap!==ma||je.fog===!0&&Je.fog!==Yn?Jn=!0:Je.numClippingPlanes===void 0||Je.numClippingPlanes===ze.numPlanes&&Je.numIntersection===ze.numIntersection?(Je.vertexAlphas!==Fc||Je.vertexTangents!==Bc||Je.morphTargets!==zc||Je.morphNormals!==Qi||Je.morphColors!==l0||Je.toneMapping!==Rp||Je.morphTargetsCount!==c0)&&(Jn=!0):Jn=!0:Jn=!0:Jn=!0:Jn=!0:(Jn=!0,Je.__version=je.version);let Nr=Je.currentProgram;Jn===!0&&(Nr=fa(je,an,Le));let Pp=!1,Is=!1,Gc=!1,Ct=Nr.getUniforms(),$i=Je.uniforms;if(B.useProgram(Nr.program)&&(Pp=!0,Is=!0,Gc=!0),je.id!==I&&(I=je.id,Is=!0),Pp||F!==Ze){B.buffers.depth.getReversed()?(A.copy(Ze.projectionMatrix),(function(kr){let xt=kr.elements;xt[2]=.5*xt[2]+.5*xt[3],xt[6]=.5*xt[6]+.5*xt[7],xt[10]=.5*xt[10]+.5*xt[11],xt[14]=.5*xt[14]+.5*xt[15]})(A),(function(kr){let xt=kr.elements;xt[11]===-1?(xt[10]=-xt[10]-1,xt[14]=-xt[14]):(xt[10]=-xt[10],xt[14]=1-xt[14])})(A),Ct.setValue(j,"projectionMatrix",A)):Ct.setValue(j,"projectionMatrix",Ze.projectionMatrix),Ct.setValue(j,"viewMatrix",Ze.matrixWorldInverse);let Fn=Ct.map.cameraPosition;Fn!==void 0&&Fn.setValue(j,U.setFromMatrixPosition(Ze.matrixWorld)),Z.logarithmicDepthBuffer&&Ct.setValue(j,"logDepthBufFC",2/(Math.log(Ze.far+1)/Math.LN2)),(je.isMeshPhongMaterial||je.isMeshToonMaterial||je.isMeshLambertMaterial||je.isMeshBasicMaterial||je.isMeshStandardMaterial||je.isShaderMaterial)&&Ct.setValue(j,"isOrthographic",Ze.isOrthographicCamera===!0),F!==Ze&&(F=Ze,Is=!0,Gc=!0)}if(Le.isSkinnedMesh){Ct.setOptional(j,Le,"bindMatrix"),Ct.setOptional(j,Le,"bindMatrixInverse");let Fn=Le.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),Ct.setValue(j,"boneTexture",Fn.boneTexture,k))}Le.isBatchedMesh&&(Ct.setOptional(j,Le,"batchingTexture"),Ct.setValue(j,"batchingTexture",Le._matricesTexture,k),Ct.setOptional(j,Le,"batchingIdTexture"),Ct.setValue(j,"batchingIdTexture",Le._indirectTexture,k),Ct.setOptional(j,Le,"batchingColorTexture"),Le._colorsTexture!==null&&Ct.setValue(j,"batchingColorTexture",Le._colorsTexture,k));let Vc=Xt.morphAttributes;Vc.position===void 0&&Vc.normal===void 0&&Vc.color===void 0||st.update(Le,Xt,Nr),(Is||Je.receiveShadow!==Le.receiveShadow)&&(Je.receiveShadow=Le.receiveShadow,Ct.setValue(j,"receiveShadow",Le.receiveShadow)),je.isMeshGouraudMaterial&&je.envMap!==null&&($i.envMap.value=ma,$i.flipEnvMap.value=ma.isCubeTexture&&ma.isRenderTargetTexture===!1?-1:1),je.isMeshStandardMaterial&&je.envMap===null&&an.environment!==null&&($i.envMapIntensity.value=an.environmentIntensity),Is&&(Ct.setValue(j,"toneMappingExposure",y.toneMappingExposure),Je.needsLights&&(Zn=Gc,(mi=$i).ambientLightColor.needsUpdate=Zn,mi.lightProbe.needsUpdate=Zn,mi.directionalLights.needsUpdate=Zn,mi.directionalLightShadows.needsUpdate=Zn,mi.pointLights.needsUpdate=Zn,mi.pointLightShadows.needsUpdate=Zn,mi.spotLights.needsUpdate=Zn,mi.spotLightShadows.needsUpdate=Zn,mi.rectAreaLights.needsUpdate=Zn,mi.hemisphereLights.needsUpdate=Zn),Yn&&je.fog===!0&&xe.refreshFogUniforms($i,Yn),xe.refreshMaterialUniforms($i,je,ne,te,g.state.transmissionRenderTarget[Ze.id]),Ga.upload(j,Dr(Je),$i,k));var mi,Zn;if(je.isShaderMaterial&&je.uniformsNeedUpdate===!0&&(Ga.upload(j,Dr(Je),$i,k),je.uniformsNeedUpdate=!1),je.isSpriteMaterial&&Ct.setValue(j,"center",Le.center),Ct.setValue(j,"modelViewMatrix",Le.modelViewMatrix),Ct.setValue(j,"normalMatrix",Le.normalMatrix),Ct.setValue(j,"modelMatrix",Le.matrixWorld),je.isShaderMaterial||je.isRawShaderMaterial){let Fn=je.uniformsGroups;for(let kr=0,xt=Fn.length;kr<xt;kr++){let Ip=Fn[kr];On.update(Ip,Nr),On.bind(Ip,Nr)}}return Nr})(C,q,$,ae,J);B.setMaterial(ae,_e);let Ee=$.index,ke=1;if(ae.wireframe===!0){if(Ee=ce.getWireframeAttribute($),Ee===void 0)return;ke=2}let Ge=$.drawRange,Ce=$.attributes.position,Ke=Ge.start*ke,At=(Ge.start+Ge.count)*ke;de!==null&&(Ke=Math.max(Ke,de.start*ke),At=Math.min(At,(de.start+de.count)*ke)),Ee!==null?(Ke=Math.max(Ke,0),At=Math.min(At,Ee.count)):Ce!=null&&(Ke=Math.max(Ke,0),At=Math.min(At,Ce.count));let pt=At-Ke;if(pt<0||pt===1/0)return;let Ot;jt.setup(J,ae,Se,$,Ee);let mt=pi;if(Ee!==null&&(Ot=he.get(Ee),mt=Ai,mt.setIndex(Ot)),J.isMesh)ae.wireframe===!0?(B.setLineWidth(ae.wireframeLinewidth*R()),mt.setMode(j.LINES)):mt.setMode(j.TRIANGLES);else if(J.isLine){let Ze=ae.linewidth;Ze===void 0&&(Ze=1),B.setLineWidth(Ze*R()),J.isLineSegments?mt.setMode(j.LINES):J.isLineLoop?mt.setMode(j.LINE_LOOP):mt.setMode(j.LINE_STRIP)}else J.isPoints?mt.setMode(j.POINTS):J.isSprite&&mt.setMode(j.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)mt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(D.get("WEBGL_multi_draw"))mt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ze=J._multiDrawStarts,an=J._multiDrawCounts,Xt=J._multiDrawCount,je=Ee?he.get(Ee).bytesPerElement:1,Le=V.get(ae).currentProgram.getUniforms();for(let Yn=0;Yn<Xt;Yn++)Le.setValue(j,"_gl_DrawID",Yn),mt.render(Ze[Yn]/je,an[Yn])}else if(J.isInstancedMesh)mt.renderInstances(Ke,pt,J.count);else if($.isInstancedBufferGeometry){let Ze=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,an=Math.min($.instanceCount,Ze);mt.renderInstances(Ke,pt,an)}else mt.render(Ke,pt)},this.compile=function(C,q,$=null){$===null&&($=C),g=Be.get($),g.init(q),x.push(g),$.traverseVisible((function(J){J.isLight&&J.layers.test(q.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))})),C!==$&&C.traverseVisible((function(J){J.isLight&&J.layers.test(q.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))})),g.setupLights();let ae=new Set;return C.traverse((function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let de=J.material;if(de)if(Array.isArray(de))for(let _e=0;_e<de.length;_e++){let Se=de[_e];fn(Se,$,J),ae.add(Se)}else fn(de,$,J),ae.add(de)})),x.pop(),g=null,ae},this.compileAsync=function(C,q,$=null){let ae=this.compile(C,q,$);return new Promise((J=>{function de(){ae.forEach((function(_e){V.get(_e).currentProgram.isReady()&&ae.delete(_e)})),ae.size!==0?setTimeout(de,10):J(C)}D.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)}))};let qt=null;function Bo(){fi.stop()}function Cs(){fi.start()}let fi=new _m;function Ir(C,q,$,ae){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||pe.intersectsSprite(C)){ae&&L.setFromMatrixPosition(C.matrixWorld).applyMatrix4(O);let de=we.update(C),_e=C.material;_e.visible&&m.push(C,de,_e,$,L.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||pe.intersectsObject(C))){let de=we.update(C),_e=C.material;if(ae&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),L.copy(C.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),L.copy(de.boundingSphere.center)),L.applyMatrix4(C.matrixWorld).applyMatrix4(O)),Array.isArray(_e)){let Se=de.groups;for(let Ee=0,ke=Se.length;Ee<ke;Ee++){let Ge=Se[Ee],Ce=_e[Ge.materialIndex];Ce&&Ce.visible&&m.push(C,de,Ce,$,L.z,Ge)}}else _e.visible&&m.push(C,de,_e,$,L.z,null)}}let J=C.children;for(let de=0,_e=J.length;de<_e;de++)Ir(J[de],q,$,ae)}function zo(C,q,$,ae){let J=C.opaque,de=C.transmissive,_e=C.transparent;g.setupLightsView($),fe===!0&&ze.setGlobalState(y.clippingPlanes,$),ae&&B.viewport(H.copy(ae)),J.length>0&&Lr(J,q,$),de.length>0&&Lr(de,q,$),_e.length>0&&Lr(_e,q,$),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Zi(C,q,$,ae){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ae.id]===void 0&&(g.state.transmissionRenderTarget[ae.id]=new Kt(1,1,{generateMipmaps:!0,type:D.has("EXT_color_buffer_half_float")||D.has("EXT_color_buffer_float")?oi:hr,minFilter:Ui,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let J=g.state.transmissionRenderTarget[ae.id],de=ae.viewport||H;J.setSize(de.z,de.w);let _e=y.getRenderTarget();y.setRenderTarget(J),y.getClearColor(z),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),_&&Ue.render($);let Se=y.toneMapping;y.toneMapping=0;let Ee=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),g.setupLightsView(ae),fe===!0&&ze.setGlobalState(y.clippingPlanes,ae),Lr(C,$,ae),k.updateMultisampleRenderTarget(J),k.updateRenderTargetMipmap(J),D.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ge=0,Ce=q.length;Ge<Ce;Ge++){let Ke=q[Ge],At=Ke.object,pt=Ke.geometry,Ot=Ke.material,mt=Ke.group;if(Ot.side===2&&At.layers.test(ae.layers)){let Ze=Ot.side;Ot.side=1,Ot.needsUpdate=!0,Go(At,$,ae,pt,Ot,mt),Ot.side=Ze,Ot.needsUpdate=!0,ke=!0}}ke===!0&&(k.updateMultisampleRenderTarget(J),k.updateRenderTargetMipmap(J))}y.setRenderTarget(_e),y.setClearColor(z,Y),Ee!==void 0&&(ae.viewport=Ee),y.toneMapping=Se}function Lr(C,q,$){let ae=q.isScene===!0?q.overrideMaterial:null;for(let J=0,de=C.length;J<de;J++){let _e=C[J],Se=_e.object,Ee=_e.geometry,ke=ae===null?_e.material:ae,Ge=_e.group;Se.layers.test($.layers)&&Go(Se,q,$,Ee,ke,Ge)}}function Go(C,q,$,ae,J,de){C.onBeforeRender(y,q,$,ae,J,de),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(y,q,$,ae,C,de),J.transparent===!0&&J.side===2&&J.forceSinglePass===!1?(J.side=1,J.needsUpdate=!0,y.renderBufferDirect($,q,ae,J,C,de),J.side=0,J.needsUpdate=!0,y.renderBufferDirect($,q,ae,J,C,de),J.side=2):y.renderBufferDirect($,q,ae,J,C,de),C.onAfterRender(y,q,$,ae,J,de)}function fa(C,q,$){q.isScene!==!0&&(q=N);let ae=V.get(C),J=g.state.lights,de=g.state.shadowsArray,_e=J.state.version,Se=ye.getParameters(C,J.state,de,q,$),Ee=ye.getProgramCacheKey(Se),ke=ae.programs;ae.environment=C.isMeshStandardMaterial?q.environment:null,ae.fog=q.fog,ae.envMap=(C.isMeshStandardMaterial?se:K).get(C.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,ke===void 0&&(C.addEventListener("dispose",vt),ke=new Map,ae.programs=ke);let Ge=ke.get(Ee);if(Ge!==void 0){if(ae.currentProgram===Ge&&ae.lightsStateVersion===_e)return Ur(C,Se),Ge}else Se.uniforms=ye.getUniforms(C),C.onBeforeCompile(Se,y),Ge=ye.acquireProgram(Se,Ee),ke.set(Ee,Ge),ae.uniforms=Se.uniforms;let Ce=ae.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Ce.clippingPlanes=ze.uniform),Ur(C,Se),ae.needsLights=(function(Ke){return Ke.isMeshLambertMaterial||Ke.isMeshToonMaterial||Ke.isMeshPhongMaterial||Ke.isMeshStandardMaterial||Ke.isShadowMaterial||Ke.isShaderMaterial&&Ke.lights===!0})(C),ae.lightsStateVersion=_e,ae.needsLights&&(Ce.ambientLightColor.value=J.state.ambient,Ce.lightProbe.value=J.state.probe,Ce.directionalLights.value=J.state.directional,Ce.directionalLightShadows.value=J.state.directionalShadow,Ce.spotLights.value=J.state.spot,Ce.spotLightShadows.value=J.state.spotShadow,Ce.rectAreaLights.value=J.state.rectArea,Ce.ltc_1.value=J.state.rectAreaLTC1,Ce.ltc_2.value=J.state.rectAreaLTC2,Ce.pointLights.value=J.state.point,Ce.pointLightShadows.value=J.state.pointShadow,Ce.hemisphereLights.value=J.state.hemi,Ce.directionalShadowMap.value=J.state.directionalShadowMap,Ce.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ce.spotShadowMap.value=J.state.spotShadowMap,Ce.spotLightMatrix.value=J.state.spotLightMatrix,Ce.spotLightMap.value=J.state.spotLightMap,Ce.pointShadowMap.value=J.state.pointShadowMap,Ce.pointShadowMatrix.value=J.state.pointShadowMatrix),ae.currentProgram=Ge,ae.uniformsList=null,Ge}function Dr(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=Ga.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function Ur(C,q){let $=V.get(C);$.outputColorSpace=q.outputColorSpace,$.batching=q.batching,$.batchingColor=q.batchingColor,$.instancing=q.instancing,$.instancingColor=q.instancingColor,$.instancingMorph=q.instancingMorph,$.skinning=q.skinning,$.morphTargets=q.morphTargets,$.morphNormals=q.morphNormals,$.morphColors=q.morphColors,$.morphTargetsCount=q.morphTargetsCount,$.numClippingPlanes=q.numClippingPlanes,$.numIntersection=q.numClipIntersection,$.vertexAlphas=q.vertexAlphas,$.vertexTangents=q.vertexTangents,$.toneMapping=q.toneMapping}fi.setAnimationLoop((function(C){qt&&qt(C)})),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(C){qt=C,Tt.setAnimationLoop(C),C===null?fi.stop():fi.start()},Tt.addEventListener("sessionstart",Bo),Tt.addEventListener("sessionend",Cs),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(q),q=Tt.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,q,P),g=Be.get(C,x.length),g.init(q),x.push(g),O.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),pe.setFromProjectionMatrix(O),E=this.localClippingEnabled,fe=ze.init(this.clippingPlanes,E),m=Ae.get(C,b.length),m.init(),b.push(m),Tt.enabled===!0&&Tt.isPresenting===!0){let de=y.xr.getDepthSensingMesh();de!==null&&Ir(de,q,-1/0,y.sortObjects)}Ir(C,q,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(oe,ge),_=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,_&&Ue.addToRenderList(m,C),this.info.render.frame++,fe===!0&&ze.beginShadows();let $=g.state.shadowsArray;ve.render($,C,q),fe===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=m.opaque,J=m.transmissive;if(g.setupLights(),q.isArrayCamera){let de=q.cameras;if(J.length>0)for(let _e=0,Se=de.length;_e<Se;_e++)Zi(ae,J,C,de[_e]);_&&Ue.render(C);for(let _e=0,Se=de.length;_e<Se;_e++){let Ee=de[_e];zo(m,C,Ee,Ee.viewport)}}else J.length>0&&Zi(ae,J,C,q),_&&Ue.render(C),zo(m,C,q);P!==null&&(k.updateMultisampleRenderTarget(P),k.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(y,C,q),jt.resetDefaultState(),I=-1,F=null,x.pop(),x.length>0?(g=x[x.length-1],fe===!0&&ze.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,b.pop(),m=b.length>0?b[b.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,q,$){V.get(C.texture).__webglTexture=q,V.get(C.depthTexture).__webglTexture=$;let ae=V.get(C);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=$===void 0,ae.__autoAllocateDepthBuffer||D.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,q){let $=V.get(C);$.__webglFramebuffer=q,$.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,$=0){P=C,M=q,S=$;let ae=!0,J=null,de=!1,_e=!1;if(C){let Se=V.get(C);if(Se.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(j.FRAMEBUFFER,null),ae=!1;else if(Se.__webglFramebuffer===void 0)k.setupRenderTarget(C);else if(Se.__hasExternalTextures)k.rebindTextures(C,V.get(C.texture).__webglTexture,V.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ge=C.depthTexture;if(Se.__boundDepthTexture!==Ge){if(Ge!==null&&V.has(Ge)&&(C.width!==Ge.image.width||C.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(C)}}let Ee=C.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(_e=!0);let ke=V.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(J=Array.isArray(ke[q])?ke[q][$]:ke[q],de=!0):J=C.samples>0&&k.useMultisampledRTT(C)===!1?V.get(C).__webglMultisampledFramebuffer:Array.isArray(ke)?ke[$]:ke,H.copy(C.viewport),G.copy(C.scissor),W=C.scissorTest}else H.copy(Q).multiplyScalar(ne).floor(),G.copy(re).multiplyScalar(ne).floor(),W=ue;if(B.bindFramebuffer(j.FRAMEBUFFER,J)&&ae&&B.drawBuffers(C,J),B.viewport(H),B.scissor(G),B.setScissorTest(W),de){let Se=V.get(C.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se.__webglTexture,$)}else if(_e){let Se=V.get(C.texture),Ee=q||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,Se.__webglTexture,$||0,Ee)}I=-1},this.readRenderTargetPixels=function(C,q,$,ae,J,de,_e){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=V.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se){B.bindFramebuffer(j.FRAMEBUFFER,Se);try{let Ee=C.texture,ke=Ee.format,Ge=Ee.type;if(!Z.textureFormatReadable(ke))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Ge))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");q>=0&&q<=C.width-ae&&$>=0&&$<=C.height-J&&j.readPixels(q,$,ae,J,rn.convert(ke),rn.convert(Ge),de)}finally{let Ee=P!==null?V.get(P).__webglFramebuffer:null;B.bindFramebuffer(j.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(C,q,$,ae,J,de,_e){if(!C||!C.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=V.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se){let Ee=C.texture,ke=Ee.format,Ge=Ee.type;if(!Z.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=C.width-ae&&$>=0&&$<=C.height-J){B.bindFramebuffer(j.FRAMEBUFFER,Se);let Ce=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Ce),j.bufferData(j.PIXEL_PACK_BUFFER,de.byteLength,j.STREAM_READ),j.readPixels(q,$,ae,J,rn.convert(ke),rn.convert(Ge),0);let Ke=P!==null?V.get(P).__webglFramebuffer:null;B.bindFramebuffer(j.FRAMEBUFFER,Ke);let At=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await(function(pt,Ot,mt){return new Promise((function(Ze,an){setTimeout((function Xt(){switch(pt.clientWaitSync(Ot,pt.SYNC_FLUSH_COMMANDS_BIT,0)){case pt.WAIT_FAILED:an();break;case pt.TIMEOUT_EXPIRED:setTimeout(Xt,mt);break;default:Ze()}}),mt)}))})(j,At,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Ce),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,de),j.deleteBuffer(Ce),j.deleteSync(At),de}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,q=null,$=0){C.isTexture!==!0&&(js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1]);let ae=Math.pow(2,-$),J=Math.floor(C.image.width*ae),de=Math.floor(C.image.height*ae),_e=q!==null?q.x:0,Se=q!==null?q.y:0;k.setTexture2D(C,0),j.copyTexSubImage2D(j.TEXTURE_2D,$,0,0,_e,Se,J,de),B.unbindTexture()},this.copyTextureToTexture=function(C,q,$=null,ae=null,J=0){let de,_e,Se,Ee,ke,Ge,Ce,Ke,At;C.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,C=arguments[1],q=arguments[2],J=arguments[3]||0,$=null);let pt=C.isCompressedTexture?C.mipmaps[J]:C.image;$!==null?(de=$.max.x-$.min.x,_e=$.max.y-$.min.y,Se=$.isBox3?$.max.z-$.min.z:1,Ee=$.min.x,ke=$.min.y,Ge=$.isBox3?$.min.z:0):(de=pt.width,_e=pt.height,Se=pt.depth||1,Ee=0,ke=0,Ge=0),ae!==null?(Ce=ae.x,Ke=ae.y,At=ae.z):(Ce=0,Ke=0,At=0);let Ot=rn.convert(q.format),mt=rn.convert(q.type),Ze;q.isData3DTexture?(k.setTexture3D(q,0),Ze=j.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(k.setTexture2DArray(q,0),Ze=j.TEXTURE_2D_ARRAY):(k.setTexture2D(q,0),Ze=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,q.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,q.unpackAlignment);let an=j.getParameter(j.UNPACK_ROW_LENGTH),Xt=j.getParameter(j.UNPACK_IMAGE_HEIGHT),je=j.getParameter(j.UNPACK_SKIP_PIXELS),Le=j.getParameter(j.UNPACK_SKIP_ROWS),Yn=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,pt.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,pt.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Ee),j.pixelStorei(j.UNPACK_SKIP_ROWS,ke),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Ge);let Oc=C.isDataArrayTexture||C.isData3DTexture,Ps=q.isDataArrayTexture||q.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let ma=V.get(C),Fc=V.get(q),Bc=V.get(ma.__renderTarget),zc=V.get(Fc.__renderTarget);B.bindFramebuffer(j.READ_FRAMEBUFFER,Bc.__webglFramebuffer),B.bindFramebuffer(j.DRAW_FRAMEBUFFER,zc.__webglFramebuffer);for(let Qi=0;Qi<Se;Qi++)Oc&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,V.get(C).__webglTexture,J,Ge+Qi),C.isDepthTexture?(Ps&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,V.get(q).__webglTexture,J,At+Qi),j.blitFramebuffer(Ee,ke,de,_e,Ce,Ke,de,_e,j.DEPTH_BUFFER_BIT,j.NEAREST)):Ps?j.copyTexSubImage3D(Ze,J,Ce,Ke,At+Qi,Ee,ke,de,_e):j.copyTexSubImage2D(Ze,J,Ce,Ke,At+Qi,Ee,ke,de,_e);B.bindFramebuffer(j.READ_FRAMEBUFFER,null),B.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Ps?C.isDataTexture||C.isData3DTexture?j.texSubImage3D(Ze,J,Ce,Ke,At,de,_e,Se,Ot,mt,pt.data):q.isCompressedArrayTexture?j.compressedTexSubImage3D(Ze,J,Ce,Ke,At,de,_e,Se,Ot,pt.data):j.texSubImage3D(Ze,J,Ce,Ke,At,de,_e,Se,Ot,mt,pt):C.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,J,Ce,Ke,de,_e,Ot,mt,pt.data):C.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,J,Ce,Ke,pt.width,pt.height,Ot,pt.data):j.texSubImage2D(j.TEXTURE_2D,J,Ce,Ke,de,_e,Ot,mt,pt);j.pixelStorei(j.UNPACK_ROW_LENGTH,an),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Xt),j.pixelStorei(j.UNPACK_SKIP_PIXELS,je),j.pixelStorei(j.UNPACK_SKIP_ROWS,Le),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Yn),J===0&&q.generateMipmaps&&j.generateMipmap(Ze),B.unbindTexture()},this.copyTextureToTexture3D=function(C,q,$=null,ae=null,J=0){return C.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,ae=arguments[1]||null,C=arguments[2],q=arguments[3],J=arguments[4]||0),js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,q,$,ae,J)},this.initRenderTarget=function(C){V.get(C).__webglFramebuffer===void 0&&k.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?k.setTextureCube(C,0):C.isData3DTexture?k.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?k.setTexture2DArray(C,0):k.setTexture2D(C,0),B.unbindTexture()},this.resetState=function(){M=0,S=0,P=null,B.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ka}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}},Ol=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new me(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Kr=class extends rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},$a=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=iu,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new T,Yr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),a=ct(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},io=class extends bn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ca,Fs=new T,Pa=new T,Ia=new T,La=new ie,Bs=new ie,Am=new Te,ll=new T,zs=new T,cl=new T,Af=new ie,gh=new ie,Ef=new ie,Fl=class extends rt{constructor(e=new io){if(super(),this.isSprite=!0,this.type="Sprite",Ca===void 0){Ca=new Ne;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $a(t,5);Ca.setIndex([0,1,2,0,2,3]),Ca.setAttribute("position",new Yr(n,3,0,!1)),Ca.setAttribute("uv",new Yr(n,2,3,!1))}this.geometry=Ca,this.material=e,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pa.setFromMatrixScale(this.matrixWorld),Am.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ia.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pa.multiplyScalar(-Ia.z);let n=this.material.rotation,i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));let s=this.center;hl(ll.set(-.5,-.5,0),Ia,s,Pa,i,a),hl(zs.set(.5,-.5,0),Ia,s,Pa,i,a),hl(cl.set(.5,.5,0),Ia,s,Pa,i,a),Af.set(0,0),gh.set(1,0),Ef.set(1,1);let o=e.ray.intersectTriangle(ll,zs,cl,!1,Fs);if(o===null&&(hl(zs.set(-.5,.5,0),Ia,s,Pa,i,a),gh.set(0,1),o=e.ray.intersectTriangle(ll,cl,zs,!1,Fs),o===null))return;let l=e.ray.origin.distanceTo(Fs);l<e.near||l>e.far||t.push({distance:l,point:Fs.clone(),uv:Di.getInterpolation(Fs,ll,zs,cl,Af,gh,Ef,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function hl(r,e,t,n,i,a){La.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Bs.x=a*La.x-i*La.y,Bs.y=i*La.x+a*La.y):Bs.copy(La),r.copy(e),r.x+=Bs.x,r.y+=Bs.y,r.applyMatrix4(Am)}var Zx=new T,Qx=new T;var Rf=new T,Cf=new it,Pf=new it,Ub=new T,If=new Te,ul=new T,bh=new gn,Lf=new Te,vh=new Oi,Bl=class extends He{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lp,this.bindMatrix=new Te,this.bindMatrixInverse=new Te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ft),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ul),this.boundingBox.expandByPoint(ul)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ul),this.boundingSphere.expandByPoint(ul)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bh.copy(this.boundingSphere),bh.applyMatrix4(i),e.ray.intersectsSphere(bh)!==!1&&(Lf.copy(i).invert(),vh.copy(e.ray).applyMatrix4(Lf),this.boundingBox!==null&&vh.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,vh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===U0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Cf.fromBufferAttribute(i.attributes.skinIndex,e),Pf.fromBufferAttribute(i.attributes.skinWeight,e),Rf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=Pf.getComponent(a);if(s!==0){let o=Cf.getComponent(a);If.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Ub.copy(Rf).applyMatrix4(If),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},ro=class extends rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},zl=class extends Ht{constructor(e=null,t=1,n=1,i,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,i,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Df=new Te,Nb=new Te,Gl=class r{constructor(e=[],t=[]){this.uuid=zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Te)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Te;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:Nb;Df.multiplyMatrices(o,t[a]),Df.toArray(n,16*a)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new zl(t,e,e,ii,ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let a=e.bones[n],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new ro),this.bones.push(s),this.boneInverses.push(new Te().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,a=t.length;i<a;i++){let s=t[i];e.bones.push(s.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Jr=class extends nt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Da=new Te,Uf=new Te,dl=[],Nf=new ft,kb=new Te,Gs=new He,Vs=new gn,ai=class extends He{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,kb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ft),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Da),Nf.copy(e.boundingBox).applyMatrix4(Da),this.boundingBox.union(Nf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Da),Vs.copy(e.boundingSphere).applyMatrix4(Da),this.boundingSphere.union(Vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=i[a+s]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),e.ray.intersectsSphere(Vs)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Da),Uf.multiplyMatrices(n,Da),Gs.matrixWorld=Uf,Gs.raycast(e,dl);for(let s=0,o=dl.length;s<o;s++){let l=dl[s];l.instanceId=a,l.object=this,t.push(l)}dl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new zl(new Float32Array(i*this.count),i,this.count,ed,ni));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=i*e;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var _u=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},$x=new Te,ey=new me(1,1,1),ty=new Za,ny=new ft,iy=new gn,ry=new T,ay=new T,sy=new T,oy=new _u,ly=new He;var ur=class extends bn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vl=new T,Hl=new T,kf=new Te,Hs=new Oi,pl=new gn,xh=new T,Of=new T,dr=class extends rt{constructor(e=new Ne,t=new ur){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,a=t.count;i<a;i++)Vl.fromBufferAttribute(t,i-1),Hl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Vl.distanceTo(Hl);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(i),pl.radius+=a,e.ray.intersectsSphere(pl)===!1)return;kf.copy(i).invert(),Hs.copy(e.ray).applyMatrix4(kf);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let f=d,v=p-1;f<v;f+=c){let m=h.getX(f),g=h.getX(f+1),b=fl(this,e,Hs,l,m,g);b&&t.push(b)}if(this.isLineLoop){let f=h.getX(p-1),v=h.getX(d),m=fl(this,e,Hs,l,f,v);m&&t.push(m)}}else{let d=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let f=d,v=p-1;f<v;f+=c){let m=fl(this,e,Hs,l,f,f+1);m&&t.push(m)}if(this.isLineLoop){let f=fl(this,e,Hs,l,p-1,d);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=n.length;i<a;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}};function fl(r,e,t,n,i,a){let s=r.geometry.attributes.position;if(Vl.fromBufferAttribute(s,i),Hl.fromBufferAttribute(s,a),t.distanceSqToSegment(Vl,Hl,xh,Of)>n)return;xh.applyMatrix4(r.matrixWorld);let o=e.ray.origin.distanceTo(xh);return o<e.near||o>e.far?void 0:{distance:o,point:Of.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var Ff=new T,Bf=new T,es=class extends dr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,a=t.count;i<a;i+=2)Ff.fromBufferAttribute(t,i),Bf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ff.distanceTo(Bf);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wl=class extends dr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Bi=class extends bn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zf=new Te,Mu=new Oi,ml=new gn,gl=new T,vn=class extends rt{constructor(e=new Ne,t=new Bi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(i),ml.radius+=a,e.ray.intersectsSphere(ml)===!1)return;zf.copy(i).invert(),Mu.copy(e.ray).applyMatrix4(zf);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,s.start),d=Math.min(c.count,s.start+s.count);u<d;u++){let p=c.getX(u);gl.fromBufferAttribute(h,p),Gf(gl,p,l,i,e,t,this)}else for(let u=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);u<d;u++)gl.fromBufferAttribute(h,u),Gf(gl,u,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=n.length;i<a;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}};function Gf(r,e,t,n,i,a,s){let o=Mu.distanceSqToPoint(r);if(o<t){let l=new T;Mu.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Rn=class extends Ht{constructor(e,t,n,i,a,s,o,l,c){super(e,t,n,i,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,a=n.length,s;s=t||e*n[a-1];let o,l=0,c=a-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-s,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===s)return i/(a-1);let h=n[i];return(i+(s-h)/(n[i+1]-h))/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);let s=this.getPoint(i),o=this.getPoint(a),l=t||(s.isVector2?new ie:new T);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new T,i=[],a=[],s=[],o=new T,l=new Te;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new T)}a[0]=new T,s[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),s[0].crossVectors(i[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Ft(i[p-1].dot(i[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,f))}s[p].crossVectors(i[p],a[p])}if(t===!0){let p=Math.acos(Ft(a[0].dot(a[e]),-1,1));p/=e,i[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let f=1;f<=e;f++)a[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),s[f].crossVectors(i[f],a[f])}return{tangents:i,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ao=class extends Vn{constructor(e=0,t=0,n=1,i=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ie){let n=t,i=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(a=s?0:i),this.aClockwise!==!0||s||(a===i?a=-i:a-=i);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wu=class extends ao{constructor(e,t,n,i,a,s){super(e,t,n,n,i,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function ad(){let r=0,e=0,t=0,n=0;function i(a,s,o,l){r=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){i(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,i(s,o,d,p)},calc:function(a){let s=a*a;return r+e*a+t*s+n*(s*a)}}}var bl=new T,yh=new ad,_h=new ad,Mh=new ad,zi=class extends Vn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new T){let n=t,i=this.points,a=i.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=i[(c-1)%a]:(bl.subVectors(i[0],i[1]).add(i[0]),o=bl);let u=i[c%a],d=i[(c+1)%a];if(this.closed||c+2<a?l=i[(c+2)%a]:(bl.subVectors(i[a-1],i[a-2]).add(i[a-1]),l=bl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),yh.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,v,m),_h.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,v,m),Mh.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,v,m)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),_h.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Mh.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(yh.calc(h),_h.calc(h),Mh.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new T().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vf(r,e,t,n,i){let a=.5*(n-e),s=.5*(i-t),o=r*r;return(2*t-2*n+a+s)*(r*o)+(-3*t+3*n-2*a-s)*o+a*r+t}function Ys(r,e,t,n){return(function(i,a){let s=1-i;return s*s*a})(r,e)+(function(i,a){return 2*(1-i)*i*a})(r,t)+(function(i,a){return i*i*a})(r,n)}function Js(r,e,t,n,i){return(function(a,s){let o=1-a;return o*o*o*s})(r,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(r,t)+(function(a,s){return 3*(1-a)*a*a*s})(r,n)+(function(a,s){return a*a*a*s})(r,i)}var jl=class extends Vn{constructor(e=new ie,t=new ie,n=new ie,i=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ie){let n=t,i=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Js(e,i.x,a.x,s.x,o.x),Js(e,i.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Su=class extends Vn{constructor(e=new T,t=new T,n=new T,i=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new T){let n=t,i=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Js(e,i.x,a.x,s.x,o.x),Js(e,i.y,a.y,s.y,o.y),Js(e,i.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ql=class extends Vn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tu=class extends Vn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xl=class extends Vn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,i=this.v0,a=this.v1,s=this.v2;return n.set(Ys(e,i.x,a.x,s.x),Ys(e,i.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pr=class extends Vn{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){let n=t,i=this.v0,a=this.v1,s=this.v2;return n.set(Ys(e,i.x,a.x,s.x),Ys(e,i.y,a.y,s.y),Ys(e,i.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kl=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,i=this.points,a=(i.length-1)*e,s=Math.floor(a),o=a-s,l=i[s===0?s:s-1],c=i[s],h=i[s>i.length-2?i.length-1:s+1],u=i[s>i.length-3?i.length-1:s+2];return n.set(Vf(o,l.x,c.x,h.x,u.x),Vf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ie().fromArray(i))}return this}},Yl=Object.freeze({__proto__:null,ArcCurve:wu,CatmullRomCurve3:zi,CubicBezierCurve:jl,CubicBezierCurve3:Su,EllipseCurve:ao,LineCurve:ql,LineCurve3:Tu,QuadraticBezierCurve:Xl,QuadraticBezierCurve3:pr,SplineCurve:Kl}),Au=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=n){let s=i[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,a=this.curves;i<a.length;i++){let s=a[i],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Yl[i.type]().fromJSON(i))}return this}},so=class extends Au{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ql(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let a=new Xl(this.currentPoint.clone(),new ie(e,t),new ie(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,a,s){let o=new jl(this.currentPoint.clone(),new ie(e,t),new ie(n,i),new ie(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Kl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,a,s),this}absarc(e,t,n,i,a,s){return this.absellipse(e,t,n,n,i,a,s),this}ellipse(e,t,n,i,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,a,s,o,l),this}absellipse(e,t,n,i,a,s,o,l){let c=new ao(e,t,n,i,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jl=class r extends Ne{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ft(i,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new T,d=new ie,p=new T,f=new T,v=new T,m=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,p.x=1*g,p.y=-m,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,p.x=1*g,p.y=-m,p.z=0*g,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let b=0;b<=t;b++){let x=n+b*h*i,y=Math.sin(x),w=Math.cos(x);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*w,s.push(u.x,u.y,u.z),d.x=b/t,d.y=M/(e.length-1),o.push(d.x,d.y);let S=l[3*M+0]*y,P=l[3*M+1],I=l[3*M+0]*w;c.push(S,P,I)}}for(let b=0;b<t;b++)for(let x=0;x<e.length-1;x++){let y=x+b*e.length,w=y,M=y+e.length,S=y+e.length+1,P=y+1;a.push(w,M,P),a.push(S,P,M)}this.setIndex(a),this.setAttribute("position",new Re(s,3)),this.setAttribute("uv",new Re(o,2)),this.setAttribute("normal",new Re(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Eu=class r extends Jl{constructor(e=1,t=1,n=4,i=8){let a=new so;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},oo=class r extends Ne{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new T,h=new ie;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Cn=class r extends Ne{constructor(e=1,t=1,n=1,i=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),a=Math.floor(a);let h=[],u=[],d=[],p=[],f=0,v=[],m=n/2,g=0;function b(x){let y=f,w=new ie,M=new T,S=0,P=x===!0?e:t,I=x===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,m*I,0),d.push(0,I,0),p.push(.5,.5),f++;let F=f;for(let H=0;H<=i;H++){let G=H/i*l+o,W=Math.cos(G),z=Math.sin(G);M.x=P*z,M.y=m*I,M.z=P*W,u.push(M.x,M.y,M.z),d.push(0,I,0),w.x=.5*W+.5,w.y=.5*z*I+.5,p.push(w.x,w.y),f++}for(let H=0;H<i;H++){let G=y+H,W=F+H;x===!0?h.push(W,W+1,G):h.push(W+1,W,G),S+=3}c.addGroup(g,S,x===!0?1:2),g+=S}(function(){let x=new T,y=new T,w=0,M=(t-e)/n;for(let S=0;S<=a;S++){let P=[],I=S/a,F=I*(t-e)+e;for(let H=0;H<=i;H++){let G=H/i,W=G*l+o,z=Math.sin(W),Y=Math.cos(W);y.x=F*z,y.y=-I*n+m,y.z=F*Y,u.push(y.x,y.y,y.z),x.set(z,M,Y).normalize(),d.push(x.x,x.y,x.z),p.push(G,1-I),P.push(f++)}v.push(P)}for(let S=0;S<i;S++)for(let P=0;P<a;P++){let I=v[P][S],F=v[P+1][S],H=v[P+1][S+1],G=v[P][S+1];(e>0||P!==0)&&(h.push(I,F,G),w+=3),(t>0||P!==a-1)&&(h.push(F,H,G),w+=3)}c.addGroup(g,w,0),g+=w})(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fr=class r extends Cn{constructor(e=1,t=1,n=32,i=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,i,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zr=class r extends Ne{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let a=[],s=[];function o(d,p,f,v){let m=v+1,g=[];for(let b=0;b<=m;b++){g[b]=[];let x=d.clone().lerp(f,b/m),y=p.clone().lerp(f,b/m),w=m-b;for(let M=0;M<=w;M++)g[b][M]=M===0&&b===m?x:x.clone().lerp(y,M/w)}for(let b=0;b<m;b++)for(let x=0;x<2*(m-b)-1;x++){let y=Math.floor(x/2);x%2==0?(l(g[b][y+1]),l(g[b+1][y]),l(g[b][y])):(l(g[b][y+1]),l(g[b+1][y+1]),l(g[b+1][y]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,v){v<0&&d.x===1&&(s[p]=d.x-1),f.x===0&&f.z===0&&(s[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new T,f=new T,v=new T;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],v),o(p,f,v,d)})(i),(function(d){let p=new T;for(let f=0;f<a.length;f+=3)p.x=a[f+0],p.y=a[f+1],p.z=a[f+2],p.normalize().multiplyScalar(d),a[f+0]=p.x,a[f+1]=p.y,a[f+2]=p.z})(n),(function(){let d=new T;for(let f=0;f<a.length;f+=3){d.x=a[f+0],d.y=a[f+1],d.z=a[f+2];let v=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(v,1-m)}var p;(function(){let f=new T,v=new T,m=new T,g=new T,b=new ie,x=new ie,y=new ie;for(let w=0,M=0;w<a.length;w+=9,M+=6){f.set(a[w+0],a[w+1],a[w+2]),v.set(a[w+3],a[w+4],a[w+5]),m.set(a[w+6],a[w+7],a[w+8]),b.set(s[M+0],s[M+1]),x.set(s[M+2],s[M+3]),y.set(s[M+4],s[M+5]),g.copy(f).add(v).add(m).divideScalar(3);let S=u(g);h(b,M+0,f,S),h(x,M+2,v,S),h(y,M+4,m,S)}})(),(function(){for(let f=0;f<s.length;f+=6){let v=s[f+0],m=s[f+2],g=s[f+4],b=Math.max(v,m,g),x=Math.min(v,m,g);b>.9&&x<.1&&(v<.2&&(s[f+0]+=1),m<.2&&(s[f+2]+=1),g<.2&&(s[f+4]+=1))}})()})(),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(a.slice(),3)),this.setAttribute("uv",new Re(s,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Ru=class r extends Zr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},vl=new T,xl=new T,wh=new T,yl=new Di,Cu=class extends Ne{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),a=Math.cos(Ba*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){s?(c[0]=s.getX(f),c[1]=s.getX(f+1),c[2]=s.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:m,c:g}=yl;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),yl.getNormal(wh),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let b=0;b<3;b++){let x=(b+1)%3,y=u[b],w=u[x],M=yl[h[b]],S=yl[h[x]],P=`${y}_${w}`,I=`${w}_${y}`;I in d&&d[I]?(wh.dot(d[I].normal)<=a&&(p.push(M.x,M.y,M.z),p.push(S.x,S.y,S.z)),d[I]=null):P in d||(d[P]={index0:c[b],index1:c[x],normal:wh.clone()})}}for(let f in d)if(d[f]){let{index0:v,index1:m}=d[f];vl.fromBufferAttribute(o,v),xl.fromBufferAttribute(o,m),p.push(vl.x,vl.y,vl.z),p.push(xl.x,xl.y,xl.z)}this.setAttribute("position",new Re(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Hn=class extends so{constructor(e){super(e),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new so().fromJSON(i))}return this}},Ob=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,a=Hf(r,0,i,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,p;if(n&&(a=(function(f,v,m,g){let b=[],x,y,w,M,S;for(x=0,y=v.length;x<y;x++)w=v[x]*g,M=x<y-1?v[x+1]*g:f.length,S=Hf(f,w,M,g,!1),S===S.next&&(S.steiner=!0),b.push(jb(S));for(b.sort(Vb),x=0;x<b.length;x++)m=Hb(b[x],m);return m})(r,e,a,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<i;f+=t)u=r[f],d=r[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return lo(a,s,t,o,l,p,0),s};function Hf(r,e,t,n,i){let a,s;if(i===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(r,e,t,n)>0)for(a=e;a<t;a+=n)s=Wf(a,r[a],r[a+1],s);else for(a=t-n;a>=e;a-=n)s=Wf(a,r[a],r[a+1],s);return s&&lc(s,s.next)&&(ho(s),s=s.next),s}function Qr(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!lc(n,n.next)&&Mt(n.prev,n,n.next)!==0)n=n.next;else{if(ho(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function lo(r,e,t,n,i,a,s){if(!r)return;!s&&a&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=Pu(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let m,g,b,x,y,w,M,S,P=1;do{for(g=v,v=null,y=null,w=0;g;){for(w++,b=g,M=0,m=0;m<P&&(M++,b=b.nextZ,b);m++);for(S=P;M>0||S>0&&b;)M!==0&&(S===0||!b||g.z<=b.z)?(x=g,g=g.nextZ,M--):(x=b,b=b.nextZ,S--),y?y.nextZ=x:v=x,x.prevZ=y,y=x;g=b}y.nextZ=null,P*=2}while(w>1)})(f)})(r,n,i,a);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,a?Bb(r,n,i,a):Fb(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),ho(r),r=l.next,c=l.next;else if((r=l)===c){s?s===1?lo(r=zb(Qr(r),e,t),e,t,n,i,a,2):s===2&&Gb(r,e,t,n,i,a):lo(Qr(r),e,t,n,i,a,1);break}}function Fb(r){let e=r.prev,t=r,n=r.next;if(Mt(e,t,n)>=0)return!1;let i=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,h=i<a?i<s?i:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=i>a?i>s?i:s:a>s?a:s,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Fa(i,o,a,l,s,c,f.x,f.y)&&Mt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Bb(r,e,t,n){let i=r.prev,a=r,s=r.next;if(Mt(i,a,s)>=0)return!1;let o=i.x,l=a.x,c=s.x,h=i.y,u=a.y,d=s.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=Pu(p,f,e,t,n),b=Pu(v,m,e,t,n),x=r.prevZ,y=r.nextZ;for(;x&&x.z>=g&&y&&y.z<=b;){if(x.x>=p&&x.x<=v&&x.y>=f&&x.y<=m&&x!==i&&x!==s&&Fa(o,h,l,u,c,d,x.x,x.y)&&Mt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==i&&y!==s&&Fa(o,h,l,u,c,d,y.x,y.y)&&Mt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=v&&x.y>=f&&x.y<=m&&x!==i&&x!==s&&Fa(o,h,l,u,c,d,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=b;){if(y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==i&&y!==s&&Fa(o,h,l,u,c,d,y.x,y.y)&&Mt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function zb(r,e,t){let n=r;do{let i=n.prev,a=n.next.next;!lc(i,a)&&Em(i,n,n.next,a)&&co(i,a)&&co(a,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(a.i/t|0),ho(n),ho(n.next),n=r=a),n=n.next}while(n!==r);return Qr(n)}function Gb(r,e,t,n,i,a){let s=r;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&qb(s,o)){let l=Rm(s,o);return s=Qr(s,s.next),l=Qr(l,l.next),lo(s,e,t,n,i,a,0),void lo(l,e,t,n,i,a,0)}o=o.next}s=s.next}while(s!==r)}function Vb(r,e){return r.x-e.x}function Hb(r,e){let t=(function(i,a){let s,o=a,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,s=o.x<o.next.x?o:o.next,m===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,p=s.y,f,v=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&Fa(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),co(o,i)&&(f<v||f===v&&(o.x>s.x||o.x===s.x&&Wb(s,o)))&&(s=o,v=f)),o=o.next;while(o!==u);return s})(r,e);if(!t)return e;let n=Rm(t,r);return Qr(n,n.next),Qr(t,t.next)}function Wb(r,e){return Mt(r.prev,r,e.prev)<0&&Mt(e.next,r,r.next)<0}function Pu(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function jb(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Fa(r,e,t,n,i,a,s,o){return(i-s)*(e-o)>=(r-s)*(a-o)&&(r-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(i-s)*(n-o)}function qb(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Em(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(co(r,e)&&co(e,r)&&(function(t,n){let i=t,a=!1,s=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&s<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(a=!a),i=i.next;while(i!==t);return a})(r,e)&&(Mt(r.prev,r,e.prev)||Mt(r,e.prev,e))||lc(r,e)&&Mt(r.prev,r,r.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function lc(r,e){return r.x===e.x&&r.y===e.y}function Em(r,e,t,n){let i=Ml(Mt(r,e,t)),a=Ml(Mt(r,e,n)),s=Ml(Mt(t,n,r)),o=Ml(Mt(t,n,e));return i!==a&&s!==o||!(i!==0||!_l(r,t,e))||!(a!==0||!_l(r,n,e))||!(s!==0||!_l(t,r,n))||!(o!==0||!_l(t,e,n))}function _l(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ml(r){return r>0?1:r<0?-1:0}function co(r,e){return Mt(r.prev,r,r.next)<0?Mt(r,e,r.next)>=0&&Mt(r,r.prev,e)>=0:Mt(r,e,r.prev)<0||Mt(r,r.next,e)<0}function Rm(r,e){let t=new Iu(r.i,r.x,r.y),n=new Iu(e.i,e.x,e.y),i=r.next,a=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Wf(r,e,t,n){let i=new Iu(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ho(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Iu(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var cr=class r{static area(e){let t=e.length,n=0;for(let i=t-1,a=0;a<t;i=a++)n+=e[i].x*e[a].y-e[a].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],a=[];jf(e),qf(n,e);let s=e.length;t.forEach(jf);for(let l=0;l<t.length;l++)i.push(s),s+=t[l].length,qf(n,t[l]);let o=Ob(n,i);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function jf(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function qf(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var mr=class r extends Ne{constructor(e=new Hn([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Xb,x,y,w,M,S,P=!1;g&&(x=g.getSpacedPoints(h),P=!0,d=!1,y=g.computeFrenetFrames(h,!1),w=new T,M=new T,S=new T),d||(m=0,p=0,f=0,v=0);let I=o.extractPoints(c),F=I.shape,H=I.holes;if(!cr.isClockWise(F)){F=F.reverse();for(let U=0,L=H.length;U<L;U++){let N=H[U];cr.isClockWise(N)&&(H[U]=N.reverse())}}let G=cr.triangulateShape(F,H),W=F;for(let U=0,L=H.length;U<L;U++){let N=H[U];F=F.concat(N)}function z(U,L,N){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(L,N)}let Y=F.length,X=G.length;function te(U,L,N){let _,R,D,Z=U.x-L.x,B=U.y-L.y,ee=N.x-U.x,V=N.y-U.y,k=Z*Z+B*B,K=Z*V-B*ee;if(Math.abs(K)>Number.EPSILON){let se=Math.sqrt(k),he=Math.sqrt(ee*ee+V*V),ce=L.x-B/se,we=L.y+Z/se,ye=((N.x-V/he-ce)*V-(N.y+ee/he-we)*ee)/(Z*V-B*ee);_=ce+Z*ye-U.x,R=we+B*ye-U.y;let xe=_*_+R*R;if(xe<=2)return new ie(_,R);D=Math.sqrt(xe/2)}else{let se=!1;Z>Number.EPSILON?ee>Number.EPSILON&&(se=!0):Z<-Number.EPSILON?ee<-Number.EPSILON&&(se=!0):Math.sign(B)===Math.sign(V)&&(se=!0),se?(_=-B,R=Z,D=Math.sqrt(k)):(_=Z,R=B,D=Math.sqrt(k/2))}return new ie(_/D,R/D)}let ne=[];for(let U=0,L=W.length,N=L-1,_=U+1;U<L;U++,N++,_++)N===L&&(N=0),_===L&&(_=0),ne[U]=te(W[U],W[N],W[_]);let oe=[],ge,Q=ne.concat();for(let U=0,L=H.length;U<L;U++){let N=H[U];ge=[];for(let _=0,R=N.length,D=R-1,Z=_+1;_<R;_++,D++,Z++)D===R&&(D=0),Z===R&&(Z=0),ge[_]=te(N[_],N[D],N[Z]);oe.push(ge),Q=Q.concat(ge)}for(let U=0;U<m;U++){let L=U/m,N=p*Math.cos(L*Math.PI/2),_=f*Math.sin(L*Math.PI/2)+v;for(let R=0,D=W.length;R<D;R++){let Z=z(W[R],ne[R],_);pe(Z.x,Z.y,-N)}for(let R=0,D=H.length;R<D;R++){let Z=H[R];ge=oe[R];for(let B=0,ee=Z.length;B<ee;B++){let V=z(Z[B],ge[B],_);pe(V.x,V.y,-N)}}}let re=f+v;for(let U=0;U<Y;U++){let L=d?z(F[U],Q[U],re):F[U];P?(M.copy(y.normals[0]).multiplyScalar(L.x),w.copy(y.binormals[0]).multiplyScalar(L.y),S.copy(x[0]).add(M).add(w),pe(S.x,S.y,S.z)):pe(L.x,L.y,0)}for(let U=1;U<=h;U++)for(let L=0;L<Y;L++){let N=d?z(F[L],Q[L],re):F[L];P?(M.copy(y.normals[U]).multiplyScalar(N.x),w.copy(y.binormals[U]).multiplyScalar(N.y),S.copy(x[U]).add(M).add(w),pe(S.x,S.y,S.z)):pe(N.x,N.y,u/h*U)}for(let U=m-1;U>=0;U--){let L=U/m,N=p*Math.cos(L*Math.PI/2),_=f*Math.sin(L*Math.PI/2)+v;for(let R=0,D=W.length;R<D;R++){let Z=z(W[R],ne[R],_);pe(Z.x,Z.y,u+N)}for(let R=0,D=H.length;R<D;R++){let Z=H[R];ge=oe[R];for(let B=0,ee=Z.length;B<ee;B++){let V=z(Z[B],ge[B],_);P?pe(V.x,V.y+x[h-1].y,x[h-1].x+N):pe(V.x,V.y,u+N)}}}function ue(U,L){let N=U.length;for(;--N>=0;){let _=N,R=N-1;R<0&&(R=U.length-1);for(let D=0,Z=h+2*m;D<Z;D++){let B=Y*D,ee=Y*(D+1);E(L+_+B,L+R+B,L+R+ee,L+_+ee)}}}function pe(U,L,N){l.push(U),l.push(L),l.push(N)}function fe(U,L,N){A(U),A(L),A(N);let _=i.length/3,R=b.generateTopUV(n,i,_-3,_-2,_-1);O(R[0]),O(R[1]),O(R[2])}function E(U,L,N,_){A(U),A(L),A(_),A(L),A(N),A(_);let R=i.length/3,D=b.generateSideWallUV(n,i,R-6,R-3,R-2,R-1);O(D[0]),O(D[1]),O(D[3]),O(D[1]),O(D[2]),O(D[3])}function A(U){i.push(l[3*U+0]),i.push(l[3*U+1]),i.push(l[3*U+2])}function O(U){a.push(U.x),a.push(U.y)}(function(){let U=i.length/3;if(d){let L=0,N=Y*L;for(let _=0;_<X;_++){let R=G[_];fe(R[2]+N,R[1]+N,R[0]+N)}L=h+2*m,N=Y*L;for(let _=0;_<X;_++){let R=G[_];fe(R[0]+N,R[1]+N,R[2]+N)}}else{for(let L=0;L<X;L++){let N=G[L];fe(N[2],N[1],N[0])}for(let L=0;L<X;L++){let N=G[L];fe(N[0]+Y*h,N[1]+Y*h,N[2]+Y*h)}}n.addGroup(U,i.length/3-U,0)})(),(function(){let U=i.length/3,L=0;ue(W,L),L+=W.length;for(let N=0,_=H.length;N<_;N++){let R=H[N];ue(R,L),L+=R.length}n.addGroup(U,i.length/3-U,1)})()}this.setAttribute("position",new Re(i,3)),this.setAttribute("uv",new Re(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Yl[i.type]().fromJSON(i)),new r(n,e.options)}},Xb={generateTopUV:function(r,e,t,n,i){let a=e[3*t],s=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new ie(a,s),new ie(o,l),new ie(c,h)]},generateSideWallUV:function(r,e,t,n,i,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],f=e[3*i+2],v=e[3*a],m=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new ie(s,1-l),new ie(c,1-u),new ie(d,1-f),new ie(v,1-g)]:[new ie(o,1-l),new ie(h,1-u),new ie(p,1-f),new ie(m,1-g)]}},$r=class r extends Zr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Lu=class r extends Zr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},uo=class r extends Ne{constructor(e=.5,t=1,n=32,i=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new T,f=new ie;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){let g=a+m/n*s;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let v=0;v<i;v++){let m=v*(n+1);for(let g=0;g<n;g++){let b=g+m,x=b,y=b+n+1,w=b+n+2,M=b+1;o.push(x,y,M),o.push(y,w,M)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ea=class r extends Ne{constructor(e=new Hn([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;cr.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let b=f[m];cr.isClockWise(b)===!0&&(f[m]=b.reverse())}let v=cr.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let b=f[m];p=p.concat(b)}for(let m=0,g=p.length;m<g;m++){let b=p[m];i.push(b.x,b.y,0),a.push(0,0,1),s.push(b.x,b.y)}for(let m=0,g=v.length;m<g;m++){let b=v[m],x=b[0]+u,y=b[1]+u,w=b[2]+u;n.push(x,y,w),l+=3}}this.setIndex(n),this.setAttribute("position",new Re(i,3)),this.setAttribute("normal",new Re(a,3)),this.setAttribute("uv",new Re(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,a=t.length;i<a;i++){let s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,a=e.shapes.length;i<a;i++){let s=t[e.shapes[i]];n.push(s)}return new r(n,e.curveSegments)}},ta=class r extends Ne{constructor(e=1,t=32,n=16,i=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new T,d=new T,p=[],f=[],v=[],m=[];for(let g=0;g<=n;g++){let b=[],x=g/n,y=0;g===0&&s===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let M=w/t;u.x=-e*Math.cos(i+M*a)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(i+M*a)*Math.sin(s+x*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(M+y,1-x),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let x=h[g][b+1],y=h[g][b],w=h[g+1][b],M=h[g+1][b+1];(g!==0||s>0)&&p.push(x,y,M),(g!==n-1||l<Math.PI)&&p.push(y,w,M)}this.setIndex(p),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Du=class r extends Zr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},na=class r extends Ne{constructor(e=1,t=.4,n=12,i=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);let s=[],o=[],l=[],c=[],h=new T,u=new T,d=new T;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let v=f/i*a,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let v=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,g=(i+1)*(p-1)+f,b=(i+1)*p+f;s.push(v,m,b),s.push(m,g,b)}this.setIndex(s),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Uu=class r extends Ne{constructor(e=1,t=.4,n=64,i=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:a,q:s},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new T,d=new T,p=new T,f=new T,v=new T,m=new T,g=new T;for(let x=0;x<=n;++x){let y=x/n*a*Math.PI*2;b(y,a,s,e,p),b(y+.01,a,s,e,f),m.subVectors(f,p),g.addVectors(f,p),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let w=0;w<=i;++w){let M=w/i*Math.PI*2,S=-t*Math.cos(M),P=t*Math.sin(M);u.x=p.x+(S*g.x+P*v.x),u.y=p.y+(S*g.y+P*v.y),u.z=p.z+(S*g.z+P*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(x/n),h.push(w/i)}}for(let x=1;x<=n;x++)for(let y=1;y<=i;y++){let w=(i+1)*(x-1)+(y-1),M=(i+1)*x+(y-1),S=(i+1)*x+y,P=(i+1)*(x-1)+y;o.push(w,M,P),o.push(M,S,P)}function b(x,y,w,M,S){let P=Math.cos(x),I=Math.sin(x),F=w/y*x,H=Math.cos(F);S.x=M*(2+H)*.5*P,S.y=M*(2+H)*I*.5,S.z=M*Math.sin(F)*.5}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Pn=class r extends Ne{constructor(e=new pr(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new T,l=new T,c=new ie,h=new T,u=[],d=[],p=[],f=[];function v(m){h=e.getPointAt(m/t,h);let g=s.normals[m],b=s.binormals[m];for(let x=0;x<=i;x++){let y=x/i*Math.PI*2,w=Math.sin(y),M=-Math.cos(y);l.x=M*g.x+w*b.x,l.y=M*g.y+w*b.y,l.z=M*g.z+w*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(a===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=i;g++)c.x=m/t,c.y=g/i,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=i;g++){let b=(i+1)*(m-1)+(g-1),x=(i+1)*m+(g-1),y=(i+1)*m+g,w=(i+1)*(m-1)+g;f.push(b,x,w),f.push(x,y,w)}})()})(),this.setIndex(f),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Yl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Nu=class extends Ne{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new T,a=new T;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let v=0;v<3;v++){let m=o.getX(p+v),g=o.getX(p+(v+1)%3);i.fromBufferAttribute(s,m),a.fromBufferAttribute(s,g),Xf(i,a,n)===!0&&(t.push(i.x,i.y,i.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),Xf(i,a,n)===!0&&(t.push(i.x,i.y,i.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Re(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Xf(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var cy=Object.freeze({__proto__:null,BoxGeometry:Fi,CapsuleGeometry:Eu,CircleGeometry:oo,ConeGeometry:fr,CylinderGeometry:Cn,DodecahedronGeometry:Ru,EdgesGeometry:Cu,ExtrudeGeometry:mr,IcosahedronGeometry:$r,LatheGeometry:Jl,OctahedronGeometry:Lu,PlaneGeometry:Pt,PolyhedronGeometry:Zr,RingGeometry:uo,ShapeGeometry:ea,SphereGeometry:ta,TetrahedronGeometry:Du,TorusGeometry:na,TorusKnotGeometry:Uu,TubeGeometry:Pn,WireframeGeometry:Nu});var Zl=class extends et{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},ut=class extends bn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},In=class extends ut{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function jr(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Cm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Pm(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort((function(n,i){return r[n]-r[i]})),t}function ku(r,e,t){let n=r.length,i=new r.constructor(n);for(let a=0,s=0;s!==n;++a){let o=t[a]*e;for(let l=0;l!==e;++l)i[s++]=r[o+l]}return i}function sd(r,e,t,n){let i=1,a=r[0];for(;a!==void 0&&a[n]===void 0;)a=r[i++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push.apply(t,s)),a=r[i++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=r[i++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=r[i++];while(a!==void 0)}var Im={convertArray:jr,isTypedArray:Cm,getKeyframeOrder:Pm,sortedArray:ku,flattenJSON:sd,subclip:function(r,e,t,n,i=30){let a=r.clone();a.name=e;let s=[];for(let l=0;l<a.tracks.length;++l){let c=a.tracks[l],h=c.getValueSize(),u=[],d=[];for(let p=0;p<c.times.length;++p){let f=c.times[p]*i;if(!(f<t||f>=n)){u.push(c.times[p]);for(let v=0;v<h;++v)d.push(c.values[p*h+v])}}u.length!==0&&(c.times=jr(u,c.times.constructor),c.values=jr(d,c.values.constructor),s.push(c))}a.tracks=s;let o=1/0;for(let l=0;l<a.tracks.length;++l)o>a.tracks[l].times[0]&&(o=a.tracks[l].times[0]);for(let l=0;l<a.tracks.length;++l)a.tracks[l].shift(-1*o);return a.resetDuration(),a},makeClipAdditive:function(r,e=0,t=r,n=30){n<=0&&(n=30);let i=t.tracks.length,a=e/n;for(let s=0;s<i;++s){let o=t.tracks[s],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=r.tracks.find((function(g){return g.name===o.name&&g.ValueTypeName===l}));if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=p/3);let f=o.times.length-1,v;if(a<=o.times[0]){let g=h,b=u-h;v=o.values.slice(g,b)}else if(a>=o.times[f]){let g=f*u+h,b=g+u-h;v=o.values.slice(g,b)}else{let g=o.createInterpolant(),b=h,x=u-h;g.evaluate(a),v=g.resultBuffer.slice(b,x)}l==="quaternion"&&new gt().fromArray(v).normalize().conjugate().toArray(v);let m=c.times.length;for(let g=0;g<m;++g){let b=g*p+d;if(l==="quaternion")gt.multiplyQuaternionsFlat(c.values,b,v,0,c.values,b);else{let x=p-2*d;for(let y=0;y<x;++y)c.values[b+y]-=v[y]}}}return r.blendMode=rc,r}},gr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],a=t[n-1];e:{t:{let s;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=i,i=t[++n],e<i)break t}s=t.length;break n}if(e>=a)break e;{let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=a,a=t[--n-1],e>=a)break t}s=n,n=0}}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(i=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i;for(let s=0;s!==i;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ou=class extends gr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ka,endingEnd:ka}}intervalChanged_(e,t,n){let i=this.parameterPositions,a=e-2,s=e+1,o=i[a],l=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case Oa:a=e,o=2*t-n;break;case Rl:a=i.length-2,o=t+i[a]-i[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oa:s=e,l=2*n-t;break;case Rl:s=1,l=n+i[1]-i[0];break;default:s=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),v=f*f,m=v*f,g=-d*m+2*d*v-d*f,b=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*f+1,x=(-1-p)*m+(1.5+p)*v+.5*f,y=p*m-p*v;for(let w=0;w!==o;++w)a[w]=g*s[h+w]+b*s[c+w]+x*s[l+w]+y*s[u+w];return a}},Ql=class extends gr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},Fu=class extends gr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Gn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jr(t,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jr(e.times,Array),values:jr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ou(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qa:t=this.InterpolantFactoryMethodDiscrete;break;case Xa:t=this.InterpolantFactoryMethodLinear;break;case Hc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qa;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,a=0,s=i-1;for(;a!==i&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==i){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(i!==void 0&&Cm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Hc,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*n,u=s*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Gn.prototype.TimeBufferType=Float32Array,Gn.prototype.ValueBufferType=Float32Array,Gn.prototype.DefaultInterpolation=Xa;var sr=class extends Gn{constructor(e,t,n){super(e,t,n)}};sr.prototype.ValueTypeName="bool",sr.prototype.ValueBufferType=Array,sr.prototype.DefaultInterpolation=qa,sr.prototype.InterpolantFactoryMethodLinear=void 0,sr.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Gn{};$l.prototype.ValueTypeName="color";var Gi=class extends Gn{};Gi.prototype.ValueTypeName="number";var Bu=class extends gr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)gt.slerpFlat(a,0,s,c-o,s,c,l);return a}},xi=class extends Gn{InterpolantFactoryMethodLinear(e){return new Bu(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion",xi.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends Gn{constructor(e,t,n){super(e,t,n)}};or.prototype.ValueTypeName="string",or.prototype.ValueBufferType=Array,or.prototype.DefaultInterpolation=qa,or.prototype.InterpolantFactoryMethodLinear=void 0,or.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends Gn{};yi.prototype.ValueTypeName="vector";var ia=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=zn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(Kb(n[s]).scale(i));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,s=n.length;a!==s;++a)t.push(Gn.toJSON(n[a]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let h=Pm(l);l=ku(l,1,h),c=ku(c,1,h),i||l[0]!==0||(l.push(a),c.push(c[0])),s.push(new Gi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(a);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let s=[];for(let o in i)s.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return s}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,f){if(d.length!==0){let v=[],m=[];sd(d,v,m,p),v.length!==0&&f.push(new h(u,v,m))}},i=[],a=e.name||"default",s=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let f=0;f<u[p].morphTargets.length;f++)d[u[p].morphTargets[f]]=-1;for(let f in d){let v=[],m=[];for(let g=0;g!==u[p].morphTargets.length;++g){let b=u[p];v.push(b.time),m.push(b.morphTarget===f?1:0)}i.push(new Gi(".morphTargetInfluence["+f+"]",v,m))}l=d.length*s}else{let d=".bones["+t[h].name+"]";n(yi,d+".position",u,"pos",i),n(xi,d+".quaternion",u,"rot",i),n(yi,d+".scale",u,"scl",i)}}return i.length===0?null:new this(a,l,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Kb(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return yi;case"color":return $l;case"quaternion":return xi;case"bool":case"boolean":return sr;case"string":return or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];sd(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var lr={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},zu=class{constructor(e,t,n){let i=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Yb=new zu,Vi=class{constructor(e){this.manager=e!==void 0?e:Yb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,a){n.load(e,i,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},Gu=class extends Error{constructor(e,t){super(e),this.response=t}},po=class extends Vi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=lr.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(a),this.manager.itemEnd(e)}),0),a;if(Li[e]!==void 0)return void Li[e].push({onLoad:t,onProgress:n,onError:i});Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:i});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(s).then((c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Li[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0,v=0,m=new ReadableStream({start(g){(function b(){u.read().then((({done:x,value:y})=>{if(x)g.close();else{v+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:f,loaded:v,total:p});for(let M=0,S=h.length;M<S;M++){let P=h[M];P.onProgress&&P.onProgress(w)}g.enqueue(y),b()}}),(x=>{g.error(x)}))})()}});return new Response(m)}throw new Gu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)})).then((c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((h=>new DOMParser().parseFromString(h,o)));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then((p=>d.decode(p)))}}})).then((c=>{lr.add(e,c);let h=Li[e];delete Li[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}})).catch((c=>{let h=Li[e];if(h===void 0)throw this.manager.itemError(e),c;delete Li[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Vu=class extends Vi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=lr.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=eo("img");function l(){h(),lr.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(u){h(),i&&i(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var si=class extends Vi{constructor(e){super(e)}load(e,t,n,i){let a=new Ht,s=new Vu(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),n,i),a}},ts=class extends rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},br=class extends ts{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Sh=new Te,Kf=new T,Yf=new T,fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Za,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Kf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kf),Yf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yf),t.updateMatrixWorld(),Sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hu=class extends fo{constructor(){super(new _t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*Ya*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;n===t.fov&&i===t.aspect&&a===t.far||(t.fov=n,t.aspect=i,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ra=class extends ts{constructor(e,t,n=0,i=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.target=new rt,this.distance=n,this.angle=i,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Hu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Jf=new Te,Ws=new T,Th=new T,Wu=class extends fo{constructor(){super(new _t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ws),Th.copy(n.position),Th.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Th),n.updateMatrixWorld(),i.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Jf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jf)}},ln=class extends ts{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wu}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ju=class extends fo{constructor(){super(new vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ln=class extends ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.target=new rt,this.shadow=new ju}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vr=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ec=class extends Vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=lr.get(e);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then((c=>{t&&t(c),a.manager.itemEnd(e)})).catch((c=>{i&&i(c)})):(setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then((function(c){return c.blob()})).then((function(c){return createImageBitmap(c,Object.assign(a.options,{colorSpaceConversion:"none"}))})).then((function(c){return lr.add(e,c),t&&t(c),a.manager.itemEnd(e),c})).catch((function(c){i&&i(c),lr.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)}));lr.add(e,l),a.manager.itemStart(e)}};var hy=new Te,uy=new Te,dy=new Te;var tc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Zf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Zf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Zf(){return performance.now()}var py=new T,fy=new gt,my=new T,gy=new T;var by=new T,vy=new gt,xy=new T,yy=new T;var qu=class{constructor(e,t,n){let i,a,s;switch(this.binding=e,this.valueSize=n,t){case"quaternion":i=this._slerp,a=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":i=this._select,a=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:i=this._lerp,a=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=a,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,a=e*i+i,s=this.cumulativeWeight;if(s===0){for(let o=0;o!==i;++o)n[a+o]=n[o];s=t}else{s+=t;let o=t/s;this._mixBufferRegion(n,a,0,o,i)}this.cumulativeWeight=s}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,a=this.cumulativeWeight,s=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-a,t)}s>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let a=n,s=i;a!==s;++a)t[a]=t[i+a%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=3*this.valueSize;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,a){if(i>=.5)for(let s=0;s!==a;++s)e[t+s]=e[n+s]}_slerp(e,t,n,i){gt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,a){let s=this._workIndex*a;gt.multiplyQuaternionsFlat(e,s,e,t,e,n),gt.slerpFlat(e,t,e,t,e,s,i)}_lerp(e,t,n,i,a){let s=1-i;for(let o=0;o!==a;++o){let l=t+o;e[l]=e[l]*s+e[n+o]*i}}_lerpAdditive(e,t,n,i,a){for(let s=0;s!==a;++s){let o=t+s;e[o]=e[o]+e[n+s]*i}}},od="\\[\\]\\.:\\/",Jb=new RegExp("["+od+"]","g"),Ah="[^"+od+"]",Zb="[^"+od.replace("\\.","")+"]",Qb=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Ah)+/(WCOD+)?/.source.replace("WCOD",Zb)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah)+"$"),$b=["material","materials","bones","map"],ht=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jb,"")}static parseTrackName(e){let t=Qb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=n.nodeName.substring(i+1);$b.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,a=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[i];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=class{constructor(r,e,t){let n=t||ht.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray],ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xu=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let a=t.tracks,s=a.length,o=new Array(s),l={endingStart:ka,endingEnd:ka};for(let c=0;c!==s;++c){let h=a[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,a=e._clip.duration,s=a/i,o=i/a;e.warp(1,s,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,a=i.time,s=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=a,l[1]=a+n,c[0]=e/s,c[1]=t/s,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled)return void this._updateWeight(e);let a=this._startTime;if(a!==null){let l=(e-a)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let s=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;if(this.blendMode===rc)for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(s),c[h].accumulateAdditive(o);else for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(s),c[h].accumulate(i,o)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;n!==null&&(t*=n.evaluate(e)[0],e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t))}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,a=this._loopCount,s=n===2202;if(e===0)return a===-1||!s||1&~a?i:t-i;if(n===2200){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else{if(!(i<0)){this.time=i;break e}i=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,s)):this._setEndings(this.repetitions===0,!0,s)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,a+=Math.abs(o);let l=this.repetitions-a;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,s)}else this._setEndings(!1,!1,s);this._loopCount=a,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(s&&!(1&~a))return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Oa,i.endingEnd=Oa):(i.endingStart=e?this.zeroSlopeAtStart?Oa:ka:Rl,i.endingEnd=t?this.zeroSlopeAtEnd?Oa:ka:Rl)}_scheduleFading(e,t,n){let i=this._mixer,a=i.time,s=this._weightInterpolant;s===null&&(s=i._lendControlInterpolant(),this._weightInterpolant=s);let o=s.parameterPositions,l=s.sampleValues;return o[0]=a,l[0]=t,o[1]=a+e,l[1]=n,this}},ev=new Float32Array(1),mo=class extends ki{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,a=i.length,s=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==a;++u){let d=i[u],p=d.name,f=h[p];if(f!==void 0)++f.referenceCount,s[u]=f;else{if(f=s[u],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,l,p));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;f=new qu(ht.create(n,p,v),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,l,p),s[u]=f}o[u].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,a=this._actionsByClip[i];this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let a=t[n];a.useCount++==0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let a=t[n];--a.useCount==0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,a=this._actionsByClip,s=a[t];if(s===void 0)s={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,a[t]=s;else{let o=s.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),s.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let a=e._clip.uuid,s=this._actionsByClip,o=s[a],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null,delete o.actionByRoot[(e._localRoot||this._root).uuid],l.length===0&&delete s[a],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let a=t[n];--a.referenceCount==0&&this._removeInactiveBinding(a)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,a=t[i];e._cacheIndex=i,t[i]=e,a._cacheIndex=n,t[n]=a}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,a=t[i];e._cacheIndex=i,t[i]=e,a._cacheIndex=n,t[n]=a}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,a=this._bindings,s=i[t];s===void 0&&(s={},i[t]=s),s[n]=e,e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,a=n.path,s=this._bindingsByRootAndName,o=s[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[a],Object.keys(o).length===0&&delete s[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,a=t[i];e._cacheIndex=i,t[i]=e,a._cacheIndex=n,t[n]=a}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,a=t[i];e._cacheIndex=i,t[i]=e,a._cacheIndex=n,t[n]=a}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ql(new Float32Array(2),new Float32Array(2),1,ev),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,a=t[i];e.__cacheIndex=i,t[i]=e,a.__cacheIndex=n,t[n]=a}clipAction(e,t,n){let i=t||this._root,a=i.uuid,s=typeof e=="string"?ia.findByName(i,e):e,o=s!==null?s.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(n=s!==null?s.blendMode:N0),l!==void 0){let u=l.actionByRoot[a];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],s===null&&(s=c._clip)}if(s===null)return null;let h=new Xu(this,s,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,a),h}existingAction(e,t){let n=t||this._root,i=n.uuid,a=typeof e=="string"?ia.findByName(n,e):e,s=a?a.uuid:e,o=this._actionsByClip[s];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions;for(let t=this._nActiveActions-1;t>=0;--t)e[t].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,a=Math.sign(e),s=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,a,s);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(s);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,a=i[n];if(a!==void 0){let s=a.knownActions;for(let o=0,l=s.length;o!==l;++o){let c=s[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let s=n[a].actionByRoot[t];s!==void 0&&(this._deactivateAction(s),this._removeInactiveAction(s))}let i=this._bindingsByRootAndName[t];if(i!==void 0)for(let a in i){let s=i[a];s.restoreOriginalState(),this._removeInactiveBinding(s)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Qf=new Te,go=class{constructor(e,t,n=0,i=1/0){this.ray=new Oi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new to,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qf),this}intersectObject(e,t=!0,n=[]){return Ku(e,this,n,t),n.sort($f),n}intersectObjects(e,t=!0,n=[]){for(let i=0,a=e.length;i<a;i++)Ku(e[i],this,n,t);return n.sort($f),n}};function $f(r,e){return r.distance-e.distance}function Ku(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let a=r.children;for(let s=0,o=a.length;s<o;s++)Ku(a[s],e,t,!0)}}var _y=new ie;var My=new T,wy=new T;var Sy=new T;var Ty=new T,Ay=new Te,Ey=new Te;var Ry=new T,Cy=new me,Py=new me;var Iy=new T,Ly=new T,Dy=new T;var Uy=new T,Ny=new no;var ky=new ft;var Oy=new T;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var cc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Dn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},tv=new vi(-1,1,1,-1,0,1),ld=class extends Ne{constructor(){super(),this.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Re([0,2,0,0,2,0],2))}},nv=new ld,yr=class{constructor(e){this._mesh=new He(nv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,tv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var hc=class extends Dn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof et?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_i.clone(e.uniforms),this.material=new et({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new yr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var vo=class extends Dn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let s,o;this.inverse?(s=0,o=1):(s=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,s,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}},uc=class extends Dn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var dc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ie);this._width=n.width,this._height=n.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:oi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hc(cc),this.copyPass.material.blending=tm,this.clock=new tc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,a=this.passes.length;i<a;i++){let s=this.passes[i];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),s.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}vo!==void 0&&(s instanceof vo?n=!0:s instanceof uc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pc=class extends Dn{constructor(e,t,n=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new me}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let a,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=i}};var Lm={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new me(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var rs=class r extends Dn{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new me(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(a,s,{type:oi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Kt(a,s,{type:oi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Kt(a,s,{type:oi});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),a=Math.round(a/2),s=Math.round(s/2)}let o=Lm;this.highPassUniforms=_i.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new et({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ie(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=cc;this.copyUniforms=_i.clone(h.uniforms),this.blendMaterial=new et({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:cn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new me,this.oldClearAlpha=1,this.basic=new bt,this.fsQuad=new yr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,i),this.renderTargetsVertical[a].setSize(n,i),this.separableBlurMaterials[a].uniforms.invSize.value=new ie(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=s}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new et({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new et({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};rs.BlurDirectionX=new ie(1,0);rs.BlurDirectionY=new ie(0,1);var Dm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var fc=class extends Dn{constructor(){super();let e=Dm;this.uniforms=_i.clone(e.uniforms),this.material=new Zl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new yr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Xe.getTransfer(this._outputColorSpace)===ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===im?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ns?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===am?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===sm&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var hn={width:1672,height:941,yaw:.11,distance:11.8,elevation:5.48,lookHeight:.47,lookDepth:1.37,fieldWidth:14.94,shiftX:-.0269,shiftY:.0648};function Um(){let r=hn,e=new _t(42,r.width/r.height,.12,100),t=new T(0,r.lookHeight,r.lookDepth);return e.position.set(Math.sin(r.yaw)*r.distance,r.elevation,r.lookDepth+Math.cos(r.yaw)*r.distance),e.fov=yt.radToDeg(2*Math.atan(r.fieldWidth/e.aspect/(2*e.position.distanceTo(t)))),e.lookAt(t),e.setViewOffset(r.width,r.height,r.width*r.shiftX,r.height*r.shiftY,r.width,r.height),e.updateMatrixWorld(),e}function km(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),a={},s={},o=r[0].morphTargetsRelative,l=new Ne,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let p=r[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in a){let u=Nm(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in s){let u=s[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<s[h].length;++v)p.push(s[h][v][d]);let f=Nm(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}return l}function Nm(r){let e,t,n,i=-1,a=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}let s=new e(a),o=new nt(s,t,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<t;f++){let v=h.getComponent(d,f);o.setComponent(d+u,f,v)}}else s.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function cd(r,e){if(e===bm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===bo||e===ac){let t=r.getIndex();if(t===null){let s=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)s.push(l);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===bo)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let a=r.clone();return a.setIndex(i),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var sa=class extends Vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new gd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Pd(t)})}load(e,t,n,i){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=vr.extractUrlBase(e);s=vr.resolveURL(c,this.path)}else s=vr.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new po(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,s,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let a,s={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Gm){try{s[Ye.KHR_BINARY_GLTF]=new Id(e)}catch(u){i&&i(u);return}a=JSON.parse(s[Ye.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Fd(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,s[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){let u=a.extensionsUsed[h],d=a.extensionsRequired||[];switch(u){case Ye.KHR_MATERIALS_UNLIT:s[u]=new fd;break;case Ye.KHR_DRACO_MESH_COMPRESSION:s[u]=new Ld(a,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:s[u]=new Dd;break;case Ye.KHR_MESH_QUANTIZATION:s[u]=new Ud;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,a){n.parse(e,t,i,a)})}};function iv(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},pd=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,h=new me(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],wt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ln(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ln(h),c.distance=u;break;case"spot":c=new ra(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Hi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},fd=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return bt}extendParams(e,t,n){let i=[];e.color=new me(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],wt),e.opacity=s[3]}a.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",a.baseColorTexture,Qe))}return Promise.all(i)}},md=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}},gd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];if(s.clearcoatFactor!==void 0&&(t.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let o=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(o,o)}return Promise.all(a)}},bd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}},vd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];return s.iridescenceFactor!==void 0&&(t.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(t.iridescenceIOR=s.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(a)}},xd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[];t.sheenColor=new me(0,0,0),t.sheenRoughness=0,t.sheen=1;let s=i.extensions[this.name];if(s.sheenColorFactor!==void 0){let o=s.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],wt)}return s.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",s.sheenColorTexture,Qe)),s.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(a)}},yd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];return s.transmissionFactor!==void 0&&(t.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",s.transmissionTexture)),Promise.all(a)}},_d=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",s.thicknessTexture)),t.attenuationDistance=s.attenuationDistance||1/0;let o=s.attenuationColor||[1,1,1];return t.attenuationColor=new me().setRGB(o[0],o[1],o[2],wt),Promise.all(a)}},Md=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}},wd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",s.specularTexture));let o=s.specularColorFactor||[1,1,1];return t.specularColor=new me().setRGB(o[0],o[1],o[2],wt),s.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",s.specularColorTexture,Qe)),Promise.all(a)}},Sd=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];return t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",s.bumpTexture)),Promise.all(a)}},Td=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];return s.anisotropyStrength!==void 0&&(t.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(t.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",s.anisotropyTexture)),Promise.all(a)}},Ad=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let a=i.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},Ed=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=i.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,s.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Rd=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=i.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,s.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Cd=class{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],a=this.parser.getDependency("buffer",i.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):s.ready.then(function(){let p=new ArrayBuffer(h*u);return s.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},Pd=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Wn.TRIANGLES&&c.mode!==Wn.TRIANGLE_STRIP&&c.mode!==Wn.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let f of u){let v=new Te,m=new T,g=new gt,b=new T(1,1,1),x=new ai(f.geometry,f.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,y),l.SCALE&&b.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,v.compose(m,g,b));for(let y in l)if(y==="_COLOR_0"){let w=l[y];x.instanceColor=new Jr(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&f.geometry.setAttribute(y,l[y]);rt.prototype.copy.call(x,f),this.parser.assignFinalMaterial(x),p.push(x)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Gm="glTF",xo=12,Om={JSON:1313821514,BIN:5130562},Id=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,xo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-xo,a=new DataView(e,xo),s=0;for(;s<i;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===Om.JSON){let c=new Uint8Array(e,xo+s,o);this.content=n.decode(c)}else if(l===Om.BIN){let c=xo+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ld=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let h in s){let u=kd[h]||h.toLowerCase();o[u]=s[h]}for(let h in e.attributes){let u=kd[h]||h.toLowerCase();if(s[h]!==void 0){let d=n.accessors[e.attributes[h]],p=as[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let f in p.attributes){let v=p.attributes[f],m=l[f];m!==void 0&&(v.normalized=m)}u(p)},o,c,wt,d)})})}},Dd=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ud=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},mc=class extends gr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i*3+i;for(let s=0;s!==i;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,f=e*c,v=f-c,m=-2*p+3*d,g=p-d,b=1-m,x=g-d+u;for(let y=0;y!==o;y++){let w=s[v+y+o],M=s[v+y+l]*h,S=s[f+y+o],P=s[f+y]*h;a[y]=b*w+x*M+m*S+g*P}return a}},rv=new gt,Nd=class extends mc{interpolate_(e,t,n,i){let a=super.interpolate_(e,t,n,i);return rv.fromArray(a).normalize().toArray(a),a}},Wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},as={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fm={9728:mn,9729:En,9984:Ju,9985:qs,9986:Na,9987:Ui},Bm={33071:qr,33648:Zs,10497:ri},hd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_r={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},av={CUBICSPLINE:void 0,LINEAR:Xa,STEP:qa},ud={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function sv(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ut({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yu})),r.DefaultMaterial}function aa(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Hi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ov(r,e,t){let n=!1,i=!1,a=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(a=!0),n&&i&&a)break}if(!n&&!i&&!a)return Promise.resolve(r);let s=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;s.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(a){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),a&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function lv(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cv(r){let e,t=r.extensions&&r.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+dd(t.attributes):e=r.indices+":"+dd(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+dd(r.targets[n]);return e}function dd(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Od(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hv(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var uv=new Te,Fd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,a=!1,s=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,s=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||a&&s<98?this.textureLoader=new si(this.options.manager):this.textureLoader=new ec(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new po(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let o={scene:s[0][i.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:i.asset,parser:n,userData:{}};return aa(a,o,i),Hi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,a=t.length;i<a;i++){let s=t[i].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let i=0,a=e.length;i<a;i++){let s=e[i];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,h]of s.children.entries())a(h,o.children[c])};return a(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let a=e(t[i]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":i=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(a,s){n.load(vr.resolveURL(t.uri,i.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let s=hd[i.type],o=as[i.componentType],l=i.normalized===!0,c=new o(i.count*s);return Promise.resolve(new nt(c,s,l))}let a=[];return i.bufferView!==void 0?a.push(this.getDependency("bufferView",i.bufferView)):a.push(null),i.sparse!==void 0&&(a.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=hd[i.type],c=as[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0,v,m;if(p&&p!==u){let g=Math.floor(d/p),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,x=t.cache.get(b);x||(v=new c(o,g*p,i.count*p/h),x=new $a(v,p/h),t.cache.add(b,x)),m=new Yr(x,l,d%p/h,f)}else o===null?v=new c(i.count*l):v=new c(o,d,i.count*l),m=new nt(v,l,f);if(i.sparse!==void 0){let g=hd.SCALAR,b=as[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,w=new b(s[1],x,i.sparse.count*g),M=new c(s[2],y,i.sparse.count*l);o!==null&&(m=new nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,P=w.length;S<P;S++){let I=w[S];if(m.setX(I,M[S*l]),l>=2&&m.setY(I,M[S*l+1]),l>=3&&m.setZ(I,M[S*l+2]),l>=4&&m.setW(I,M[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=f}return m})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let l=n.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){let i=this,a=this.json,s=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=s.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(a.samplers||{})[s.sampler]||{};return h.magFilter=Fm[d.magFilter]||En,h.minFilter=Fm[d.minFilter]||Ui,h.wrapS=Bm[d.wrapS]||ri,h.wrapT=Bm[d.wrapT]||ri,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==mn&&h.minFilter!==En,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let s=i.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1;if(s.bufferView!==void 0)l=n.getDependency("bufferView",s.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:s.mimeType});return l=o.createObjectURL(d),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let f=d;t.isImageBitmapLoader===!0&&(f=function(v){let m=new Ht(v);m.needsUpdate=!0,d(m)}),t.load(vr.resolveURL(u,a.path),f,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Hi(u,s),u.userData.mimeType=s.mimeType||hv(s.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return i!==void 0&&(s.colorSpace=i),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Bi,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ur,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||a||s){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ut}loadMaterial(e){let t=this,n=this.json,i=this.extensions,a=n.materials[e],s,o={},l=a.extensions||{},c=[];if(l[Ye.KHR_MATERIALS_UNLIT]){let u=i[Ye.KHR_MATERIALS_UNLIT];s=u.getMaterialType(),c.push(u.extendParams(o,a,t))}else{let u=a.pbrMetallicRoughness||{};if(o.color=new me(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],wt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Qe)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),s=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=xn);let h=a.alphaMode||ud.OPAQUE;if(h===ud.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ud.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==bt&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new ie(1,1),a.normalTexture.scale!==void 0)){let u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&s!==bt&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==bt){let u=a.emissiveFactor;o.emissive=new me().setRGB(u[0],u[1],u[2],wt)}return a.emissiveTexture!==void 0&&s!==bt&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,Qe)),Promise.all(c).then(function(){let u=new s(o);return a.name&&(u.name=a.name),Hi(u,a),t.associations.set(u,{materials:e}),a.extensions&&aa(i,u,a),u})}createUniqueName(e){let t=ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function a(o){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return zm(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=cv(c),u=i[h];if(u)s.push(u.promise);else{let d;c.extensions&&c.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?d=a(c):d=zm(new Ne,c,t),i[h]={primitive:c,promise:d},s.push(d)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,i=this.extensions,a=n.meshes[e],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let h=s[l].material===void 0?sv(this.cache):this.getDependency("material",s[l].material);o.push(h)}return o.push(t.loadGeometries(s)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,f=h.length;p<f;p++){let v=h[p],m=s[p],g,b=c[p];if(m.mode===Wn.TRIANGLES||m.mode===Wn.TRIANGLE_STRIP||m.mode===Wn.TRIANGLE_FAN||m.mode===void 0)g=a.isSkinnedMesh===!0?new Bl(v,b):new He(v,b),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Wn.TRIANGLE_STRIP?g.geometry=cd(g.geometry,ac):m.mode===Wn.TRIANGLE_FAN&&(g.geometry=cd(g.geometry,bo));else if(m.mode===Wn.LINES)g=new es(v,b);else if(m.mode===Wn.LINE_STRIP)g=new dr(v,b);else if(m.mode===Wn.LINE_LOOP)g=new Wl(v,b);else if(m.mode===Wn.POINTS)g=new vn(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&lv(g,a),g.name=t.createUniqueName(a.name||"mesh_"+e),Hi(g,a),m.extensions&&aa(i,g,m),t.assignFinalMaterial(g),u.push(g)}for(let p=0,f=u.length;p<f;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return a.extensions&&aa(i,u[0],a),u[0];let d=new De;a.extensions&&aa(i,d,a),t.associations.set(d,{meshes:e});for(let p=0,f=u.length;p<f;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _t(yt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new vi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Hi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,a=t.joints.length;i<a;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let a=i.pop(),s=i,o=[],l=[];for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u){o.push(u);let d=new Te;a!==null&&d.fromArray(a.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Gl(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],a=i.name?i.name:"animation_"+e,s=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],f=i.samplers[p.sampler],v=p.target,m=v.node,g=i.parameters!==void 0?i.parameters[f.input]:f.input,b=i.parameters!==void 0?i.parameters[f.output]:f.output;v.node!==void 0&&(s.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",b)),c.push(f),h.push(v))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],f=u[2],v=u[3],m=u[4],g=[];for(let b=0,x=d.length;b<x;b++){let y=d[b],w=p[b],M=f[b],S=v[b],P=m[b];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let I=n._createAnimationTracks(y,w,M,S,P);if(I)for(let F=0;F<I.length;F++)g.push(I[F])}return new ia(a,void 0,g)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,i.mesh,a);return i.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),s})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],a=n._loadNodeShallow(e),s=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)s.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,uv)});for(let p=0,f=u.length;p<f;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?i.createUniqueName(a.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(i.getDependency("camera",a.camera).then(function(c){return i._getNodeRef(i.cameraCache,a.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new ro:c.length>1?h=new De:c.length===1?h=c[0]:h=new rt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=s),Hi(h,a),a.extensions&&aa(n,h,a),a.matrix!==void 0){let u=new Te;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,a=new De;n.name&&(a.name=i.createUniqueName(n.name)),Hi(a,n),n.extensions&&aa(t,a,n);let s=n.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(i.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)a.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof bn||d instanceof Ht)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=c(a),a})}_createAnimationTracks(e,t,n,i,a){let s=[],o=e.name?e.name:e.uuid,l=[];_r[a.path]===_r.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(_r[a.path]){case _r.weights:c=Gi;break;case _r.rotation:c=xi;break;case _r.position:case _r.scale:c=yi;break;default:n.itemSize===1?c=Gi:c=yi;break}let h=i.interpolation!==void 0?av[i.interpolation]:Xa,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let f=new c(l[d]+"."+_r[a.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),s.push(f)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Od(t.constructor),i=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)i[a]=t[a]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof xi?Nd:mc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function dv(r,e,t){let n=e.attributes,i=new ft;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new T(l[0],l[1],l[2]),new T(c[0],c[1],c[2])),o.normalized){let h=Od(as[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new T,l=new T;for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,f=d.max;if(p!==void 0&&f!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),d.normalized){let v=Od(as[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let s=new gn;i.getCenter(s.center),s.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=s}function zm(r,e,t){let n=e.attributes,i=[];function a(s,o){return t.getDependency("accessor",s).then(function(l){r.setAttribute(o,l)})}for(let s in n){let o=kd[s]||s.toLowerCase();o in r.attributes||i.push(a(n[s],o))}if(e.indices!==void 0&&!r.index){let s=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(s)}return Xe.workingColorSpace!==wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),Hi(r,e),dv(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ov(r,e.targets,t):r})}var yo=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(r),a,s=WebAssembly.instantiate(i,{}).then(function(g){a=g.instance,a.exports.__wasm_call_ctors()});function o(g){for(var b=new Uint8Array(g.length),x=0;x<g.length;++x){var y=g.charCodeAt(x);b[x]=y>96?y-97:y>64?y-39:y+4}for(var w=0,x=0;x<g.length;++x)b[w++]=b[x]<60?n[b[x]]:(b[x]-60)*64+b[++x];return b.buffer.slice(0,w)}function l(g,b,x,y,w,M,S){var P=g.exports.sbrk,I=y+3&-4,F=P(I*w),H=P(M.length),G=new Uint8Array(g.exports.memory.buffer);G.set(M,H);var W=b(F,y,w,H,M.length);if(W==0&&S&&S(F,I,w),x.set(G.subarray(F,F+y*w)),P(F-P(0)),W!=0)throw new Error("Malformed buffer data: "+W)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(g){var b={object:new Worker(g),pending:0,requests:{}};return b.object.onmessage=function(x){var y=x.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function f(g){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),x=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(x),w=u.length;w<g;++w)u[w]=p(y);for(var w=g;w<u.length;++w)u[w].object.postMessage({});u.length=g,URL.revokeObjectURL(y)}function v(g,b,x,y,w){for(var M=u[0],S=1;S<u.length;++S)u[S].pending<M.pending&&(M=u[S]);return new Promise(function(P,I){var F=new Uint8Array(x),H=++d;M.pending+=g,M.requests[H]={resolve:P,reject:I},M.object.postMessage({id:H,count:g,size:b,source:F,mode:y,filter:w},[F.buffer])})}function m(g){var b=g.data;self.ready.then(function(x){if(!b.id)return self.close();try{var y=new Uint8Array(b.count*b.size);l(x,x.exports[b.mode],y,b.count,b.size,b.source,x.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:y},[y.buffer])}catch(w){self.postMessage({id:b.id,count:b.count,action:"reject",value:w})}})}return{ready:s,supported:!0,useWorkers:function(g){f(g)},decodeVertexBuffer:function(g,b,x,y,w){l(a,a.exports.meshopt_decodeVertexBuffer,g,b,x,y,a.exports[c[w]])},decodeIndexBuffer:function(g,b,x,y){l(a,a.exports.meshopt_decodeIndexBuffer,g,b,x,y)},decodeIndexSequence:function(g,b,x,y){l(a,a.exports.meshopt_decodeIndexSequence,g,b,x,y)},decodeGltfBuffer:function(g,b,x,y,w,M){l(a,a.exports[h[w]],g,b,x,y,a.exports[c[M]])},decodeGltfBufferAsync:function(g,b,x,y,w){return u.length>0?v(g,b,x,h[y],c[w]):s.then(function(){var M=new Uint8Array(g*b);return l(a,a.exports[h[y]],M,g,b,x,a.exports[c[w]]),M})}}})();function gc(r){let e=new Map,t=new Map,n=r.clone();return Vm(r,n,function(i,a){e.set(a,i),t.set(i,a)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let a=i,s=e.get(i),o=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function Vm(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Vm(r.children[n],e.children[n],t)}var Hm={pyrrit:{hue:15832677,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},sootling:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},flarrow:{hue:15832677,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},kindra:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},emberhorn:{hue:15832677,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},scoriax:{hue:15832677,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:1.24},tindertusk:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},ashwing:{hue:15832677,reach:.32,leap:.3,profile:"sweep",scale:.92,pace:1.11,hover:.15},forgepup:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},magmole:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},cairnflare:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},vulkit:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},slagmaw:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:.92,pace:.98},pyrelisk:{hue:15832677,reach:.34,leap:.12,profile:"sweep",scale:1,pace:.98},furnax:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},coalossus:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.98},ignarok:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:.98,limb:.5},embermane:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1,pace:.85,limb:.5},solfurn:{hue:15832677,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.85,hover:.15},calderon:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},dribble:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.37,hover:.12},murl:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.37,hover:.12},skimmit:{hue:8506821,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},brinket:{hue:8506821,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},lapwyn:{hue:8506821,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},ondeel:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:1.24},coralump:{hue:8506821,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},swashle:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.11,hover:.12},mistrel:{hue:8506821,reach:.32,leap:.3,profile:"sweep",scale:.92,pace:1.11,hover:.15},tidewhisk:{hue:8506821,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},pearlback:{hue:8506821,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},keluma:{hue:8506821,reach:.31,leap:.06,profile:"ram",scale:.92,pace:.98},surgefin:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1,pace:.98,hover:.12},nautilux:{hue:8506821,reach:.32,leap:.3,profile:"sweep",scale:1,pace:.98,hover:.15},harbrook:{hue:8506821,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},glacielle:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:.98},marrowave:{hue:8506821,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.85},abyssoth:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1.06,pace:.85,hover:.12},thalmora:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.12,pace:.85},leviarch:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1.12,pace:.72,hover:.12},spriggle:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:1.37},mothlet:{hue:11586947,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},budlow:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1,pace:1.37},thornip:{hue:11586947,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},loamy:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},fernwick:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},burrowl:{hue:11586947,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},petalynx:{hue:11586947,reach:.4,leap:.26,profile:"dash",scale:1.06,pace:1.24,limb:.5},barkbit:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},hollo:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:1.11},mulchin:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},briarback:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},willowisp:{hue:11586947,reach:.32,leap:.3,profile:"sweep",scale:1,pace:1.11,hover:.15},grumroot:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:.98},mosshorn:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},thicketusk:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},oldbough:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1.06,pace:.85},sylvara:{hue:11586947,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.85},heartwood:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1.12,pace:.85},yggrum:{hue:11586947,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},wispin:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},noxlet:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},lullamoth:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},duskit:{hue:12886243,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},shadeling:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},veilet:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},hushwing:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},mirrow:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},gloamer:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},inkmaw:{hue:12886243,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.11,hover:.12},umbrette:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},phantusk:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},somnol:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},creptile:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:.92,pace:.98},eclipsa:{hue:12886243,reach:.32,leap:.3,profile:"sweep",scale:1,pace:.98,hover:.15},moonmask:{hue:12886243,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},revenor:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:.98},noctilus:{hue:12886243,reach:.36,leap:.22,profile:"dash",scale:1.06,pace:.85,hover:.12},umbralisk:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:1.12,pace:.85},nihilune:{hue:12886243,reach:.32,leap:.3,profile:"sweep",scale:1.12,pace:.72,hover:.15},cobbit:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.37,limb:.5},rivvet:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.37},tinkit:{hue:11586527,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},gravlet:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},latchkin:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},bulwink:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},slabbo:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},keystone:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},mortarr:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},gatelin:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},anvilon:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},gearling:{hue:11586527,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:1.11,hover:.15},turrum:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:.92,pace:.98,limb:.5},cragmaw:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},buttress:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},wardstone:{hue:11586527,reach:.31,leap:.06,profile:"ram",scale:1.06,pace:.98},colossum:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.98},rampor:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:.92,pace:.85,limb:.5},bastior:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.85},citadrel:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},twinkit:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.37,limb:.5},lumlet:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.37},zipzap:{hue:15455643,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},dawnlet:{hue:15455643,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},beamish:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},prismew:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},voltik:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},solette:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},raylynx:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},glintor:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},stellit:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1,pace:1.11,hover:.15},auroram:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},lanternaut:{hue:15455643,reach:.34,leap:.1,profile:"ram",scale:.92,pace:.98},thundrum:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},corusk:{hue:15455643,reach:.34,leap:.12,profile:"sweep",scale:1,pace:.98},heliora:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.98,hover:.15},zenithar:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.85,hover:.15},astralon:{hue:15455643,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.85},solarch:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1.12,pace:.85,limb:.5},novaryn:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.12,pace:.72,hover:.15}};var Ut={...Hm,ombi:{hue:16741430,reach:.39,leap:.39,profile:"dash",scale:1.02,pace:1.3,limb:.5},tuffel:{hue:10213119,reach:.3,leap:0,profile:"slam",scale:1.1,pace:.75},skifer:{hue:9815800,reach:.32,leap:.054},mossum:{hue:10211674,reach:.33,leap:.12,profile:"sweep",scale:1,pace:1},askefroe:{hue:16746289,reach:.36,leap:.15,profile:"jab",scale:.94,pace:1.28},revling:{hue:6810872,reach:.43,leap:.23,profile:"dash",scale:1.03,pace:1.45},rillik:{hue:5433287,reach:.37,leap:.25,profile:"dash",scale:1.03,pace:1.31},brontik:{hue:11632895,reach:.33,leap:.17,profile:"ram",scale:1.05,pace:.92},glintfin:{hue:10479103,reach:.4,leap:.28,profile:"jab",scale:1,pace:1.42},cindervale:{hue:15707490,reach:.34,leap:.29,profile:"sweep",scale:1.02,pace:1.19,hover:.11},plumm:{hue:11830522,reach:.36,leap:.28,profile:"sweep",scale:.99,pace:1.08,hover:.17},bulo:{hue:3727089,reach:.29,leap:.19,profile:"roll",scale:1.09,pace:.72,hover:.2},olumo:{hue:16042359,reach:.3,leap:.37,profile:"dive",scale:1.06,pace:1.43,hover:.14},agerly:{hue:11460203,reach:.36,leap:.085,profile:"sweep",scale:1.03,pace:.88},vexara:{hue:8816637,reach:.28,leap:.17,profile:"sweep",scale:1.03,pace:.73,hover:.12},kazrith:{hue:16738106,reach:.29,leap:.2,profile:"slam",scale:1.12,pace:.77},cindrel:{hue:16747068,reach:.4,leap:.27,profile:"dash",scale:.92,pace:1.48},brazik:{hue:16742958,reach:.34,leap:.14,profile:"jab",scale:.98,pace:1.12},pipple:{hue:6284274,reach:.35,leap:.2,profile:"jab",scale:.98,pace:1.36},nubbin:{hue:11130983,reach:.33,leap:.16,profile:"jab",scale:.9,pace:1.3},verdantler:{hue:10474588,reach:.36,leap:.2,profile:"ram",scale:1.1,pace:.86},murkit:{hue:10517503,reach:.4,leap:.3,profile:"dash",scale:.92,pace:1.4},nyxie:{hue:11832575,reach:.33,leap:.3,profile:"dive",scale:.96,pace:1.22,hover:.16},lunessa:{hue:9403903,reach:.3,leap:.12,profile:"sweep",scale:1.08,pace:.78,hover:.06},pebblo:{hue:9422066,reach:.31,leap:.08,profile:"ram",scale:.94,pace:.9},ironhide:{hue:9288168,reach:.32,leap:.1,profile:"ram",scale:1.06,pace:.8},aegisaur:{hue:10276341,reach:.3,leap:.06,profile:"ram",scale:1.12,pace:.7},glimmo:{hue:16767370,reach:.33,leap:.32,profile:"dive",scale:.92,pace:1.38,hover:.15},halowl:{hue:16174972,reach:.32,leap:.22,profile:"sweep",scale:1,pace:1.02},prismane:{hue:16769704,reach:.36,leap:.24,profile:"ram",scale:1.1,pace:1.05}};var Gt={ombi:{seconds:2.37,pattern:0,stride:.1,sway:.34,reach:1.23,crossing:.3},tuffel:{seconds:2.37,pattern:0,stride:.055,sway:.14,reach:1.23,crossing:.3},skifer:{seconds:2.48,pattern:1,stride:.027,sway:.11,reach:1.07,crossing:.32},mossum:{seconds:2.4,pattern:2,stride:.158,sway:.43,reach:1.02,crossing:.29},askefroe:{seconds:2.35,pattern:3,stride:.21,sway:.28,reach:.89,crossing:.28,motion:"hop",beats:5,head:.31,limbs:.5,crouch:.13,bank:.22,accent:16756305,echo:15092260,trail:.12},revling:{seconds:2.41,pattern:4,stride:.085,sway:-.52,reach:.96,crossing:.27,motion:"swim",beats:2,head:.12,limbs:.54,crouch:.055,bank:.37,accent:10354670,echo:2533090,trail:.25},plumm:{seconds:2.48,pattern:5,stride:.12,sway:.74,reach:.88,crossing:.32,motion:"unfurl",beats:2,head:.21,limbs:.65,crouch:.11,bank:-.47,accent:14263807,echo:8802805,trail:.27},bulo:{seconds:2.53,pattern:6,stride:.071,sway:-.27,reach:.93,crossing:.3,motion:"roll",beats:2,head:.23,limbs:.7,crouch:.12,bank:1.32,accent:10284799,echo:2466779,trail:.25},olumo:{seconds:2.45,pattern:7,stride:.19,sway:.35,reach:.96,crossing:.27,motion:"glide",beats:3,head:.2,limbs:.89,crouch:.075,bank:.41,accent:16770705,echo:16360503,trail:.52},agerly:{seconds:2.57,pattern:8,stride:.047,sway:-.28,reach:.83,crossing:.33,motion:"root",beats:2,head:.35,limbs:.67,crouch:.32,bank:-.13,accent:13235591,echo:6666342,trail:.045},vexara:{seconds:2.47,pattern:9,stride:.065,sway:.61,reach:.89,crossing:.29,motion:"veil",beats:2,head:.19,limbs:.81,crouch:.14,bank:.59,accent:13220351,echo:6973672,trail:.33},kazrith:{seconds:2.65,pattern:10,stride:.054,sway:-.33,reach:1.15,crossing:.31,motion:"stomp",beats:2,head:.27,limbs:1.02,crouch:.21,bank:-.21,accent:16755543,echo:15813668,trail:.1}},pv={hop:{seconds:2.35,stride:.21,sway:.28,reach:.89,crossing:.28,beats:5,head:.31,limbs:.5,crouch:.13,bank:.22,trail:.12},swim:{seconds:2.41,stride:.085,sway:-.52,reach:.96,crossing:.27,beats:2,head:.12,limbs:.54,crouch:.055,bank:.37,trail:.25},unfurl:{seconds:2.48,stride:.12,sway:.74,reach:.88,crossing:.32,beats:2,head:.21,limbs:.65,crouch:.11,bank:-.47,trail:.27},roll:{seconds:2.53,stride:.071,sway:-.27,reach:.93,crossing:.3,beats:2,head:.23,limbs:.7,crouch:.12,bank:.62,trail:.25},glide:{seconds:2.45,stride:.19,sway:.35,reach:.96,crossing:.27,beats:3,head:.2,limbs:.89,crouch:.075,bank:.41,trail:.52},root:{seconds:2.57,stride:.047,sway:-.28,reach:.83,crossing:.33,beats:2,head:.35,limbs:.67,crouch:.32,bank:-.13,trail:.045},veil:{seconds:2.47,stride:.065,sway:.61,reach:.89,crossing:.29,beats:2,head:.19,limbs:.81,crouch:.14,bank:.59,trail:.33},stomp:{seconds:2.65,stride:.054,sway:-.33,reach:1.15,crossing:.31,beats:2,head:.27,limbs:1.02,crouch:.21,bank:-.21,trail:.1}},fv={ember:{motion:["hop","stomp"],pattern:[3,10],accent:16756305,echo:15092260},tide:{motion:["swim","roll"],pattern:[4,6],accent:10354670,echo:2533090},grove:{motion:["unfurl","root"],pattern:[2,8],accent:13235591,echo:6666342},veil:{motion:["veil","unfurl"],pattern:[9,5],accent:14263807,echo:8802805},bastion:{motion:["roll","stomp"],pattern:[1,6],accent:14084607,echo:7314372},lumen:{motion:["glide","hop"],pattern:[7,3],accent:16770705,echo:16360503}};function mv(r){let e=2166136261;for(let t of r)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return()=>(e=Math.imul(e^e>>>15,2246822507)>>>0,e=Math.imul(e^e>>>13,3266489909)>>>0,((e^=e>>>16)>>>0)/4294967296)}for(let[r,e]of Object.entries(globalThis.Animyth?.cards??{})){let t=fv[e.faction];if(Gt[r]||!t)continue;let n=mv(r),i=e.cost>=4?1:0,a=t.motion[i],s=pv[a],o=(c,h=.14)=>+(c*(1+(n()*2-1)*h)).toFixed(3),l=n()<.5?-1:1;Gt[r]={auto:!0,motion:a,pattern:t.pattern[i],beats:s.beats,seconds:+(s.seconds+(i?.08:-.06)+(n()-.5)*.1).toFixed(2),stride:o(s.stride),sway:o(Math.abs(s.sway))*l,reach:o(s.reach,.07),crossing:o(s.crossing,.06),head:o(s.head),limbs:o(s.limbs),crouch:o(s.crouch),bank:o(Math.abs(s.bank))*l,trail:o(s.trail),accent:t.accent,echo:t.echo}}function Wm(r,e,t){let n=e*Math.PI,i=Math.sin(n),a=Math.sin(Math.min(1,e*1.65)*Math.PI),s=Math.sin(n*r.beats)*i,o=a*r.crouch,l=i*r.limbs;return{fold:o,open:l,rhythm:s,turn:r.bank*t*a,head:a*r.head}}var ss=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<=820||new URLSearchParams(location.search).has("handheld"),qm=[["map",1024],["normalMap",1024],["emissiveMap",1024],["roughnessMap",512],["metalnessMap",512],["aoMap",512]],jm=new WeakSet;function Mr(r){return ss&&r.traverse(e=>{if(e.isMesh)for(let t of[].concat(e.material))for(let[n,i]of qm){let a=t[n],s=a?.image;if(!s||jm.has(a))continue;jm.add(a);let o=Math.max(s.width,s.height);if(!(o>i))continue;let l=document.createElement("canvas");l.width=Math.round(s.width*i/o),l.height=Math.round(s.height*i/o);let c=l.getContext("2d");c.imageSmoothingQuality="high",c.drawImage(s,0,0,l.width,l.height),s.close?.(),a.image=l,a.needsUpdate=!0}}),r}function Bd(r){r.traverse(e=>{if(e.isMesh){e.geometry?.dispose();for(let t of[].concat(e.material))for(let[n]of qm)t[n]?.dispose()}})}var yc=new Map,bc=new Map,zd=new sa().setMeshoptDecoder(yo),Vd=r=>yc.has(r),Mi={askefroe:{yaw:-Math.PI/2,attack:{contact:.625,end:1.7},hit:[0,1.29],hitWeight:.55,wake:[1.5,3.9],wakeWeight:.45,fall:[0,1.5],fallWeight:.5}};for(let r of["brazik","pipple","pebblo","agerly"])Mi[r]={...Mi.askefroe};for(let r of["mossum","tuffel"])Mi[r]={...Mi.askefroe};for(let r of["calderon","yggrum","astralon"])Mi[r]={...Mi.askefroe};for(let r of["coalossus","mirrow","colossum"])Mi[r]={...Mi.askefroe};var _c=new Map,gv=new Set(["anvilon","astralon","auroram","barkbit","bastior","briarback","brinket","bulwink","buttress","cairnflare","calderon","citadrel","coalossus","cobbit","colossum","coralump","cragmaw","duskit","emberhorn","embermane","fernwick","forgepup","furnax","gatelin","glintor","gravlet","harbrook","ignarok","keystone","kindra","lanternaut","latchkin","loamy","lumlet","magmole","marrowave","mirrow","moonmask","mortarr","mosshorn","mulchin","pearlback","petalynx","phantusk","prismew","rampor","raylynx","rivvet","shadeling","slabbo","slagmaw","solarch","solette","somnol","sootling","sylvara","thicketusk","thornip","thundrum","tidewhisk","tindertusk","twinkit","umbrette","voltik","vulkit","yggrum"]),Hd=new Map,Xm=(()=>{try{return new URLSearchParams(location.search).get("rig")??localStorage.getItem("animyth.rig")??"full"}catch{return"full"}})()!=="classic";function bv(r){return Vd(r)?Promise.resolve():(bc.has(r)||bc.set(r,zd.loadAsync("assets/"+r+"-tripo.glb?v=roster-7").then(({scene:e})=>{if(!e.getObjectByName("head")?.isBone||!e.getObjectByName("fore_L")?.isBone)throw new Error("Missing combat joints: "+r);if(yc.set(r,Mr(e)),Xm&&gv.has(r))return zd.loadAsync("assets/"+r+"-bones.glb?v=bones-2").then(t=>{Mr(t.scene),Hd.set(r,t)},()=>{});if(!(!Xm||!Mi[r]))return zd.loadAsync("assets/"+r+"-full.glb?v=full-6").then(t=>{t.animations.some(n=>n.name==="idle")&&t.animations.some(n=>n.name==="attack")&&(Mr(t.scene),_c.set(r,t))},()=>{})}).finally(()=>bc.delete(r))),bc.get(r))}function Km(r){let e=new Set(r);for(let[t,n]of yc)e.has(t)||Bd(n);for(let[t,n]of _c)e.has(t)||Bd(n.scene)}function os(r){return Promise.all(r.filter(e=>Object.hasOwn(Ut,e)).map(bv))}function Ym(r,e,t,n){if(r.map&&(r.map.anisotropy=8),r.normalMap&&r.normalScale.set(.82,.82),r.roughness=.86,r.metalness=.08,Ut[e].profile&&e!=="kazrith"){r.roughness=.73,r.metalness=["revling","bulo","vexara"].includes(e)?.17:.055,e==="agerly"&&r.color.set(10926188),r.emissive.set(Ut[e].hue),r.emissiveIntensity=.015;return}r.onBeforeCompile=i=>{i.uniforms.animythHeat=t,i.uniforms.animythBreath=n,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
`)},r.customProgramCacheKey=()=>"animyth-tripo-finish-"+e}var Wi=(r,e,t)=>{let n=Math.min(1,Math.abs(r-e)/t);return(1-n*n)**2},vc=r=>Math.min(1,Math.max(0,r)),xc=r=>{let e=vc(r);return e*e*(3-2*e)},Wd=r=>xc(r/.28)*(1-xc((r-.44)/.07)),ls=r=>{let e=vc((r-.47)/.11);return e*e*(3-2*e)*(1+.28*Math.sin(vc((r-.58)/.1)*Math.PI))*(1-xc((r-.68)/.26))},vv=r=>e=>{if(e<=r[0][0])return r[0][1]*(r[0][0]?e/r[0][0]:1);for(let t=1;t<r.length;t++)if(e<=r[t][0]){let[n,i]=r[t-1],[a,s,o]=r[t],l=(e-n)/(a-n);return i+(s-i)*(o==="s"?l*l*l:l*l*(3-2*l))}return r.at(-1)[1]*(1-vc((e-r.at(-1)[0])/Math.max(.001,1-r.at(-1)[0])))},xv=["y","bx","by","hx","hy","fa","fb","fs","hd","ty","tx","mn","run","shake"],un=r=>Object.fromEntries(xv.map(e=>[e,r[e]?vv(r[e]):null])),Gd={y:[[.3,-.05],[.5,-.06],[.59,.02,"s"],[.72,0]],bx:[[.3,-.06],[.5,-.08],[.59,.22,"s"],[.66,.14],[.86,0]],by:[[.3,.32],[.5,.36],[.59,-.42,"s"],[.68,-.3],[.9,0]],hx:[[.3,-.08],[.59,.12,"s"],[.82,0]],hy:[[.3,-.2],[.59,.2,"s"],[.86,0]],fa:[[.3,.62],[.5,.7],[.59,-1,"s"],[.64,-.85],[.8,-.1]],fb:[[.3,-.25],[.59,.35,"s"],[.86,0]],hd:[[.3,-.14],[.59,.2,"s"],[.86,0]],ty:[[.3,-.2],[.59,.4,"s"],[.9,0]]},_o={core:un(Gd),jab:un(Gd),"jab+":un({...Gd,by:[[.3,.3],[.42,-.32,"s"],[.5,-.1],[.59,.42,"s"],[.7,.3],[.9,0]],fa:[[.2,.5],[.33,.62],[.42,-.9,"s"],[.48,-.2],[.59,.35],[.85,0]],fb:[[.33,-.2],[.42,.3],[.5,.66],[.59,-1,"s"],[.66,-.8],[.86,0]]}),dash:un({y:[[.3,-.08],[.46,-.1],[.59,-.02],[.8,0]],bx:[[.3,.1],[.46,.3],[.59,.12,"s"],[.7,.2],[.9,0]],by:[[.3,.25],[.5,.3],[.59,-.55,"s"],[.7,-.4],[.92,0]],hx:[[.46,-.2],[.59,.05],[.9,0]],fa:[[.5,.5],[.59,-.9,"s"],[.7,-.5],[.9,0]],fb:[[.5,.3],[.59,-.6,"s"],[.9,0]],fs:[[.5,.35],[.59,-.15,"s"],[.86,0]],hd:[[.3,-.2],[.59,.25,"s"],[.86,0]],ty:[[.46,-.3],[.59,.5,"s"],[.9,0]],run:[[.44,0],[.48,1],[.55,1],[.59,0]]}),ram:un({y:[[.2,-.06],[.34,-.13],[.5,-.09],[.59,-.02],[.66,.03],[.86,0]],bx:[[.2,-.12],[.34,-.26],[.44,-.1],[.59,.38,"s"],[.64,.26],[.72,-.1],[.9,0]],hx:[[.34,.3],[.5,.34],[.59,-.2,"s"],[.72,.15],[.9,0]],fa:[[.5,.2],[.59,-.4,"s"],[.8,0]],fb:[[.5,.2],[.59,-.4,"s"],[.8,0]],hd:[[.34,-.3],[.59,.42,"s"],[.8,0]],tx:[[.34,.3],[.59,-.2],[.9,0]],run:[[.36,0],[.42,1],[.55,1],[.59,0]]}),pounce:un({y:[[.15,-.05],[.32,-.15],[.44,-.16],[.5,.04],[.59,-.06,"s"],[.7,-.1],[.9,0]],bx:[[.32,-.3],[.44,-.34],[.52,-.42],[.59,.32,"s"],[.66,.2],[.9,0]],hx:[[.32,.2],[.52,.3],[.59,-.25,"s"],[.9,0]],fa:[[.32,.3],[.44,.35],[.52,-1],[.59,-.35,"s"],[.66,.1],[.9,0]],fb:[[.32,.26],[.44,.3],[.52,-.9],[.59,-.3,"s"],[.66,.1],[.9,0]],fs:[[.52,.3],[.59,-.1,"s"],[.9,0]],hd:[[.32,-.45],[.44,-.5],[.52,.7],[.59,.2],[.9,0]],tx:[[.32,-.3],[.52,.4],[.9,0]]}),slam:un({y:[[.3,.08],[.48,.12],[.59,-.14,"s"],[.68,-.1],[.9,0]],bx:[[.3,-.26],[.48,-.34],[.59,.3,"s"],[.68,.22],[.9,0]],hx:[[.3,-.25],[.59,.3,"s"],[.9,0]],fa:[[.3,-1],[.48,-1.25],[.59,.5,"s"],[.68,.35],[.9,0]],fb:[[.3,-1],[.48,-1.25],[.59,.5,"s"],[.68,.35],[.9,0]],fs:[[.3,.5],[.48,.7],[.59,-.3,"s"],[.9,0]],hd:[[.3,-.1],[.59,.15],[.9,0]],mn:[[.48,.3],[.59,.5],[.9,0]]}),sweep:un({y:[[.3,-.05],[.59,.02],[.8,0]],bx:[[.3,.05],[.59,.15],[.9,0]],by:[[.3,.6],[.46,.7],[.59,-.5,"s"],[.7,-.3],[.9,0]],hy:[[.3,-.4],[.59,.3],[.9,0]],fa:[[.3,.4],[.59,-.7,"s"],[.9,0]],fs:[[.3,.2],[.5,.7],[.59,.85,"s"],[.75,.3],[.9,0]],ty:[[.3,-.5],[.59,.9,"s"],[.72,.5],[.92,0]],mn:[[.3,.1],[.59,.5],[.9,0]]}),roll:un({y:[[.3,-.08],[.6,-.08],[.85,0]],hx:[[.3,.5],[.6,.5],[.82,0]],fa:[[.3,.6],[.6,.6],[.85,0]],fb:[[.3,.6],[.6,.6],[.85,0]],hd:[[.3,-.5],[.6,-.5],[.85,0]],tx:[[.3,.4],[.6,.4],[.85,0]]}),blink:un({y:[[.2,-.1],[.3,-.14],[.46,-.05],[.59,.02],[.8,0]],bx:[[.3,.3],[.46,.1],[.59,.2,"s"],[.8,0]],by:[[.46,.5],[.59,-.55,"s"],[.7,-.4],[.84,0]],hx:[[.3,.35],[.46,0],[.59,.1],[.84,0]],fa:[[.3,.3],[.46,.7],[.59,-1,"s"],[.66,-.8],[.82,0]],fs:[[.3,-.2],[.46,.4],[.59,-.2,"s"],[.84,0]],ty:[[.46,-.4],[.59,.6,"s"],[.85,0]]}),dive:un({y:[[.3,.1],[.44,.14],[.59,-.08,"s"],[.7,0]],bx:[[.3,-.25],[.44,-.3],[.52,.3],[.59,.42,"s"],[.66,.12],[.8,-.1],[.95,0]],hx:[[.44,-.15],[.52,.25],[.59,.1],[.9,0]],fs:[[.3,.7],[.44,.8],[.5,-.55],[.59,-.6],[.64,.7],[.8,.2],[.95,0]],hd:[[.44,.2],[.59,-.6,"s"],[.76,0]],tx:[[.5,-.3],[.59,.2],[.9,0]]}),cast:un({y:[[.2,.03],[.42,.1],[.5,.12],[.59,-.03,"s"],[.76,-.02],[.95,0]],bx:[[.42,-.22],[.5,-.26],[.59,.3,"s"],[.76,.24],[.95,0]],by:[[.42,.35],[.5,.4],[.59,-.35,"s"],[.76,-.25],[.95,0]],hx:[[.42,-.2],[.59,.15,"s"],[.76,.1],[.95,0]],fa:[[.42,.55],[.5,.7],[.59,-1.05,"s"],[.76,-.9],[.95,0]],fb:[[.42,-.3],[.59,.3,"s"],[.76,.2],[.95,0]],fs:[[.42,.5],[.5,.6],[.59,-.1,"s"],[.76,0]],mn:[[.42,.3],[.59,.5],[.95,0]],ty:[[.5,-.3],[.59,.4,"s"],[.95,0]]}),volley:un({y:[[.38,.1],[.66,.04],[.95,0]],bx:[[.42,-.15],[.59,.18,"s"],[.8,.14],[.95,0]],by:[[.42,.3],[.59,-.3,"s"],[.624,.3,"s"],[.657,-.35,"s"],[.8,-.2],[.95,0]],fa:[[.42,.6],[.59,-.95,"s"],[.62,-.3],[.657,-.95,"s"],[.8,-.6],[.95,0]],fb:[[.5,.5],[.624,-.95,"s"],[.66,-.3],[.8,0]],fs:[[.42,.5],[.59,.1],[.624,.4],[.657,-.1],[.95,0]],ty:[[.5,-.2],[.657,.4],[.95,0]]}),breath:un({y:[[.2,.04],[.42,.1],[.5,.12],[.59,.02,"s"],[.85,.02]],bx:[[.42,-.3],[.5,-.36],[.59,.28,"s"],[.85,.24]],hx:[[.42,-.45],[.5,-.5],[.59,.32,"s"],[.85,.26]],fa:[[.42,.3],[.59,-.3,"s"],[.85,-.25]],fb:[[.42,.3],[.59,-.3,"s"],[.85,-.25]],fs:[[.42,.4],[.59,.6,"s"],[.85,.5]],tx:[[.42,.3],[.59,-.2],[.9,0]],mn:[[.42,.4],[.59,.6],[.85,.5]],shake:[[.59,0],[.62,1],[.82,1],[.88,0]]}),erupt:un({y:[[.2,.03],[.42,.09],[.5,.1],[.59,-.16,"s"],[.8,-.14]],bx:[[.42,-.2],[.5,-.24],[.59,.3,"s"],[.8,.26]],hx:[[.42,-.2],[.59,.35,"s"],[.8,.3]],fa:[[.42,-.9],[.5,-1.05],[.59,.45,"s"],[.8,.4]],fb:[[.42,-.9],[.5,-1.05],[.59,.45,"s"],[.8,.4]],fs:[[.42,.5],[.59,.15,"s"],[.9,0]],mn:[[.42,.3],[.59,.6],[.8,.4]],shake:[[.59,0],[.61,1],[.76,.6],[.82,0]]})},Jm=r=>Math.min(1,r/.1)*Math.exp(-3.4*Math.max(0,r-.1))*(1-xc((r-.7)/.3));function oa(r,e){let t=r.getObjectByName(e);if(!t)throw new Error("Missing combat joint: "+e);return t}function Mo(r,{classic:e=!1}={}){let t=gc(yc.get(r)),n=new Map,i={value:0},a={value:0},o=Gt[r]?new An(new T(0,0,1),1e3):null;if(t.traverse(b=>{if(b.isMesh){if(!n.has(b.material)){let x=b.material.clone();Ym(x,r,i,a),o&&(x.clippingPlanes=[o],x.clipShadows=!0),n.set(b.material,x)}b.material=n.get(b.material),b.castShadow=!0,b.receiveShadow=!0}}),Hd.has(r)&&!e){let b=_v(r,t,i,a,o,[...n.values()]);if(b)return b}if(_c.has(r)&&!e)return yv(r,t,i,a,o);let l=new De;l.add(t);let c=r==="tuffel",h=oa(t,"body"),u=oa(t,"head"),d=["L","R"].map(b=>oa(t,"fore_"+b)),p=["L","R"].map(b=>oa(t,"paw_"+b)),f=["L","R"].map(b=>oa(t,"hind_"+b));if(Ut[r].profile)return Sv(r,l,o,t,h,u,d,f,n,i);let v=r!=="ombi"?[]:Array.from({length:6},(b,x)=>oa(t,"tail_"+x)),m=u.position.y,g=h.position.y;return r==="skifer"?Mv(l,o,h,u,d,p,f,i):r==="mossum"?wv(l,o,h,u,d,f,oa(t,"mantle"),i):{root:l,threshold:o,scale:c?1.06:1.07,pose({t:b,action:x,progress:y,charged:w,facing:M,recoil:S=0,look:P=0,tilt:I=0}){let F=x==="enter"?Math.sin(Math.PI*y):0,H=x==="attack",G=H?Wd(y):0,W=H?ls(y):0,z=x==="wake"?Wi(y,.57,.53):0,Y=x==="hit"?Math.sin(y*Math.PI):S,X=x==="fall"?y:0,te=(b+.62)%(c?4.9:3.8)/(c?4.9:3.8);a.value=b===0?0:yt.smoothstep(te,0,.39)*(1-yt.smoothstep(te,.39,.96));let ne=a.value,oe=y*(c?7.65:9.4),ge=x==="enter"?Wi(y,.33,.24):0;h.position.y=g+F*Math.abs(Math.sin(oe))*(c?.053:.092)+G*.09+z*.13-W*(c?.13:-.04)-X*.55,h.rotation.set((c?.108:.04)-G*.13+W*(c?.26:.13)-z*.17-Y*.1-X*.15,-M*G*.13+M*W*.16+Y*.07,-M*Y*.14-X*.91),u.position.y=m+z*.02,u.rotation.set(.013-ne*.018-ge*.12+W*.088-z*.19,Math.sin(b*1.12)*.043+M*(W*.1-Y*.1)+P,(c?-.091:-.023)+Y*.07+G*.046+I),d.forEach((Q,re)=>{let ue=re===0?-1:1,pe=F*Math.sin(oe+re*Math.PI),fe=re===0?G:G*.52,E=re===0?ge*(c?.48:.69):-ge*.19;Q.rotation.set((re===0?-.232:-.098)-pe*.52-E-fe*(c?1.53:.83)+W*(c?.21:-.69)*(re===0?1:.35)-z*.27,(c?-.06:-.13)*ue+ue*(W*.1-fe*.13),ue*(.08+G*.19-z*.07)),p[re].rotation.set(pe*.31+fe*.34+W*(c?-.17:.4),ue*fe*.08,0),f[re].rotation.set(pe*.47+G*.25-W*.22,c?ue*.04:0,ue*(.012+z*.11))}),v.forEach((Q,re)=>{Q.rotation.y=Math.sin(b*3.1-re*.6)*(.062+W*.1)+G*.083,Q.rotation.x=Math.cos(b*2.2-re*.53)*.039+z*.079-W*.066}),i.value=.46+z*1.63+Number(w)*.42+W*.32}}}function yv(r,e,t,n,i){let a=_c.get(r),s=Mi[r],o=gc(a.scene),l=new Map;o.traverse(w=>{if(w.isMesh){if(!l.has(w.material)){let M=w.material.clone();Ym(M,r,t,n),i&&(M.clippingPlanes=[i],M.clipShadows=!0),l.set(w.material,M)}w.material=l.get(w.material),w.castShadow=!0,w.receiveShadow=!0,w.frustumCulled=!1}});let c=new ft().setFromObject(e),h=new ft().setFromObject(o),u=new De;u.rotation.y=s.yaw??0,u.add(o);let d=(c.max.y-c.min.y)/(h.max.y-h.min.y);u.scale.setScalar(d);let p=h.getCenter(new T);o.position.set(-p.x,-h.min.y,-p.z);let f=new De,v=new De;v.add(u),f.add(v);let m=new mo(o),g={};for(let w of a.animations){let M=w.clone(),S=M.tracks.find(I=>I.name.endsWith(".position"));if(S)for(let I=0;I<S.values.length;I+=3)S.values[I]=S.values[0],S.values[I+2]=S.values[2];Im.makeClipAdditive(M,0,M,24);let P=m.clipAction(M);P.blendMode=rc,P.play(),P.setEffectiveWeight(0),P.paused=!0,g[w.name]={action:P,length:w.duration,weight:0}}g.idle.weight=1;let b=o.getObjectByName("Head")??o.getObjectByName("head"),x=Ut[r].scale??(r==="tuffel"?1.06:1.07),y=0;return{root:f,threshold:i,scale:x,full:!0,pose({t:w,action:M,progress:S=0,charged:P,recoil:I=0,look:F=0,tilt:H=0}){let G=Math.min(.1,Math.max(0,w-y));y=w;let W="idle",z=w%g.idle.length;if(M==="attack"&&g.attack){let{contact:oe,end:ge}=s.attack,Q=.53;W="attack",z=S<Q?oe*(S/Q)**1.35:oe+(ge-oe)*((S-Q)/(1-Q))}else M==="hit"&&g.hit?(W="hit",z=s.hit[0]+(s.hit[1]-s.hit[0])*S):M==="wake"&&g.wake?(W="wake",z=s.wake[0]+(s.wake[1]-s.wake[0])*S):M==="fall"&&g.fall&&(W="fall",z=s.fall[0]+(s.fall[1]-s.fall[0])*S);let Y=w===0?1:1-Math.exp(-G*16);for(let[oe,ge]of Object.entries(g)){let Q=+(oe===W)*(s[oe+"Weight"]??1);I&&g.hit&&W==="attack"&&(Q=oe==="hit"?I*.6:oe==="attack"?1-I*.6:0),ge.weight+=(Q-ge.weight)*Y,ge.action.setEffectiveWeight(ge.weight),oe===W?ge.action.time=Math.min(ge.length-.001,Math.max(0,z)):oe==="hit"&&I?ge.action.time=s.hit[0]+(s.hit[1]-s.hit[0])*.3:oe==="idle"&&(ge.action.time=w%ge.length)}m.update(0),b&&(b.rotation.y+=F,b.rotation.z+=H);let X=M==="attack"?ls(S):0,te=M==="wake"?Wi(S,.57,.45):0,ne=M==="fall"?S:0;u.position.y=te*.12*d-ne*.38*d,u.rotation.set(0,s.yaw??0,0),v.rotation.z=ne*.76,t.value=.29+te*1.12+X*.35+Number(P)*.17;for(let oe of l.values())oe.emissiveIntensity=.015+te*.15+X*.033+Number(P)*.026}}}function _v(r,e,t,n,i,a){let s=Hd.get(r),o=gc(s.scene),l=new Map(a.map(_=>[_,_]));o.traverse(_=>{_.isMesh&&(_.material=a[0],_.castShadow=!0,_.receiveShadow=!0,_.frustumCulled=!1)}),o.updateWorldMatrix(!0,!0);let c=[];o.traverse(_=>{_.isBone&&c.push(_)});let h=_=>_.getWorldPosition(new T),u=_=>c.filter(R=>_.test(R.name)).sort((R,D)=>R.name.localeCompare(D.name,"en",{numeric:!0})),d=_=>c.find(R=>R.name===_),p=!!(d("L_Thigh")&&d("R_Thigh")),f=_=>_.map(d).filter(Boolean),v=p?f(["Waist","Spine01","Spine02"]):u(/Spine_\d+$/),m=p?f(["NeckTwist01","NeckTwist02","Head"]):u(/Head_\d+$/),g=u(/Tail_\d+$/),b=h(v[0]??c[0]),x=new T(0,1,0),y=h(m.at(-1)??v.at(-1)??c[0]).sub(b).setY(0);p?y.crossVectors(h(d("L_Thigh")).sub(h(d("R_Thigh"))).setY(0).normalize(),x).normalize():(y.lengthSq()<1e-6||y.normalize().x<.64)&&y.set(1,0,0);let w=new T().crossVectors(x,y),M=new Map;for(let _ of c){let R=_.name.match(/(\d+)_(Left|Right)_Limb_(\d+)$/);if(!R)continue;let D=R[1]+R[2];M.has(D)||M.set(D,[]),M.get(D).push(_)}let S=[...M.values()].map(_=>{_.sort((Z,B)=>Z.name.localeCompare(B.name,"en",{numeric:!0}));let R=h(_[0]),D=h(_.at(-1));return{chain:_,along:R.clone().sub(b).dot(y),side:Math.sign(D.clone().sub(b).dot(w))||1,length:Math.max(.01,R.y-D.y)}}),P=new Map;for(let _ of S){let R=_.chain[0].name.match(/(\d+)_(?:Left|Right)_Limb/)[1];P.set(R,[...P.get(R)??[],_])}if(p)for(let[_,R]of[[!0,["Upperarm","Forearm","Hand"]],[!1,["Thigh","Calf","Foot"]]]){let D=["L_","R_"].map(Z=>f(R.map(B=>Z+B))).filter(Z=>Z.length>=2).map(Z=>{let B=h(Z[0]),ee=h(Z.at(-1));return{chain:Z,arm:_,along:_?1:0,side:1,length:Math.max(.01,_?B.distanceTo(ee):B.y-ee.y)}});P.set(_?"arms":"legs",D),S.push(...D)}let I=[...P.values()].sort((_,R)=>R.reduce((D,Z)=>D+Z.along,0)/R.length-_.reduce((D,Z)=>D+Z.along,0)/_.length);for(let[_,R]of I.entries()){let D=Z=>h(Z.chain.at(-1)).dot(w);R.sort((Z,B)=>D(Z)-D(B));for(let[Z,B]of R.entries())B.front=_===0,B.side=R.length===2?Z?1:-1:B.side}let F=S.flatMap(_=>_.chain);if(S.splice(0,S.length,...I.filter(_=>_.length===2&&_.every(R=>R.chain.length>=2)).flat()),!S.length||!v.length||!m.length)return null;let H=new Set([...v,...m,...g,...F]),G=(_,R)=>{for(let D=_.parent;D&&D!==o;D=D.parent)if(R.test(D.name))return!0;return!1},W=c.filter(_=>!H.has(_)&&/bone_\d+$/.test(_.name)&&G(_,/Head_\d+$/)&&!G(_,/Limb_\d+$/)&&!_.children.some(R=>H.has(R))),z=new Map(c.map(_=>[_,{q:_.quaternion.clone(),w:_.getWorldQuaternion(new gt)}])),Y=new ft().setFromObject(e),X=new ft().setFromObject(o),te=new De;te.rotation.y=-Math.atan2(y.x,y.z),te.add(o);let ne=(Y.max.y-Y.min.y)/(X.max.y-X.min.y);te.scale.setScalar(ne);let oe=X.getCenter(new T);o.position.set(-oe.x,-X.min.y,-oe.z);let ge=o.position.y,Q=new De,re=new De;re.add(te),Q.add(re);let{scale:ue=1.05,pace:pe=1}=Ut[r],fe=new gt,E=new gt,A=new Map,O=(_,R,D)=>{if(!_||!D)return;let{w:Z}=z.get(_);fe.setFromAxisAngle(R,D),_.quaternion.multiply(E.copy(Z).invert()).multiply(fe).multiply(Z)},U=(_,R)=>{_&&(O(_,w,R),A.set(_,(A.get(_)??0)+R))},L=_=>{let R=0;for(let D=_.parent;D&&D!==o;D=D.parent)R+=A.get(D)??0;return R},N=[...r].reduce((_,R)=>_+R.charCodeAt(0),0);return{root:Q,threshold:i,scale:ue,full:!0,bones:!0,nose:(X.max.x-X.min.x)*.5*ne,about:{forward:y.toArray().map(_=>+_.toFixed(2)),legs:S.map(_=>(_.front?"F":"H")+(_.side<0?"L":"R")+_.chain.length+":"+_.length.toFixed(2)),spine:v.length,neck:m.length,tail:g.length,loose:W.length,size:+ne.toFixed(3)},pose({t:_,action:R,progress:D=0,charged:Z,recoil:B=0,look:ee=0,tilt:V=0,style:k=null,hand:K=1,power:se=.4}){for(let[dt,{q:vt}]of z)dt.quaternion.copy(vt);A.clear();let he=R==="attack"?_o[k]??_o.core:null,ce=(dt,vt=D)=>he?.[dt]?.(vt)??0,we=R==="attack"?ls(D):0,ye=R==="wake"?Wi(D,.57,.45):0,xe=R==="enter"?Math.sin(Math.PI*D):0,Ae=R==="fall"?D:0,Be=Ae?Math.sin(Math.PI*Math.min(1,D*1.7)):0,ze=R==="hit"?Jm(D)*(.75+.9*se):B,ve=R==="cheer"?Math.sin(Math.PI*D)**.6:0,Ue=Math.sin(_*2.7*pe),st=Math.sin(_*.83+N),pi=ce("shake")*Math.sin(D*190),Ai=ce("run")+xe,rn=R==="attack"?D*58:D*24*pe,jt=R==="idle"?1:0,On=S.length<4?.15:1,j=Math.max(0,ce("y"))+Math.min(0,ce("y"))*On+ye*.1-Ae*.3-ze*.03*On+ve*.04+Ai*Math.abs(Math.sin(rn))*.03+Ue*.006,Cr=(Math.max(0,-ce("y"))+ze*.06)*On+Ae*.25+jt*(.012+.008*Ue)*On;o.position.y=ge+j/ne;let Pr=ce("bx")-ye*.14-ze*.22-Be*.28-ve*.34+Ai*Math.sin(rn*2)*.07+pi*.012,Tt=K*ce("by")+jt*st*.03;U(v[0],Pr*.55),U(v[1]??v[0],Pr*.45+Ue*.012),O(v[0],x,Tt*.4),O(v[1]??v[0],x,Tt*.6),O(v[0],y,K*ze*.1+jt*st*.015);let Oo=ce("hx")-ye*.19-ze*.36+Ae*.5-ve*.2-Pr*.45+Ue*.015,Fo=K*ce("hy")+ee+pi*.05-K*ze*.12+jt*Math.sin(_*1.41*pe)*.05;for(let[dt,vt]of m.entries()){let fn=1/m.length,qt=ce("hx",D-.02*dt)-ce("hx");U(vt,(Oo+qt)*fn),O(vt,x,Fo*fn),dt===m.length-1&&O(vt,y,V+ze*.14)}for(let dt of S){let{chain:vt,side:fn,front:qt,length:Bo}=dt,Cs=fn<0==(K===1),fi=rn+(qt?0:Math.PI*.6)+(fn<0?0:Math.PI),Ir=Ai*Math.sin(fi)*.5,zo=Ai*Math.max(0,Math.cos(fi))*.5,Zi=qt?ce(Cs?"fa":"fb"):0,Lr=qt?0:ce("hd"),Go=dt.arm?Zi*1.5+Ir*.8-we*(Cs?1.25:.3)-ve*2.3+ze*.5+Ae*.5:qt?Zi*.8+Ir-ve*.9+ze*.2+Ae*.3:Lr*.85-Ir+ze*.1-Ae*.25,fa=dt.arm?0:Math.min(.92,Cr/(1.15*Bo*ne)),Dr=Math.acos(1-fa)*.9+zo*(dt.arm?.5:1)+Ae*.7+(dt.arm?Math.max(0,Zi)*1.1+ve*.25-we*.3:qt?Math.max(0,Zi)*.55+ve*.5:Math.max(0,-Lr)*.5)+(jt&&dt===S[N%Math.max(1,S.length)]?Math.max(0,Math.sin(_*.31+N)-.93)*5:0),Ur=qt?1:-1;U(vt[0],Go-L(vt[0])*.88+Ur*Dr*.5),O(vt[0],y,-fn*(ce("fs")*(qt?.32:.08)+ye*.12+Ae*.3+ze*.1)),vt.length>2?(U(vt[1],-Ur*Dr),U(vt[2],Ur*Dr*.5-(qt?Zi*.15:0))):vt[1]&&U(vt[1],-Ur*Dr*.7)}for(let[dt,vt]of g.entries()){let fn=D-.03*(dt+1),qt=(dt+1)/g.length;O(vt,x,Math.sin(_*(3.2+ve*9)*pe-dt*.62)*(.07+ve*.22+jt*.03)+K*ce("ty",fn)*(.25+qt*.3)-Tt*.3+pi*.05),U(vt,ce("tx",fn)*.35+ze*.14*qt-Ae*.2-Pr*.25*(dt===0?1:0)+Ue*.012)}for(let[dt,vt]of W.entries()){let fn=Math.max(0,Math.sin(_*.9+dt*2.3+N)-.96)*9;U(vt,ze*.45+we*.28-ve*.2+fn*.25+Math.sin(_*2.1+dt)*.02)}re.rotation.z=Ae*.76,t.value=.29+ye*1.12+we*.35+Number(Z)*.17+ve*.25;for(let dt of l.values())dt.emissiveIntensity=.015+ye*.15+we*.033+Number(Z)*.026}}}function Mv(r,e,t,n,i,a,s,o){let l=t.position.y;return{root:r,threshold:e,scale:1.15,pose({t:c,action:h,progress:u,recoil:d}){let p=h==="attack"?Wd(u):0,f=h==="attack"?ls(u):0,v=h==="wake"?Wi(u,.55,.44):0,m=h==="enter"?Math.sin(Math.PI*u):0,g=h==="hit"?Math.sin(u*Math.PI):d,b=h==="fall"?u:0,x=Math.sin(c*2.7)*.011;o.value=.4+v*.84+f*.19,t.position.y=l+x+m*.033-p*.097+f*.034+v*.043-b*.19,t.rotation.set(p*.122-f*.185+g*.115,Math.sin(c*1.1)*.025,x*.4+g*.12-b*.67),n.rotation.set(p*.15-f*.12-v*.21,Math.sin(c*1.5)*.045,0);for(let y=0;y<2;y++){let w=m*Math.sin(u*27+y*Math.PI);i[y].rotation.set(-w*.2+p*.2-f*.39,0,(y?.07:-.07)*v),a[y].rotation.x=w*.16-p*.16+f*.28,s[y].rotation.x=w*.24-p*.21+f*.15}}}}function wv(r,e,t,n,i,a,s,o){let l=t.position.y;return{root:r,threshold:e,scale:1.07,pose({t:c,action:h,progress:u,recoil:d,facing:p}){let f=h==="enter"?Math.sin(Math.PI*u):0,v=h==="enter"?Wi(u,.31,.28):0,m=h==="enter"?Wi(u,.71,.22):0,g=h==="attack"?Wd(u):0,b=h==="attack"?ls(u):0,x=h==="wake"?Wi(u,.56,.45):0,y=h==="hit"?Math.sin(u*Math.PI):d,w=h==="fall"?u:0,M=Math.sin(c*2.2)*.012;o.value=.42+x*.85+b*.17,t.position.y=l+f*Math.abs(Math.sin(u*13))*.092-m*.055-g*.054+b*.051+x*.12-w*.51,t.rotation.set(g*.08-b*.17-x*.19+y*.14-v*.14+m*.14,p*(g*.49-b*.58)+f*Math.cos(u*13)*.145,p*(g*.15-b*.11+y*.1)-w*.68),n.rotation.set(M*1.2-g*.077+b*.12-x*.13-v*.1,p*(b*.27-g*.22)+Math.sin(c*1.4)*.06,y*.095),s.rotation.set(Math.sin(c*3.2)*.049+v*.33+f*.12+b*.25+x*.18,Math.sin(c*2.1)*.052+p*g*.14-p*b*.17,Math.cos(c*2.3)*.035+b*.1);for(let[S,P]of a.entries()){let I=S?1:-1,F=f*Math.sin(u*13+S*Math.PI);P.rotation.set(F*.51+g*.12-b*(S?.2:-.17),-p*(g*.22-b*.21),x*I*.055),i[S].rotation.set(-v*.42-F*.39-g*.31+b*(S?-.23:-.58),I*(v*.34+b*.31),I*(v*.43+g*.19-x*.06))}}}}function Sv(r,e,t,n,i,a,s,o,l,c){let{profile:h,scale:u,pace:d,hover:p=0,limb:f=1}=Ut[r],v=i.position.y,m=n.getObjectByName("mantle"),g=Array.from({length:3},(S,P)=>n.getObjectByName("tail_"+P)).filter(Boolean),b=["roll","dive","slam"].includes(h),x=h==="sweep",y=["slam","roll","ram"].includes(h),w=[...l.values()],M=Gt[r];return{root:e,threshold:t,scale:u,pose({t:S,action:P,progress:I,facing:F,recoil:H=0,charged:G,look:W=0,tilt:z=0,style:Y=null,hand:X=F,power:te=.4}){let ne=P==="attack"?_o[Y]??_o[h]??_o.core:null,oe=_=>ne?.[_]?.(I)??0,ge=P==="attack"?ls(I):0,Q=P==="wake"?Wi(I,.57,.45):0,re=P==="enter"?Math.sin(Math.PI*I):0,ue=re&&M?Wm(M,I,F):null,pe=P==="fall"?I:0,fe=pe?Math.sin(Math.PI*Math.min(1,I*1.7)):0,E=P==="hit"?Jm(I)*(.75+.9*te):H,A=P==="cheer"?Math.sin(Math.PI*I)**.6:0,O=Math.sin(S*2.7*d),U=oe("shake")*Math.sin(I*190),L=oe("run");c.value=.29+Q*1.12+ge*.35+Number(G)*.17+A*.25;let N=p?(p+O*.033)*(1-pe):Math.abs(Math.sin(I*22*d))*re*.064;i.position.y=v+N+O*.011-(ue?.fold??0)*.62+oe("y")+Q*.12-pe*.38-E*.03+L*Math.abs(Math.sin(I*58))*.035+U*.006,i.rotation.set(oe("bx")-Q*.14-E*.24-fe*.3-A*.2+(ue?.fold??0)*1.24+U*.012,X*oe("by")+(ue?.turn??0)*.41+F*E*.12,F*(O*.022+ge*(h==="roll"?.49:0))+pe*.76+(ue?.rhythm??0)*.12+X*E*.1),a.rotation.set(oe("hx")-Q*.19-E*.34+pe*.5-A*.28-(ue?.head??0),Math.sin(S*1.41*d)*.046*(ne?0:1)+X*oe("hy")-F*E*.14-(ue?.turn??0)*.34+W+U*.05,E*.16+z);for(let _=0;_<2;_++){let R=_===0?-1:1,D=ue?ue.rhythm*R:Math.sin(I*24*d+_*Math.PI)*re,Z=Math.sin(S*5.7*d+R*.4)*(p?.14:.052)*(ne?.4:1),B=ue?.open??0,V=oe(_===0==(X===1)?"fa":"fb"),k=L*Math.sin(I*58+_*Math.PI)*.5;if(b){let K=B*(M?.motion==="roll"?-.59:.34+D*.74);s[_].rotation.set(V*.25-B*.17+pe*.2,R*(B*.3-V*.12),R*(Z+K+oe("fs")-V*.3+Q*.46+E*.4+pe*.5+A*.8))}else{let K=_===0==(F===1)?1:.4;s[_].rotation.set(-D*.54-B*.78*K+V+k-Q*.37+pe*.4-A*1.1+E*.25,R*(B*.26-V*.14),R*(B*.34+oe("fs")*.6+Q*.4+E*.32+pe*.45+A*.3)),s[_].rotation.x*=f}o[_].rotation.set(D*.38+oe("hd")-k*.8-pe*.3+E*.12,0,R*(.04+Q*.12+pe*.2))}m&&m.rotation.set(O*.055+oe("mn")+E*.25+(ue?.open??0)*.28,X*oe("by")*-.5+(ue?.turn??0)*.61,Q*.18);for(let[_,R]of g.entries())R.rotation.y=Math.sin(S*(3.24+A*9)*d-_*.61)*(.1+A*.2)+X*oe("ty")*(.5+_*.25)+U*.1+(ue?.rhythm??0)*.36*(_+1)/3,R.rotation.x=O*.043+Q*.14+oe("tx")+E*.2-pe*.3;for(let _ of w)_.emissiveIntensity=.015+Q*.15+ge*.033+Number(G)*.026}}}var ca={side:.42,top:.2},Tv=.13,Av=.72,Ev=1.2,Rv=.058,Cv={},Zm=matchMedia("(prefers-reduced-motion: reduce)"),Sr,wr,la,ha,ua,wo=0,Nt=null;function Pv(){ua=document.createElement("canvas"),ua.className="live-legend",ua.setAttribute("aria-hidden","true"),Sr=new Qa({canvas:ua,antialias:!0,alpha:!0,powerPreference:"low-power"}),Sr.outputColorSpace=Qe,Sr.toneMapping=ns,Sr.toneMappingExposure=1.02,wr=new Kr,wr.add(new br(15134719,3811870,1));let r=new Ln(16773336,2);r.position.set(1.6,3.2,4),wr.add(r),ha=new Ln(16777215,2.2),ha.position.set(-2.5,2.2,-3),wr.add(ha);let e=new ln(16777215,0,6);e.position.set(0,.15,1.2),wr.add(e),ha.userData.under=e,la=new _t(22,1,.1,60)}function Qm(){if(!Nt)return;let r=Nt.host.getBoundingClientRect();if(!r.width)return;let e=r.width*(1+ca.side*2),t=r.height*(1+ca.top);Sr.setPixelRatio(Math.min(devicePixelRatio,2)),Sr.setSize(e,t,!1);let n=1+ca.top,i=n/2/Math.tan(yt.degToRad(la.fov/2));la.aspect=e/t,la.position.set(0,n/2,i),la.lookAt(0,n/2,0),la.updateProjectionMatrix()}function $m(r){wo=0;let e=Nt;if(!e||!e.host.isConnected)return wc();if(e.host.offsetParent!==null||e.host.getClientRects().length){let t=r/1e3-e.start;e.look+=(e.aim.x-e.look)*.08,e.lean+=(e.aim.y-e.lean)*.08,!Zm.matches&&t>e.next&&(e.flourish=t,e.next=t+9+Math.random()*5);let n=t-e.flourish,i=n>=0&&n<2.2;e.rig.pose({t,action:i?"wake":"idle",progress:i?n/2.2:0,charged:i,facing:1,recoil:0,look:e.look*.5,tilt:e.look*-.06}),e.turn.rotation.y=e.face+e.look*.34,e.turn.rotation.x=.07+e.lean*.09,Sr.render(wr,la)}(!Zm.matches||!e.drawn)&&(wo=requestAnimationFrame($m)),e.drawn=!0}function wc(){cancelAnimationFrame(wo),wo=0,Nt&&(wr.remove(Nt.turn),Nt.host.classList.remove("is-alive"),Nt.host.removeEventListener("pointermove",Nt.move),Nt.host.removeEventListener("pointerleave",Nt.leave),Nt.host.removeEventListener("pointerdown",Nt.press),Nt.sizes.disconnect(),ua.remove(),Nt=null)}async function Mc(r,e){if(Nt?.host===r&&Nt.id===e||(wc(),!Ut[e]))return;let t=Mc.ticket=Symbol();try{await os([e])}catch{return}if(Mc.ticket!==t||!r.isConnected)return;Sr||Pv();let n=Mo(e);n.threshold&&(n.threshold.constant=1e3),n.pose({t:0,action:"idle",progress:0,charged:!1,facing:1,recoil:0}),n.root.scale.setScalar(1),n.root.updateMatrixWorld(!0);let i=new ft().setFromObject(n.root).getSize(new T),a=Math.min(Av/i.y,2/3*Ev/Math.max(i.x,.01));n.root.scale.setScalar(a);let s=new De;s.position.set(0,Tv,0),s.add(n.root),wr.add(s);let o=new me(Ut[e].hue??16763274);ha.color.copy(o).lerp(new me(16777215),.25),ha.userData.under.color.copy(o),ha.userData.under.intensity=.7;let l=Nt={host:r,id:e,rig:n,turn:s,start:performance.now()/1e3,flourish:-9,next:7,face:Cv[e]??0,look:0,lean:0,aim:{x:0,y:0},drawn:!1};l.move=c=>{let h=r.getBoundingClientRect();l.aim.x=Math.max(-1,Math.min(1,((c.clientX-h.left)/h.width-.5)*2)),l.aim.y=Math.max(-1,Math.min(1,((c.clientY-h.top)/h.height-.5)*2)),r.style.setProperty("--tilt-x",l.aim.x.toFixed(3)),r.style.setProperty("--tilt-y",l.aim.y.toFixed(3))},l.leave=()=>{l.aim.x=l.aim.y=0,r.style.setProperty("--tilt-x",0),r.style.setProperty("--tilt-y",0)},l.press=()=>{l.flourish=performance.now()/1e3-l.start},r.addEventListener("pointermove",l.move),r.addEventListener("pointerleave",l.leave),r.addEventListener("pointerdown",l.press),ua.style.cssText=`left:${-ca.side*100}%;right:${-ca.side*100}%;top:${-ca.top*100}%;bottom:0;clip-path:inset(0 0 ${(Rv/(1+ca.top)*100).toFixed(2)}% 0)`,r.append(ua),l.sizes=new ResizeObserver(Qm),l.sizes.observe(r),Qm(),r.classList.add("is-alive"),wo=requestAnimationFrame($m)}function jd(){let r=document.querySelector("[data-live]");r?Mc(r,r.dataset.live):Nt&&!Nt.host.isConnected&&wc()}new MutationObserver(jd).observe(document.body,{childList:!0,subtree:!0});window.addEventListener("animyth:live-card",jd);jd();window.Animyth.liveCard={mount:Mc,clear:wc,peek:()=>Nt};var Iv=`
  varying vec2 field;
  void main() {
    field = (uv - .5) * 2.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
  }
`,Lv=`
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
`,Dv=`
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
`,Uv=`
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
`;function Nv(){let e=new Ne,t=new Float32Array(210),n=new Float32Array(280);for(let i=0;i<70;i++){let a=i*.61803398875%1,s=(i+1)*.4718%1,o=(i+1)*.7236%1,l=i%4!==0,c=i%2===0,h=i%8<4?-1:1,u=c||!l?(a-.5)*2.68:h*(1.16+o*.2),d=!c||!l?(s-.5)*1.71:h*(.63+o*.16);n.set([u,d,s,o],i*4)}return e.setAttribute("position",new nt(t,3)),e.setAttribute("ember",new nt(n,4)),e}function eg(r){let e=new Pt(3.19,2.16).rotateX(-Math.PI/2),t=Nv(),n=new ln(16755256,0,3.8,2);r.add(n);let i=Array.from({length:3},(l,c)=>{let h={available:{value:new T(.08,.77,.79)},aimed:{value:new T(1,.41,.047)},focus:{value:0},shadowed:{value:0},wave:{value:1},drift:{value:0},pixelRatio:{value:Math.min(devicePixelRatio||1,1.35)}},u=new De,d=new He(e,new et({uniforms:h,vertexShader:Iv,fragmentShader:Lv,transparent:!0,depthWrite:!1,blending:cn,toneMapped:!1})),p=new vn(t,new et({uniforms:h,vertexShader:Dv,fragmentShader:Uv,transparent:!0,depthWrite:!1,blending:cn,toneMapped:!1}));return d.renderOrder=2,p.renderOrder=3,p.frustumCulled=!1,u.add(d,p),u.visible=p.visible=!1,r.add(u),{lane:c,holder:u,stars:p,uniforms:h,button:null,landedAt:-1/0,aimedAt:-1/0,wasAiming:!1}});function a(l){for(let c of i){let h=l.find(u=>u.dropLane===c.lane);c.button=h?.element.firstElementChild??null,c.holder.visible=!!h,h?c.holder.position.copy(h.point):(c.wasAiming=!1,c.uniforms.focus.value=0)}}function s(l,c,h){let u=null;for(let p of i){let{button:f,uniforms:v}=p;if(!f)continue;let m=h===p.lane;m&&!p.wasAiming&&(p.aimedAt=l),p.wasAiming=m;let g=f.getAttribute("aria-pressed")==="true",b=c?1:.24,x=m?1:g&&h===null?.86:0;v.focus.value+=(x-v.focus.value)*b;let y=h!==null&&!m&&!g;v.shadowed.value+=(Number(y)-v.shadowed.value)*b;let w=Math.max(p.landedAt,p.aimedAt);v.wave.value=c?1:Math.min(1,Math.max(0,(l-w)/.62)),v.drift.value=c?0:l,p.stars.visible=!c&&v.focus.value>.025,(!u||x>u.brightness)&&(u={position:p.holder.position,brightness:x})}u?.brightness&&(n.position.copy(u.position),n.position.y+=.44);let d=(u?.brightness??0)*6.2;n.intensity+=(d-n.intensity)*(c?1:.22)}function o(l,c){let h=i[l];return h?.button?(h.landedAt=c,h.holder.position):null}return{sync:a,update:s,land:o}}var tg=`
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
`,yn={skyLow:{value:new me(.045,.079,.123)},skyTop:{value:new me(.012,.036,.076)},mist:{value:new me(1,1,1)},skyline:{value:null},gain:{value:1.07}};function ng(r,e){let t=new He(new ta(77,32,14),new et({side:nc,depthWrite:!1,uniforms:{skyLow:yn.skyLow,skyTop:yn.skyTop},vertexShader:`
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
    `}));if(t.renderOrder=-10,r.add(t),!e)return;e.colorSpace=Qe,e.anisotropy=4,yn.skyline.value=e;let n=new Cn(56,56,30,44,1,!0,Math.PI*.61,Math.PI*.78),i=new He(n,new et({side:nc,transparent:!0,depthWrite:!1,uniforms:{skyline:yn.skyline,gain:yn.gain},vertexShader:`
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
    `}));i.position.y=-4.5,i.renderOrder=-9,r.add(i)}function kv(r,e){let t=new Pt(1,1),n=[[-2.04,-1.44,.42,2.1,.69,.15],[-2.21,-.78,-3.96,2.6,.57,.17],[-2.29,-1.82,-5.43,2.9,.95,.2],[2.1,-1.61,-4.88,2.73,.86,.27],[2.2,-2.36,-3.71,2.52,1.02,.27],[2.03,-1.38,1.32,2.15,.84,.21],[6.61,-2.41,.4,2.62,1.03,.22],[6.49,-1.27,-1.96,1.75,.61,.16]];for(let[i,[a,s,o,l,c,h]]of n.entries()){let u=new He(t,new et({transparent:!0,depthWrite:!1,uniforms:{time:e,breath:{value:h},tint:yn.mist,showSize:{value:new ie(l,c)},seed:{value:i*1.72}},vertexShader:`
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
        ${tg}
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
      `}));u.position.set(a,s,o),u.frustumCulled=!1,u.renderOrder=-3,r.add(u)}}function ig(r){let e={value:0},t=new Pt(1,1),n=new De;r.add(n);let i=[{center:[-2.15,-2.57,.22],span:[2.68,16.3],depth:3.26,density:.43,count:10},{center:[2.23,-2.7,-.06],span:[2.81,15.8],depth:3.47,density:.54,count:11},{center:[6.64,-3.31,-.86],span:[4.14,16.2],depth:2.86,density:.38,count:8},{center:[-8.34,-3.35,-1.24],span:[3.92,16.2],depth:2.79,density:.32,count:7},{center:[-1.1,-3.82,-19.5],span:[34,21],depth:2.6,density:.24,count:7}];for(let[a,{center:s,span:o,depth:l,density:c,count:h}]of i.entries())for(let u=0;u<h;u++){let d=u/(h-1),p=new He(t,new et({side:xn,transparent:!0,depthWrite:!1,uniforms:{time:e,seed:{value:a*1.41+u*.183},glow:{value:d},strength:{value:c*.67/h},tint:yn.mist},vertexShader:`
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
          ${tg}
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
        `}));p.rotation.set(-Math.PI/2+Math.sin(u*2.7+a)*.105,0,Math.sin(u*2.2+a)*.044),p.position.set(s[0]+Math.sin(u*1.93+a)*.18,s[1]+(d-.5)*l,s[2]),p.scale.set(o[0]*(.93+d*.09),o[1],1),p.renderOrder=-4+u*.06,n.add(p)}return kv(n,e),e}var hs=Um(),Ov=new Te().multiplyMatrices(hs.projectionMatrix,hs.matrixWorldInverse),Fv=new T(0,1,0);function ag(r,e,t){let n=new Te().makeBasis(e,Fv,t).setPosition(r),i=new An().setFromNormalAndCoplanarPoint(t,r);return{transform:n,point([a,s]){let l=new T(a/hn.width*2-1,1-s/hn.height*2,.4).unproject(hs).sub(hs.position).normalize(),c=new Oi(hs.position,l).intersectPlane(i,new T).sub(r);return[c.dot(e),c.y]}}}function us(r){return ag(new T(0,0,r),new T(1,0,0),new T(0,0,1))}function Bv(r,e,t){let n=us(t);return new T(...n.point([r,e]),0).applyMatrix4(n.transform)}function cs(r){return ag(new T(r,0,0),new T(0,0,1),new T(-1,0,0))}function zv(r,e){let t=r.clone();return t.onBeforeCompile=n=>{r.onBeforeCompile(n),n.uniforms.ruinSurface={value:e},n.uniforms.referenceView={value:Ov},n.uniforms.referenceEye={value:hs.position},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ruinSurface;
uniform mat4 referenceView;
uniform vec3 referenceEye;`).replace("#include <opaque_fragment>",`vec4 surveyed = referenceView*vec4(vStonePosition,1.0);
vec2 original = surveyed.xy/max(surveyed.w,.001)*.5+.5;
vec4 stoneInk = texture2D(ruinSurface,clamp(original,0.0,1.0));
float inside = step(0.0,original.x)*step(original.x,1.0)*step(0.0,original.y)*step(original.y,1.0);
float straightOn = 1.0-smoothstep(.22,4.2,distance(cameraPosition,referenceEye));
outgoingLight = mix(outgoingLight,stoneInk.rgb*1.04,stoneInk.a*inside*straightOn*.90);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"reference-masonry-v1",t}function wi(r,e,t,n,i,a=.024){let s=new Hn(n.map(c=>new ie(...t.point(c)))),o=new mr(s,{depth:i,bevelEnabled:a>0,bevelSize:a,bevelThickness:a*.63,bevelSegments:2});o.translate(0,0,-i),o.applyMatrix4(t.transform);let l=new He(o,e);return l.castShadow=!0,l.receiveShadow=!0,r.add(l),l}var Gv=[[-2.77,1.48,[[-24,79],[13,71],[41,75],[52,96],[28,132],[-24,153]]],[-2.84,1.46,[[49,75],[80,67],[112,71],[119,87],[104,109],[63,117],[46,107]]],[-2.95,1.62,[[105,72],[143,68],[174,76],[188,92],[170,110],[121,114],[115,94]]],[-2.91,1.46,[[165,78],[210,88],[236,99],[232,123],[208,124],[181,110]]],[-2.92,1.42,[[226,92],[254,92],[275,109],[279,134],[250,132],[230,121]]],[-3.06,1.42,[[276,111],[300,116],[310,140],[313,185],[284,176],[271,146]]],[-3.18,1.72,[[302,134],[329,140],[338,161],[335,200],[307,204],[299,181]]],[-3.35,1.68,[[330,146],[360,153],[372,174],[377,219],[350,235],[332,205]]],[-3.42,1.4,[[369,179],[381,185],[387,213],[392,235],[382,251],[360,250],[364,219]]],[-2.61,1.6,[[-24,148],[25,130],[51,137],[57,174],[40,194],[-24,208]]],[-2.54,1.53,[[43,123],[75,113],[106,113],[119,129],[116,163],[81,170],[61,160]]],[-2.55,1.44,[[70,166],[110,156],[126,174],[122,211],[106,225],[75,226],[62,203]]],[-2.49,1.55,[[-24,209],[32,194],[61,207],[68,243],[41,272],[-24,273]]],[-2.46,1.56,[[52,233],[72,219],[113,221],[125,247],[113,281],[76,290],[48,275]]],[-2.47,1.45,[[-28,272],[35,258],[61,278],[53,314],[24,344],[-28,349]]],[-2.38,1.45,[[39,294],[71,285],[106,288],[113,313],[105,350],[65,376],[33,356]]],[-2.4,1.56,[[-29,352],[34,331],[57,346],[66,380],[41,402],[3,407],[-28,417]]],[-2.35,1.54,[[49,371],[75,350],[115,352],[135,374],[134,402],[111,418],[62,423]]],[-2.31,1.4,[[106,347],[150,335],[180,353],[176,376],[153,393],[115,386]]],[-2.67,1.25,[[141,103],[167,106],[189,125],[174,153],[158,178],[132,178],[127,140]]],[-2.67,1.25,[[137,172],[174,168],[181,191],[178,222],[161,243],[133,234],[125,209]]],[-2.65,1.25,[[137,229],[175,221],[182,254],[174,286],[160,308],[128,300],[124,262]]],[-2.62,1.2,[[134,285],[175,278],[185,300],[201,312],[174,338],[151,350],[125,328]]],[-2.79,1.36,[[272,163],[297,157],[312,185],[318,208],[293,222],[270,205]]],[-2.71,1.32,[[276,204],[302,199],[318,221],[319,246],[301,264],[273,252]]],[-2.68,1.23,[[273,247],[302,241],[318,258],[316,281],[305,297],[273,292],[259,272]]],[-2.66,1.2,[[273,284],[305,278],[321,296],[303,321],[267,331],[243,314],[253,292]]],[-1.33,1.19,[[-29,449],[22,419],[69,413],[91,439],[78,473],[35,490],[-29,481]]],[-.63,1.03,[[-24,512],[36,484],[82,485],[109,511],[91,532],[45,559],[-27,564]]],[.25,1.03,[[48,529],[79,513],[105,511],[145,528],[152,551],[132,573],[91,579],[59,562]]],[.91,1.11,[[106,572],[141,557],[167,568],[184,590],[165,607],[127,616],[102,600]]],[1.32,1.1,[[-25,579],[27,557],[68,568],[79,602],[53,633],[-27,637]]],[2.91,1.4,[[-31,610],[-8,575],[27,570],[60,579],[75,593],[92,633],[74,670],[34,700],[-30,709]]],[3.91,1.3,[[-11,699],[35,668],[82,650],[123,640],[166,642],[201,659],[214,680],[191,703],[140,718],[71,727],[21,719]]],[4.23,1.1,[[189,672],[216,651],[253,651],[281,660],[304,684],[303,707],[273,724],[223,721],[195,705]]]];function rg(r){return new zi(r.map(([e,t])=>new T(e,t,0)))}function So(r,e,t,n,i,a,s){let o=rg(n),l=rg(i);for(let c=0;c<a;c++){let h=c/a+.003,u=(c+1)/a-.003,d=(h+u)*.5,p=[o.getPoint(h),o.getPoint(d),o.getPoint(u)],f=[l.getPoint(u),l.getPoint(d),l.getPoint(h)];wi(r,e,t,[...p,...f].map(v=>[v.x,v.y]),s,.021)}}function Vv(r,e,t){let n=new De;r.add(n);for(let[c,h,u]of Gv){let d=u[0][1]<252?.44:.66;wi(n,e,us(c),u,h*d,.036)}let i=us(-2.51);So(n,e,i,[[158,207],[158,177],[169,147],[192,129],[224,125],[250,135],[271,153],[283,182],[287,237]],[[177,207],[178,183],[188,161],[206,149],[225,147],[245,153],[257,170],[265,191],[269,237]],13,.89);let a=us(-2.84);for(let[c,h]of[182,196,211,226,240,254].entries()){let u=[176,157,150,149,157,169][c];wi(n,t,a,[[h-3,u],[h+2,u-1],[h+2,231],[h-1,248-c*1.35],[h-5,229]],.077,.009)}for(let c of[177,200,224])wi(n,t,a,[[179,c],[258,c+1],[260,c+7],[177,c+8]],.098,.01);let s=[[[9,522,.27],[43,499,.13],[60,474,-.12],[77,448,-.57],[90,433,-.67],[108,413,-1.14],[112,395,-1.29]],[[74,453,-.53],[68,434,-.85],[68,418,-1.04],[76,409,-1.29]],[[58,477,-.04],[87,470,.02],[111,454,-.19],[132,426,-.68],[161,411,-1.02]],[[10,553,.68],[40,537,.61],[58,533,.56],[95,525,.43],[123,510,.28]]],o=new ut({color:3742480,emissive:16597774,emissiveIntensity:1.75,roughness:.83}),l=new bt({color:16756262,toneMapped:!1});for(let c of s){let h=new zi(c.map(u=>Bv(...u)));n.add(new He(new Pn(h,22,.031,5,!1),o)),n.add(new He(new Pn(h,22,.01,5,!1),l))}}var Hv=[{top:[[1380,177],[1404,170],[1413,182],[1411,190],[1380,200],[1375,192]],shaft:[[1381,198],[1407,187],[1404,234],[1397,259],[1380,265],[1378,247]],foot:[[1375,257],[1402,248],[1410,259],[1408,277],[1371,282],[1367,268]]},{top:[[1427,182],[1460,177],[1467,185],[1465,195],[1428,204],[1421,195]],shaft:[[1430,200],[1460,194],[1457,232],[1447,291],[1421,298],[1424,249]],foot:[[1416,286],[1451,282],[1463,292],[1457,311],[1418,317],[1409,303]]},{top:[[1495,180],[1541,170],[1553,179],[1550,192],[1517,201],[1489,198],[1487,188]],shaft:[[1496,194],[1537,191],[1531,247],[1525,280],[1514,320],[1484,335],[1481,311],[1489,254]],foot:[[1474,320],[1511,313],[1523,321],[1516,343],[1478,351],[1468,339]]},{top:[[1608,142],[1660,132],[1682,134],[1688,147],[1662,163],[1604,167],[1601,156]],shaft:[[1607,162],[1663,154],[1662,214],[1658,253],[1649,315],[1639,366],[1608,397],[1591,381],[1598,325],[1602,253]],foot:[[1580,371],[1633,362],[1648,371],[1649,393],[1634,411],[1591,416],[1576,402]]}];function Wv(r,e){let t=new De;r.add(t);let n=cs(6.76);for(let s of Hv)wi(t,e,cs(6.65),s.top,.63,.029),wi(t,e,cs(6.76),s.shaft,.57,.031),wi(t,e,cs(6.53),s.foot,.73,.027);So(t,e,n,[[1372,186],[1377,165],[1387,147],[1402,139],[1420,139],[1435,147],[1446,161],[1455,187]],[[1386,188],[1390,170],[1400,157],[1411,153],[1423,153],[1435,163],[1441,173],[1444,190]],9,.44),So(t,e,n,[[1422,195],[1426,165],[1441,137],[1457,121],[1476,116],[1491,124],[1504,144],[1517,182]],[[1438,196],[1442,173],[1451,153],[1464,140],[1476,136],[1488,145],[1499,163],[1504,188]],11,.54),So(t,e,n,[[1482,198],[1487,158],[1504,114],[1530,78],[1553,63],[1577,58],[1600,66],[1621,90],[1635,151]],[[1507,197],[1515,170],[1537,136],[1556,115],[1577,103],[1595,105],[1606,115],[1616,129],[1621,153]],15,.64);let i=[[[1358,276],[1398,273],[1412,283],[1409,304],[1371,310],[1351,299]],[[1406,304],[1449,294],[1464,308],[1461,329],[1420,338],[1403,326]],[[1458,334],[1503,323],[1517,333],[1511,362],[1470,363],[1453,350]],[[1556,391],[1604,383],[1630,402],[1634,434],[1622,459],[1585,453],[1555,434]],[[1606,419],[1653,407],[1688,422],[1690,483],[1668,510],[1620,490],[1598,464]]];for(let s of i)wi(t,e,cs(6.47),s,.78,.041);let a=[[[1518,348],[1535,340],[1571,338],[1592,348],[1597,363],[1576,372],[1530,372],[1515,363]],[[1515,367],[1544,372],[1576,368],[1590,375],[1583,395],[1568,406],[1531,400],[1514,387]],[[1507,393],[1537,396],[1567,404],[1574,428],[1545,439],[1512,425],[1500,409]]];for(let s of a)wi(t,e,cs(6.04),s,.86,.036)}function jv(r,e){let t=new De;r.add(t),So(t,e,us(3.61),[[536,688],[559,646],[594,606],[644,577],[706,556],[777,546],[845,548],[913,554],[973,575],[1020,603],[1064,651],[1080,685]],[[567,687],[588,650],[623,618],[662,600],[722,583],[784,574],[845,575],[907,578],[961,595],[1e3,620],[1034,660],[1041,686]],20,.82);let n=[[[542,548],[551,528],[608,508],[627,522],[624,556],[606,576],[548,580]],[[547,574],[610,566],[616,588],[605,615],[554,622],[543,602]],[[551,610],[605,603],[608,631],[596,657],[551,659],[544,639]],[[1032,535],[1052,512],[1103,513],[1121,532],[1124,556],[1111,579],[1050,572]],[[1047,566],[1109,572],[1124,593],[1109,620],[1068,623],[1048,605]],[[1066,613],[1119,615],[1128,646],[1112,667],[1070,663],[1059,644]]];for(let[i,a]of n.entries())wi(t,e,us(3.48+i%3*.06),a,.92,.037)}function sg(r,e,t){let n=zv(e,t),i=new ut({color:3221278,metalness:.61,roughness:.72});Vv(r,n,i),Wv(r,n),jv(r,n)}var Si=[{far:[-5.03,-5.14],near:[-4.62,3.74],width:3.52,elevation:.03,seats:[[2.03,3.13],[-3.94,-4.76]],offset:[[-.18,.39],[-.11,.12]]},{far:[-.43,-6.18],near:[-.11,3.3],width:4.24,elevation:.15,seats:[[.88,2.58],[-4.67,-5.61]],offset:[[-.35,-.07],[-.07,.21]]},{far:[4,-7.51],near:[4.76,2.31],width:3.44,elevation:-.14,seats:[[.52,1.66],[-4.96,-6.52]],offset:[[.29,-.25],[.12,.14]]}],le=(r,e,t)=>new T(r,e,t);function da(r,e){let t=(e-r.far[1])/(r.near[1]-r.far[1]);return yt.lerp(r.far[0],r.near[0],t)}var dg=[15245924,9619944],Jd=Si.map(r=>da(r,0));function Tc(r,e,t){let n=Si[e],i=n.seats[r][t];return le(da(n,i)+n.offset[r][t],n.elevation,i)}function pg(r,e){let t=Si[r],n=t.near[1]+e;return le(da(t,n),t.elevation,n)}function fg(){let r=document.createElement("canvas");r.width=r.height=96;let e=r.getContext("2d"),t=e.createRadialGradient(48,48,2,48,48,48);return t.addColorStop(0,"#fff"),t.addColorStop(.24,"#ffffffcf"),t.addColorStop(.52,"#fff5"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,96,96),new Rn(r)}function mg(){let r=document.createElement("canvas");r.width=r.height=96;let e=r.getContext("2d"),t=e.createRadialGradient(48,48,6,48,48,48);return t.addColorStop(0,"#040507e9"),t.addColorStop(.42,"#03050999"),t.addColorStop(1,"#0000"),e.fillStyle=t,e.fillRect(0,0,96,96),new Rn(r)}function jn(r,e,t=.08){let n=new Hn;for(let[a,[s,o]]of r.entries())a===0?n.moveTo(s,-o):n.lineTo(s,-o);n.closePath();let i=new mr(n,{depth:e,steps:1,bevelEnabled:t>0,bevelSize:t,bevelThickness:t*.62,bevelSegments:2});return i.rotateX(-Math.PI/2),i}function ps(r,e,t=8,n=Math.PI/t){return Array.from({length:t},(i,a)=>{let s=a*Math.PI*2/t+n;return[Math.cos(s)*r,Math.sin(s)*e]})}function We(r,e,t,n,i,a,s=!0){let o=new He(t,e);return o.position.set(n,i,a),o.castShadow=s,o.receiveShadow=!0,r.add(o),o}function It(r,e,t,n){let i=new Fl(new io({map:r,color:e,transparent:!0,opacity:n,depthWrite:!1,blending:cn,toneMapped:!1}));return i.scale.setScalar(t),i}function tt(r,e=0){let t=Math.sin(r*19.312+e*392.56)*7331.8293;return t-Math.floor(t)}async function gg(){let r=new sa().setMeshoptDecoder(yo),e=r.loadAsync("assets/askekammeret-rampart-tripo.glb?v=3").then(l=>Mr(l.scene),()=>null),[t,n,i,a,s,o]=await Promise.all([r.loadAsync("assets/askebroen-tripo.glb?v=3"),r.loadAsync("assets/askekammeret-gate-tripo.glb?v=3"),r.loadAsync("assets/world-tripo.glb?v=2"),new si().loadAsync("assets/askekammeret-skyline.webp").catch(()=>null),new si().loadAsync("assets/askekammeret-basalt.webp"),new si().loadAsync("assets/askekammeret-murvaerk.webp")]);for(let l of[t,n,i])l&&Mr(l.scene);return{bridge:t.scene,gate:n.scene,world:i.scene,rampart:e,skyline:a,stoneDetail:s,masonry:o}}function bg(r,e,t){return r.onBeforeCompile=n=>{n.uniforms.stoneDetail={value:e},t&&(n.uniforms.ruinAtlas={value:t},Object.assign(n.uniforms,r.userData.growth)),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
normal = chipNormal(-vViewPosition,normal,relief*${t?".056":".048"});`)},r.customProgramCacheKey=()=>t?"ruin-world-stone":"ruin-tripo-stone",r}function qv(r,e){let t=new ut({color:11641750,roughness:.89,metalness:.035,side:xn});return t.userData.growth={growthAtlas:{value:r},growth:{value:0}},bg(t,e,r)}function vg(r,e,t=le(0,0,0)){let n=new De;n.add(r);let i=new ft().setFromObject(n),a=i.getSize(le(0,0,0)),s=i.getCenter(le(0,0,0));return n.scale.set(e.x/a.x,e.y/a.y,e.z/a.z),n.position.set(-s.x*n.scale.x,-i.min.y*n.scale.y,-s.z*n.scale.z).add(t),n.updateMatrixWorld(!0),n}var og=-4.55;function Xd(r,e,t){r.traverse(n=>{n.isMesh&&(n.material=n.material.clone(),n.material.color.multiply(new me(e)),n.material.roughnessMap=null,n.material.metalnessMap=null,n.material.roughness=.92,n.material.metalness=.02,n.material.map&&(n.material.map.anisotropy=8),n.material.normalMap&&n.material.normalScale.set(.91,.91),t&&bg(n.material,t),n.receiveShadow=!0,n.castShadow=!0)})}function lg(r,e,t,n=(i,a)=>Xd(i,[14400655,13156012,11387862][a],t)){let i=new De;i.add(e);let a=new ft().setFromObject(e).getSize(new T);a.x>a.z&&(e.rotation.y+=Math.PI/2);let s=new go(le(0,5,0),le(0,-1,0),0,7),o=18,l=[];return{profiles:Si.map((h,u)=>{let{far:d,near:p,width:f,elevation:v}=h,m=p[0]-d[0],g=p[1]-d[1],b=i.clone(!0);b.rotation.y=u===1?0:Math.PI,n(b,u);let x=new De;x.userData.live=!0,x.add(vg(b,le(f,3.98,Math.hypot(m,g)),le(0,-3.93,0))),x.position.set((p[0]+d[0])*.5,0,(p[1]+d[1])*.5),x.rotation.y=Math.atan2(m,g);function y(M){let S=da(h,M),P=[-.52,0,.52].map(I=>(s.ray.origin.set(S+I,5,M),s.intersectObject(x,!0)[0]?.point.y)).filter(Number.isFinite).sort((I,F)=>I-F);return P[Math.floor(P.length/2)]??-.21}x.updateMatrixWorld(!0),x.position.y+=v-y((d[1]+p[1])*.5),x.updateMatrixWorld(!0);let w=Array.from({length:o+1},(M,S)=>{let P=yt.lerp(d[1]+.17,p[1]-.17,S/o);return yt.clamp(y(P),v-.24,v+.2)});return r.add(x),l.push(x),w}),foundations:l}}function Xv(r,e,t){let n=r[0].length-1;{let i=0;for(let c=1;c<Si.length;c++)Math.abs(da(Si[c],t)-e)<Math.abs(da(Si[i],t)-e)&&(i=c);let{near:a,far:s}=Si[i],o=n*yt.clamp((t-s[1]-.17)/(a[1]-s[1]-.34),0,1),l=Math.floor(o);return yt.lerp(r[i][l],r[i][Math.min(n,l+1)],o-l)}}function ds(r,e=1,t=!0){return r.traverse(n=>{n.isMesh&&(n.castShadow=t,n.receiveShadow=!0,n.material.roughness=Math.max(n.material.roughness,.82),n.material.metalness=0,n.material.color.multiplyScalar(e),n.material.map&&(n.material.map.anisotropy=8))}),r}var Kd={grove:{bridge:"assets/places/grove-bridge.glb?v=1",gate:"assets/places/grove-gate.glb?v=1",lantern:"assets/places/grove-lantern.glb?v=1",tree:"assets/places/grove-tree.glb?v=1",mushrooms:"assets/places/grove-mushrooms.glb?v=1",roots:"assets/places/grove-roots.glb?v=1",ground:"assets/places/grove-ground.webp?v=1"}},Sc=new Map;function Kv(r){if(!Kd[r])return null;if(!Sc.has(r)){let e=new sa().setMeshoptDecoder(yo);Sc.set(r,Promise.all(Object.entries(Kd[r]).map(async([t,n])=>[t,await(n.includes(".glb")?e.loadAsync(n).then(i=>Mr(i.scene)):new si().loadAsync(n)).catch(()=>null)])).then(Object.fromEntries,()=>(Sc.delete(r),null)))}return Sc.get(r)}function To(r,e,t,n,i=0){let a=new De,s=new ft().setFromObject(e),o=s.getSize(le(0,0,0)),l=s.getCenter(le(0,0,0)),c=t/o.y;return e.position.set(-l.x,-s.min.y,-l.z),a.add(e),a.scale.setScalar(c),a.position.copy(n),a.rotation.y=i,r.add(a),a}var xg={value:new me(1,1,1)};function cg(r){return new et({transparent:r,depthWrite:!r,side:xn,fog:!0,uniforms:{..._i.clone(be.fog),time:{value:0},tint:xg},vertexShader:`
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
        gl_FragColor = vec4(base*tint,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `})}function Yv(r,e,t){let n=new Hn;n.moveTo(-.71,0),n.lineTo(-.71,1.52),n.quadraticCurveTo(-.71,2.14,0,2.65),n.quadraticCurveTo(.71,2.14,.71,1.52),n.lineTo(.71,0),n.closePath();let i=new et({side:xn,uniforms:{deep:{value:new me(.004,.105,.32)},bright:{value:new me(.025,.31,.9)}},vertexShader:`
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
    `});We(r,i,new ea(n,28),t.x,.27,t.z+.47,!1).scale.set(.69,.46,1);let s=It(e,2461439,4.4,.51);s.scale.y=3.1,s.position.set(t.x,1.02,t.z+.58),r.add(s);let o=new ln(3647231,75,11,1.8);return o.position.set(t.x,.92,t.z+1.49),r.add(o),{veil:s,light:o,aperture:i}}var Yd={ember:{warm:["#361713","#78321c","#291211"],cold:["#173148","#304754","#152c43"],trim:"#b59159",mark:"#d7aa69",heart:["#672b1c","#304754"]},grove:{warm:["#12301a","#2f6a34","#0e2414"],cold:["#1c3324","#3f6048","#142a1c"],trim:"#c9b46a",mark:"#e4dd8a",heart:["#2f6a34","#3f6048"],leaf:!0}};function hg(r,e){let t=Yd[r]??Yd.ember,n=e?t.cold:t.warm,i=document.createElement("canvas");i.width=128,i.height=192;let a=i.getContext("2d"),s=a.createLinearGradient(0,0,128,20);if(n.forEach((l,c)=>s.addColorStop(c*.5,l)),a.fillStyle=s,a.fillRect(0,0,128,192),a.strokeStyle=t.trim,a.lineWidth=3,a.strokeRect(9,8,110,175),a.fillStyle=t.mark,a.beginPath(),t.leaf){a.moveTo(64,44),a.bezierCurveTo(104,72,100,122,64,150),a.bezierCurveTo(28,122,24,72,64,44),a.fill(),a.strokeStyle=t.heart[e?1:0],a.lineWidth=4,a.lineCap="round",a.beginPath(),a.moveTo(64,58),a.lineTo(64,160);for(let[l,c]of[[82,17],[102,21],[122,16]])a.moveTo(64,l+9),a.lineTo(64-c,l-5),a.moveTo(64,l+9),a.lineTo(64+c,l-5);a.stroke()}else a.moveTo(64,51),a.bezierCurveTo(93,92,95,118,64,142),a.bezierCurveTo(34,116,32,93,64,51),a.fill(),a.fillStyle=t.heart[e?1:0],a.beginPath(),a.moveTo(65,75),a.quadraticCurveTo(85,106,64,128),a.quadraticCurveTo(50,103,65,75),a.fill();let o=new Rn(i);return o.colorSpace=Qe,o}function qd(r,e,t,n,i,a=!1){let s={ember:hg("ember",i)},o=s.ember,l=a?.66:.83,c=a?1.36:1.48,h=new Pt(l,c,10,16),u=new ut({map:o,roughness:1,side:xn}),d=We(r,u,h,e,t,n,!1);d.userData.live=!0,d.rotation.set(0,i?-.24:.24,a?-.18:0);let p=new ut({color:6836799,metalness:.43,roughness:.74}),f=new De;r.add(f),f.position.copy(d.position),f.rotation.copy(d.rotation);let v=We(f,p,new Cn(.036,.036,l+.25,7),0,c*.52,0);v.rotation.z=Math.PI/2;let m=(i?1:-1)*(l*.5+.1);a||We(f,p,new Cn(.041,.077,t+.79,7),m,(.76-t)*.5,-.05),We(f,p,new ta(.068,8,6),m,c*.52,-.05);let g=h.attributes.position,b=x=>{for(let y=0;y<g.count;y++){let w=.5-g.getY(y)/c,M=Math.sin(x*2.3+g.getX(y)*3.1+w*2.8);g.setZ(y,w*.14*M)}g.needsUpdate=!0,h.computeVertexNormals()};return b.dye=x=>{let y=Yd[x]?x:"ember";u.map=s[y]??=hg(y,i)},b}var Jv=new Pt(.89,1.075);function Zv(r,e,t,n,i,a){let s={value:i},o=new et({transparent:!0,depthWrite:!1,uniforms:{phase:s,size:{value:a}},vertexShader:`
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
    `}),l=We(r,o,Jv,e,t+.52*a,n,!1);return l.receiveShadow=!1,l.frustumCulled=!1,s}function Ao(r,e,t,n,i=0){let a=new De;return a.add(vg(e,t)),a.position.copy(n),a.rotation.y=i,r.add(a),a}function Qv(r,e,t){let n=jn([[-.59,-.41],[.36,-.45],[.56,-.3],[.53,.39],[.19,.47],[-.51,.43]],.13,.027),i=new ai(n,e,76),a=new rt,s=0;for(let l=0;l<76;l++){let c=Math.floor(l/14),h=(l%14-6.5)*.995+c%2*.34,u=-5.15-c*.72+(tt(l,7)-.5)*.15,d=h<-2.45?0:h>2?2:1;u>Si[d].far[1]-.31||(a.position.set(h,-.239+tt(l,6)*.035,u),a.rotation.set((tt(l,8)-.5)*.05,tt(l,9)*.26-.13,(tt(l,10)-.5)*.058),a.scale.set(.73+tt(l,11)*.36,.71+tt(l,12)*.36,.7+tt(l,13)*.38),a.updateMatrix(),i.setMatrixAt(s++,a.matrix))}i.count=s,i.castShadow=!0,i.receiveShadow=!0,r.add(i);let o=jn([[-1.42,-.22],[1.37,-.23],[1.32,.29],[-1.34,.26]],.16,.045);for(let l=0;l<4;l++)We(r,e,o,t-.17,-.27+l*.055,-6.46-l*.34)}function $v(r,e,t,n,i,a){for(let o=0;o<15;o++){let l=o*Math.PI/15+.011,c=(o+1)*Math.PI/15-.011,h=1.18+tt(o,23)*.035,u=new Hn;u.moveTo(n*Math.cos(l),i+t*Math.sin(l)),u.lineTo(n*h*Math.cos(l),i+t*h*Math.sin(l)),u.lineTo(n*h*Math.cos(c),i+t*h*Math.sin(c)),u.lineTo(n*Math.cos(c),i+t*Math.sin(c)),u.closePath();let d=new mr(u,{depth:a,bevelEnabled:!0,bevelSize:.038,bevelThickness:.033,bevelSegments:2});We(r,e,d,0,0,0)}}function ex(r,e){let t=new De;t.position.set(1.95,-.16,-4.04),$v(t,e,.7,.72,-1.36,.36),r.add(t)}function tx(r,e,t){let i=new $r(1,0),a=new ai(i,e,108),s=new ai(i,new ut({roughness:.98}),108),o=[6517051,5463858,9533242].map(d=>new me(d)),l=new rt,c=new go(le(0,5,0),le(0,-1,0),0,7),h=0,u=0;for(let[d,p]of Si.entries())for(let f of[-1,1])for(let v=0;v<18;v++){let m=v+d*37+f*5,g=tt(m,34),b=yt.lerp(p.far[1]+.3,p.near[1]-.26,g),x=da(p,b)+f*(p.width*.45+tt(m,18)*.14);c.ray.origin.set(x,5,b);let y=c.intersectObject(t[d],!0)[0];if(!y||y.point.y<p.elevation-.15)continue;let w=.046+tt(m,12)*.095;l.position.copy(y.point),l.position.y+=w*.15,l.scale.set(w*(.8+tt(m,5)*1.5),w*.69,w*(1+tt(m,9))),l.rotation.set(tt(m,14)*3.1,tt(m,15)*6.26,tt(m,19)*3.8),l.updateMatrix(),a.setMatrixAt(h++,l.matrix),tt(m,31)<.47&&(l.position.y+=w*.44,l.scale.set(w*1.41,w*.36,w*1.55),l.updateMatrix(),s.setMatrixAt(u,l.matrix),s.setColorAt(u++,o[Math.floor(tt(m,16)*o.length)]))}a.count=h,s.count=u,a.receiveShadow=!0,a.castShadow=!0,s.receiveShadow=!0,r.add(a,s)}function nx(r){let e=new ut({color:4797480,roughness:.72,metalness:.64}),t=new na(.075,.018,7,12),n=new rt,i=new gt,a=le(1,0,0),s=[[le(-9.24,1.97,-2.21),le(-10.19,.81,-2.15),le(-10.15,-.05,-1.11)],[le(-8.02,1.67,-2.23),le(-7.29,1.3,-1.5),le(-6.57,1.14,-1.06),le(-5.89,.9,-.8)]];for(let o of s){let l=new zi(o),c=Math.ceil(l.getLength()/.088),h=new ai(t,e,c);for(let u=0;u<c;u++){let d=u/(c-1);n.position.copy(l.getPointAt(d)),n.quaternion.setFromUnitVectors(a,l.getTangentAt(d)),i.setFromAxisAngle(a,u%2?1.28:.23),n.quaternion.multiply(i),n.scale.set(1.18,.81,1),n.updateMatrix(),h.setMatrixAt(u,n.matrix)}h.castShadow=!0,r.add(h)}}function ix(r,e,t,n,i,a){We(r,e,new Cn(.123,.15,.09,6),n,i+.055,a),We(r,t,new Cn(.103,.118,.275,5),n,i+.228,a,!1);let s=new Cn(.017,.015,.313,5);for(let o=0;o<5;o++){let l=o*Math.PI*2/5;We(r,e,s,n+Math.sin(l)*.118,i+.225,a+Math.cos(l)*.118)}We(r,e,new fr(.184,.19,5),n,i+.423,a),We(r,e,new na(.044,.014,6,9),n,i+.543,a)}function rx(r,e,t){let n=[],i=new bt({color:16751143,toneMapped:!1}),a=new ut({color:4205090,emissive:16726304,emissiveIntensity:1.55,roughness:.72}),s=jn([[-1,-.38],[-.59,-.76],[.71,-.68],[.98,-.25],[.64,.63],[-.55,.6]],.18,.081);for(let[l,[c,h]]of[[4.7,-.49],[3.36,-.56],[2.12,-.7],[.85,-.76]].entries()){let u=-6.42-l*.06;We(r,t,s,u,h-.22,c).rotation.y=.26+l*.17;let d=new zi([le(u-.56,h,c+.48),le(u-.24,h+.006,c+.22),le(u-.35,h+.009,c),le(u-.11,h+.014,c-.22),le(u-.2,h+.009,c-.43)]);We(r,a,new Pn(d,10,.031,5,!1),0,0,0,!1),We(r,i,new Pn(d,10,.012,4,!1),0,0,0,!1);let p=It(e,16738338,1.1,.29);p.scale.y=.46,p.position.copy(d.getPoint(.55)),r.add(p),n.push(p)}let o=new ln(16739869,40,6.6,1.83);return o.position.set(-6.07,-.49,2.4),r.add(o),{hot:i,crust:a,streaks:n,bounce:o}}function ug(r){try{if(new URLSearchParams(location.search).get("bake")==="0")return 0}catch{}r.updateMatrixWorld(!0);let e=new Map;r.traverse(n=>{if(!n.isMesh||n.isSkinnedMesh||n.isInstancedMesh||n.isBatchedMesh)return;let i=n.material,a=n.geometry;if(Array.isArray(i)||!i.isMeshStandardMaterial||i.transparent||i.alphaTest>0||!a?.attributes.position||!a.attributes.normal||a.morphAttributes.position||a.attributes.color||(a.index?a.index.count:a.attributes.position.count)>3e4||n.children.length||n.renderOrder||n.onBeforeRender!==rt.prototype.onBeforeRender)return;for(let l=n;l;l=l.parent)if(l.userData.live||!l.visible)return;let s=!!a.attributes.uv,o=[i.uuid,n.castShadow,n.receiveShadow,s,n.layers.mask].join("|");e.has(o)||e.set(o,{material:i,cast:n.castShadow,receive:n.receiveShadow,uv:s,parts:[]}),e.get(o).parts.push(n)});let t=0;for(let n of e.values()){if(n.parts.length<2)continue;let i=n.parts.map(o=>{let l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone(),c=new Ne;if(c.setAttribute("position",l.attributes.position),c.setAttribute("normal",l.attributes.normal),n.uv&&c.setAttribute("uv",l.attributes.uv),c.applyMatrix4(o.matrixWorld),o.matrixWorld.determinant()<0)for(let h of Object.values(c.attributes)){let{array:u,itemSize:d}=h;for(let p=0;p<u.length;p+=d*3)for(let f=0;f<d;f++){let v=p+d+f,m=p+d*2+f,g=u[v];u[v]=u[m],u[m]=g}}return c}),a=km(i,!1);if(!a)continue;let s=new He(a,n.material);s.name="welded",s.castShadow=n.cast,s.receiveShadow=n.receive,s.layers.mask=n.parts[0].layers.mask,s.matrixAutoUpdate=!1,r.add(s);for(let o of n.parts)o.removeFromParent();for(let o of i)o.dispose();t+=n.parts.length-1}return t}var fs={ember:{id:"ember",name:"The Ash Chamber",horizon:"assets/askekammeret-skyline.webp",gain:1.07,back:1716814,fog:[4218490,.023],sky:[726047,198931],mist:16777215,water:16777215,ambient:[12111343,9200455,1.51],sun:[16766372,3.45],rim:[8567551,2.05],gate:[3647231,72530,413670],seam:[16751143,16726304],motes:[16172172,1,.075]},grove:{id:"grove",name:"The Rootway",horizon:"assets/skyline-grove.webp?v=1",gain:.92,back:1388575,fog:[4677711,.021],sky:[860182,266507],mist:12185780,water:10479266,ambient:[14083784,8020536,1.5],sun:[16769952,3.5],rim:[10479754,2],gate:[5234826,210970,2086492],seam:[14221178,5824570],motes:[14221210,.45,.09],lamp:15335306},bastion:{id:"bastion",name:"The High Wall",horizon:"assets/skyline-bastion.webp?v=1",gain:.62,back:2767436,fog:[7308440,.024],sky:[1779766,659997],mist:15134975,water:14214902,ambient:[14083832,7106424,1.55],sun:[15922687,3.3],rim:[12575743,2.3],gate:[9425151,666706,6272255],seam:[14086399,4892927],motes:[16777215,-1.6,.07]},lumen:{id:"lumen",name:"The Sun Stair",horizon:"assets/skyline-lumen.webp?v=1",gain:.6,back:1909064,fog:[7038064,.021],sky:[1710908,526882],mist:16771512,water:15264968,ambient:[16773320,8219464,1.55],sun:[16770982,3.7],rim:[16774082,2.1],gate:[16767082,4860932,16758842],seam:[16774064,16761402],motes:[16774857,.7,.085]},veil:{id:"veil",name:"The Moon Court",horizon:"assets/skyline-veil.webp?v=1",gain:.85,back:1906486,fog:[5194360,.025],sky:[1380393,459796],mist:14271743,water:13215999,ambient:[13352178,6046048,1.5],sun:[15390463,3.15],rim:[16751317,2.2],gate:[11561727,2229838,10108144],seam:[15774975,10501375],motes:[16751317,.3,.085]},tide:{id:"tide",name:"The Reef Gate",horizon:"assets/skyline-tide.webp?v=1",gain:.9,back:997698,fog:[3635072,.023],sky:[666161,201498],mist:11859182,water:10482406,ambient:[12121324,5598818,1.52],sun:[16773330,3.4],rim:[10479336,2.1],gate:[3135708,80448,1365724],seam:[11927540,2082752],motes:[13172726,-.9,.07]}};function yg(r,e,t){r.background=new me(1716814),r.fog=new Ol(4218490,.023),ng(r,t.skyline);let n=ig(r),i={ember:t.skyline},a=new si().load("assets/battle-terrain.webp");a.colorSpace=Qe,a.wrapS=a.wrapT=ri,a.anisotropy=6;let s=t.stoneDetail;s.colorSpace=Qe,s.wrapS=s.wrapT=ri,s.anisotropy=8;let o=qv(a,s),{profiles:l,foundations:c}=lg(r,t.bridge,s),h=l,u=(V,k)=>Xv(h,V,k),d=[...c],p=new De;p.userData.live=!0,r.add(p),d.push(p),t.world.traverse(V=>{V.isMesh&&(V.material=o,V.receiveShadow=!0)});let f=[[le(21,8,12),le(-17,-5.85,-23),.27],[le(21,7.92,12),le(16,-5.65,-25),-.38],[le(35,9.5,17),le(-8,-8,-38),.39]],v=new De;r.add(v);for(let[V,k,K]of f)Ao(v,t.world.clone(!0),V,k,K);Xd(t.gate,11123405,s),t.gate.rotation.y=-Math.PI/2;let m=le(3.64,-.19,-8.74),g=Ao(r,t.gate,le(7.46,5.08,3.79),m);g.userData.live=!0,d.push(g),t.masonry.colorSpace=Qe,sg(v,o,t.masonry),t.rampart?.then(V=>{if(!V)return;let k=new ft().setFromObject(V).getSize(new T);k.z>k.x&&(V.rotation.y=-Math.PI/2),Xd(V,11577755,s),Ao(v,V.clone(!0),le(12.1,5.6,3.4),le(-5.4,-3.3,-22.2),-.24),Ao(v,V.clone(!0),le(10.9,5.1,3.7),le(15.1,-2.22,-14.5),.76),Ao(v,V,le(15.1,6.45,3.8),le(-19.1,-3.69,-28.1),.34)});let b=Yv(r,e,m),x=b.veil,y=[[-8,-2.14],[7.81,-2.14],[8.65,-.31],[7.51,2.18],[-7.35,2.1],[-8.23,.54]];for(let[V,k,K]of[[-8.35,-1.23,1.47],[6.06,-2.08,.88]]){let se=We(r,o,jn(y,1,.12),0,k,V);se.scale.z=K}Qv(r,o,m.x),ex(v,o),tx(r,o,c),nx(v);for(let V of[-1,1]){let k=jn(ps(.49,.31,7),.23,.1);for(let K=0;K<11;K++){let se=V*(4.78+tt(K,6+V)*2.66),he=K<6?-6.32-tt(K,3)*2.85:-9.9-tt(K,9)*2.35,ce=We(r,o,k,se,-.06,he);ce.rotation.y=tt(K,7)*6,ce.scale.setScalar(.52+tt(K,11)*.72)}}for(let[V,k]of[-7.8,7.8].entries())for(let K=0;K<13;K++){let se=K*1.24-8,he=1.3+tt(K,6+V)*2.1,ce=K+V*23,we=jn(ps(he,.8+tt(ce,2)*.62,6),2.1+tt(ce,4)*2.6,.21),ye=We(r,o,we,k+(V?1:-1)*tt(ce,8)*2.18,-4.6,se);ye.rotation.y=tt(ce,9)*1.4}let w=cg(!1),M=We(r,w,new Pt(34,43),0,og,-3,!1);M.rotation.x=-Math.PI/2;let S=cg(!0);for(let[V,k,K,se,he,ce]of[[2.12,-2.52,-5.8,.84,4.04,.18],[6.82,-2.51,.21,1.21,4.1,-.58],[-6.42,-2.66,-7.7,.62,3.85,.9],[-9.1,-1.47,-17.2,1.51,6,-.24]]){let we=We(r,S,new Pt(se,he),V,k,K,!1);we.rotation.y=ce,we.rotation.x=-.085;let ye=It(e,8240330,2.35,.17);ye.position.set(V,og+.2,K+.31),ye.scale.y=.48,r.add(ye)}let P=rx(r,e,o),I=new br(12111343,9200455,1.51);r.add(I);let F=new Ln(16766372,3.45);F.position.set(-7.3,7.7,4.27),F.castShadow=!0,Object.assign(F.shadow.camera,{left:-12,right:12,top:11,bottom:-11,near:.4,far:34}),F.shadow.mapSize.set(ss?1024:1536,ss?1024:1536),F.shadow.bias=-25e-5,F.shadow.normalBias=.044,r.add(F);let H=new Ln(8567551,2.05);H.position.set(6,6,-8),r.add(H);let G=new ln(3710975,52,9.3,1.84);G.position.set(5.85,1.11,-1.76),r.add(G);let W=new ut({color:10254673,metalness:.53,roughness:.71}),z=[qd(r,-8.97,1.16,-2.22,!1,!0),qd(r,-4.3,1.66,-8.95,!1),qd(r,5.65,1.77,-9.6,!0)],Y=[],X=new Cn(.275,.16,.13,12),te=new na(.267,.02,8,18),ne=jn(ps(.33,.31,8),.29,.047),oe=jn(ps(.255,.24,8),.11,.029),ge=jn([[-.62,-.48],[.54,-.58],[.72,-.27],[.63,.43],[.37,.59],[-.64,.5],[-.73,.11]],.64,.079),Q=new oo(.253,18),re=new ut({color:6171156,emissive:16738846,emissiveIntensity:1.04,roughness:.89}),ue=new ut({color:1789539,emissive:1489151,emissiveIntensity:1.1,roughness:.61}),pe=new ut({color:1452084,metalness:.61,roughness:.64}),fe=[[-8.05,.27,.12],[6.26,-.21,.66,!0],[-5.56,-4.04,.24],[5.66,-3.8,.12,!0],[-3.32,-8.22,.13],[6.35,-8.2,.25]];for(let[V,[k,K,se,he=!1]]of fe.entries()){let ce=he?6273791:16751170,we=V*1.57;if(V===0)for(let Be=0;Be<3;Be++){let ze=We(r,o,ge,k-.075*Be,se-(Be+1)*.31,K+.09*Be);ze.rotation.y=Math.sin(Be*6.9)*.19,ze.scale.set(.55+.16*Be,.52,.52+.11*Be)}We(p,o,ne,k,se,K),We(p,W,oe,k,se+.24,K);let ye=new ln(ce,he?12:23,he?4.1:7,1.73);ye.position.set(k,se+(he?.64:.77),K),r.add(ye),he?ix(p,pe,ue,k,se+.38,K):(We(p,W,X,k,se+.34,K),We(p,W,te,k,se+.397,K).rotation.x=-Math.PI/2,We(p,re,Q,k,se+.392,K,!1).rotation.x=-Math.PI/2);let xe=It(e,ce,he?.56:1.16,he?.22:.25);xe.position.copy(ye.position),r.add(xe);let Ae=he?void 0:Zv(p,k,se+.38,K,we,[1,.9,.96,1,.79,.79][V]);Y.push({lantern:ye,aura:xe,flame:Ae,seed:we,cold:he,hue:ce,at:le(k,se,K)})}let E=95,A=new Ne;A.setAttribute("position",new nt(new Float32Array(E*3),3));let O=Array.from({length:E},(V,k)=>le((tt(k,4)-.5)*20,tt(k,2)*4.5,(tt(k,5)-.57)*26)),U=new vn(A,new Bi({size:.075,color:16172172,map:e,transparent:!0,opacity:.73,depthWrite:!1,blending:cn,toneMapped:!1}));U.frustumCulled=!1,r.add(U);let L=ug(v);v.userData.live=!0,d.push(v),ug(r);let N=1,_=null,R={};function D(V,k){let K=new De;K.userData.live=!0;let se=lg(K,ds(k.bridge,.62),s,he=>he);To(K,ds(k.gate,.9,!1),5.7,le(m.x,-.62,m.z-.35),Math.PI/2);for(let[he,{at:ce}]of Y.entries())To(K,ds(he?k.lantern.clone(!0):k.lantern,1,!1),1.55,ce,he*2.1+.4);if(k.tree)for(let[he,[ce,we,ye,xe,Ae]]of[[-17,-6.4,-23,17,.4],[16,-6.2,-25,16,2.3],[-10.6,-.9,-3.4,8.6,1.2],[10.4,-1.2,-4.6,9.4,3.5]].entries())To(K,ds(he?k.tree.clone(!0):k.tree,.92,!1),xe,le(ce,we,ye),Ae);if(k.roots)for(let[he,[ce,we,ye,xe,Ae]]of[[.1,-2.3,4.45,2.5,0],[8.7,-.5,-.9,2.1,1.4],[-8.9,-.4,1.3,1.9,2.6]].entries())To(K,ds(he?k.roots.clone(!0):k.roots,.85,!1),xe,le(ce,we,ye),Ae);if(k.mushrooms)for(let[he,[ce,we,ye,xe,Ae]]of[[-7.6,.1,-4.6,1.5,0],[7.3,-.1,-6.3,1.7,2],[-3,.05,-9,1.3,4],[7.7,-.25,2.1,1.2,1],[-6.9,-.5,3.6,1.1,3.3]].entries()){To(K,ds(he?k.mushrooms.clone(!0):k.mushrooms,.8,!1),xe,le(ce,we,ye),Ae);let Be=It(e,10479792,xe*1.1,.11);Be.position.set(ce,we+xe*.62,ye),K.add(Be)}return k.ground&&(k.ground.colorSpace=Qe,k.ground.wrapS=k.ground.wrapT=ri,k.ground.anisotropy=8),r.add(K),R[V]={group:K,profiles:se.profiles,ground:k.ground}}function Z(){let V=R[ee];for(let k of d)k.visible=!V;for(let[k,{group:K}]of Object.entries(R))K.visible=k===ee;h=V?.profiles??l,o.userData.growth.growth.value=V?.ground?1:0,V?.ground&&(o.userData.growth.growthAtlas.value=V.ground);for(let k of z)k.dye(V?ee:"ember");_=V?fs[ee].lamp??null:null;for(let{lantern:k,aura:K,hue:se}of Y)k.color.set(_??se),K.material.color.set(_??se)}function B(V){let k=fs[V]??fs.ember;r.background.set(k.back),r.fog.color.set(k.fog[0]),r.fog.density=k.fog[1],yn.skyLow.value.setHex(k.sky[0],wt),yn.skyTop.value.setHex(k.sky[1],wt),yn.mist.value.setHex(k.mist,wt),yn.gain.value=k.gain,xg.value.setHex(k.water,wt),I.color.set(k.ambient[0]),I.groundColor.set(k.ambient[1]),I.intensity=k.ambient[2],F.color.set(k.sun[0]),F.intensity=k.sun[1],H.color.set(k.rim[0]),H.intensity=k.rim[1],G.color.set(k.gate[0]),b.aperture.uniforms.deep.value.setHex(k.gate[1],wt),b.aperture.uniforms.bright.value.setHex(k.gate[2],wt),b.veil.material.color.set(k.gate[0]),b.light.color.set(k.gate[0]),P.hot.color.set(k.seam[0]),P.crust.emissive.set(k.seam[1]),P.bounce.color.set(k.seam[1]);for(let K of P.streaks)K.material.color.set(k.seam[1]);if(U.material.color.set(k.motes[0]),U.material.size=k.motes[2],N=k.motes[1],ee=k.id,Z(),Kd[k.id]&&!R[k.id]&&Kv(k.id)?.then(K=>{!K?.bridge||!K.gate||!K.lantern||R[k.id]||(D(k.id,K),Z())}),i[k.id]){yn.skyline.value=i[k.id];return}new si().load(k.horizon,K=>{K.colorSpace=Qe,K.anisotropy=4,i[k.id]=K,ee===k.id&&(yn.skyline.value=K)})}let ee="ember";return{heightAt:u,welded:L,setPlace:B,get place(){return ee},update(V,k){if(U.visible=!k,!k){w.uniforms.time.value=V,S.uniforms.time.value=V,n.value=V,x.material.opacity=.36+Math.sin(V*1.6)*.056;for(let K of z)K(V);O.forEach((K,se)=>{let he=V*(.043+tt(se,2)*.24),ce=(K.y+he*.56*Math.abs(N))%5.1;A.attributes.position.setXYZ(se,K.x+Math.sin(he+se)*.59,N<0?5.1-ce:ce,K.z+Math.cos(he*.32)*1.07)}),A.attributes.position.needsUpdate=!0;for(let{lantern:K,aura:se,flame:he,seed:ce,cold:we}of Y){he&&(he.value=V+ce);let ye=Math.sin(V*7.7+ce)*1.8+Math.cos(V*10.2+ce)*.86;K.intensity=_?15+Math.sin(V*1.3+ce)*2.4:we?12:23+ye,se.material.opacity=_?.34+Math.sin(V*1.3+ce)*.05:we?.29:.26+ye*.026}}}}}var _g=null,mp,ax=new Promise(r=>{mp=r});setTimeout(()=>mp(),15e3);var at=document.getElementById("arenaStage"),Tr=document.getElementById("arenaCanvas"),Zd=document.getElementById("boardStatus"),Ug=document.querySelector(".player-panel"),ws=document.getElementById("orbitCamera"),gp=document.getElementById("cameraAngle"),{cards:wn,factions:Lc}=window.Animyth,{t:Ar,move:op,card:sx}=window.AnimythLocale,Me=matchMedia("(prefers-reduced-motion: reduce)"),kn=Vd,Jt=r=>Ut[r]?.hue??Lc[wn[r].faction].color,Rt=r=>yt.clamp(r,0,1),qe=r=>yt.smootherstep(Rt(r),0,1),nn=()=>performance.now()/1e3,bp=1.25,xs=nn(),lp=xs,Lo=0,vp=0,Ng=1,cp=!1;function Do(){if(cp)return xs;let r=nn();return r>=Lo&&(xs+=(r-lp)*bp*(r<vp?Ng:1)),lp=r,xs}function Mg(r){Me.matches||(Lo=Math.max(Lo,nn()+r))}function Dc(r,e=.3){Me.matches||(vp=nn()+r,Ng=e)}var Ss=ss||(navigator.deviceMemory??8)<=4||(navigator.hardwareConcurrency??8)<=4,Ac=0,Qd=0,Yt=r=>Ss?Math.ceil(r*.5):r,gs=0,bs=0,wg=nn(),Er=0;function Ti(r,e=r*.6){Me.matches||(gs=Math.min(1,gs+r),bs=Math.min(1,bs+e))}var Uc=Do(),kg={reveal:580,awaken:820,clash:820,score:510},ox={reveal:1850,awaken:1480,clash:1340,score:510},Og=!1,Fg=[["ombi","tuffel"],["skifer","mossum"]],xp=r=>r&&Fg.find(e=>e.every(t=>r.ids.includes(t)));function Bg(r){let e=0,t=r.events.filter(n=>n.type==="play"&&Object.hasOwn(Gt,n.id)&&kn(n.id));return t.map(n=>{let i=e;return e+=t.length>2?1.15:Gt[n.id].seconds-.15,{event:n,offset:i}})}var $d=[{yaw:.88,label:"sideAngle"},{yaw:2.08,label:"rearAngle"},{yaw:3.47,label:"backAngle"},{yaw:4.96,label:"otherAngle"}],ep=new Map,tp=new Map,np=new Map,Et=new Map,Ec=[],$e=new Kr,yp=eg($e),hi=new _t(42,1,.12,100),Ro=new ra(16770758,0,12,.62,.75,2),Co=new ra(12175583,0,12,.73,.77,2),Po=new Ln(16771535,0);$e.add(Ro,Ro.target,Co,Co.target,Po,Po.target);var Eo=le(0,0,0),li=le(0,0,0),Kn=fg(),zg=mg(),lx=new bt({map:zg,transparent:!0,opacity:.73,depthWrite:!1}),cx=new ut({color:8743245,metalness:.69,roughness:.48}),Sg=new ut({color:2959400,metalness:.2,roughness:.78}),hx=jn(ps(.68,.095,6),.076,.035),ux=jn([[-.21,-.19],[.15,-.21],[.23,-.09],[.19,.18],[-.16,.19],[-.24,.11]],.71,.052),Gg=new $r(.1,0),dx=new ut({color:6583937,roughness:.88,metalness:.16}),px=new uo(.69,1,80),No=new Bi({size:.1,map:Kn,transparent:!0,depthWrite:!1,blending:cn,toneMapped:!1}),lt,vs,Qt,Vg,hp=[],Tg,ci,pn,tn=1,ui=1,Hg=1,Wg=hn.yaw,ip=0,dn=Wg,rp=hn.lookDepth,Un=0,_n=null,Rc=0,Ie=Uc,Ts=!1,qi=-1,Nc=0,As=0,ys=null;function jg(r){return r?.events.some(e=>e.id&&kn(e.id)||e.ids?.some(kn))??!1}function up(r){return Me.matches?80:fx(r)/bp+(r.name==="clash"?r.events.length*110:0)}function fx(r){let e=qg(r);if(e.length)return(e.reduce((t,n)=>t+wp(n).length,0)+(xp(e.at(-1))?1.2:.9))*1e3;if(r.name==="reveal"){let t=Bg(r).at(-1);if(t)return(t.offset+Gt[t.event.id].seconds+.23)*1e3}return(jg(r)?ox:kg)[r.name]}function qg(r){if(r.name!=="clash")return[];function e(t){let n=Fg.indexOf(xp(t));return n>=0?n:t.lane===As?2:3}return r.events.filter(t=>t.ids.every(kn)&&t.damage.some(Boolean)).sort((t,n)=>e(t)-e(n))}function _p(){return!_n||Ie>=_n.until||Me.matches?null:_n.duels.findLast(r=>Ie>=r.start)}function Xg(r){let e="clash-"+(xp(r)??r.ids).join("-");at.dataset.shot!==e&&(at.dataset.shot=e,pa(r.ids.filter(kn).map(t=>op(t,"strike")).join(" \xB7 ")))}function Uo(r,e){return[...Et.values()].find(t=>t.side===r&&t.lane===e&&t.row===0)}function Es(){let e=[Uo(0,As),...Et.values()];for(let t of e){if(!t?.rig||t.side!==0||t.row!==0)continue;let n=Uo(1,t.lane);if(n?.rig)return[t,n]}return null}function mx(r){r!==As&&(As=r,ko())}function ko(){qi=-1,Nc=0,ys=null,at.removeAttribute("data-orbit"),ws.setAttribute("aria-pressed","false"),gp.textContent=""}ws.addEventListener("click",()=>{if(!Es())return;if(qi+=1,qi>=$d.length){ko();return}at.dataset.orbit=String(qi+1),Nc=$d[qi].yaw,ws.setAttribute("aria-pressed","true");let r=new Intl.ListFormat(document.documentElement.lang).format(Es().map(e=>wn[e.id].name));gp.textContent=Ar($d[qi].label)+" \xB7 "+r});at.addEventListener("pointerdown",r=>{qi<0||r.button!==0||r.target.closest("button")||(ys={pointer:r.pointerId,x:r.clientX},at.setPointerCapture(r.pointerId))});at.addEventListener("pointermove",r=>{if(ys?.pointer!==r.pointerId)return;let e=r.clientX-ys.x;e!==0&&(Nc-=e*.014,ys.x=r.clientX,gp.textContent=Ar("freeAngle"))});at.addEventListener("lostpointercapture",()=>{ys=null});function pa(r){document.getElementById("cinemaLabel").textContent=r,at.classList.toggle("cinematic",!!r)}function gx(r){if(!lt||Ts||!jg(r)||r.name==="score")return!1;let e=r.events.filter(t=>!kn(t.id)&&!t.ids?.some(kn));return window.Animyth.soundscape?.play({name:r.name,events:e}),!0}function Ag(r){return new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src="assets/"+r})}function bx(r){if(tp.has(r))return tp.get(r);let e=wn[r],t=document.createElement("canvas");t.width=528,t.height=792;let n=t.getContext("2d");n.scale(1.5,1.5),n.fillStyle="#171616",n.fillRect(0,0,352,528);let i=new Rn(t);i.colorSpace=Qe,i.anisotropy=4,tp.set(r,i);let a=Lc[e.faction].color,s=Ag(e.faction==="ember"?"duel-frame-ombi.webp":"duel-frame-tuffel.webp");return Promise.all([s,Ag(e.art)]).then(([o,l])=>{o?n.drawImage(o,0,0,352,528):(n.fillStyle="#332d28",n.fillRect(5,5,342,518),n.strokeStyle=a,n.lineWidth=2.8,n.strokeRect(10,10,332,508),n.strokeStyle="#171614",n.strokeRect(17,17,318,493)),n.save();let c=[23,78,306,293];if(n.beginPath(),n.moveTo(40,78),n.lineTo(312,78),n.lineTo(329,94),n.lineTo(329,350),n.lineTo(312,367),n.lineTo(40,367),n.lineTo(23,350),n.lineTo(23,96),n.closePath(),n.clip(),l){let{x:p,y:f,zoom:v}=e.portrait,m=c[2]/c[3],g=Math.min(l.width,l.height*m)/v,b=g/m;n.drawImage(l,(l.width-g)*p,(l.height-b)*f,g,b,...c)}let h=n.createLinearGradient(0,76,0,373);h.addColorStop(0,"#1a131145"),h.addColorStop(.21,"#06050400"),h.addColorStop(.82,"#06050400"),h.addColorStop(1,"#0e0a09b8"),n.fillStyle=h,n.fillRect(...c),n.restore();let u=(p,f,v,m,g)=>{n.beginPath(),n.moveTo(p+g,f),n.lineTo(p+v-g,f),n.lineTo(p+v,f+g),n.lineTo(p+v,f+m-g),n.lineTo(p+v-g,f+m),n.lineTo(p+g,f+m),n.lineTo(p,f+m-g),n.lineTo(p,f+g),n.closePath(),n.fillStyle="#241e1b",n.strokeStyle="#a38063",n.lineWidth=1.7,n.fill(),n.stroke()};u(26,21,49,48,8),u(271,412,49,68,8),n.fillStyle="#f3e5d0",n.font="bold 41px Georgia",n.textAlign="center",n.fillText(e.cost,50,59),n.fillText(e.power,296,461),n.textAlign="left",n.font="bold 34px Georgia",n.fillText(e.name.toUpperCase(),85,57,222),n.fillStyle=a,n.font="bold 13px system-ui",n.fillText(Lc[e.faction].name.toUpperCase(),41,410),n.fillStyle="#f3e5d0",n.font="bold 24px Georgia";let d=sx(r).ability;if(n.fillText((d?.name??Ar("baseCard")).toLocaleUpperCase(document.documentElement.lang),40,441,221),d){n.font="14px Georgia";let p=d.text.split(" "),f="",v=461;for(let m of p)n.measureText(f+" "+m).width>220&&(n.fillText(f,40,v),f="",v+=16),f=f?f+" "+m:m;f&&v<514&&n.fillText(f,40,v)}i.needsUpdate=!0}),i}var vx=new Pt(1.37,2.06),xx=new Fi(1.38,2.08,.12),yx=new Fi(1.405,2.102,.045);function _x(r,e,t){let n={value:0},i={value:0};return r.onBeforeCompile=a=>{a.uniforms.gateOpening=n,a.uniforms.gateFlow=i,a.uniforms.gateColor={value:new me(e)},a.uniforms.gatePattern={value:t},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
diffuseColor.rgb += (gateColor*(seam*1.6+edge*.69) + vec3(1.,.79,.52)*seam*.38) * windowMask * gateOpening;`)},r.customProgramCacheKey=()=>"animyth-solid-card-threshold",{opening:n,flow:i}}function Mx(r){let e=new De;$e.add(e);let t=We(e,cx,yx,0,1.076,.023),n=We(e,Sg,xx,0,1.072,-.02),i=new bt({map:bx(r),toneMapped:!1,transparent:!0}),a=Gt[r]?_x(i,Jt(r),Gt[r].pattern):null,s=We(e,i,vx,0,1.075,.061,!1);s.receiveShadow=!1;let o=We(e,Sg,hx,0,.033,.02),l=It(Kn,Jt(r),1.82,.14);return l.position.set(0,1.08,.111),l.scale.y=2.34,e.add(l),{group:e,front:s,glowFace:l,rear:n,trim:t,base:o,gate:a}}function wx(r,e){let t=e+"-"+r;if(!ep.has(t)){let n=Mo(r);$e.add(n.root),ep.set(t,n)}return ep.get(t)}function _s(r,e,t){let n=Tc(r,e,t);return n.y=Qt.heightAt(n.x,n.z)+.018,n}function Kg(r,e){let t=_s(0,r,e);return e===0&&(t.x+=[-.02,.23,-.26][r],t.z-=[.79,.52,.79][r],t.y=Qt.heightAt(t.x,t.z)+.018),t.add(le(0,.064,0))}function Sx(r,e){let t=Mx(r),n=kn(r)?wx(r,e):null,i=new He(new Pt(1.66,1.38),lx.clone());return i.rotation.x=-Math.PI/2,$e.add(i),{id:r,side:e,card:t,rig:n,contact:i,wanted:le(0,0,0),home:le(0,0,0),current:le(0,0,0),unit:null,motion:null,hit:null}}function Eg(r){r.card.group.removeFromParent(),r.card.front.material.dispose(),r.card.glowFace.material.dispose(),r.contact.removeFromParent(),r.contact.geometry.dispose(),r.contact.material.dispose(),r.rig&&(r.rig.root.visible=!1),r.rig?.threshold&&(r.rig.threshold.constant=1e3)}function St(r){Ec.push({start:Ie,...r})}function Fe(r,e,t=1.4,n=.75){let i={hue:{value:new me(e)},opacity:{value:.67},age:{value:0}},a=new et({uniforms:i,transparent:!0,depthWrite:!1,blending:cn,side:xn,vertexShader:`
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
    `}),s=We($e,a,px,r.x,Math.max(.055,r.y+.041),r.z,!1);s.receiveShadow=!1,s.rotation.x=-Math.PI/2,St({duration:n,render(o){s.scale.setScalar(.095+(1-(1-o)**2.4)*t),i.opacity.value=.89*(1-o)**1.2,i.age.value=o},clear(){s.removeFromParent(),a.dispose()}})}function qn(r){if(Me.matches)return;let e=dx.clone();e.transparent=!0;let t=Array.from({length:9},(n,i)=>{let a=i*2.39,s=.68+Math.random()*.83,o=We($e,e,Gg,r.x,.08,r.z,!1);return o.scale.setScalar(.38+Math.random()*.62),{object:o,x:Math.cos(a)*s,z:Math.sin(a)*s,apex:.24+Math.random()*.53}});St({duration:.76,render(n){for(let{object:i,x:a,z:s,apex:o}of t)i.position.set(r.x+a*n,.075+Math.max(0,4*n*(.86-n)*o),r.z+s*n),i.rotation.set(n*8+a,n*5+s,n*9);e.opacity=Math.min(1,(1-n)*4)},clear(){for(let{object:n}of t)n.removeFromParent();e.dispose()}})}var Tx=[0,1].map(()=>{let r=new ln(16777215,0,4.2,1.7);return $e.add(r),r});function Ji(r,e,t,n){let i=It(Kn,e,t,.83);i.position.copy(r),$e.add(i);let a=Tx.reduce((s,o)=>o.intensity<s.intensity?o:s);a.color.set(e),a.position.copy(r),St({duration:n,render(s){i.scale.setScalar(t*(.36+.64*s)),i.material.opacity=.74*(1-s)**2,a.intensity=14*(1-s)**2},clear(){i.removeFromParent(),a.intensity=0,i.material.dispose()}})}function Zt(r,e,t,n,i){if(Me.matches)return;let a=Array.from({length:t},()=>le((Math.random()-.5)*n*1.65,.27+Math.random()*n,(Math.random()-.5)*n*1.48)),s=new nt(new Float32Array(t*3),3),o=new Ne().setAttribute("position",s),l=No.clone();l.color.set(e);let c=new vn(o,l);c.frustumCulled=!1,$e.add(c),St({duration:i,render(h){a.forEach((u,d)=>s.setXYZ(d,r.x+u.x*h,Math.max(.06,r.y+u.y*h-1.6*h*h),r.z+u.z*h)),s.needsUpdate=!0,l.opacity=.94*(1-h)**.8},clear(){c.removeFromParent(),o.dispose(),l.dispose()}})}var kc=new Hn;kc.moveTo(-.056,0);kc.quadraticCurveTo(-.03,.04,.066,.015);kc.quadraticCurveTo(.019,-.044,-.056,0);var Ax=new ea(kc,5),Ex=new bt({color:16777215,side:xn});function Xn(r,e,t=!1){if(Me.matches)return;let n=18,i=new ai(Ax,Ex,n),a=(t?[16770723,15244097,15318873,16767865]:[10602845,12627274,5733689,12046716]).map(l=>new me(l)),s=Array.from({length:n},(l,c)=>(i.setColorAt(c,a[c%a.length]),yt.randFloat(.38,1.1))),o=new rt;i.frustumCulled=!1,$e.add(i),St({duration:.83,render(l){for(let c=0;c<n;c++){let h=c*2.39996+l*1.6,u=(1-Math.pow(1-l,2))*s[c]*e;o.position.copy(r).add(le(Math.cos(h)*u,Math.sin(l*Math.PI)*s[c]*.52-l*.43,Math.sin(h)*u)),o.rotation.set(h+l*4,c+l*8,h-l*3),o.scale.setScalar((.8+s[c]*.53)*(1-qe((l-.64)/.36))),o.updateMatrix(),i.setMatrixAt(c,o.matrix)}i.instanceMatrix.needsUpdate=!0},clear(){i.removeFromParent(),i.dispose()}})}function Wt(r,e,t,n,i,a,s=0){if(Me.matches)return;let o=r.clone().lerp(e,.49).add(le(s,n,0)),l=new pr(r,o,e),c=new et({uniforms:{ink:{value:new me(t)},travel:{value:0}},transparent:!0,depthWrite:!1,blending:cn,toneMapped:!1,vertexShader:`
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
    `}),h=new He(new Pn(l,24,i,7,!1),c);$e.add(h),St({duration:a,render(u){c.uniforms.travel.value=u},clear(){h.removeFromParent(),h.geometry.dispose(),c.dispose()}})}function Rx(r,e,t,n){let{motion:i,accent:a,echo:s}=Gt[r.id],o=c=>e.clone().addScaledVector(t,c),l=c=>e.clone().addScaledVector(n,c);switch(i){case"hop":Zt(e,a,37,1.13,.61),Wt(o(-.35),l(.77),s,.65,.025,.62);break;case"swim":Wt(o(-.66),l(1.06),a,.16,.054,.77,-.32),Wt(o(.72),l(.84),s,-.2,.039,.86,.27);break;case"unfurl":Wt(o(-.58),o(.59),s,.75,.052,.74,.36),Zt(e,a,18,.64,.9);break;case"roll":Wt(o(-.61),o(.66),a,-.56,.079,.81,.21),Fe(r.home,s,1.17,.73);break;case"glide":Wt(o(-.86),l(.88),a,.49,.032,.87),Wt(o(.84),l(.88),s,.49,.032,.86),Zt(e,a,42,1.03,.82);break;case"root":Wt(r.home.clone(),e,s,.32,.034,.79,-.56),Wt(l(.37).setY(r.home.y+.045),e,a,.19,.027,.91,.41),Xn(e,.72);break;case"veil":Wt(o(-.82),o(.75),s,.28,.039,.82,.39),Wt(l(.53),o(-.57),a,-.34,.027,.71,-.25);break;case"stomp":Wt(o(-.98),o(.91),a,.92,.075,.68),Zt(e,s,48,1.53,.81),qn(r.home);break}}function Rs(r,e,t){if(Me.matches)return;let n=new pr(r,r.clone().lerp(e,.5).add(le(0,.6,0)),e),i=new Ne().setFromPoints(n.getPoints(25)),a=new ur({color:t,transparent:!0,opacity:1,depthWrite:!1,blending:cn}),s=new dr(i,a),o=It(Kn,t,.45,.91);$e.add(s,o),St({duration:.54,render(l){let c=Rt(l*1.7),h=Math.max(1,Math.floor(c*25));i.setDrawRange(Math.max(0,h-7),Math.min(7,h)+1),n.getPoint(c,o.position),a.opacity=Math.min(1,(1-l)*2.1),o.material.opacity=a.opacity},clear(){s.removeFromParent(),o.removeFromParent(),i.dispose(),a.dispose(),o.material.dispose()}})}function Mp(r,e,t=.82){if(Me.matches)return;let n=new De,i=new ut({color:4543325,emissive:5403276,emissiveIntensity:.12,transparent:!0,depthWrite:!1,roughness:.72});n.position.copy(r).add(le(0,0,e?.51:-.51)),$e.add(n);for(let a=-2;a<=2;a++){let s=We(n,i,ux,a*.34,0,Math.abs(a)*.068,!1);s.rotation.y=a*.22,s.scale.set(1,.62+Math.cos(a*.81)*.3,.85+(a+2)*.057)}St({duration:t,render(a){n.scale.y=Math.max(.02,qe(a*3.8)),i.opacity=.91*Math.min(1,(1-a)*2.15)},clear(){n.removeFromParent(),i.dispose()}})}function kt(r,e){window.Animyth.soundscape?.duelCue?.(r,e)}var dp=(()=>{let r=document.createElement("canvas");r.width=r.height=128;let e=r.getContext("2d");e.translate(64,64);for(let n=0;n<10;n++){let i=n%2===0,a=i?62:36,s=i?5.5:4;e.rotate(Math.PI/5+n%3*.07);let o=e.createLinearGradient(0,0,a,0);o.addColorStop(0,"#fff"),o.addColorStop(.35,"#ffffffb0"),o.addColorStop(1,"#fff0"),e.fillStyle=o,e.beginPath(),e.moveTo(0,-s),e.lineTo(a,0),e.lineTo(0,s),e.closePath(),e.fill()}let t=e.createRadialGradient(0,0,0,0,0,26);return t.addColorStop(0,"#fff"),t.addColorStop(.5,"#ffffffd0"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.beginPath(),e.arc(0,0,26,0,Math.PI*2),e.fill(),new Rn(r)})();function di(r,e,t,n){let i=It(dp,e,t,1),a=It(dp,16777215,t*.5,1);i.material.rotation=Math.random()*Math.PI,a.material.rotation=i.material.rotation+.4;for(let s of[i,a])s.position.copy(r),s.renderOrder=6,$e.add(s);St({duration:n,render(s){let o=1-(1-s)**4;i.scale.setScalar(t*(.22+.78*o)),a.scale.setScalar(t*.5*(.3+.7*o)*(1-s*.5)),i.material.opacity=(1-s)**1.6,a.material.opacity=(1-s)**3},clear(){for(let s of[i,a])s.removeFromParent(),s.material.dispose()}})}function Nn(r,e,t,n,i,a=.35){if(Me.matches)return;t=Yt(t);let s=Array.from({length:t},()=>{let u=Math.random()*Math.PI*2,d=(Math.random()-.5+a)*1.3;return le(Math.cos(u)*Math.cos(d),Math.sin(d),Math.sin(u)*Math.cos(d)).multiplyScalar(n*(.55+Math.random()*.6))}),o=new nt(new Float32Array(t*6),3),l=new Ne().setAttribute("position",o),c=new ur({color:e,transparent:!0,depthWrite:!1,blending:cn,toneMapped:!1}),h=new es(l,c);h.frustumCulled=!1,$e.add(h),St({duration:i,render(u){let d=1-(1-u)**3,p=1-(1-Math.max(0,u-.22))**3;s.forEach((f,v)=>{o.setXYZ(v*2,r.x+f.x*p,r.y+f.y*p,r.z+f.z*p),o.setXYZ(v*2+1,r.x+f.x*d,r.y+f.y*d,r.z+f.z*d)}),o.needsUpdate=!0,c.opacity=(1-u)**1.3},clear(){h.removeFromParent(),l.dispose(),c.dispose()}})}function Mn(r,e,t,n,{spread:i=.6,rise:a=1,gravity:s=3,size:o=.1}={}){if(Me.matches)return;t=Yt(t);let l=Array.from({length:t},()=>le((Math.random()-.5)*i*2,a*(.4+Math.random()*.6),(Math.random()-.5)*i*2)),c=l.map(()=>Math.random()*6.28),h=new nt(new Float32Array(t*3),3),u=new Ne().setAttribute("position",h),d=No.clone();d.color.set(e),d.size=o;let p=new vn(u,d);p.frustumCulled=!1,$e.add(p),St({duration:n,render(f){let v=f*n;l.forEach((m,g)=>h.setXYZ(g,r.x+m.x*v+Math.sin(c[g]+v*5)*.03,Math.max(.06,r.y+m.y*v-.5*s*v*v),r.z+m.z*v+Math.cos(c[g]+v*4)*.03)),h.needsUpdate=!0,d.opacity=Math.min(1,f*12)*(1-f)**1.1},clear(){p.removeFromParent(),u.dispose(),d.dispose()}})}function Io(r,e,t,n,i=.7){if(Me.matches||Ss)return;let a=Array.from({length:t},(s,o)=>{let l=It(Kn,e,.5,0),c=o/t*Math.PI*2+Math.random();return $e.add(l),{sprite:l,drift:le(Math.cos(c)*i,.35+Math.random()*.5,Math.sin(c)*i),size:.45+Math.random()*.4}});St({duration:n,render(s){let o=1-(1-s)**2;for(let{sprite:l,drift:c,size:h}of a)l.position.copy(r).addScaledVector(c,o),l.scale.setScalar(h*(.5+o)),l.material.opacity=.5*Math.sin(Math.min(1,s*5)*Math.PI/2)*(1-s)},clear(){for(let{sprite:s}of a)s.removeFromParent(),s.material.dispose()}})}function Yi(r,e,t){if(Me.matches)return;let n=It(Kn,e,1,0),i=It(Kn,16777215,1,0);for(let a of[n,i])$e.add(a);St({duration:t,render(a){let s=1-(1-Math.min(1,a*3.2))**3,o=(1-a)**1.4;n.scale.set(1.1-.5*a,5.6*s,1),i.scale.set(.34-.2*a,5.2*s,1),n.position.copy(r).add(le(0,2.5*s,0)),i.position.copy(n.position),n.material.opacity=.62*o,i.material.opacity=.8*o},clear(){for(let a of[n,i])a.removeFromParent(),a.material.dispose()}})}var Rg=new Pt(1,1);function Yg(r,e,t){let n=new He(Rg,new bt({map:zg,transparent:!0,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-2})),i=new He(Rg,new bt({map:Kn,color:e,transparent:!0,depthWrite:!1,opacity:0,blending:cn,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3}));for(let a of[n,i])a.rotation.x=-Math.PI/2,a.rotation.z=Math.random()*6.28,a.position.set(r.x,Qt.heightAt(r.x,r.z)+.03,r.z),$e.add(a);n.scale.setScalar(t*1.5),i.scale.setScalar(t*1.1),St({duration:7,render(a){n.material.opacity=.62*Math.min(1,a*40)*(1-qe((a-.6)/.4)),i.material.opacity=.5*(1-Rt(a/.3))**2},clear(){for(let a of[n,i])a.removeFromParent(),a.material.dispose()}})}var Cg=(()=>{let r=document.createElement("canvas");r.width=r.height=256;let e=r.getContext("2d");e.translate(128,128),e.shadowColor="#fff",e.shadowBlur=16,e.fillStyle="#fff",e.beginPath(),e.arc(0,44,104,Math.PI*1.16,Math.PI*1.84),e.arc(0,70,118,Math.PI*1.79,Math.PI*1.21,!0),e.closePath(),e.fill();let t=new Rn(r);return t.colorSpace=Qe,t})(),Pg=(()=>{let r=document.createElement("canvas");r.width=r.height=256;let e=r.getContext("2d");e.shadowColor="#fff",e.shadowBlur=14,e.strokeStyle="#fff",e.lineWidth=9,e.beginPath(),e.arc(128,128,96,0,Math.PI*2),e.stroke();let t=new Rn(r);return t.colorSpace=Qe,t})();function ji(r,e,t,n,i=.26,a=.8){if(Me.matches)return;let s=It(Cg,e,t,1),o=It(Cg,16777215,t*.84,1);for(let l of[s,o])l.position.copy(r),l.renderOrder=7,$e.add(l);St({duration:i,render(l){let c=1-(1-l)**3;s.scale.setScalar(t*(.55+.62*c)),o.scale.setScalar(t*.84*(.55+.55*c)),s.material.rotation=o.material.rotation=n+a*(c-.5),s.material.opacity=(1-l)**1.5,o.material.opacity=(1-l)**3},clear(){for(let l of[s,o])l.removeFromParent(),l.material.dispose()}})}function ms(r,e,t,n=.34){if(Me.matches)return;let i=It(Pg,e,t,1),a=It(Pg,16777215,t,1);for(let s of[i,a])s.position.copy(r),s.renderOrder=7,$e.add(s);St({duration:n,render(s){let o=1-(1-s)**3;i.scale.setScalar(t*(.2+.8*o)),a.scale.setScalar(t*(.14+.7*o)),i.material.opacity=(1-s)**1.4,a.material.opacity=.8*(1-s)**3},clear(){for(let s of[i,a])s.removeFromParent(),s.material.dispose()}})}function Jg(r,e,t,n=.9){if(Me.matches)return;let i=Yt(22),a=Array.from({length:i},(u,d)=>{let p=d*2.4,f=(Math.random()-.3)*n;return le(Math.cos(p)*n,f,Math.sin(p)*n)}),s=new nt(new Float32Array(i*3),3),o=new Ne().setAttribute("position",s),l=No.clone();l.color.set(e),l.size=.085;let c=new vn(o,l);c.frustumCulled=!1;let h=It(Kn,e,.3,0);$e.add(c,h),St({duration:t,render(u){a.forEach((d,p)=>{let f=1-((u*1.6+p/i)%1)**.7;s.setXYZ(p,r.x+d.x*f,r.y+d.y*f,r.z+d.z*f)}),s.needsUpdate=!0,l.opacity=Math.min(1,u*6)*(1-u**4),h.position.copy(r),h.scale.setScalar(.25+.75*u),h.material.opacity=.85*u*(1-u**6)},clear(){c.removeFromParent(),h.removeFromParent(),o.dispose(),l.dispose(),h.material.dispose()}})}var Cx=new ut({color:9279654,roughness:.86,metalness:.12,flatShading:!0});function pp(r,e,t,n,{arc:i=.5,bend:a=0,wobble:s=0,size:o=.5,delay:l=0,rock:c=!1,tail:h=18}={}){if(Me.matches)return;let u=It(Kn,t,o,0),d=It(dp,16777215,o*.75,0),p=le(e.z-r.z,0,-(e.x-r.x)).normalize(),f=new nt(new Float32Array(h*3),3),v=new Ne().setAttribute("position",f),m=No.clone();m.color.set(t),m.size=o*.36,m.opacity=0;let g=new vn(v,m);g.frustumCulled=!1;let b=c?new He(Gg,Cx):null;b&&(b.scale.setScalar(o*3.2),b.castShadow=!1),u.renderOrder=d.renderOrder=7,$e.add(u,d,g),b&&$e.add(b);let x=Ie+l,y=le(),w=!1;St({start:x,duration:n,render(M){if(Ie<x)return;let S=M*M*(1.6-.6*M),P=Math.sin(S*Math.PI);if(y.copy(r).lerp(e,S),y.y+=P*i,y.addScaledVector(p,P*a+Math.sin(S*Math.PI*3)*s*(1-S)),!w){w=!0;for(let I=0;I<h;I++)f.setXYZ(I,y.x,y.y,y.z)}f.array.copyWithin(3,0,(h-1)*3),f.setXYZ(0,y.x,y.y,y.z),f.needsUpdate=!0,u.position.copy(y),d.position.copy(y),d.material.rotation+=.35,u.scale.setScalar(o*(1+.25*P)),d.scale.setScalar(o*.75*(.8+.4*P)),u.material.opacity=.95,d.material.opacity=c?.35:.9,m.opacity=.85,b&&(b.position.copy(y),b.rotation.set(M*9,M*7,M*5))},clear(){for(let M of[u,d,g,b])M?.removeFromParent();v.dispose(),m.dispose(),u.material.dispose(),d.material.dispose()}})}function Px(r,e,t,n,i){if(Me.matches)return;let a=Yt(70),s=Array.from({length:a},()=>({phase:Math.random(),side:(Math.random()-.5)*2,lift:(Math.random()-.5)*2})),o=le(e.z-r.z,0,-(e.x-r.x)).normalize(),l=new nt(new Float32Array(a*3),3),c=new Ne().setAttribute("position",l),h=No.clone();h.color.set(t),h.size=.22;let u=new vn(c,h);u.frustumCulled=!1,$e.add(u),Wt(r,e,n,.12,.12,i+.25,.12),Wt(r,e,t,.05,.08,i+.2,-.14),Wt(r,e,16777215,.08,.035,i+.15),di(r,t,1.1,i+.2),St({duration:i+.25,render(d){let p=Math.min(1,d*(i+.25)/i);s.forEach((f,v)=>{let m=(d*2.4+f.phase)%1*p,g=.06+.34*m;l.setXYZ(v,r.x+(e.x-r.x)*m+o.x*f.side*g,r.y+(e.y-r.y)*m+f.lift*g*.7,r.z+(e.z-r.z)*m+o.z*f.side*g)}),l.needsUpdate=!0,h.opacity=Math.min(1,d*8)*(1-qe((d-.8)/.2))},clear(){u.removeFromParent(),c.dispose(),h.dispose()}})}var Zg=new fr(.15,1,5);Zg.translate(0,.5,0);var Ig={grove:[5061154,3103260],bastion:[8359065,1845814],ember:[3809304,12072972],tide:[10476786,2060179],lumen:[15983536,11041300],veil:[3811932,4860576]};function Qg(r,e,t=1.15){if(Me.matches)return;let[n,i]=Ig[e]??Ig.bastion,a=new ut({color:n,emissive:i,emissiveIntensity:.9,roughness:.7,flatShading:!0}),s=Qt.heightAt(r.x,r.z),o=Array.from({length:6},(l,c)=>{let h=c*1.05+Math.random()*.5,u=c?.22+Math.random()*.36:0,d=new He(Zg,a);return d.position.set(r.x+Math.cos(h)*u,s-.02,r.z+Math.sin(h)*u),d.rotation.set(Math.sin(h)*u*.9,h,-Math.cos(h)*u*.9),d.castShadow=!1,$e.add(d),{object:d,tall:c?.55+Math.random()*.5:1.25,wait:c*.035}});St({duration:t,render(l){let c=l*t;for(let{object:h,tall:u,wait:d}of o){let p=Rt((c-d)/.11),f=1+.22*Math.sin(p*Math.PI),v=qe((l-.62)/.38);h.scale.set(1+.3*(1-p),Math.max(.001,u*p*f*(1-v)),1+.3*(1-p))}},clear(){for(let{object:l}of o)l.removeFromParent();a.dispose()}})}function Ix(r,e,t,n,i){if(Me.matches)return;let a=5,s=0;St({duration:n,render(o){for(;s<a&&o>=s/a;){let l=r.clone().lerp(e,(s+.5)/a);l.y=Qt.heightAt(l.x,l.z)+.04,Fe(l,t,.5+.08*s,.4),i==="grove"?Xn(l.clone().add(le(0,.2,0)),.35):s%2===0&&qn(l),s+=1}},clear(){}})}var Lx=new Set(["cast","volley","breath","erupt"]),Dx={jab:.9,dash:.86,ram:.78,sweep:.94,roll:.74,dive:.76,slam:.84,blink:.86,pounce:.8,core:.88},Lg=(r,e="")=>{let t=2166136261;for(let n of r+e)t=Math.imul(t^n.charCodeAt(0),16777619);return(t>>>0)/4294967296},ap=new Map;function Ki(r){if(ap.has(r))return ap.get(r);let e=wn[r],t=Ut[r]??{},n=Lg(r),i=Lg(r,"*"),a=!!(Gt[r]?.motion&&!Gt[r].auto),s=t.pace??1,o=t.profile??"core";!a&&!Pc[r]&&(e.archetype==="rooted"?o="erupt":e.archetype==="serpent"&&n<.56?o="breath":e.archetype==="floater"&&o!=="dive"?o=i<.45?"volley":"cast":o==="ram"&&e.archetype==="quad"&&n<.42?o="pounce":o==="ram"&&e.archetype==="biped"&&n<.5?o="slam":e.faction==="veil"&&(o==="dash"||o==="jab")&&(o="blink"));let l=new me(Jt(r)).offsetHSL((n-.5)*.07,0,(i-.5)*.08),c={kind:o,staged:a,ranged:Lx.has(o),side:n<.5?-1:1,roll:(i-.5)*2.2,combo:!a&&(o==="jab"||o==="dash")&&s>=1.28,heavy:o==="ram"||o==="slam"||o==="roll",gap:Dx[o]??.88,grade:{common:1,rare:1.1,epic:1.25,legendary:1.42}[e.rarity]??1,hue:l.getHex(),echo:l.clone().lerp(n0,.55).getHex()};return ap.set(r,c),c}var $g=(r,e)=>kn(r)?Ki(r).ranged?1.7:e?1.5:1.14:.73,Ux=r=>kn(r)&&Ki(r).ranged?.74:.59;function wp(r){let e=[0,1].filter(s=>r.damage[1-s]>0);if(e.length===2){let s=l=>Ut[r.ids[l]]?.pace??1;(r.fallen[0]!==r.fallen[1]?r.fallen[0]?0:1:s(1)>s(0)?1:0)===1&&e.reverse()}let t=[],n=.46,i=n;for(let s of e){let o=$g(r.ids[s],!0);t[s]=n,i=n+o,n+=Ux(r.ids[s])*o+.5}let a=r.fallen[0]!==r.fallen[1]&&r.ids.every(kn)?1.25:0;return{order:e,starts:t,length:i+.15+a}}function Nx(r,e,t,n){let i=Pe(e),a=(1.25+n*.7)*t.grade,s=i.clone().lerp(Pe(r),t.ranged?.08:.22);switch(t.kind){case"jab":Nn(s,t.echo,Yt(12),1.5*t.grade,.26,.15),ji(s,t.hue,a*.8,t.roll+1.57,.2,.3);break;case"dash":case"blink":ji(s,t.hue,a,t.roll+.8,.24),ji(s,t.echo,a*.92,t.roll-.8,.3,-.8);break;case"pounce":for(let o of[-.16,0,.16])ji(s.clone().add(le(0,o,0)),o?t.hue:t.echo,a*.9,t.roll+.5,.24,.5);break;case"sweep":ji(s,t.hue,a*1.35,t.roll*.25,.32,1.5*t.side),ms(s,t.echo,a*.9,.3);break;case"ram":case"roll":ms(s,t.hue,a*1.25,.34),ms(s,16777215,a*.8,.24),Mn(e.home.clone().add(le(0,.12,0)),14208960,14,.7,{spread:.7,rise:.7,gravity:2.2,size:.12});break;case"slam":case"dive":Fe(e.home,t.hue,1.5*t.grade,.5),Fe(e.home,16777215,2.1*t.grade,.42),ms(s,t.echo,a,.3),qn(e.home);break;case"erupt":Qg(e.home,wn[r.id].faction),Yi(e.home,t.hue,.5);break;case"cast":case"volley":case"breath":ms(s,t.hue,a*1.1,.36),Nn(s,t.echo,Yt(14),1.6*t.grade,.32,.4);break;default:ji(s,t.hue,a,t.roll,.26)}t.grade>1.2&&(ji(s,16777215,a*1.5,t.roll+2.2,.36,-1.1),Nn(s,t.hue,Yt(16),2.2,.4,.3))}function kx(r,e,t,n){let i=wn[r.id].faction,a=Pe(r).add(le(0,.18,0)).lerp(Pe(e),.12),s=Pe(e);if(Ji(a,t.hue,.8*t.grade,.25),t.kind==="breath")return Px(a,s,t.hue,t.echo,n);if(t.kind==="erupt")return Fe(r.home,t.hue,1.3,.5),Ix(r.home,e.home,t.hue,n,i);let o={ember:{arc:.42},tide:{arc:.95},grove:{arc:.3,bend:.55*t.side},bastion:{arc:.7,rock:!0},lumen:{arc:.04},veil:{arc:.2,wobble:.42}}[i]??{};if(t.kind==="volley"){for(let[l,c]of[-1,1,0].entries())pp(a,s,l===2?t.hue:t.echo,n-l*.07-(2-l)*.02,{...o,bend:(o.bend??0)+c*.6,size:.34,delay:l*.07,tail:12});return}pp(a,s,t.hue,n,{...o,size:.5*t.grade}),i==="lumen"&&Wt(a,s,t.echo,.04,.03,n+.1)}function Sp(r,e,t,n,i){switch(r){case"ember":Mn(e,16757575,18+Math.round(n*16),1.5,{spread:.5,rise:1.1,gravity:-.9,size:.085}),Mn(e,16734751,10,1,{spread:.9,rise:1.6,gravity:2.4,size:.12});break;case"tide":Mn(e,12578815,22+Math.round(n*14),.8,{spread:1.1,rise:2.3,gravity:7.5,size:.09}),Fe(t,13169919,1.5+n*.6,.7),Io(e,9428223,3,.6,.5);break;case"grove":Xn(e,.8+n*.5),Mn(e,14284186,10,1.2,{spread:.6,rise:.9,gravity:.6,size:.07});break;case"bastion":qn(t),Io(e.clone().setY(t.y+.25),10335432,4,.75,.9);break;case"lumen":Nn(e,16773826,9,2+n,.42,.5),Yi(t,i,.45);break;case"veil":Io(e,8015830,6,1,.85),Mn(e,14137599,12,1.1,{spread:.7,rise:.5,gravity:-.4,size:.075});break}}function Ox(r,e,t,n,i=.3){let a=Jt(r.id),s=Rt((t+(n?2:0))/5),o=Pe(e).lerp(Pe(r),i);di(o,a,1+s*1.1,.2+s*.08),Ji(o,a,1+s*.5,.3),Nn(o,a,10+Math.round(s*10),1.1+s*.9,.3),Zt(o,a,14+Math.round(s*14),1.06,.61),Fe(e.home,a,.84+s*.6,.55),s>.5&&Fe(e.home,16777215,1.3+s*.5,.38),Sp(wn[r.id].faction,o,e.home,s,a),Yg(e.home,a,.7+s*.5)}function Tp(r,e,t=!1){let n=at.querySelector('[data-pawn="'+e+"-"+r.ids[e]+'"]');if(!n)return;let i=n.querySelector("[data-hp]");i&&(i.textContent=i.dataset.hp);let a=n.querySelector(".damage-flag");a&&(a.hidden=!1),n.classList.toggle("unit-hit",r.damage[e]>0),n.classList.toggle("unit-lost",r.fallen[e]&&!t)}function Lt(r,e,t,n){!t||r.events.has(e)||(r.events.add(e),n())}function Cc(r,e,t=0,n=null,i=null){r.motion={type:e,start:Ie+t,events:new Set,target:n,hit:i}}function Pe(r){return r.current.clone().add(le(0,.67,0))}function Fx(r,e,t){let n=r.side===0?1:-1,i=r.home.clone().add(le(-.53,0,n*.94));i.y=Qt.heightAt(i.x,i.z)+.025;let a=qe((t-.16)/.65),s=i.clone().lerp(r.home,a);if(s.x+=Math.sin(a*Math.PI)*.23,s.z+=(1-a)*.14,s.y=Qt.heightAt(s.x,s.z)+.023,r.card.group.position.copy(i),r.card.group.rotation.y=dn*.72+.18,r.card.group.scale.setScalar(1.1-.25*a),r.card.glowFace.material.opacity=.24+.48*Math.sin(Math.PI*t),r.card.front.material.color.setScalar(1-a*.4),r.card.group.visible=t<.935,t>.16){let o=.35+.65*qe((t-.16)/.55),c=Me.matches?0:Math.max(0,Math.sin(a*Math.PI*4))*.105;Rr(r,s,"enter",Rt((t-.16)/.76),o,.72+n*.2,c+(1-o)*.24)}Lt(e,"portal",t>.11,()=>{Ji(i.clone().add(le(0,.84,.18)),Jt(r.id),1.25,.47),kt("portal",r.id)}),Lt(e,"steps",t>.52,()=>kt("land",r.id)),Lt(e,"land",t>.79,()=>{Fe(r.home,Jt(r.id),.95,.58),Zt(r.home,Jt(r.id),19,.89,.64),kt("land",r.id),i0(r)})}function e0(r,e){return(r===2?-.43:.56)+(e?-.19:.06)}function t0(r){let e=e0(r.lane,r.side),t=le(Math.sin(e),0,Math.cos(e)),n=le(t.z,0,-t.x),i=r.home.clone().addScaledVector(t,-.97).addScaledVector(n,r.side?.46:-.36);return i.y=Qt.heightAt(i.x,i.z)+.037,{angle:e,forward:t,across:n,origin:i,profile:Gt[r.id]}}function Bx(r,e,t){let{angle:n,forward:i,across:a,origin:s,profile:o}=e.entrance,{card:l,rig:c,home:h}=r,u=r.id==="skifer",d=r.id==="mossum",p=r.id==="tuffel"||u||o.motion==="stomp",f=o.motion;if(Me.matches){l.group.visible=!1,Rr(r,h,"idle",0);return}let v=qe(t/(u?.33:.3)),m=qe((t-o.crossing)/(u?.58:.54)),g=qe((t-.76)/.22),b=qe((t-.16)/.27)*(1-qe((t-.71)/.27));l.group.position.copy(h).lerp(s,v),l.group.rotation.set(-1.43*(1-v)+Math.sin(t*(d?13:19))*.025*(1-v),n+(d?-.35:.24)*g,(d?.085:-.04)*Math.sin(v*Math.PI)-.17*g),l.group.scale.setScalar(.85+.26*v-.91*g),l.group.visible=t<.975,l.base.visible=!1,l.gate.opening.value=b,l.gate.flow.value=Ie-e.start,l.glowFace.material.opacity=.08+b*.3;let x=s.clone().add(le(0,.92,0)).addScaledVector(i,.14),y=Jt(r.id);if(t>=o.crossing){let w=s.clone().addScaledVector(i,-o.reach).lerp(h,m),M=Math.sin(m*Math.PI);w.addScaledVector(a,M*o.sway),f==="swim"&&w.addScaledVector(a,Math.sin(m*Math.PI*2)*M*.31),f==="veil"&&w.addScaledVector(a,-Math.sin(m*Math.PI*2)*M*.32),w.y=Qt.heightAt(w.x,w.z)+.023;let S=s.clone().addScaledVector(i,.105-2*qe((t-.59)/.22));c.threshold.setFromNormalAndCoplanarPoint(i,S);let P=qe((t-.7)/.27),I=Ap(r),F=n+Math.atan2(Math.sin(I-n),Math.cos(I-n))*P,H=Math.max(0,Math.sin(m*Math.PI*(o.beats??(p?2:3))))*o.stride,G=f?M*o.bank:0,W=f==="roll"?M*.65:f==="glide"?-M*.29:M*.11*+!!f;Rr(r,w,"enter",Rt((t-o.crossing)/.63),1,F,H+M*(o.trail??0),W,G)}Lt(e,"inscription",t>.11,()=>{Fe(h,y,.76,.55),kt(u||d||f?"entrance-charge":"charge",r.id)}),Lt(e,"split",t>.32,()=>{Ji(x,y,u?.86:.98,.44),f?Rx(r,x,a,i):d?Xn(x,1.12):Zt(x,y,p?23:36,.91,.72),kt(u||d||f?"entrance-open":"portal",r.id)}),Lt(e,"first-foot",t>(u?.66:.6),()=>{let w=r.current.clone().addScaledVector(i,.46);w.y=Qt.heightAt(w.x,w.z)+.028,Fe(w,y,p?.9:.63,.48),u||f==="stomp"?qn(w):d||f==="root"||f==="glide"?Xn(w,.68,f==="glide"):Zt(w,y,p?11:17,.73,.59),(f==="hop"||f==="swim")&&Fe(w,o.echo,.59,.55),kt(u||d||f?"entrance-step":"land",r.id)}),Lt(e,"settled",t>.84,()=>{Fe(h,y,p?1.15:.88,.58),d||f==="root"?Xn(h.clone().add(le(0,.35,0)),1.02):p?qn(h):Zt(h,o.accent??y,25,f==="unfurl"||f==="veil"?.74:1.15,.7),kt(u||d||f?"entrance-settle":"land",r.id),i0(r)}),t>=1&&(c.threshold.constant=1e3)}function Ap(r){if(r.row===0){let t=Uo(1-r.side,r.lane);if(t){let n=_p()?.hit.lane===r.lane;if(!n&&r.side===0&&r.id!=="mossum")return r.lane===2?-.91:1.04;if(n||r.side===0)return Math.atan2(t.home.x-r.home.x,t.home.z-r.home.z)}}let e=r.lane===0?.5:r.lane===2?-.51:.36;return r.side===0?e:-e}var n0=new me(16777215);function zx(r,e){if(r.skin||(r.skin=[],r.root.traverse(t=>{for(let n of[].concat(t.material??[]))n.emissive&&!r.skin.some(i=>i.material===n)&&r.skin.push({material:n,color:n.emissive.clone(),strength:n.emissiveIntensity})})),!(!e&&!r.glaring)){r.glaring=e>0;for(let{material:t,color:n,strength:i}of r.skin)t.emissive.copy(n).lerp(n0,e),t.emissiveIntensity=i+e*1.5}}function Rr(r,e,t,n,i=1,a=Ap(r),s=0,o=0,l=0){let c=r.rig;if(!c)return;c.root.visible=!0,c.root.position.copy(e).add(le(0,s,0));let[h,u,d]=r.stretch??[1,1,1],p=0;if(t==="idle"&&!Me.matches){let w=Ie*2.3+r.home.x*3.1+r.side*1.7,M=Math.sin(w),S=Math.sin(w*.41);u*=1+.014*M,h*=1-.007*M,d*=1-.007*M,l+=S*.018,r.row===0&&Uo(1-r.side,r.lane)&&(o+=.045+.012*M)}if(r.hit&&!Me.matches){let w=(Ie-r.hit.start)/.5;if(w>=0&&w<1){let M=r.hit.soft?.4:1,S=Math.exp(-6*w)*Math.cos(17*w)*M;if(d*=1-.2*S,u*=1+.11*S,h*=1+.07*S,p=(1-Rt(w/.17))*M,r.hit.from){let P=e.clone().sub(r.hit.from).setY(0).normalize();c.root.position.addScaledVector(P,(r.hit.soft?.07:.18+.34*(r.hit.power??0))*Math.exp(-5.5*w)*Math.sin(Math.min(1,w*9)*Math.PI/2))}if(nn()<Lo){let P=nn();c.root.position.x+=Math.sin(P*211)*.022,c.root.position.z+=Math.cos(P*173)*.018}}}zx(c,p);let f=tn<900&&tn/ui<.85?1+Xi("stature",.5)*(1-Un):1;c.root.scale.set(h,u,d).multiplyScalar(c.scale*.82*i*f);let v=r.heading??a,m=Math.atan2(Math.sin(a-v),Math.cos(a-v));r.heading=v+m*(Me.matches?1:.22),c.root.rotation.set(o,r.heading+(r.spin??0),l,"YXZ"),r.current.copy(e).add(le(0,s,0));let g=t==="attack"&&r.hit&&!Me.matches?Math.sin(Rt((Ie-r.hit.start)/.27)*Math.PI):0,b=0,x=0;if(t==="idle"&&!Me.matches){let w=Uo(1-r.side,r.lane)??Es()?.find(S=>S.side!==r.side);if(w&&w!==r){let S=Math.atan2(w.current.x-e.x,w.current.z-e.z);b=yt.clamp(Math.atan2(Math.sin(S-r.heading),Math.cos(S-r.heading)),-.55,.55)}let M=Math.sin(Ie*.37+r.home.x*5.3+r.side*2.1);x=M>.93?(M-.93)*2.4:0}r.look=(r.look??0)+(b-(r.look??0))*.08;let y=Ki(r.id);c.pose({t:Me.matches?0:Ie-Uc,action:t,progress:n,recoil:g,charged:r.unit.awake,facing:r.side?-1:1,look:r.look,tilt:x,style:y.kind+(y.combo?"+":""),hand:y.side,power:r.hit?.power??.4}),r.contact.position.copy(e).add(le(0,.016,0)),r.contact.scale.setScalar(i),r.contact.material.opacity=.75*(1-Math.min(.6,s*1.58)),r.contact.visible=!0}function Gx(r,e){let{motion:t,accent:n,echo:i}=Gt[r.id],a=Pe(r),s=Pe(e),o=(l,c,h,u,d,p=0,f=n)=>Wt(l,c,f,h,u,d,p);switch(t){case"hop":o(a,s,.23,.041,.44,.17),o(a,s,.46,.026,.55,-.24,i),Zt(a,i,26,.76,.47);break;case"swim":o(a,s,-.64,.073,.58,-.34),o(a,s,-.27,.028,.65,.36,i);break;case"unfurl":o(a,s,1.03,.064,.66,.54),Zt(s,i,29,.92,.72);break;case"roll":o(a,s,-.48,.093,.65),Fe(r.current,i,1.27,.6),Fe(e.current,n,1.49,.72);break;case"glide":o(a,s,1.15,.048,.58,-.32),o(a,s,.78,.027,.69,.32,i),Xn(s,.79,!0);break;case"root":o(r.current.clone(),s,-.33,.047,.69,.51),o(r.current.clone(),s,-.22,.037,.77,-.49,i),Xn(s,1.09);break;case"veil":o(a,s,.62,.05,.6,-.72),o(a,s,.12,.038,.66,.72,i),Ji(a,i,.65,.3);break;case"stomp":o(a,s,.58,.087,.59),Fe(r.current,i,1.84,.77),qn(r.current),Zt(a,n,43,1.42,.71),Ti(.55);break}kt("strike-accent",r.id)}var sp={core:{pull:.17},jab:{pull:.09},dash:{pull:.14,side:.36},ram:{pull:.3,pitch:.34},sweep:{pull:.15,side:-.3,spin:!0},roll:{pull:.2,tumble:!0},dive:{pull:.12,lift:2.3,pitch:.7},blink:{pull:.1},pounce:{pull:.24,lift:1.5,pitch:.52},slam:{pull:.22,lift:2.7,pitch:.38}},Pc={kazrith(r,e,t){Yi(e.home,16742954,1),Nn(Pe(e),16757575,Yt(30),2.6,.6,.6),Yg(e.home,t,1.6),Mn(Pe(e),16765562,Yt(40),1.2,{rise:1.7,spread:.8})},cindervale(r,e,t){Xn(Pe(e),1.8,!0),Mn(Pe(e),16769162,Yt(34),1.4,{rise:1.2,gravity:1.4,spread:.9}),Fe(e.home,10216314,2,.7),Rs(Pe(r),Pe(e),16769162)},aegisaur(r,e,t){Mp(e.home,r.side),qn(e.home),Fe(e.home,t,2.2,.7),Fe(e.home,16777215,1.5,.5),Ti(.4)},prismane(r,e){let t=Pe(e);for(let[n,i]of[16739179,16765286,8054146,7329535,12165375].entries())Rs(t.clone().add(le((n-2)*.5,2.4,-.3)),t,i);Ji(t,16777215,2.2,.5),Nn(t,16774084,Yt(28),2.4,.5,.2)},lunessa(r,e){let t=Pe(e);Io(t,12165375,Yt(26),1.2,1.5),di(t,15129855,2,.55),Fe(e.home,7032790,2.2,.8),Yi(e.home,12165375,.9)},bulo(r,e){for(let t of[1.4,2.1,2.9])Fe(e.home,7329535,t,.5+t*.12);Mn(Pe(e),13234687,Yt(44),1.1,{rise:2.2,gravity:5,spread:1,size:.08}),di(Pe(e),10479359,1.9,.45)}};function i0(r){let e=wn[r.id].rarity,t=Jt(r.id);e==="legendary"?(Me.matches||(at.dataset.awakening="",Er=nn()+1.1),Dc(.3,.35),Ti(.5,.6),Yi(r.home,t,1.2),di(Pe(r),t,2.3,.5),Nn(Pe(r),t,Yt(24),2.2,.55),Fe(r.home,16777215,2.2,.55),Sp(wn[r.id].faction,Pe(r),r.home,1,t)):e==="epic"?(Ti(.25,.3),Yi(r.home,t,.9),Fe(r.home,t,1.7,.6),Nn(Pe(r),t,Yt(12),1.5,.45)):e==="rare"&&Fe(r.home,t,1.35,.55)}function Vx(r,e,t){let n=e.target,i=r.id,a=Ki(i),s=Jt(i),o=a.ranged&&!!r.rig,l=o?.74:.59,c=Math.max(.01,r.home.distanceTo(n.home)),h=Math.max(0,(r.rig?.nose??.5)-.5)*.8+Math.max(0,(n.rig?.nose??.5)-.5)*.5,u=o?.07:e.close?1-(a.gap*(a.staged?1.12:1)+(Ut[i]?.scale??1)*.12+h)/c:i==="ombi"?.4:i==="tuffel"?.11:(Ut[i]?.reach??.24)*.81,d=sp[a.kind]??sp[Ut[i]?.profile]??sp.core,p=o?.4:a.heavy?.36:.46,f=qe(t/.3),v=Rt((t-p)/(l-.59+.59-p)),m=v*v*(3-2*v)*v;if(a.combo&&e.close){let z=qe((t-.33)/.09),Y=qe((t-.43)/.06),X=qe((t-.5)/.09);m=z*.95-Y*.15+X*.2}let g=Math.sin(Rt((t-l)/.09)*Math.PI),b=qe((t-l-.09)/.3),x=(m*(1+.06*g)-d.pull*f*(1-m))*(1-b),y=Me.matches?0:u*x,w=Math.sin(v*Math.PI);r.stretch=Me.matches?null:[1+.07*f*(1-v)-.09*w+.05*g,1-.12*f*(1-v)-.07*w+.07*g,1+.05*f*(1-v)+.24*w-.15*g];let M=r.home.clone().lerp(n.home,y),S=Math.atan2(n.home.x-r.home.x,n.home.z-r.home.z);if(i==="ombi"&&!Me.matches&&(M.x+=Math.cos(S)*x*.27,M.z-=Math.sin(S)*x*.27),d.side&&!Me.matches){let z=Math.sin(Rt((t-.4)/.22)*Math.PI)*d.side*(a.staged?r.side?-1:1:a.side);M.x+=Math.cos(S)*z,M.z-=Math.sin(S)*z}let P=1,I=S;if(a.kind==="blink"&&e.close&&!Me.matches){let z=qe((t-.28)/.1)*(1-qe((t-.46)/.07)),Y=qe((t-.7)/.08)*(1-qe((t-.84)/.09));P=Math.max(.001,1-Math.max(z,Y)),t>.4&&t<.8?(M.copy(r.home).lerp(n.home,u),M.x+=Math.cos(S)*.42*a.side,M.z-=Math.sin(S)*.42*a.side,I=Math.atan2(n.home.x-M.x,n.home.z-M.z)):M.copy(r.home)}M.y=Qt.heightAt(M.x,M.z)+.023;let F=Ap(r),H=qe(t/.3)*(1-qe((t-l-.08)/.33)),G=Math.atan2(Math.sin(I-F),Math.cos(I-F)),W=F+G*H;if(r.rig){let z=o?t<.5?t*1.18:.59+(t-.5)*.82:t,Y=o?.22*qe(t/.42)*(1-qe((t-.5)/.12)):0,X=Me.matches?0:Y+(o?0:Math.sin(Rt((t-.43)/.24)*Math.PI)*Math.max(Ut[i].leap,d.lift?.16:0)*(d.lift??1)),te=qe(v);r.spin=Me.matches||!d.spin||o?0:Math.PI*2*te*(a.staged?r.side?-1:1:a.side);let ne=Me.matches?0:o?-.16*qe(t/.4)*(1-qe((t-.47)/.06))+.2*Math.sin(Rt((t-.47)/.2)*Math.PI):(d.pitch??0)*w-.1*f*(1-v)+(d.tumble?Math.PI*2*te:0);Rr(r,M,"attack",z,P,W,X,ne)}else r.card.group.position.copy(M),r.card.group.rotation.x=.03+x*.46*(r.side?1:-1);Lt(e,"swing",t>=.24,()=>{r.rig&&kt("swing",i),i!=="tuffel"&&i!=="skifer"&&!e.close&&Rs(Pe(r),Pe(n),s),o&&Jg(Pe(r).add(le(0,.2,0)),a.hue,(.5-.24)*e.seconds)}),Lt(e,"loose",o&&t>=.5,()=>{kx(r,n,a,(l-.5)*e.seconds),kt("strike-accent",i)}),Lt(e,"vanish",a.kind==="blink"&&e.close&&t>=.3,()=>{Io(Pe(r),a.hue,5,.6,.6),di(Pe(r),a.echo,.9,.25)}),Lt(e,"appear",a.kind==="blink"&&e.close&&t>=.46,()=>{di(Pe(r),a.hue,1.1,.25),Mn(Pe(r),a.echo,14,.6,{spread:.5,rise:.6,gravity:-.4,size:.08})}),Lt(e,"touch",a.combo&&e.close&&t>=.41,()=>{n.hit={start:Ie,fallen:!1,from:r.home.clone(),soft:!0},ji(Pe(n).lerp(Pe(r),.25),a.echo,.9*a.grade,a.roll-1.2,.18,.5),Mg(.03),kt("swing",i)}),Lt(e,"slam",t>=.56&&i==="tuffel",()=>{Fe(M,s,1.77,.63),Fe(M,12642047,2.12,.7),Zt(M,s,31,1.52,.72),qn(M),Ti(.55),kt("slam",i)}),Lt(e,"shale",t>=.53&&i==="skifer",()=>{Fe(M,s,1.22,.45),qn(M),kt("slam",i)}),Lt(e,"branches",t>=.42&&i==="mossum",()=>{let z=M.clone().lerp(n.current,.45).add(le(0,.64,0));Xn(z,1.04)}),Lt(e,"signature",t>=.49&&a.staged,()=>Gx(r,n)),Lt(e,"grand",t>=.3&&!!Pc[i]&&r.rig,()=>{Me.matches||(at.dataset.awakening="",Er=nn()+1.15),Dc(.34,.4),Yi(r.home,s,.9),Fe(r.home,s,1.5,.6)}),Lt(e,"contact",t>=l,()=>{let z=e.hit.damage[n.side],Y=Rt((z+(e.hit.fallen[n.side]?2:0))/5),X=e.close&&n.motion?.type==="attack"&&n.motion.target===r&&!n.motion.events.has("contact"),te=e.hit.fallen[n.side]&&!X;n.hit={start:Ie,fallen:te,from:r.home.clone(),power:Rt(z/4)},e.hit.fallen[n.side]&&X&&(n.doomed={from:r.home.clone(),hit:e.hit}),Pc[i]&&r.rig&&(Pc[i](r,n,s),Ti(.45,.5)),e.finale&&(Me.matches||(at.dataset.awakening="",Er=nn()+1.3),Dc(.85,.16),Ti(.9,1),di(Pe(n),16777215,2.2,.45),Nn(Pe(n),s,Yt(26),2.4,.55),Fe(n.home,16777215,2.6,.6)),Mg(te?.13:z>=3?.09:.06),Ti(te?.8:.22+z*.13,te?.9:.25+z*.12),Ox(r,n,z,te,o?.08:.3),r.rig&&!Me.matches&&Nx(r,n,a,Y),window.Animyth.soundscape?.impactLayer?.(Rt((z+(te?2:0))/5)),d.lift>2.5&&(Ti(.35),qn(n.home)),r.rig&&kt(a.heavy||a.kind==="erupt"?"slam":"impact",i),n.rig&&te&&kt("fall",n.id),e.hit.fallen[n.side]&&!e.hit.fallen[r.side]&&(r.cheer=Ie+(1-l)*(e.seconds??1.5)+.12),Tp(e.hit,n.side,X)})}function Hx(r,e,t){let n=Jt(r.id);if(r.rig?Rr(r,r.home,"wake",t):r.card.glowFace.material.opacity=.1+Math.sin(Math.PI*t)*.52,Lt(e,"charge",t>.11,()=>{Fe(r.home,n,1.17,.73),r.rig&&kt("charge",r.id)}),Lt(e,"dim",t>.05,()=>{Me.matches||(at.dataset.awakening="",Er=nn()+1.25)}),!Me.matches&&t>.11&&t<.53){let i=qe((t-.11)/.42);r.stretch=[1+.05*i,1-.07*i,1+.05*i],Rr(r,r.home.clone().add(le(Math.sin(Ie*83)*.012*i,0,0)),"wake",t)}else if(!Me.matches&&t>=.53){let i=Math.exp(-7*(t-.53))*Math.cos(28*(t-.53));r.stretch=[1-.1*i,1+.22*i,1-.1*i],Rr(r,r.home,"wake",t)}Lt(e,"awake",t>.53,()=>{let i=Pe(r);Dc(.42,.22),Ti(.7,1),di(i,n,2.6,.5),Yi(r.home,n,1.1),Nn(i,n,22,2.2,.5),Sp(wn[r.id].faction,i,r.home,1,n),Fe(r.home,16777215,2.3,.5),Fe(r.home,n,1.65,.69),Ji(i,n,1.75,.65),Zt(i,n,37,1.36,.74),r.id==="tuffel"&&Mp(r.home,r.side),r.id==="mossum"&&Xn(Pe(r),1.42),r.rig&&kt("awake",r.id);for(let a of e.neighbours??[])Rs(Pe(r),Pe(a),n)})}function Wx(r){r.home.lerp(r.wanted,Me.matches?1:.22),r.current.copy(r.home),r.stretch=null,r.spin=0;let{card:e,contact:t,rig:n,motion:i,unit:a}=r;if(e.group.position.copy(r.home),e.group.scale.setScalar(n?1:.7),e.group.rotation.set(.025,r.side===0?.1:-.095,0),e.glowFace.material.opacity=a.awake?.22:.057,e.front.material.color.setScalar(1),e.group.visible=!n,n?.threshold&&!i?.entrance&&(n.threshold.constant=1e3),n&&i?.type==="enter")e.group.visible=Ie>=i.start,n.root.visible=!1,t.visible=!1;else if(n){let c=r.hit?Rt((Ie-r.hit.start)/.48):0,h=r.hit?.fallen?qe((Ie-r.hit.start)/.47):0,u=r.cheer&&!r.hit?.fallen&&!r.doomed&&!Me.matches?(Ie-r.cheer)/1:-1,d=u>0&&u<1&&!(c>0&&c<1),p=r.hit?.fallen?"fall":c>0&&c<1?"hit":d?"cheer":"idle",f=p==="fall"&&!Me.matches?qe((h-.45)/.55):0;if(f>0&&!r.hit.released){r.hit.released=!0;let v=Jt(r.id),m=Pe(r);di(m,v,1.5,.42),Mn(m,v,34,1.25,{spread:.55,rise:1.5,gravity:-.5}),Mn(m,16777215,12,.9,{spread:.3,rise:2.1,gravity:-.8,size:.07})}if(Rr(r,r.home,p,p==="fall"?h:d?u:c,1-f,void 0,f*.5+(d?Math.abs(Math.sin(u*Math.PI*2))*.34*(1-u*.45):0)),d&&!r.cheered){r.cheered=!0;let v=Ki(r.id).hue;Fe(r.home,v,1.4,.6),Mn(Pe(r),Ki(r.id).echo,26,1.1,{spread:.7,rise:1.8,gravity:2.2,size:.09}),Nn(Pe(r),v,Yt(10),1.4,.4,.6),kt("awake",r.id)}}else t.position.copy(r.home).add(le(0,.013,0)),t.scale.setScalar(.77),t.visible=!0;if(!i||Ie<i.start)return;let s=Ie-i.start,o=i.type==="enter"?i.entrance?i.entrance.profile.seconds:1.63:i.type==="attack"?n?i.seconds??(i.close?1.5:1.14):.73:n?1.28:.7,l=Me.matches?1:Rt(s/o);i.entrance?Bx(r,i,l):i.type==="enter"&&Fx(r,i,l),i.type==="attack"&&Vx(r,i,l),i.type==="wake"&&Hx(r,i,l),l>=1&&(r.motion=null,r.doomed&&(r.hit={start:Ie,fallen:!0,from:r.doomed.from,power:1},Tp(r.doomed.hit,r.side),r.rig&&kt("fall",r.id),r.doomed=null))}function jx(r,e){let t=null,n=null,i=[],a=[];if(pa(""),r.name==="reveal"){let o=Bg(r);for(let l of r.events.filter(c=>c.type==="play")){let c=Et.get(l.side+"-"+l.id);if(c)if(c.rig){let h=o.find(u=>u.event===l);Cc(c,"enter",Me.matches?0:h?.offset??l.side*.09),h&&(c.motion.entrance=t0(c),a.push({piece:c,entrance:c.motion.entrance,start:c.motion.start})),(!t||c.lane===As)&&(t=c)}else Fe(c.home,Jt(c.id),.68,.54),Zt(Pe(c),Jt(c.id),12,.59,.55)}t&&pa(Ar("stepsOut",{card:wn[a[0]?.piece.id??t.id].name}));for(let l of r.events.filter(c=>c.type==="ability")){let c=Et.get(l.side+"-"+l.id);if(c){if(l.id==="tuffel"){let h=c.motion?.entrance,u=h?c.motion.start-Ie+2.1:.89;St({duration:u,render(){},clear(){let d=h?c.home.clone().addScaledVector(h.across,1.04):c.home;Mp(d,c.side,.72),kt("guard",c.id)}})}if(l.id==="bulo"&&Fe(c.home,Jt(c.id),1.22,.72),l.id==="brontik"&&Fe(c.home,Jt(c.id),1.25,.78),l.id==="rillik"||l.id==="cindervale"){let h=Et.get(l.side+"-"+l.target);h&&St({duration:1.17,render(){},clear(){let u=Jt(c.id);Rs(Pe(c),Pe(h),u),Fe(h.home,u,1.16,.65)}})}}}}else if(r.name==="awaken"){for(let o of r.events.filter(l=>l.type==="wake")){let l=Et.get(o.side+"-"+o.id);l&&(Cc(l,"wake",.025),l.motion.neighbours=r.events.filter(c=>c.id===o.id&&c.side===o.side&&c.target).map(c=>Et.get(o.side+"-"+c.target)).filter(Boolean),l.rig&&(!t||l.lane===As)&&(t=l))}t&&pa(wn[t.id].name+" \xB7 "+op(t.id,"wake"))}else if(r.name==="clash"){let o=Ie;i=(Me.matches?[]:qg(r)).map(c=>{let h=wp(c),u={hit:c,plan:h,start:o,length:h.length,pieces:c.ids.map((d,p)=>Et.get(p+"-"+d)).filter(Boolean)};return o+=h.length,u});let l=i[0]?.hit??r.events.find(c=>c.ids.some(kn));l&&(n=l.lane,pa(l.ids.filter(kn).map(c=>op(c,"strike")).join(" \xB7 ")));for(let c of r.events){let h=c.ids.map((u,d)=>Et.get(d+"-"+u));for(let[u,d]of h.entries()){let p=h[1-u];if((Me.matches||!c.damage[1-u])&&Tp(c,1-u),!d||!p||!c.damage[1-u])continue;let f=i.find(m=>m.hit===c),v=Me.matches?0:(f?f.start-Ie+f.plan.starts[u]:0)+(d.rig&&d.id==="ombi"?.04:0);Cc(d,"attack",v,p,c),d.motion.close=!!f,d.motion.seconds=$g(d.id,!!f),d.doomed=null,d.cheer=null,d.cheered=!1,d.motion.finale=Og&&!!f&&f===i.at(-1)&&u===f.plan.order.at(-1)}}}else if(r.name==="score")for(let[o,l]of(e?.lanes??[]).entries()){let c=Jd[o];l.winner&&Fe(le(c,Qt.heightAt(c,0)+.04,0),dg[l.winner===1?0:1],1.28,.63)}a=a.sort((o,l)=>o.start-l.start);let s=n===null?0:(Tc(0,n,0).z+Tc(1,n,0).z)*.5;i.length&&!Me.matches?Xg(i[0].hit):a.length||delete at.dataset.shot,_n=t||n!==null?{lane:t?.lane??n,depth:t?t.home.z+(r.name==="reveal"?t.side?-.31:.31:0):s,phase:r.name,duels:i,arrivals:a,began:Ie,until:Ie+up(r)/1e3-.2}:null}function qx(r){if(np.has(r))return np.get(r);let e=document.createElement("canvas");e.width=200,e.height=300;let t=e.getContext("2d"),n=Lc[wn[r].faction].color,i=t.createLinearGradient(0,0,180,270);i.addColorStop(0,"#705a3c"),i.addColorStop(.24,"#171b21"),i.addColorStop(.74,"#131822"),i.addColorStop(1,"#695137"),t.fillStyle=i,t.fillRect(0,0,200,300);for(let[s,o,l]of[[4,7,"#705130"],[10,3,"#f1bc72"],[20,2,n]])t.lineWidth=o,t.strokeStyle=l,t.beginPath(),t.roundRect(s,s,200-s*2,300-s*2,9),t.stroke();t.save(),t.translate(100,150);for(let s of[0,Math.PI/4])t.save(),t.rotate(s),t.strokeStyle=n,t.lineWidth=2,t.strokeRect(-33,-33,66,66),t.restore();t.strokeStyle="#ffdda3",t.lineWidth=4,t.beginPath(),t.moveTo(0,-29),t.quadraticCurveTo(22,-6,0,26),t.quadraticCurveTo(-30,9,0,-29),t.moveTo(0,-10),t.quadraticCurveTo(10,4,0,21),t.quadraticCurveTo(-12,10,0,-10),t.stroke(),t.restore();let a=new Rn(e);return a.colorSpace=Qe,np.set(r,a),a}function Xx(r,e){if(ci&&(ci.removeFromParent(),ci.traverse(m=>{m.geometry?.dispose(),m.material?.map!==Kn&&!m.userData.sharedMap&&m.material?.map?.dispose(),m.material?.dispose()}),ci=null),!e||!Gt[e.id]&&e.id!=="bulo")return;let{id:t,lane:n}=e,i=Kg(n,r.sides[0].board[n].length),a=2617853;ci=new De,$e.add(ci);let s=(m,g)=>new bt({color:m,opacity:g,transparent:!0,side:xn,depthWrite:!1,toneMapped:!1});if(Gt[t]){let m=We(ci,new bt({map:qx(t),toneMapped:!1}),new Pt(.69,1.04),i.x,i.y+.011,i.z,!1);m.rotation.set(-Math.PI/2,0,e0(n,0)),m.userData.sharedMap=!0}if(t!=="bulo")return;let o=document.createElement("canvas");o.width=o.height=96;let l=o.getContext("2d");l.strokeStyle="#9ffff4",l.lineWidth=6,l.lineCap="round",l.beginPath(),l.moveTo(10,55),l.bezierCurveTo(32,61,24,24,50,24),l.bezierCurveTo(70,24,62,54,86,52),l.moveTo(10,71),l.bezierCurveTo(30,77,30,58,47,63),l.bezierCurveTo(63,68,70,78,87,68),l.stroke();let c=new Rn(o);c.colorSpace=Qe;let h=We(ci,new bt({map:c,transparent:!0,depthWrite:!1,toneMapped:!1}),new Pt(.79,.71),i.x,i.y+.057,i.z,!1);h.rotation.x=-Math.PI/2;let u=Animyth.battle.waveDestination(r.sides[1].board,n);if(u===void 0)return;let d=_s(1,n,0).add(le(0,.62,0)),p=_s(1,u,0).add(le(0,.15,0)),f=new pr(d,d.clone().lerp(p,.5).add(le(0,1.08,-.35)),p);We(ci,s(a,.21),new Pn(f,32,.057,6,!1),0,0,0,!1),We(ci,s(a,.89),new Pn(f,32,.021,6,!1),0,0,0,!1),We(ci,s(a,.87),new fr(.115,.3,4),p.x,p.y,p.z,!1).quaternion.setFromUnitVectors(le(0,1,0),f.getTangent(1))}function Ms(r,e,t,n=null){if(pn={view:r,phase:e,score:t,planned:n},Og=r.round>=(r.rounds??6),!lt)return;Ie=Do();let i=new Set;for(let[a,s]of r.sides.entries())for(let[o,l]of s.board.entries())for(let[c,h]of l.entries()){let u=a+"-"+h.id;if(i.add(u),!Et.has(u)){let p=Sx(h.id,a);p.home.copy(_s(a,o,c)),p.rig&&(p.rig.root.visible=!1),Et.set(u,p),!p.rig&&Object.hasOwn(Ut,h.id)&&os([h.id]).then(function f(){let v=Et.get(u);if(!v||v.rig||v!==p)return;if(v.motion||pn.phase){setTimeout(f,900);return}Eg(v),Et.delete(u),Ms(pn.view,pn.phase,pn.score,pn.planned);let m=Et.get(u);m?.rig&&(Cc(m,"enter",.1),Gt[m.id]&&(m.motion.entrance=t0(m)))}).catch(()=>{})}let d=Et.get(u);d.unit=h,d.lane=o,d.row=c,d.wanted.copy(_s(a,o,c))}for(let[a,s]of Et)i.has(a)||(Eg(s),Et.delete(a));hp=[...at.querySelectorAll("[data-anchor]")].map(a=>{let[s,o,l,c]=a.dataset.anchor.split("-"),h=s==="drop",u=h?Kg(Number(o),Number(l)):s==="seat"?_s(Number(o),Number(l),Number(c)).add(le(0,.05,o==="0"?.43:.37)):pg(Number(o),[-.02,.12,.46][Number(o)]);return s==="lane"&&(u.y=Qt.heightAt(u.x,u.z)+.065),{element:a,point:u,clearance:h?61:s==="lane"?27:o==="0"?79:0,kind:s,far:s==="seat"&&o!=="0",dropLane:h?Number(o):null,piece:Et.get(a.dataset.pawn),gutter:a.offsetWidth/2+8,half:a.offsetHeight/2,own:s==="seat"&&o==="0"?Number(l):s==="lane"?Number(o):null,rank:s==="lane"?-1:Number(c)}}),yp.sync(hp),at.dataset.phase=e?.name??"idle",at.dataset.legends=[...Et.values()].filter(a=>a.rig).map(a=>a.side+"-"+a.id).join(" "),ws.disabled=!!e||r.outcome!==null||!Es(),ws.disabled&&ko(),at.toggleAttribute("data-plan",!!n),(!e||e.name==="score")&&(pa(""),delete at.dataset.shot),e&&e!==Tg&&jx(e,t),Tg=e,Xx(r,n),Ep()}function Ic(){let r=at.getBoundingClientRect();!r.width||!r.height||(tn=r.width,ui=r.height,lt.setSize(tn,ui,!1),vs.setSize(tn,ui),r0(),Ep())}function r0(){Hg=Ug.getBoundingClientRect().top}function a0(){if(qi>=0)return Es()?.[0].lane;if(!_n||Ie>=_n.until||Me.matches)return;let r=_p();return r?r.hit.lane:_n.arrivals.findLast(e=>Ie>=e.start)?.piece.lane}function Ep(r=a0()){let e=[];for(let t of hp){let{element:n,point:i,clearance:a,piece:s,gutter:o}=t,l=r===void 0||!s||s.lane===r;if(n.toggleAttribute("data-off-camera",!l),!l)continue;Eo.copy(i),r!==void 0&&s?.rig&&Eo.copy(s.current).add(le(0,.05,.33)),Eo.project(hi);let c=yt.clamp((Eo.x+1)*tn*.5,o,tn-o),u=r===void 0&&tn<900&&tn/ui<.85?t.kind==="lane"?Xi("label",30):t.kind==="seat"?t.far?Xi("farplate",24):Xi("plate",30):0:0,d=(1-Eo.y)*ui*.5+u,p=a&&r===void 0?Math.min(d,Hg-a):d;e.push({entry:t,x:c,y:p})}if(r===void 0)for(let t of[0,1,2]){let n=e.filter(a=>a.entry.own===t&&a.entry.half).sort((a,s)=>a.entry.rank<0?-1:s.entry.rank<0?1:s.entry.rank-a.entry.rank),i=1/0;for(let a of n)a.entry.rank>=0&&(a.y=Math.min(a.y,i-a.entry.half-3)),i=Math.min(i,a.y-a.entry.half)}for(let{entry:t,x:n,y:i}of e)t.element.style.setProperty("--pin-x",n.toFixed(1)+"px"),t.element.style.setProperty("--pin-y",i.toFixed(1)+"px")}var Dg=new URLSearchParams(location.search),Xi=(r,e)=>Dg.has(r)?Number(Dg.get(r)):e,fp=0;function Kx(){let r=tn/ui,e=tn<900||r<.85,t=qi<0?null:Es(),n=!Me.matches&&_n&&_n.until>Ie,i=n&&_n.arrivals.findLast(_=>Ie>=_.start),a=_p(),s=t||a,o=!t&&a?a.pieces:[],l=a?.hit.lane===1,c=i&&(i.piece.lane===1||i.piece.id==="kazrith"),h=n?Ie-(a?.start??_n.began):0,u=t?t[0].lane:i?i.piece.lane:a?.hit.lane??_n?.lane,d=n?1:0,p=nn(),f=yt.clamp((p-fp)*60,.25,12);fp=p;let v=Me.matches?1:i?.15:e?.13:.092,m=1-Math.pow(1-v,f);if(Un+=((t?1:d)-Un)*m,i){let _="entry-"+i.piece.id;at.dataset.shot!==_&&(at.dataset.shot=_,pa(Ar("stepsOut",{card:wn[i.piece.id].name})))}a&&Xg(a.hit);let g=i?i.entrance.origin.clone().lerp(i.piece.home,.52+.29*qe((Ie-i.start-.97)/.69)):null,b=o.find(_=>_.cheer&&Ie>=_.cheer-.25&&Ie<_.cheer+1.1&&!_.hit?.fallen)??null,x=b?b.current.clone():o.length===2?o[0].current.clone().lerp(o[1].current,.5):null,y=g?.x??x?.x??(t||n?Jd[u]*(e?.99:.94):0);ip+=(y-ip)*m;let w=s&&!t?qe(h/(a?.length??2.62)):0,M=t?Nc:i?i.entrance.angle-.25+.3*qe((Ie-i.start)/1.9):s?l?-1.39-.16*w:u===2?-1.01-.32*w:.8+.69*w:n&&_n.phase==="clash"?u===2?-.53:.58:n?.56:Wg;dn+=Math.atan2(Math.sin(M-dn),Math.cos(M-dn))*m;let S=nn(),P=Math.min(.1,S-wg);wg=S,gs=Math.max(0,gs-P*1.7),bs=Math.max(0,bs-P*3.4);let I=Me.matches?0:gs*gs;rp+=((t?.02:g?.z??x?.z??(n?_n.depth:e?r<.85?Xi("z",-1.1):.6:hn.lookDepth))-rp)*m;let F=e?0:Rt((1.72-r)/.36),H=(e?r<.85?Xi("w",15.1):13.45:r>2.05?16.3:hn.fieldWidth)*(1+.3*F),G=b?qe((Ie-b.cheer+.25)/.35):x?qe((h-.37)/.93)*(1-.83*qe((h-((a?.length??3.1)-1.2))/1.1)):0,W=x&&!b?o[0].current.clone().sub(o[1].current):null,z=W?Math.abs(W.x*Math.cos(dn)-W.z*Math.sin(dn)):0,Y=0;if(x)for(let _ of Et.values()){if(_.lane!==a.hit.lane)continue;let R=_.current??_.home;Y=Math.max(Y,Math.abs((R.x-x.x)*Math.cos(dn)-(R.z-x.z)*Math.sin(dn)))}let X=Math.max(e?5.85-2.25*G:6.75-2.3*G,z+(e?2.3:3),(1-G)*(Y*2+(e?1.5:1.9))),oe=(H-Un*(H-(i?e?4.65:5.5:s?X:e?6.7:8)))*(1-.055*bs*bs)/r,ge=Me.matches?0:Math.sin((Ie-Uc)*.29)*.09,Q=ip,re=rp,ue=e?r<.85?Xi("h",15.5):9.75:hn.elevation,pe=(e?9.75:hn.elevation)-(i?e?6:2.74:s?e?5.15+G*.48:2.08+G*1:e?3.45:1.98),fe=ue+Un*(pe-ue),E=l?6.12+(1-Un)*5.68:hn.distance;hi.position.set(Q+Math.sin(dn)*E+ge+(Math.sin(S*61)+Math.sin(S*97.3+1.3))*.05*I,fe+(l?.35*Un:0)+(Math.sin(S*73+2.1)+Math.sin(S*113.7))*.055*I,re+Math.cos(dn)*E),li.set(Q,(e?.58:hn.lookHeight)+Un*(c?.9:i?.61:.48),re),hi.aspect=r,hi.fov=yt.radToDeg(2*Math.atan(oe/(2*hi.position.distanceTo(li)))),hi.lookAt(li);let A=e?0:1-Un,O=e&&r<.85?Xi("lift",.035)*(1-Un):0;hi.setViewOffset(tn,ui,tn*hn.shiftX*A,ui*(hn.shiftY*A+O),tn,ui),hi.updateMatrixWorld();let U=dn+.4,L=li.x;Ro.position.set(L+Math.sin(U)*3.7,3.8,li.z+Math.cos(U)*4.4),Ro.target.position.set(L,.93,li.z+.18),Ro.intensity=24+60*Un,Co.position.set(L-Math.sin(U)*3.3,3.4,li.z-Math.cos(U)*3.4),Co.target.position.set(L,1.12,li.z-.28),Co.intensity=8+30*Un;let N=Rt(.5-.5*(Math.sin(dn)*-.863+Math.cos(dn)*.505));Po.position.set(li.x+Math.sin(dn)*8,6.5,li.z+Math.cos(dn)*8),Po.target.position.copy(li),Po.intensity=Un*Xi("fill",2.1)*N}function s0(r){Rc=requestAnimationFrame(s0),o0(r)}function o0(r){if(!lt||Ts||document.hidden||document.body.classList.contains("world-open"))return;if(!Ss&&Qd){let t=r-Qd;Ac=t>30&&t<1500?Ac+1:t>=1500?Ac:0,Ac>=20&&(Ss=!0,lt.setPixelRatio(1),Ic())}Qd=r,Ie=Do(),Er&&nn()>Er&&(Er=0,delete at.dataset.awakening),Kx();let e=a0();for(let t of Et.values())Wx(t),e===void 0||t.lane===e||(t.rig&&(t.rig.root.visible=!1),t.contact.visible=!1,t.card.group.visible=!1);for(let t=Ec.length-1;t>=0;t--){let n=Ec[t],i=Rt((Ie-n.start)/n.duration);n.render(i),i>=1&&(Ec.splice(t,1),n.clear())}yp.update(Ie,Me.matches,Animyth.placement?.aimedLane()??null),Qt.update(Ie-Uc,Me.matches),Ep(e),lt.info.reset(),tn<790||Me.matches?lt.render($e,hi):vs.render(),at.dataset.live||(at.dataset.live="1")}async function Yx(){try{let r=await gg();lt=new Qa({canvas:Tr,antialias:!0,alpha:!1,powerPreference:"high-performance"}),lt.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35)),lt.localClippingEnabled=!0,lt.info.autoReset=!1,lt.toneMapping=ns,lt.toneMappingExposure=1.28,lt.shadowMap.enabled=!0,lt.shadowMap.type=em,vs=new dc(lt),vs.addPass(new pc($e,hi)),vs.addPass(new rs(new ie(320,180),.29,.5,.92)),vs.addPass(new fc),Qt=yg($e,Kn,r),Qt.setPlace(Vg??window.Animyth.place??"ember"),mp(),window.Animyth.bodies&&setTimeout(()=>{window.Animyth.arena.warm(window.Animyth.bodies)},0),document.body.classList.add("battle-live"),at.dataset.renderer="ready",Tr.addEventListener("webglcontextlost",e=>{e.preventDefault(),Ts=!0,delete at.dataset.renderer,document.body.classList.remove("battle-live"),ws.disabled=!0,ko(),Zd.textContent=Ar("flatBoard")}),Tr.addEventListener("webglcontextrestored",()=>{Ts=!1,document.body.classList.add("battle-live"),at.dataset.renderer="ready",Zd.textContent=Ar("frontFight"),pn&&Ms(pn.view,void 0,pn.score,pn.planned),Ic()}),new ResizeObserver(Ic).observe(at),new ResizeObserver(r0).observe(Ug),Ic(),pn&&Ms(pn.view,pn.phase,pn.score,pn.planned);try{let e=le(0,-60,0),t=le(1.5,-60,0);Fe(e,16777215,1,.1),Ji(e,16777215,1,.1),Zt(e,16777215,4,1,.1),di(e,16777215,1,.1),Nn(e,16777215,4,1,.1),Mn(e,16777215,4,.1),Yi(e,16777215,.1),Wt(e,t,16777215,.2,.04,.1),ji(e,16777215,1,0,.1),ms(e,16777215,1,.1),Jg(e,16777215,.1),pp(e,t,16777215,.1,{rock:!0}),Qg(e,"grove",.1),qn(e),Xn(e,.5),Rs(e,t,16777215),lt.compile($e,hi)}catch(e){console.warn("Effects could not be prepared ahead.",e)}Rc=requestAnimationFrame(s0)}catch(r){lt=void 0,Rc&&cancelAnimationFrame(Rc),Zd.textContent=Ar("flatBoard"),console.warn("The 3D arena could not start.",r)}}window.Animyth.arena={sync:Ms,skip(){xs+=1.6,vp=0,Lo=0,Er=0,delete at.dataset.awakening},resetOrbit:ko,preferLane:mx,placeAt(r){let e=yp.land(r,Do());!lt||!e||Me.matches||(Zt(e.clone().add(le(0,.09,0)),16761708,24,1.05,.59),Ji(e.clone().add(le(0,.075,0)),16760167,1.47,.38))},async prepare(r){let e=await Promise.allSettled([...new Set(r.filter(Boolean))].map(t=>os([t])));for(let t of e)t.status==="rejected"&&console.warn("Could not load a combat model.",t.reason)},duration:r=>lt&&!Ts?up(r):kg[r.name],async rehearse(r,e,{lane:t=1,damage:n=[2,2],fallen:i=[!1,!1]}={}){await this.prepare([r,e]);let a=l=>[0,1,2].map(c=>c===t?[{id:l,awake:!1,life:3,power:2}]:[]),s={round:1,rounds:4,outcome:null,sides:[{board:a(r)},{board:a(e)}]};Ms(s),await new Promise(l=>setTimeout(l,700));let o={name:"clash",events:[{lane:t,ids:[r,e],damage:n,fallen:i}]};return Ms(s,o),{seconds:up(o)/1e3,plan:wp(o.events[0]),styles:[r,e].map(l=>Ki(l).kind)}},style:r=>Ki(r),async poses(r,e=["attack","hit","fall","cheer","idle"],{frames:t=8,classic:n=!1,turn:i=Math.PI/2,from:a=0,to:s=1}={}){await this.prepare([r]);let o=Mo(r,{classic:n}),l=new Kr;l.background=new me(2764602),l.add(new br(16777215,9080729,6));let c=new Ln(16777215,7);c.position.set(2,4,3),l.add(c),l.add(o.root),o.root.rotation.y=i;let h=new vi(-1.5,1.5,1.55,-.45,.1,30);h.position.set(0,.6,8),h.lookAt(0,.6,0);let u=240,d=document.createElement("canvas");d.width=u*t,d.height=u*e.length;let p=d.getContext("2d"),f=Ki(r),v=f.kind+(f.combo?"+":""),m=new Kt(u*2,u*2),g=new Uint8Array(u*u*16),b=p.createImageData(u*2,u*2),x=document.createElement("canvas");x.width=x.height=u*2;for(let[w,M]of e.entries())for(let S=0;S<t;S++){let P=M==="idle"?0:a+(s-a)*S/(t-1);o.pose({t:M==="idle"?S*.9:1,action:M,progress:P,charged:!1,facing:1,style:v,hand:f.side,power:.7}),lt.setRenderTarget(m),lt.render(l,h),lt.readRenderTargetPixels(m,0,0,u*2,u*2,g),lt.setRenderTarget(null);for(let I=0;I<u*2;I++)b.data.set(g.subarray((u*2-1-I)*u*8,(u*2-I)*u*8),I*u*8);x.getContext("2d").putImageData(b,0,0),p.drawImage(x,S*u,w*u,u,u),p.fillStyle="#fff",p.font="12px sans-serif",p.fillText(M+" "+P.toFixed(2),S*u+5,w*u+14)}m.dispose(),document.getElementById("filmSheet")?.remove();let y=new Image;return y.id="filmSheet",y.src=d.toDataURL("image/jpeg",.9),y.style.cssText="position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:99999",y.onclick=()=>y.remove(),document.body.append(y),{kind:v,bones:!!o.bones,about:o.about}},async film(r,e,{frames:t=12,cols:n=4,from:i=.3,to:a=null,crop:s=1,...o}={}){let l=await this.rehearse(r,e,o),c=Do(),h=a??l.plan.length+.5,u=[Math.round(tn/n),Math.round(ui/n)],d=document.createElement("canvas");d.width=u[0]*n,d.height=u[1]*Math.ceil(t/n);let p=d.getContext("2d");cp=!0;try{for(let v=0;v<t;v++){let m=i+(h-i)*v/(t-1);for(let g=0;g<5;g++)xs=c+m-(4-g)*.004,fp=nn()-.1,o0(performance.now());p.drawImage(Tr,Tr.width*(1-s)/2,Tr.height*(1-s)*.62,Tr.width*s,Tr.height*s,v%n*u[0],Math.floor(v/n)*u[1],u[0],u[1]),p.fillStyle="#fff",p.font="14px sans-serif",p.fillText(m.toFixed(2),v%n*u[0]+6,Math.floor(v/n)*u[1]+16)}}finally{cp=!1,lp=nn()}document.getElementById("filmSheet")?.remove();let f=new Image;return f.id="filmSheet",f.src=d.toDataURL("image/jpeg",.85),f.style.cssText="position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:99999",f.onclick=()=>f.remove(),document.body.append(f),l},setSpeed(r){bp=1.25*r},tier:()=>Ss?"light":"full",stats:()=>lt?{calls:lt.info.render.calls,triangles:lt.info.render.triangles,textures:lt.info.memory.textures,geometries:lt.info.memory.geometries,tier:Ss?"light":"full"}:null,bloom(r=12185738){if(lt&&!Ts)for(let e of Et.values())e.home&&(Fe(e.home,r,1.25,.9),Fe(e.home,16777215,.7,.5))},setPlace(r){return Vg=r,Qt?.setPlace(r),fs[r]?.name??fs.ember.name},rest(r){Km(r)},async warm(r){let e=_g=Symbol("warm");await ax;for(let t of new Set(r)){if(e!==_g)return;try{await os([t])}catch(n){console.warn("Could not load a combat model.",n)}}},census(){let r={};return $e?.traverseVisible(e=>{if(!e.isMesh&&!e.isPoints&&!e.isSprite&&!e.isLine)return;let t=e;for(;t.parent&&t.parent!==$e;)t=t.parent;let n=e,i=[];for(;n&&n!==$e&&i.length<3;)n.name&&i.unshift(n.name),n=n.parent;let a=(t.name||t.type)+" / "+(i[0]??""),s=r[a]??={meshes:0,shadow:0,tris:0,materials:new Set,geometries:new Set,instanced:0},o=e.geometry,l=o?(o.index?o.index.count:o.attributes.position?.count??0)/3:0;s.meshes++,e.castShadow&&s.shadow++,s.tris+=l*(e.isInstancedMesh?e.count:1),e.isInstancedMesh&&s.instanced++;for(let c of[].concat(e.material??[]))s.materials.add(c.uuid);o&&s.geometries.add(o.uuid)}),Object.entries(r).map(([e,t])=>({name:e,meshes:t.meshes,shadow:t.shadow,tris:Math.round(t.tris),materials:t.materials.size,geometries:t.geometries.size,instanced:t.instanced})).sort((e,t)=>t.meshes-e.meshes)},audio:gx};Yx();})();
