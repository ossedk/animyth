(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var _g=2;var sf=0,rh=1,Xn=2,Mg=0,of=1,Pn=2;var Vr=100,B1=101,z1=102;var G1=200,V1=201,H1=202,W1=203,Ou=204,Fu=205,j1=206,q1=207,X1=208,K1=209,Y1=210,J1=211,Z1=212,Q1=213,$1=214,eb=0,tb=1,nb=2,ib=3,ab=4,rb=5,sb=6,ob=7;var wg=1,Sg=2,Tg=3,uo=4;var Ag=6,Eg=7,em="attached",lb="detached",Rg=300,Qs=301,$s=302,Bu=303,zu=304,sh=306,yi=1e3,Wr=1001,rl=1002,hi=1003,lf=1004;var js=1005;var xi=1006,el=1007;var Ia=1008;var or=1009,Cg=1010,Pg=1011,sl=1012,cf=1013,jr=1014,$i=1015,wi=1016,hf=1017,uf=1018,eo=1020,Ig=35902,Lg=1021,Dg=1022,ea=1023,Ug=1024,kg=1025,ol=1026,to=1027,df=1028,ff=1029,Ng=1030,pf=1031;var mf=1033,Ec=33776,Rc=33777,Cc=33778,Pc=33779,Gu=35840,Vu=35841,Hu=35842,Wu=35843,ju=36196,qu=37492,Xu=37496,Ku=37808,Yu=37809,Ju=37810,Zu=37811,Qu=37812,$u=37813,ed=37814,td=37815,nd=37816,id=37817,ad=37818,rd=37819,sd=37820,od=37821,Ic=36492,ld=36494,cd=36495,Og=36283,hd=36284,ud=36285,dd=36286;var no=2300,io=2301,$h=2302,qs=2400,Xs=2401,Lc=2402,cb=2500,oh=2501,Fg=0,lh=1,Ml=2;var Ws="",$e="srgb",nn="srgb-linear",ch="linear",Mt="srgb";var As=7680;var hb=512,ub=513,db=514,fb=515,pb=516,mb=517,gb=518,bb=519,fd=35044;var tm="300 es",ao=2e3,Dc=2001,Da=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nm=1234567,Ys=Math.PI/180,ro=180/Math.PI;function Ii(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Wn[255&n]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]+"-"+Wn[255&e]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[63&t|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[255&i]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]).toLowerCase()}function vn(n,e,t){return Math.max(e,Math.min(t,n))}function pd(n,e){return(n%e+e)%e}function tl(n,e,t){return(1-t)*n+t*e}function Qi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Tt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Ct={DEG2RAD:Ys,RAD2DEG:ro,generateUUID:Ii,clamp:vn,euclideanModulo:pd,mapLinear:function(n,e,t,i,a){return i+(n-e)*(a-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:tl,damp:function(n,e,t,i){return tl(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(pd(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(nm=n);let e=nm+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Ys},radToDeg:function(n){return n*ro},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,a){let r=Math.cos,s=Math.sin,o=r(t/2),l=s(t/2),c=r((e+i)/2),h=s((e+i)/2),u=r((e-i)/2),d=s((e-i)/2),f=r((i-e)/2),p=s((i-e)/2);switch(a){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}},normalize:Tt,denormalize:Qi},oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*i-s*a+e.x,this.y=r*a+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class n{constructor(e,t,i,a,r,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,s,o,l,c)}set(e,t,i,a,r,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],v=a[0],m=a[3],g=a[6],b=a[1],x=a[4],y=a[7],M=a[2],_=a[5],S=a[8];return r[0]=s*v+o*b+l*M,r[3]=s*m+o*x+l*_,r[6]=s*g+o*y+l*S,r[1]=c*v+h*b+u*M,r[4]=c*m+h*x+u*_,r[7]=c*g+h*y+u*S,r[2]=d*v+f*b+p*M,r[5]=d*m+f*x+p*_,r[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*r*h+i*o*l+a*r*c-a*s*l}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*r,f=c*r-s*l,p=t*u+i*d+a*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(a*c-h*i)*v,e[2]=(o*i-a*s)*v,e[3]=d*v,e[4]=(h*t-a*l)*v,e[5]=(a*r-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,r,s,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-a*c,a*l,-a*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(eu.makeScale(e,t)),this}rotate(e){return this.premultiply(eu.makeRotation(-e)),this}translate(e,t){return this.premultiply(eu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},eu=new Ye;function Bg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ll(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vb(){let n=ll("canvas");return n.style.display="block",n}var im={};function $o(n){n in im||(im[n]=!0,console.warn(n))}var nt={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(n,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Mt&&(n.r=La(n.r),n.g=La(n.g),n.b=La(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Mt&&(n.r=Js(n.r),n.g=Js(n.g),n.b=Js(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ws?ch:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function La(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Js(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var am=[.64,.33,.3,.6,.15,.06],rm=[.2126,.7152,.0722],sm=[.3127,.329],om=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lm=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Es;nt.define({[nn]:{primaries:am,whitePoint:sm,transfer:ch,toXYZ:om,fromXYZ:lm,luminanceCoefficients:rm,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:am,whitePoint:sm,transfer:Mt,toXYZ:om,fromXYZ:lm,luminanceCoefficients:rm,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}});var md=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Es===void 0&&(Es=ll("canvas")),Es.width=e.width,Es.height=e.height;let i=Es.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Es}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ll("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=255*La(r[s]/255);return i.putImageData(a,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*La(t[i]/255)):t[i]=La(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xb=0,Uc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xb++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(tu(a[s].image)):r.push(tu(a[s]))}else r=tu(a);i.url=r}return t||(e.images[this.uuid]=i),i}};function tu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?md.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yb=0,En=class n extends Da{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,a=1001,r=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yb++}),this.uuid=Ii(),this.name="",this.source=new Uc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case Wr:e.x=e.x<0?0:1;break;case rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case Wr:e.y=e.y<0?0:1;break;case rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null,En.DEFAULT_MAPPING=Rg,En.DEFAULT_ANISOTROPY=1;var xt=class n{constructor(e=0,t=0,i=0,a=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a+s[12]*r,this.y=s[1]*t+s[5]*i+s[9]*a+s[13]*r,this.z=s[2]*t+s[6]*i+s[10]*a+s[14]*r,this.w=s[3]*t+s[7]*i+s[11]*a+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(f+1)/2,M=(g+1)/2,_=(h+d)/4,S=(u+v)/4,C=(p+m)/4;return x>y&&x>M?x<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(x),a=_/i,r=S/i):y>M?y<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(y),i=_/a,r=C/a):M<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(M),i=S/r,a=C/r),this.set(i,a,r,t),this}let b=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gd=class extends Da{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let a={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new En(a,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,a=e.textures.length;i<a;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Uc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends gd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},kc=class extends En{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=hi,this.minFilter=hi,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bd=class extends En{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=hi,this.minFilter=hi,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kt=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,r,s,o){let l=i[a+0],c=i[a+1],h=i[a+2],u=i[a+3],d=r[s+0],f=r[s+1],p=r[s+2],v=r[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=p,void(e[t+3]=v);if(u!==v||l!==d||c!==f||h!==p){let m=1-o,g=l*d+c*f+h*p+u*v,b=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let M=Math.sqrt(x),_=Math.atan2(M,g*b);m=Math.sin(m*_)/M,o=Math.sin(o*_)/M}let y=o*b;if(l=l*m+d*y,c=c*m+f*y,h=h*m+p*y,u=u*m+v*y,m===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,a,r,s){let o=i[a],l=i[a+1],c=i[a+2],h=i[a+3],u=r[s],d=r[s+1],f=r[s+2],p=r[s+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,r=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(a/2),u=o(r/2),d=l(i/2),f=l(a/2),p=l(r/2);switch(s){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(s-a)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(a+s)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(a+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(s-a)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,r=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+a*c-r*l,this._y=a*h+s*l+r*o-i*c,this._z=r*h+s*c+i*l-a*o,this._w=s*h-i*o-a*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,a=this._y,r=this._z,s=this._w,o=s*e._w+i*e._x+a*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=a,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*i+t*this._x,this._y=f*a+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=a*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*a,this.y=r[1]*t+r[4]*i+r[7]*a,this.z=r[2]*t+r[5]*i+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=e.elements,s=1/(r[3]*t+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*a+r[12])*s,this.y=(r[1]*t+r[5]*i+r[9]*a+r[13])*s,this.z=(r[2]*t+r[6]*i+r[10]*a+r[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,r=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*a-o*i),h=2*(o*t-r*a),u=2*(r*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-r*u,this.z=a+l*u+r*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a,this.y=r[1]*t+r[5]*i+r[9]*a,this.z=r[2]*t+r[6]*i+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,r=e.z,s=t.x,o=t.y,l=t.z;return this.x=a*l-r*o,this.y=r*s-i*l,this.z=i*o-a*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nu.copy(this).projectOnVector(e),this.sub(nu)}reflect(e){return this.sub(nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new T,cm=new kt,Nt=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Yi):Yi.fromBufferAttribute(r,s),Yi.applyMatrix4(e.matrixWorld),this.expandByPoint(Yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ql.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ql.copy(i.boundingBox)),ql.applyMatrix4(e.matrixWorld),this.union(ql)}let a=e.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yi),Yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zo),Xl.subVectors(this.max,zo),Rs.subVectors(e.a,zo),Cs.subVectors(e.b,zo),Ps.subVectors(e.c,zo),Za.subVectors(Cs,Rs),Qa.subVectors(Ps,Cs),kr.subVectors(Rs,Ps);let t=[0,-Za.z,Za.y,0,-Qa.z,Qa.y,0,-kr.z,kr.y,Za.z,0,-Za.x,Qa.z,0,-Qa.x,kr.z,0,-kr.x,-Za.y,Za.x,0,-Qa.y,Qa.x,0,-kr.y,kr.x,0];return!!iu(t,Rs,Cs,Ps,Xl)&&(t=[1,0,0,0,1,0,0,0,1],!!iu(t,Rs,Cs,Ps,Xl)&&(Kl.crossVectors(Za,Qa),t=[Kl.x,Kl.y,Kl.z],iu(t,Rs,Cs,Ps,Xl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Yi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Sa=[new T,new T,new T,new T,new T,new T,new T,new T],Yi=new T,ql=new Nt,Rs=new T,Cs=new T,Ps=new T,Za=new T,Qa=new T,kr=new T,zo=new T,Xl=new T,Kl=new T,Nr=new T;function iu(n,e,t,i,a){for(let r=0,s=n.length-3;r<=s;r+=3){Nr.fromArray(n,r);let o=a.x*Math.abs(Nr.x)+a.y*Math.abs(Nr.y)+a.z*Math.abs(Nr.z),l=e.dot(Nr),c=t.dot(Nr),h=i.dot(Nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var _b=new Nt,Go=new T,au=new T,ui=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_b.setFromPoints(e).getCenter(i);let a=0;for(let r=0,s=e.length;r<s;r++)a=Math.max(a,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);let t=Go.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=.5*(i-this.radius);this.center.addScaledVector(Go,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(au)),this.expandByPoint(Go.copy(e.center).sub(au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ta=new T,ru=new T,Yl=new T,$a=new T,su=new T,Jl=new T,ou=new T,Ua=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ta)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ta.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ta.copy(this.origin).addScaledVector(this.direction,t),Ta.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){ru.copy(e).add(t).multiplyScalar(.5),Yl.copy(t).sub(e).normalize(),$a.copy(this.origin).sub(ru);let r=.5*e.distanceTo(t),s=-this.direction.dot(Yl),o=$a.dot(this.direction),l=-$a.dot(Yl),c=$a.lengthSq(),h=Math.abs(1-s*s),u,d,f,p;if(h>0)if(u=s*l-o,d=s*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=r,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-s*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(s*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=s>0?-r:r,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),a&&a.copy(ru).addScaledVector(Yl,d),f}intersectSphere(e,t){Ta.subVectors(e.center,this.origin);let i=Ta.dot(this.direction),a=Ta.dot(Ta)-i*i,r=e.radius*e.radius;if(a>r)return null;let s=Math.sqrt(r-a),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,r,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,a=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,a=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||r>a?null:((r>i||isNaN(i))&&(i=r),(s<a||isNaN(a))&&(a=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>a?null:((o>i||i!=i)&&(i=o),(l<a||a!=a)&&(a=l),a<0?null:this.at(i>=0?i:a,t)))}intersectsBox(e){return this.intersectBox(e,Ta)!==null}intersectTriangle(e,t,i,a,r){su.subVectors(t,e),Jl.subVectors(i,e),ou.crossVectors(su,Jl);let s,o=this.direction.dot(ou);if(o>0){if(a)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}$a.subVectors(this.origin,e);let l=s*this.direction.dot(Jl.crossVectors($a,Jl));if(l<0)return null;let c=s*this.direction.dot(su.cross($a));if(c<0||l+c>o)return null;let h=-s*$a.dot(ou);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class n{constructor(e,t,i,a,r,s,o,l,c,h,u,d,f,p,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,s,o,l,c,h,u,d,f,p,v,m)}set(e,t,i,a,r,s,o,l,c,h,u,d,f,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=a,g[1]=r,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,a=1/Is.setFromMatrixColumn(e,0).length(),r=1/Is.setFromMatrixColumn(e,1).length(),s=1/Is.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,a=e.y,r=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=s*h,f=s*u,p=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*o,t[4]=p*o-f,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=f*o-p,t[6]=v+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*o,t[4]=-s*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,f=s*u,p=o*h,v=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,f=s*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,f=s*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=s*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mb,e,wb)}lookAt(e,t,i){let a=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),er.crossVectors(i,gi),er.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),er.crossVectors(i,gi)),er.normalize(),Zl.crossVectors(gi,er),a[0]=er.x,a[4]=Zl.x,a[8]=gi.x,a[1]=er.y,a[5]=Zl.y,a[9]=gi.y,a[2]=er.z,a[6]=Zl.z,a[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],b=i[3],x=i[7],y=i[11],M=i[15],_=a[0],S=a[4],C=a[8],P=a[12],N=a[1],H=a[5],G=a[9],q=a[13],B=a[2],$=a[6],K=a[10],re=a[14],ie=a[3],ae=a[7],he=a[11],ee=a[15];return r[0]=s*_+o*N+l*B+c*ie,r[4]=s*S+o*H+l*$+c*ae,r[8]=s*C+o*G+l*K+c*he,r[12]=s*P+o*q+l*re+c*ee,r[1]=h*_+u*N+d*B+f*ie,r[5]=h*S+u*H+d*$+f*ae,r[9]=h*C+u*G+d*K+f*he,r[13]=h*P+u*q+d*re+f*ee,r[2]=p*_+v*N+m*B+g*ie,r[6]=p*S+v*H+m*$+g*ae,r[10]=p*C+v*G+m*K+g*he,r[14]=p*P+v*q+m*re+g*ee,r[3]=b*_+x*N+y*B+M*ie,r[7]=b*S+x*H+y*$+M*ae,r[11]=b*C+x*G+y*K+M*he,r[15]=b*P+x*q+y*re+M*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],r=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14];return e[3]*(+r*l*u-a*c*u-r*o*d+i*c*d+a*o*f-i*l*f)+e[7]*(+t*l*f-t*c*d+r*s*d-a*s*f+a*c*h-r*l*h)+e[11]*(+t*c*u-t*o*f-r*s*u+i*s*f+r*o*h-i*c*h)+e[15]*(-a*o*h-t*l*u+t*o*d+a*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],b=u*m*c-v*d*c+v*l*f-o*m*f-u*l*g+o*d*g,x=p*d*c-h*m*c-p*l*f+s*m*f+h*l*g-s*d*g,y=h*v*c-p*u*c+p*o*f-s*v*f-h*o*g+s*u*g,M=p*u*l-h*v*l-p*o*d+s*v*d+h*o*m-s*u*m,_=t*b+i*x+a*y+r*M;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=b*S,e[1]=(v*d*r-u*m*r-v*a*f+i*m*f+u*a*g-i*d*g)*S,e[2]=(o*m*r-v*l*r+v*a*c-i*m*c-o*a*g+i*l*g)*S,e[3]=(u*l*r-o*d*r-u*a*c+i*d*c+o*a*f-i*l*f)*S,e[4]=x*S,e[5]=(h*m*r-p*d*r+p*a*f-t*m*f-h*a*g+t*d*g)*S,e[6]=(p*l*r-s*m*r-p*a*c+t*m*c+s*a*g-t*l*g)*S,e[7]=(s*d*r-h*l*r+h*a*c-t*d*c-s*a*f+t*l*f)*S,e[8]=y*S,e[9]=(p*u*r-h*v*r-p*i*f+t*v*f+h*i*g-t*u*g)*S,e[10]=(s*v*r-p*o*r+p*i*c-t*v*c-s*i*g+t*o*g)*S,e[11]=(h*o*r-s*u*r-h*i*c+t*u*c+s*i*f-t*o*f)*S,e[12]=M*S,e[13]=(h*v*a-p*u*a+p*i*d-t*v*d-h*i*m+t*u*m)*S,e[14]=(p*o*a-s*v*a-p*i*l+t*v*l+s*i*m-t*o*m)*S,e[15]=(s*u*a-h*o*a+h*i*l-t*u*l-s*i*d+t*o*d)*S,this}scale(e){let t=this.elements,i=e.x,a=e.y,r=e.z;return t[0]*=i,t[4]*=a,t[8]*=r,t[1]*=i,t[5]*=a,t[9]*=r,t[2]*=i,t[6]*=a,t[10]*=r,t[3]*=i,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),r=1-i,s=e.x,o=e.y,l=e.z,c=r*s,h=r*o;return this.set(c*s+i,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+i,h*l-a*s,0,c*l-a*o,h*l+a*s,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,r,s){return this.set(1,i,r,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,r=t._x,s=t._y,o=t._z,l=t._w,c=r+r,h=s+s,u=o+o,d=r*c,f=r*h,p=r*u,v=s*h,m=s*u,g=o*u,b=l*c,x=l*h,y=l*u,M=i.x,_=i.y,S=i.z;return a[0]=(1-(v+g))*M,a[1]=(f+y)*M,a[2]=(p-x)*M,a[3]=0,a[4]=(f-y)*_,a[5]=(1-(d+g))*_,a[6]=(m+b)*_,a[7]=0,a[8]=(p+x)*S,a[9]=(m-b)*S,a[10]=(1-(d+v))*S,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements,r=Is.set(a[0],a[1],a[2]).length(),s=Is.set(a[4],a[5],a[6]).length(),o=Is.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),e.x=a[12],e.y=a[13],e.z=a[14],Ji.copy(this);let l=1/r,c=1/s,h=1/o;return Ji.elements[0]*=l,Ji.elements[1]*=l,Ji.elements[2]*=l,Ji.elements[4]*=c,Ji.elements[5]*=c,Ji.elements[6]*=c,Ji.elements[8]*=h,Ji.elements[9]*=h,Ji.elements[10]*=h,t.setFromRotationMatrix(Ji),i.x=r,i.y=s,i.z=o,this}makePerspective(e,t,i,a,r,s,o=2e3){let l=this.elements,c=2*r/(t-e),h=2*r/(i-a),u=(t+e)/(t-e),d=(i+a)/(i-a),f,p;if(o===ao)f=-(s+r)/(s-r),p=-2*s*r/(s-r);else{if(o!==Dc)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-r),p=-s*r/(s-r)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,a,r,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-a),u=1/(s-r),d=(t+e)*c,f=(i+a)*h,p,v;if(o===ao)p=(s+r)*u,v=-2*u;else{if(o!==Dc)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);p=r*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Is=new T,Ji=new Pe,Mb=new T(0,0,0),wb=new T(1,1,1),er=new T,Zl=new T,gi=new T,hm=new Pe,um=new kt,da=class n{constructor(e=0,t=0,i=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,r=a[0],s=a[4],o=a[8],l=a[1],c=a[5],h=a[9],u=a[2],d=a[6],f=a[10];switch(t){case"XYZ":this._y=Math.asin(vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(vn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(vn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-vn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return um.setFromEuler(this),this.setFromQuaternion(um,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};da.DEFAULT_ORDER="XYZ";var cl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Sb=0,dm=new T,Ls=new kt,Aa=new Pe,Ql=new T,Vo=new T,Tb=new T,Ab=new kt,fm=new T(1,0,0),pm=new T(0,1,0),mm=new T(0,0,1),gm={type:"added"},Eb={type:"removed"},Ds={type:"childadded",child:null},lu={type:"childremoved",child:null},yt=class n extends Da{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new T,t=new da,i=new kt,a=new T(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Ye}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(fm,e)}rotateY(e){return this.rotateOnAxis(pm,e)}rotateZ(e){return this.rotateOnAxis(mm,e)}translateOnAxis(e,t){return dm.copy(e).applyQuaternion(this.quaternion),this.position.add(dm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fm,e)}translateY(e){return this.translateOnAxis(pm,e)}translateZ(e){return this.translateOnAxis(mm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Aa.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ql.copy(e):Ql.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Aa.lookAt(Vo,Ql,this.up):Aa.lookAt(Ql,Vo,this.up),this.quaternion.setFromRotationMatrix(Aa),a&&(Aa.extractRotation(a.matrixWorld),Ls.setFromRotationMatrix(Aa),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gm),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Eb),lu.child=e,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Aa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Aa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Aa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gm),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,Tb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,Ab,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));a.material=o}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(r(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),f=s(e.animations),p=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=a,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}};yt.DEFAULT_UP=new T(0,1,0),yt.DEFAULT_MATRIX_AUTO_UPDATE=!0,yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zi=new T,Ea=new T,cu=new T,Ra=new T,Us=new T,ks=new T,bm=new T,hu=new T,uu=new T,du=new T,fu=new xt,pu=new xt,mu=new xt,Pa=class n{constructor(e=new T,t=new T,i=new T){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),Zi.subVectors(e,t),a.cross(Zi);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,i,a,r){Zi.subVectors(a,t),Ea.subVectors(i,t),cu.subVectors(e,t);let s=Zi.dot(Zi),o=Zi.dot(Ea),l=Zi.dot(cu),c=Ea.dot(Ea),h=Ea.dot(cu),u=s*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(s*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,Ra)!==null&&Ra.x>=0&&Ra.y>=0&&Ra.x+Ra.y<=1}static getInterpolation(e,t,i,a,r,s,o,l){return this.getBarycoord(e,t,i,a,Ra)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ra.x),l.addScaledVector(s,Ra.y),l.addScaledVector(o,Ra.z),l)}static getInterpolatedAttribute(e,t,i,a,r,s){return fu.setScalar(0),pu.setScalar(0),mu.setScalar(0),fu.fromBufferAttribute(e,t),pu.fromBufferAttribute(e,i),mu.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(fu,r.x),s.addScaledVector(pu,r.y),s.addScaledVector(mu,r.z),s}static isFrontFacing(e,t,i,a){return Zi.subVectors(i,t),Ea.subVectors(e,t),Zi.cross(Ea).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),Ea.subVectors(this.a,this.b),.5*Zi.cross(Ea).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,a,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,r=this.c,s,o;Us.subVectors(a,i),ks.subVectors(r,i),hu.subVectors(e,i);let l=Us.dot(hu),c=ks.dot(hu);if(l<=0&&c<=0)return t.copy(i);uu.subVectors(e,a);let h=Us.dot(uu),u=ks.dot(uu);if(h>=0&&u<=h)return t.copy(a);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(Us,s);du.subVectors(e,r);let f=Us.dot(du),p=ks.dot(du);if(p>=0&&f<=p)return t.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(ks,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return bm.subVectors(r,a),o=(u-h)/(u-h+(f-p)),t.copy(a).addScaledVector(bm,o);let g=1/(m+v+d);return s=v*g,o=d*g,t.copy(i).addScaledVector(Us,s).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},$l={h:0,s:0,l:0};function gu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,a=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,a),this}setHSL(e,t,i,a=nt.workingColorSpace){if(e=pd(e,1),t=vn(t,0,1),i=vn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,s=2*i-r;this.r=gu(s,r,e+1/3),this.g=gu(s,r,e),this.b=gu(s,r,e-1/3)}return nt.toWorkingColorSpace(this,a),this}setStyle(e,t=$e){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$e){let i=zg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$e){return nt.fromWorkingColorSpace(jn.copy(this),e),65536*Math.round(vn(255*jn.r,0,255))+256*Math.round(vn(255*jn.g,0,255))+Math.round(vn(255*jn.b,0,255))}getHexString(e=$e){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(jn.copy(this),t);let i=jn.r,a=jn.g,r=jn.b,s=Math.max(i,a,r),o=Math.min(i,a,r),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(a-r)/u+(a<r?6:0);break;case a:l=(r-i)/u+2;break;case r:l=(i-a)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=$e){nt.fromWorkingColorSpace(jn.copy(this),e);let t=jn.r,i=jn.g,a=jn.b;return e!==$e?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*a)})`}offsetHSL(e,t,i){return this.getHSL(tr),this.setHSL(tr.h+e,tr.s+t,tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(tr),e.getHSL($l);let i=tl(tr.h,$l.h,t),a=tl(tr.s,$l.s,t),r=tl(tr.l,$l.l,t);return this.setHSL(i,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*a,this.g=r[1]*t+r[4]*i+r[7]*a,this.b=r[2]*t+r[5]*i+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new ve;ve.NAMES=zg;var Rb=0,di=class extends Da{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rb++}),this.uuid=Ii(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ou,this.blendDst=Fu,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];a!==void 0?a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function a(r){let s=[];for(let o in r){let l=r[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ou&&(i.blendSrc=this.blendSrc),this.blendDst!==Fu&&(i.blendDst=this.blendDst),this.blendEquation!==Vr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(i.stencilFail=this.stencilFail),this.stencilZFail!==As&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let r=a(e.textures),s=a(e.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ot=class extends di{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new da,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},e2=Cb();function Cb(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,a[l]=24,a[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,a[l]=-c-1,a[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,a[l]=13,a[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,a[l]=24,a[256|l]=24):(i[l]=31744,i[256|l]=64512,a[l]=13,a[256|l]=13)}let r=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:a,mantissaTable:r,exponentTable:s,offsetTable:o}}var pn=new T,ec=new oe,ht=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=fd,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix3(e),this.setXY(t,ec.x,ec.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Tt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),a=Tt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),a=Tt(a,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fd&&(e.usage=this.usage),e}};var Nc=class extends ht{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Oc=class extends ht{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var De=class extends ht{constructor(e,t,i){super(new Float32Array(e),t,i)}},Pb=0,Pi=new Pe,bu=new yt,Ns=new T,bi=new Nt,Ho=new Nt,An=new T,Ve=class n extends Da{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bg(e)?Oc:Nc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,i){return Pi.makeTranslation(e,t,i),this.applyMatrix4(Pi),this}scale(e,t,i){return Pi.makeScale(e,t,i),this.applyMatrix4(Pi),this}lookAt(e){return bu.lookAt(e),bu.updateMatrix(),this.applyMatrix4(bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let a=0,r=e.length;a<r;a++){let s=e[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new De(i,3))}else{for(let i=0,a=t.count;i<a;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let r=t[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new T,1/0);if(e){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let o=t[r];Ho.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors(bi.min,Ho.min),bi.expandByPoint(An),An.addVectors(bi.max,Ho.max),bi.expandByPoint(An)):(bi.expandByPoint(Ho.min),bi.expandByPoint(Ho.max))}bi.getCenter(i);let a=0;for(let r=0,s=e.count;r<s;r++)An.fromBufferAttribute(e,r),a=Math.max(a,i.distanceToSquared(An));if(t)for(let r=0,s=t.length;r<s;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)An.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(e,c),An.add(Ns)),a=Math.max(a,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,a=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ht(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new T,l[C]=new T;let c=new T,h=new T,u=new T,d=new oe,f=new oe,p=new oe,v=new T,m=new T;function g(C,P,N){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,N),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,N),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let H=1/(f.x*p.y-p.x*f.y);isFinite(H)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(H),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(H),o[C].add(v),o[P].add(v),o[N].add(v),l[C].add(m),l[P].add(m),l[N].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,P=b.length;C<P;++C){let N=b[C],H=N.start;for(let G=H,q=H+N.count;G<q;G+=3)g(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let x=new T,y=new T,M=new T,_=new T;function S(C){M.fromBufferAttribute(a,C),_.copy(M);let P=o[C];x.copy(P),x.sub(M.multiplyScalar(M.dot(P))).normalize(),y.crossVectors(_,P);let N=y.dot(l[C])<0?-1:1;s.setXYZW(C,x.x,x.y,x.z,N)}for(let C=0,P=b.length;C<P;++C){let N=b[C],H=N.start;for(let G=H,q=H+N.count;G<q;G+=3)S(e.getX(G+0)),S(e.getX(G+1)),S(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ht(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let a=new T,r=new T,s=new T,o=new T,l=new T,c=new T,h=new T,u=new T;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);a.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,m),h.subVectors(s,r),u.subVectors(a,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)a.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,r),u.subVectors(a,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){f=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new ht(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,a=this.attributes;for(let o in a){let l=e(a[o],i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(a[l]=h,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let a=e.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vm=new Pe,Or=new Ua,tc=new ui,xm=new T,nc=new T,ic=new T,ac=new T,vu=new T,rc=new T,ym=new T,sc=new T,Be=class extends yt{constructor(e=new Ve,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}getVertexPosition(e,t){let i=this.geometry,a=i.attributes.position,r=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(a,e);let o=this.morphTargetInfluences;if(r&&o){rc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(vu.fromBufferAttribute(u,e),s?rc.addScaledVector(vu,h):rc.addScaledVector(vu.sub(t),h))}t.add(rc)}return t}raycast(e,t){let i=this.geometry,a=this.material,r=this.matrixWorld;if(a!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(r),Or.copy(e.ray).recast(e.near),tc.containsPoint(Or.origin)===!1&&(Or.intersectSphere(tc,xm)===null||Or.origin.distanceToSquared(xm)>(e.far-e.near)**2))return;vm.copy(r).invert(),Or.copy(e.ray).applyMatrix4(vm),i.boundingBox!==null&&Or.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Or)}}_computeIntersections(e,t,i){let a,r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=s[m.materialIndex];for(let b=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));b<x;b+=3)a=oc(this,g,e,i,c,h,u,o.getX(b),o.getX(b+1),o.getX(b+2)),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=m.materialIndex,t.push(a))}else for(let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);p<v;p+=3)a=oc(this,s,e,i,c,h,u,o.getX(p),o.getX(p+1),o.getX(p+2)),a&&(a.faceIndex=Math.floor(p/3),t.push(a));else if(l!==void 0)if(Array.isArray(s))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=s[m.materialIndex];for(let b=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));b<x;b+=3)a=oc(this,g,e,i,c,h,u,b,b+1,b+2),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=m.materialIndex,t.push(a))}else for(let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);p<v;p+=3)a=oc(this,s,e,i,c,h,u,p,p+1,p+2),a&&(a.faceIndex=Math.floor(p/3),t.push(a))}};function oc(n,e,t,i,a,r,s,o,l,c){n.getVertexPosition(o,nc),n.getVertexPosition(l,ic),n.getVertexPosition(c,ac);let h=(function(u,d,f,p,v,m,g,b){let x;if(x=d.side===1?p.intersectTriangle(g,m,v,!0,b):p.intersectTriangle(v,m,g,d.side===0,b),x===null)return null;sc.copy(b),sc.applyMatrix4(u.matrixWorld);let y=f.ray.origin.distanceTo(sc);return y<f.near||y>f.far?null:{distance:y,point:sc.clone(),object:u}})(n,e,t,i,nc,ic,ac,ym);if(h){let u=new T;Pa.getBarycoord(ym,nc,ic,ac,u),a&&(h.uv=Pa.getInterpolatedAttribute(a,o,l,c,u,new oe)),r&&(h.uv1=Pa.getInterpolatedAttribute(r,o,l,c,u,new oe)),s&&(h.normal=Pa.getInterpolatedAttribute(s,o,l,c,u,new T),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new T,materialIndex:0};Pa.getNormal(nc,ic,ac,d.normal),h.face=d,h.barycoord=u}return h}var fa=class n extends Ve{constructor(e=1,t=1,i=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:r,depthSegments:s};let o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,f=0;function p(v,m,g,b,x,y,M,_,S,C,P){let N=y/S,H=M/C,G=y/2,q=M/2,B=_/2,$=S+1,K=C+1,re=0,ie=0,ae=new T;for(let he=0;he<K;he++){let ee=he*H-q;for(let le=0;le<$;le++){let fe=le*N-G;ae[v]=fe*b,ae[m]=ee*x,ae[g]=B,c.push(ae.x,ae.y,ae.z),ae[v]=0,ae[m]=0,ae[g]=_>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(le/S),u.push(1-he/C),re+=1}}for(let he=0;he<C;he++)for(let ee=0;ee<S;ee++){let le=d+ee+$*he,fe=d+ee+$*(he+1),me=d+(ee+1)+$*(he+1),xe=d+(ee+1)+$*he;l.push(le,fe,xe),l.push(fe,me,xe),ie+=6}o.addGroup(f,ie,P),f+=ie,d+=re}p("z","y","x",-1,-1,i,t,e,s,r,0),p("z","y","x",1,-1,i,t,-e,s,r,1),p("x","z","y",1,1,e,i,t,a,s,2),p("x","z","y",1,-1,e,i,-t,a,s,3),p("x","y","z",1,-1,e,t,i,a,r,4),p("x","y","z",-1,-1,e,t,-i,a,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function so(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let a=n[t][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone():Array.isArray(a)?e[t][i]=a.slice():e[t][i]=a}}return e}function ti(n){let e={};for(let t=0;t<n.length;t++){let i=so(n[t]);for(let a in i)e[a]=i[a]}return e}function Gg(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var ba={clone:so,merge:ti},ft=class extends di{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=so(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let a=0;a<t.length;a++)i.push(t[a].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},hl=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=ao}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},nr=new T,_m=new oe,Mm=new oe,$t=class extends hl{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ro*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ys*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ro*Math.atan(Math.tan(.5*Ys*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nr.x,nr.y).multiplyScalar(-e/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(nr.x,nr.y).multiplyScalar(-e/nr.z)}getViewSize(e,t){return this.getViewBounds(e,_m,Mm),t.subVectors(Mm,_m)}setViewOffset(e,t,i,a,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ys*this.fov)/this.zoom,i=2*t,a=this.aspect*i,r=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*a/l,t-=s.offsetY*i/c,a*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Os=-90,vd=class extends yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new $t(Os,1,e,t);a.layers=this.layers,this.add(a);let r=new $t(Os,1,e,t);r.layers=this.layers,this.add(r);let s=new $t(Os,1,e,t);s.layers=this.layers,this.add(s);let o=new $t(Os,1,e,t);o.layers=this.layers,this.add(o);let l=new $t(Os,1,e,t);l.layers=this.layers,this.add(l);let c=new $t(Os,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,r,s,o,l]=t;for(let c of t)this.remove(c);if(e===ao)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Dc)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,a),e.render(t,r),e.setRenderTarget(i,1,a),e.render(t,s),e.setRenderTarget(i,2,a),e.render(t,o),e.setRenderTarget(i,3,a),e.render(t,l),e.setRenderTarget(i,4,a),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,a),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Fc=class extends En{constructor(e,t,i,a,r,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Qs,i,a,r,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xd=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Fc(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new fa(5,5,5),r=new ft({name:"CubemapFromEquirect",uniforms:so(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let s=new Be(a,r),o=t.minFilter;return t.minFilter===Ia&&(t.minFilter=xi),new vd(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,a){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,a);e.setRenderTarget(r)}},xu=new T,Ib=new T,Lb=new Ye,vi=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=xu.subVectors(i,t).cross(Ib.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(xu),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Lb.getNormalMatrix(e),a=this.coplanarPoint(xu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fr=new ui,lc=new T,oo=class{constructor(e=new vi,t=new vi,i=new vi,a=new vi,r=new vi,s=new vi){this.planes=[e,t,i,a,r,s]}set(e,t,i,a,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,a=e.elements,r=a[0],s=a[1],o=a[2],l=a[3],c=a[4],h=a[5],u=a[6],d=a[7],f=a[8],p=a[9],v=a[10],m=a[11],g=a[12],b=a[13],x=a[14],y=a[15];if(i[0].setComponents(l-r,d-c,m-f,y-g).normalize(),i[1].setComponents(l+r,d+c,m+f,y+g).normalize(),i[2].setComponents(l+s,d+h,m+p,y+b).normalize(),i[3].setComponents(l-s,d-h,m-p,y-b).normalize(),i[4].setComponents(l-o,d-u,m-v,y-x).normalize(),t===ao)i[5].setComponents(l+o,d+u,m+v,y+x).normalize();else{if(t!==Dc)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(e){return Fr.center.set(0,0,0),Fr.radius=.7071067811865476,Fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(lc.x=a.normal.x>0?e.max.x:e.min.x,lc.y=a.normal.y>0?e.max.y:e.min.y,lc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(lc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vg(){let n=null,e=!1,t=null,i=null;function a(r,s){t(r,s),i=n.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Db(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let a=e.get(t);if(a===void 0)e.set(t,(function(r,s){let o=r.array,l=r.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,l),r.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=r.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:c}})(t,i));else if(a.version<t.version){if(a.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,r),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],f=c[u];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let f=c[u];n.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}s.clearUpdateRanges()}s.onUploadCallback()})(a.buffer,t,i),a.version=t.version}}}}var tn=class n extends Ve{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let r=e/2,s=t/2,o=Math.floor(i),l=Math.floor(a),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let b=g*d-s;for(let x=0;x<c;x++){let y=x*u-r;p.push(y,-b,0),v.push(0,0,1),m.push(x/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let x=b+c*g,y=b+c*(g+1),M=b+1+c*(g+1),_=b+1+c*g;f.push(x,y,_),f.push(y,M,_)}this.setIndex(f),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Qe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},_e={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ua={basic:{uniforms:ti([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:ti([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ve(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:ti([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:ti([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:ti([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new ve(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:ti([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:ti([_e.points,_e.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:ti([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:ti([_e.common,_e.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:ti([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:ti([_e.sprite,_e.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:ti([_e.common,_e.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:ti([_e.lights,_e.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};ua.physical={uniforms:ti([ua.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var cc={r:0,b:0,g:0},Br=new da,Ub=new Pe;function kb(n,e,t,i,a,r,s){let o=new ve(0),l,c,h=r===!0?0:1,u=null,d=0,f=null;function p(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB(cc,Gg(n)),i.buffers.color.setClear(cc.r,cc.g,cc.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let g=!1,b=p(m);b===null?v(o,h):b&&b.isColor&&(v(b,1),g=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(m,g){let b=p(g);b&&(b.isCubeTexture||b.mapping===sh)?(c===void 0&&(c=new Be(new fa(1,1,1),new ft({name:"BackgroundCubeMaterial",uniforms:so(ua.backgroundCube.uniforms),vertexShader:ua.backgroundCube.vertexShader,fragmentShader:ua.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),Br.copy(g.backgroundRotation),Br.x*=-1,Br.y*=-1,Br.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ub.makeRotationFromEuler(Br)),c.material.toneMapped=nt.getTransfer(b.colorSpace)!==Mt,u===b&&d===b.version&&f===n.toneMapping||(c.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Be(new tn(2,2),new ft({name:"BackgroundMaterial",uniforms:so(ua.background.uniforms),vertexShader:ua.background.vertexShader,fragmentShader:ua.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=nt.getTransfer(b.colorSpace)!==Mt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),u===b&&d===b.version&&f===n.toneMapping||(l.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function Nb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=c(null),r=a,s=!1;function o(g){return n.bindVertexArray(g)}function l(g){return n.deleteVertexArray(g)}function c(g){let b=[],x=[],y=[];for(let M=0;M<t;M++)b[M]=0,x[M]=0,y[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:x,attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=r.newAttributes;for(let b=0,x=g.length;b<x;b++)g[b]=0}function u(g){d(g,0)}function d(g,b){let x=r.newAttributes,y=r.enabledAttributes,M=r.attributeDivisors;x[g]=1,y[g]===0&&(n.enableVertexAttribArray(g),y[g]=1),M[g]!==b&&(n.vertexAttribDivisor(g,b),M[g]=b)}function f(){let g=r.newAttributes,b=r.enabledAttributes;for(let x=0,y=b.length;x<y;x++)b[x]!==g[x]&&(n.disableVertexAttribArray(x),b[x]=0)}function p(g,b,x,y,M,_,S){S===!0?n.vertexAttribIPointer(g,b,x,M,_):n.vertexAttribPointer(g,b,x,y,M,_)}function v(){m(),s=!0,r!==a&&(r=a,o(r.object))}function m(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:function(g,b,x,y,M){let _=!1,S=(function(C,P,N){let H=N.wireframe===!0,G=i[C.id];G===void 0&&(G={},i[C.id]=G);let q=G[P.id];q===void 0&&(q={},G[P.id]=q);let B=q[H];return B===void 0&&(B=c(n.createVertexArray()),q[H]=B),B})(y,x,b);r!==S&&(r=S,o(r.object)),_=(function(C,P,N,H){let G=r.attributes,q=P.attributes,B=0,$=N.getAttributes();for(let K in $)if($[K].location>=0){let re=G[K],ie=q[K];if(ie===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor)),re===void 0||re.attribute!==ie||ie&&re.data!==ie.data)return!0;B++}return r.attributesNum!==B||r.index!==H})(g,y,x,M),_&&(function(C,P,N,H){let G={},q=P.attributes,B=0,$=N.getAttributes();for(let K in $)if($[K].location>=0){let re=q[K];re===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(re=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(re=C.instanceColor));let ie={};ie.attribute=re,re&&re.data&&(ie.data=re.data),G[K]=ie,B++}r.attributes=G,r.attributesNum=B,r.index=H})(g,y,x,M),M!==null&&e.update(M,n.ELEMENT_ARRAY_BUFFER),(_||s)&&(s=!1,(function(C,P,N,H){h();let G=H.attributes,q=N.getAttributes(),B=P.defaultAttributeValues;for(let $ in q){let K=q[$];if(K.location>=0){let re=G[$];if(re===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(re=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(re=C.instanceColor)),re!==void 0){let ie=re.normalized,ae=re.itemSize,he=e.get(re);if(he===void 0)continue;let ee=he.buffer,le=he.type,fe=he.bytesPerElement,me=le===n.INT||le===n.UNSIGNED_INT||re.gpuType===cf;if(re.isInterleavedBufferAttribute){let xe=re.data,A=xe.stride,E=re.offset;if(xe.isInstancedInterleavedBuffer){for(let F=0;F<K.locationSize;F++)d(K.location+F,xe.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let F=0;F<K.locationSize;F++)u(K.location+F);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let F=0;F<K.locationSize;F++)p(K.location+F,ae/K.locationSize,le,ie,A*fe,(E+ae/K.locationSize*F)*fe,me)}else{if(re.isInstancedBufferAttribute){for(let xe=0;xe<K.locationSize;xe++)d(K.location+xe,re.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let xe=0;xe<K.locationSize;xe++)u(K.location+xe);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let xe=0;xe<K.locationSize;xe++)p(K.location+xe,ae/K.locationSize,le,ie,ae*fe,ae/K.locationSize*xe*fe,me)}}else if(B!==void 0){let ie=B[$];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(K.location,ie);break;case 3:n.vertexAttrib3fv(K.location,ie);break;case 4:n.vertexAttrib4fv(K.location,ie);break;default:n.vertexAttrib1fv(K.location,ie)}}}}f()})(g,b,x,y),M!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in i){let b=i[g];for(let x in b){let y=b[x];for(let M in y)l(y[M].object),delete y[M];delete b[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let b=i[g.id];for(let x in b){let y=b[x];for(let M in y)l(y[M].object),delete y[M];delete b[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let b in i){let x=i[b];if(x[g.id]===void 0)continue;let y=x[g.id];for(let M in y)l(y[M].object),delete y[M];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function Ob(n,e,t){let i;function a(r,s,o){o!==0&&(n.drawArraysInstanced(i,r,s,o),t.update(s,i,o))}this.setMode=function(r){i=r},this.render=function(r,s){n.drawArrays(i,r,s),t.update(s,i,1)},this.renderInstances=a,this.renderMultiDraw=function(r,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,r,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(r,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<r.length;h++)a(r[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,r,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,i,1)}}}function Fb(n,e,t,i){let a;function r(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=r(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a},getMaxPrecision:r,textureFormatReadable:function(d){return d===ea||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let f=d===wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==or&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==$i&&!f)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function Bb(n){let e=this,t=null,i=0,a=!1,r=!1,s=new vi,o=new Ye,l={value:null,needsUpdate:!1};function c(h,u,d,f){let p=h!==null?h.length:0,v=null;if(p!==0){if(v=l.value,f!==!0||v===null){let m=d+4*p,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let b=0,x=d;b!==p;++b,x+=4)s.copy(h[b]).applyMatrix4(g,o),s.normal.toArray(v,x),v[x+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||a;return a=u,i=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let f=h.clippingPlanes,p=h.clipIntersection,v=h.clipShadows,m=n.get(h);if(!a||f===null||f.length===0||r&&!v)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=r?0:i,b=4*g,x=m.clippingState||null;l.value=x,x=c(f,u,b,d);for(let y=0;y!==b;++y)x[y]=t[y];m.clippingState=x,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=g}}}function zb(n){let e=new WeakMap;function t(a,r){return r===Bu?a.mapping=Qs:r===zu&&(a.mapping=$s),a}function i(a){let r=a.target;r.removeEventListener("dispose",i);let s=e.get(r);s!==void 0&&(e.delete(r),s.dispose())}return{get:function(a){if(a&&a.isTexture){let r=a.mapping;if(r===Bu||r===zu){if(e.has(a))return t(e.get(a).texture,a.mapping);{let s=a.image;if(s&&s.height>0){let o=new xd(s.height);return o.fromEquirectangularTexture(n,a),e.set(a,o),a.addEventListener("dispose",i),t(o.texture,a.mapping)}return null}}}return a},dispose:function(){e=new WeakMap}}}var pa=class extends hl{constructor(e=-1,t=1,i=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=i-e,s=i+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wm=[.125,.215,.35,.446,.526,.582],Wo=20,yu=new pa,Sm=new ve,_u=null,Mu=0,wu=0,Su=!1,Gr=(1+Math.sqrt(5))/2,Fs=1/Gr,Tm=[new T(-Gr,Fs,0),new T(Gr,Fs,0),new T(-Fs,0,Gr),new T(Fs,0,Gr),new T(0,Gr,-Fs),new T(0,Gr,Fs),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],Bc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,a=100){_u=this._renderer.getRenderTarget(),Mu=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,a,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_u,Mu,wu),this._renderer.xr.enabled=Su,e.scissorTest=!1,hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_u=this._renderer.getRenderTarget(),Mu=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:wi,format:ea,colorSpace:nn,depthBuffer:!1},a=Am(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Am(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+wm.length;for(let d=0;d<u;d++){let f=Math.pow(2,h);l.push(f);let p=1/f;d>s-4?p=wm[d-s+4-1]:d===0&&(p=0),c.push(p);let v=1/(f-2),m=-v,g=1+v,b=[m,m,g,m,g,g,m,m,g,g,m,g],x=6,y=6,M=3,_=2,S=1,C=new Float32Array(M*y*x),P=new Float32Array(_*y*x),N=new Float32Array(S*y*x);for(let G=0;G<x;G++){let q=G%3*2/3-1,B=G>2?0:-1,$=[q,B,0,q+2/3,B,0,q+2/3,B+1,0,q,B,0,q+2/3,B+1,0,q,B+1,0];C.set($,M*y*G),P.set(b,_*y*G);let K=[G,G,G,G,G,G];N.set(K,S*y*G)}let H=new Ve;H.setAttribute("position",new ht(C,M)),H.setAttribute("uv",new ht(P,_)),H.setAttribute("faceIndex",new ht(N,S)),o.push(H),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(r)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Wo),h=new T(0,1,0);return new ft({name:"SphericalGaussianBlur",defines:{n:Wo,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:gf(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return a}_compileMaterial(e){let t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,yu)}_sceneToCubeUV(e,t,i,a){let r=new $t(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Sm),l.toneMapping=0,l.autoClear=!1;let u=new Ot({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Be(new fa,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(Sm),f=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(r.up.set(0,s[v],0),r.lookAt(o[v],0,0)):m===1?(r.up.set(0,0,s[v]),r.lookAt(0,o[v],0)):(r.up.set(0,s[v],0),r.lookAt(0,0,o[v]));let g=this._cubeSize;hc(a,m*g,v>2?g:0,g,g),l.setRenderTarget(a),f&&l.render(d,r),l.render(e,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,a=e.mapping===Qs||e.mapping===$s;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Em());let r=a?this._cubemapMaterial:this._equirectMaterial,s=new Be(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;hc(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,yu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let a=this._lodPlanes.length;for(let r=1;r<a;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Tm[(a-r-1)%Tm.length];this._blur(e,r-1,r,s,o)}t.autoClear=i}_blur(e,t,i,a,r){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,a,"latitudinal",r),this._halfBlur(s,e,i,i,a,"longitudinal",r)}_halfBlur(e,t,i,a,r,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Be(this._lodPlanes[a],c),u=c.uniforms,d=this._sizeLods[i]-1,f=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,p=r/f,v=isFinite(r)?1+Math.floor(3*p):Wo;v>Wo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let y=0;y<Wo;++y){let M=y/p,_=Math.exp(-M*M/2);m.push(_),y===0?g+=_:y<v&&(g+=2*_)}for(let y=0;y<m.length;y++)m[y]=m[y]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=f,u.mipInt.value=b-i;let x=this._sizeLods[a];hc(t,3*x*(a>b-4?a-b+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,yu)}};function Am(n,e,t){let i=new Rn(n,e,t);return i.texture.mapping=sh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hc(n,e,t,i,a){n.viewport.set(e,t,i,a),n.scissor.set(e,t,i,a)}function Em(){return new ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gf(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Rm(){return new ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function gf(){return`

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
	`}function Gb(n){let e=new WeakMap,t=null;function i(a){let r=a.target;r.removeEventListener("dispose",i);let s=e.get(r);s!==void 0&&(e.delete(r),s.dispose())}return{get:function(a){if(a&&a.isTexture){let r=a.mapping,s=r===Bu||r===zu,o=r===Qs||r===$s;if(s||o){let l=e.get(a),c=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return t===null&&(t=new Bc(n)),l=s?t.fromEquirectangular(a,l):t.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),l.texture;if(l!==void 0)return l.texture;{let h=a.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,f=6;for(let p=0;p<f;p++)u[p]!==void 0&&d++;return d===f})(h)?(t===null&&(t=new Bc(n)),l=s?t.fromEquirectangular(a):t.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),a.addEventListener("dispose",i),l.texture):null}}}return a},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Vb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let a;switch(i){case"WEBGL_depth_texture":a=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=n.getExtension(i)}return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&$o("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function Hb(n,e,t,i){let a={},r=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let f=0,p=d.length;f<p;f++)e.remove(d[f])}c.removeEventListener("dispose",s),delete a[c.id];let h=r.get(c);h&&(e.remove(h),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let m=0,g=v.length;m<g;m+=3){let b=v[m+0],x=v[m+1],y=v[m+2];c.push(b,x,x,y,y,b)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let b=m+0,x=m+1,y=m+2;c.push(b,x,x,y,y,b)}}}let f=new(Bg(c)?Oc:Nc)(c,1);f.version=d;let p=r.get(l);p&&e.remove(p),r.set(l,f)}return{get:function(l,c){return a[c.id]===!0||(c.addEventListener("dispose",s),a[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],n.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let f=0,p=d.length;f<p;f++)e.update(d[f],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=r.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return r.get(l)}}}function Wb(n,e,t){let i,a,r;function s(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,a,o*r,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){a=o.type,r=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,a,o*r),t.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,a,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/r,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,a,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=l[f]*h[f];t.update(d,i,1)}}}function jb(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,a){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=a*(t/3);break;case n.LINES:e.lines+=a*(t/2);break;case n.LINE_STRIP:e.lines+=a*(t-1);break;case n.LINE_LOOP:e.lines+=a*t;break;case n.POINTS:e.points+=a*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function qb(n,e,t){let i=new WeakMap,a=new xt;return{update:function(r,s,o){let l=r.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===void 0||u.count!==h){let C=function(){_.dispose(),i.delete(s),s.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,p=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],m=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],b=0;d===!0&&(b=1),f===!0&&(b=2),p===!0&&(b=3);let x=s.attributes.position.count*b,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*y*4*h),_=new kc(M,x,y,h);_.type=$i,_.needsUpdate=!0;let S=4*b;for(let P=0;P<h;P++){let N=v[P],H=m[P],G=g[P],q=x*y*4*P;for(let B=0;B<N.count;B++){let $=B*S;d===!0&&(a.fromBufferAttribute(N,B),M[q+$+0]=a.x,M[q+$+1]=a.y,M[q+$+2]=a.z,M[q+$+3]=0),f===!0&&(a.fromBufferAttribute(H,B),M[q+$+4]=a.x,M[q+$+5]=a.y,M[q+$+6]=a.z,M[q+$+7]=0),p===!0&&(a.fromBufferAttribute(G,B),M[q+$+8]=a.x,M[q+$+9]=a.y,M[q+$+10]=a.z,M[q+$+11]=G.itemSize===4?a.w:1)}}u={count:h,texture:_,size:new oe(x,y)},i.set(s,u),s.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let d=0;for(let p=0;p<l.length;p++)d+=l[p];let f=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",f),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function Xb(n,e,t,i){let a=new WeakMap;function r(s){let o=s.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(a.get(c)!==o&&(e.update(c),a.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",r)===!1&&s.addEventListener("dispose",r),a.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),a.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;a.get(h)!==o&&(h.update(),a.set(h,o))}return c},dispose:function(){a=new WeakMap}}}var zc=class extends En{constructor(e,t,i,a,r,s,o,l,c,h=1026){if(h!==ol&&h!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ol&&(i=jr),i===void 0&&h===to&&(i=eo),super(null,a,r,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:hi,this.minFilter=l!==void 0?l:hi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Hg=new En,Cm=new zc(1,1),Wg=new kc,jg=new bd,qg=new Fc,Pm=[],Im=[],Lm=new Float32Array(16),Dm=new Float32Array(9),Um=new Float32Array(4);function fo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let a=e*t,r=Pm[a];if(r===void 0&&(r=new Float32Array(a),Pm[a]=r),e!==0){i.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(r,o)}return r}function xn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function yn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function hh(n,e){let t=Im[e];t===void 0&&(t=new Int32Array(e),Im[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Kb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yb(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2fv(this.addr,e),yn(t,e)}}function Jb(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;n.uniform3fv(this.addr,e),yn(t,e)}}function Zb(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4fv(this.addr,e),yn(t,e)}}function Qb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,i))return;Um.set(i),n.uniformMatrix2fv(this.addr,!1,Um),yn(t,i)}}function $b(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,i))return;Dm.set(i),n.uniformMatrix3fv(this.addr,!1,Dm),yn(t,i)}}function ev(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,i))return;Lm.set(i),n.uniformMatrix4fv(this.addr,!1,Lm),yn(t,i)}}function tv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function nv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2iv(this.addr,e),yn(t,e)}}function iv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3iv(this.addr,e),yn(t,e)}}function av(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4iv(this.addr,e),yn(t,e)}}function rv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function sv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2uiv(this.addr,e),yn(t,e)}}function ov(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3uiv(this.addr,e),yn(t,e)}}function lv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4uiv(this.addr,e),yn(t,e)}}function cv(n,e,t){let i=this.cache,a=t.allocateTextureUnit(),r;i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),this.type===n.SAMPLER_2D_SHADOW?(Cm.compareFunction=515,r=Cm):r=Hg,t.setTexture2D(e||r,a)}function hv(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||jg,a)}function uv(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(e||qg,a)}function dv(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Wg,a)}function fv(n,e){n.uniform1fv(this.addr,e)}function pv(n,e){let t=fo(e,this.size,2);n.uniform2fv(this.addr,t)}function mv(n,e){let t=fo(e,this.size,3);n.uniform3fv(this.addr,t)}function gv(n,e){let t=fo(e,this.size,4);n.uniform4fv(this.addr,t)}function bv(n,e){let t=fo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function vv(n,e){let t=fo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function xv(n,e){let t=fo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function yv(n,e){n.uniform1iv(this.addr,e)}function _v(n,e){n.uniform2iv(this.addr,e)}function Mv(n,e){n.uniform3iv(this.addr,e)}function wv(n,e){n.uniform4iv(this.addr,e)}function Sv(n,e){n.uniform1uiv(this.addr,e)}function Tv(n,e){n.uniform2uiv(this.addr,e)}function Av(n,e){n.uniform3uiv(this.addr,e)}function Ev(n,e){n.uniform4uiv(this.addr,e)}function Rv(n,e,t){let i=this.cache,a=e.length,r=hh(t,a);xn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let s=0;s!==a;++s)t.setTexture2D(e[s]||Hg,r[s])}function Cv(n,e,t){let i=this.cache,a=e.length,r=hh(t,a);xn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||jg,r[s])}function Pv(n,e,t){let i=this.cache,a=e.length,r=hh(t,a);xn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let s=0;s!==a;++s)t.setTextureCube(e[s]||qg,r[s])}function Iv(n,e,t){let i=this.cache,a=e.length,r=hh(t,a);xn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||Wg,r[s])}var yd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(a){switch(a){case 5126:return Kb;case 35664:return Yb;case 35665:return Jb;case 35666:return Zb;case 35674:return Qb;case 35675:return $b;case 35676:return ev;case 5124:case 35670:return tv;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return av;case 5125:return rv;case 36294:return sv;case 36295:return ov;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return dv}})(t.type)}},_d=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(a){switch(a){case 5126:return fv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return bv;case 35675:return vv;case 35676:return xv;case 5124:case 35670:return yv;case 35667:case 35671:return _v;case 35668:case 35672:return Mv;case 35669:case 35673:return wv;case 5125:return Sv;case 36294:return Tv;case 36295:return Av;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Iv}})(t.type)}},Md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let r=0,s=a.length;r!==s;++r){let o=a[r];o.setValue(e,t[o.id],i)}}},Tu=/(\w+)(\])?(\[|\.)?/g;function km(n,e){n.seq.push(e),n.map[e.id]=e}function Lv(n,e,t){let i=n.name,a=i.length;for(Tu.lastIndex=0;;){let r=Tu.exec(i),s=Tu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===a){km(t,c===void 0?new yd(o,n,e):new _d(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new Md(o),km(t,h)),t=h}}}var Zs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let r=e.getActiveUniform(t,a);Lv(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,i,a){let r=this.map[t];r!==void 0&&r.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let r=0,s=t.length;r!==s;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,r=e.length;a!==r;++a){let s=e[a];s.id in t&&i.push(s)}return i}};function Nm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Dv=0,Om=new Ye;function Fm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=n.getShaderInfoLog(e).trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let s=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let f=u;f<d;f++){let p=f+1;h.push(`${p===l?">":" "} ${p}: ${c[f]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return a}function Uv(n,e){let t=(function(i){nt._getMatrix(Om,nt.workingColorSpace,i);let a=`mat3( ${Om.elements.map((r=>r.toFixed(4)))} )`;switch(nt.getTransfer(i)){case ch:return[a,"LinearTransferOETF"];case Mt:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[a,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function kv(n,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uc=new T;function Nv(){return nt.getLuminanceCoefficients(uc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${uc.x.toFixed(4)}, ${uc.y.toFixed(4)}, ${uc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jo(n){return n!==""}function Bm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function wd(n){return n.replace(Ov,Bv)}var Fv=new Map;function Bv(n,e){let t=Qe[e];if(t===void 0){let i=Fv.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return wd(t)}var zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gm(n){return n.replace(zv,Gv)}function Gv(n,e,t,i){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Vm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Vv(n,e,t,i){let a=n.getContext(),r=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(H){let G="SHADOWMAP_TYPE_BASIC";return H.shadowMapType===1?G="SHADOWMAP_TYPE_PCF":H.shadowMapType===2?G="SHADOWMAP_TYPE_PCF_SOFT":H.shadowMapType===3&&(G="SHADOWMAP_TYPE_VSM"),G})(t),c=(function(H){let G="ENVMAP_TYPE_CUBE";if(H.envMap)switch(H.envMapMode){case Qs:case $s:G="ENVMAP_TYPE_CUBE";break;case sh:G="ENVMAP_TYPE_CUBE_UV"}return G})(t),h=(function(H){let G="ENVMAP_MODE_REFLECTION";return H.envMap&&H.envMapMode===$s&&(G="ENVMAP_MODE_REFRACTION"),G})(t),u=(function(H){let G="ENVMAP_BLENDING_NONE";if(H.envMap)switch(H.combine){case 0:G="ENVMAP_BLENDING_MULTIPLY";break;case 1:G="ENVMAP_BLENDING_MIX";break;case 2:G="ENVMAP_BLENDING_ADD"}return G})(t),d=(function(H){let G=H.envMapCubeUVHeight;if(G===null)return null;let q=Math.log2(G)-2,B=1/G;return{texelWidth:1/(3*Math.max(Math.pow(2,q),112)),texelHeight:B,maxMip:q}})(t),f=(function(H){return[H.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",H.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)})(t),p=(function(H){let G=[];for(let q in H){let B=H[q];B!==!1&&G.push("#define "+q+" "+B)}return G.join(`
`)})(r),v=a.createProgram(),m,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jo).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jo).join(`
`),g.length>0&&(g+=`
`)):(m=[Vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),g=[Vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Qe.tonemapping_pars_fragment:"",t.toneMapping!==0?kv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Uv("linearToOutputTexel",t.outputColorSpace),Nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),s=wd(s),s=Bm(s,t),s=zm(s,t),o=wd(o),o=Bm(o,t),o=zm(o,t),s=Gm(s),o=Gm(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===tm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=b+m+s,y=b+g+o,M=Nm(a,a.VERTEX_SHADER,x),_=Nm(a,a.FRAGMENT_SHADER,y);function S(H){if(n.debug.checkShaderErrors){let G=a.getProgramInfoLog(v).trim(),q=a.getShaderInfoLog(M).trim(),B=a.getShaderInfoLog(_).trim(),$=!0,K=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,v,M,_);else{let re=Fm(a,M,"vertex"),ie=Fm(a,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+G+`
`+re+`
`+ie)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):q!==""&&B!==""||(K=!1);K&&(H.diagnostics={runnable:$,programLog:G,vertexShader:{log:q,prefix:m},fragmentShader:{log:B,prefix:g}})}a.deleteShader(M),a.deleteShader(_),C=new Zs(a,v),P=(function(G,q){let B={},$=G.getProgramParameter(q,G.ACTIVE_ATTRIBUTES);for(let K=0;K<$;K++){let re=G.getActiveAttrib(q,K),ie=re.name,ae=1;re.type===G.FLOAT_MAT2&&(ae=2),re.type===G.FLOAT_MAT3&&(ae=3),re.type===G.FLOAT_MAT4&&(ae=4),B[ie]={type:re.type,location:G.getAttribLocation(q,ie),locationSize:ae}}return B})(a,v)}let C,P;a.attachShader(v,M),a.attachShader(v,_),t.index0AttributeName!==void 0?a.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v),this.getUniforms=function(){return C===void 0&&S(this),C},this.getAttributes=function(){return P===void 0&&S(this),P};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=a.getProgramParameter(v,37297)),N},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=_,this}var Hv=0,Sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(a)===!1&&(s.add(a),a.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Td(e),t.set(e,i)),i}},Td=class{constructor(e){this.id=Hv++,this.code=e,this.usedTimes=0}};function Wv(n,e,t,i,a,r,s){let o=new cl,l=new Sd,c=new Set,h=[],u=a.logarithmicDepthBuffer,d=a.vertexTextures,f=a.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,b,x,y){let M=x.fog,_=y.geometry,S=m.isMeshStandardMaterial?x.environment:null,C=(m.isMeshStandardMaterial?t:e).get(m.envMap||S),P=C&&C.mapping===sh?C.image.height:null,N=p[m.type];m.precision!==null&&(f=a.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));let H=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,G=H!==void 0?H.length:0,q,B,$,K,re=0;if(_.morphAttributes.position!==void 0&&(re=1),_.morphAttributes.normal!==void 0&&(re=2),_.morphAttributes.color!==void 0&&(re=3),N){let la=ua[N];q=la.vertexShader,B=la.fragmentShader}else q=m.vertexShader,B=m.fragmentShader,l.update(m),$=l.getVertexShaderID(m),K=l.getFragmentShaderID(m);let ie=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),he=y.isInstancedMesh===!0,ee=y.isBatchedMesh===!0,le=!!m.map,fe=!!m.matcap,me=!!C,xe=!!m.aoMap,A=!!m.lightMap,E=!!m.bumpMap,F=!!m.normalMap,O=!!m.displacementMap,L=!!m.emissiveMap,U=!!m.metalnessMap,w=!!m.roughnessMap,D=m.anisotropy>0,V=m.clearcoat>0,k=m.dispersion>0,I=m.iridescence>0,W=m.sheen>0,Y=m.transmission>0,z=D&&!!m.anisotropyMap,j=V&&!!m.clearcoatMap,te=V&&!!m.clearcoatNormalMap,pe=V&&!!m.clearcoatRoughnessMap,be=I&&!!m.iridescenceMap,Te=I&&!!m.iridescenceThicknessMap,Re=W&&!!m.sheenColorMap,ce=W&&!!m.sheenRoughnessMap,Me=!!m.specularMap,je=!!m.specularColorMap,Oe=!!m.specularIntensityMap,we=Y&&!!m.transmissionMap,Ee=Y&&!!m.thicknessMap,pt=!!m.gradientMap,Rt=!!m.alphaMap,dn=m.alphaTest>0,On=!!m.alphaHash,ci=!!m.extensions,Hi=0;m.toneMapped&&(ie!==null&&ie.isXRRenderTarget!==!0||(Hi=n.toneMapping));let X={shaderID:N,shaderType:m.type,shaderName:m.name,vertexShader:q,fragmentShader:B,defines:m.defines,customVertexShaderID:$,customFragmentShaderID:K,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:ee,batchingColor:ee&&y._colorsTexture!==null,instancing:he,instancingColor:he&&y.instanceColor!==null,instancingMorph:he&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:nn,alphaToCoverage:!!m.alphaToCoverage,map:le,matcap:fe,envMap:me,envMapMode:me&&C.mapping,envMapCubeUVHeight:P,aoMap:xe,lightMap:A,bumpMap:E,normalMap:F,displacementMap:d&&O,emissiveMap:L,normalMapObjectSpace:F&&m.normalMapType===1,normalMapTangentSpace:F&&m.normalMapType===0,metalnessMap:U,roughnessMap:w,anisotropy:D,anisotropyMap:z,clearcoat:V,clearcoatMap:j,clearcoatNormalMap:te,clearcoatRoughnessMap:pe,dispersion:k,iridescence:I,iridescenceMap:be,iridescenceThicknessMap:Te,sheen:W,sheenColorMap:Re,sheenRoughnessMap:ce,specularMap:Me,specularColorMap:je,specularIntensityMap:Oe,transmission:Y,transmissionMap:we,thicknessMap:Ee,gradientMap:pt,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Rt,alphaTest:dn,alphaHash:On,combine:m.combine,mapUv:le&&v(m.map.channel),aoMapUv:xe&&v(m.aoMap.channel),lightMapUv:A&&v(m.lightMap.channel),bumpMapUv:E&&v(m.bumpMap.channel),normalMapUv:F&&v(m.normalMap.channel),displacementMapUv:O&&v(m.displacementMap.channel),emissiveMapUv:L&&v(m.emissiveMap.channel),metalnessMapUv:U&&v(m.metalnessMap.channel),roughnessMapUv:w&&v(m.roughnessMap.channel),anisotropyMapUv:z&&v(m.anisotropyMap.channel),clearcoatMapUv:j&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:te&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:ce&&v(m.sheenRoughnessMap.channel),specularMapUv:Me&&v(m.specularMap.channel),specularColorMapUv:je&&v(m.specularColorMap.channel),specularIntensityMapUv:Oe&&v(m.specularIntensityMap.channel),transmissionMapUv:we&&v(m.transmissionMap.channel),thicknessMapUv:Ee&&v(m.thicknessMap.channel),alphaMapUv:Rt&&v(m.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(F||D),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!_.attributes.uv&&(le||Rt),fog:!!M,useFog:m.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ae,skinning:y.isSkinnedMesh===!0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:re,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Hi,decodeVideoTexture:le&&m.map.isVideoTexture===!0&&nt.getTransfer(m.map.colorSpace)===Mt,decodeVideoTextureEmissive:L&&m.emissiveMap.isVideoTexture===!0&&nt.getTransfer(m.emissiveMap.colorSpace)===Mt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ci&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ci&&m.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return X.vertexUv1s=c.has(1),X.vertexUv2s=c.has(2),X.vertexUv3s=c.has(3),c.clear(),X},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let b in m.defines)g.push(b),g.push(m.defines[b]);return m.isRawShaderMaterial===!1&&((function(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)})(g,m),(function(b,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),b.push(o.mask)})(g,m),g.push(n.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=p[m.type],b;if(g){let x=ua[g];b=ba.clone(x.uniforms)}else b=m.uniforms;return b},acquireProgram:function(m,g){let b;for(let x=0,y=h.length;x<y;x++){let M=h[x];if(M.cacheKey===g){b=M,++b.usedTimes;break}}return b===void 0&&(b=new Vv(n,g,m,r),h.push(b)),b},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function jv(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function qv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Hm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wm(){let n=[],e=0,t=[],i=[],a=[];function r(s,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:a,init:function(){e=0,t.length=0,i.length=0,a.length=0},push:function(s,o,l,c,h,u){let d=r(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?a.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=r(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?a.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||qv),i.length>1&&i.sort(o||Hm),a.length>1&&a.sort(o||Hm)}}}function Xv(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),a;return i===void 0?(a=new Wm,n.set(e,[a])):t>=i.length?(a=new Wm,i.push(a)):a=i[t],a},dispose:function(){n=new WeakMap}}}function Kv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new ve};break;case"SpotLight":t={position:new T,direction:new T,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new T,halfWidth:new T,halfHeight:new T}}return n[e.id]=t,t}}}var Yv=0;function Jv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Zv(n){let e=new Kv,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new T);let a=new T,r=new Pe,s=new Pe;return{setup:function(o){let l=0,c=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,d=0,f=0,p=0,v=0,m=0,g=0,b=0,x=0,y=0,M=0;o.sort(Jv);for(let S=0,C=o.length;S<C;S++){let P=o[S],N=P.color,H=P.intensity,G=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=N.r*H,c+=N.g*H,h+=N.b*H;else if(P.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(P.sh.coefficients[B],H);M++}else if(P.isDirectionalLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,K=t.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.directionalShadow[u]=K,i.directionalShadowMap[u]=q,i.directionalShadowMatrix[u]=P.shadow.matrix,m++}i.directional[u]=B,u++}else if(P.isSpotLight){let B=e.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(N).multiplyScalar(H),B.distance=G,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,i.spot[f]=B;let $=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,$.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[f]=$.matrix,P.castShadow){let K=t.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.spotShadow[f]=K,i.spotShadowMap[f]=q,b++}f++}else if(P.isRectAreaLight){let B=e.get(P);B.color.copy(N).multiplyScalar(H),B.halfWidth.set(.5*P.width,0,0),B.halfHeight.set(0,.5*P.height,0),i.rectArea[p]=B,p++}else if(P.isPointLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let $=P.shadow,K=t.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,K.shadowCameraNear=$.camera.near,K.shadowCameraFar=$.camera.far,i.pointShadow[d]=K,i.pointShadowMap[d]=q,i.pointShadowMatrix[d]=P.shadow.matrix,g++}i.point[d]=B,d++}else if(P.isHemisphereLight){let B=e.get(P);B.skyColor.copy(P.color).multiplyScalar(H),B.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[v]=B,v++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let _=i.hash;_.directionalLength===u&&_.pointLength===d&&_.spotLength===f&&_.rectAreaLength===p&&_.hemiLength===v&&_.numDirectionalShadows===m&&_.numPointShadows===g&&_.numSpotShadows===b&&_.numSpotMaps===x&&_.numLightProbes===M||(i.directional.length=u,i.spot.length=f,i.rectArea.length=p,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=b+x-y,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=M,_.directionalLength=u,_.pointLength=d,_.spotLength=f,_.rectAreaLength=p,_.hemiLength=v,_.numDirectionalShadows=m,_.numPointShadows=g,_.numSpotShadows=b,_.numSpotMaps=x,_.numLightProbes=M,i.version=Yv++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,f=0,p=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let g=o[v];if(g.isDirectionalLight){let b=i.directional[c];b.direction.setFromMatrixPosition(g.matrixWorld),a.setFromMatrixPosition(g.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(p),c++}else if(g.isSpotLight){let b=i.spot[u];b.position.setFromMatrixPosition(g.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(g.matrixWorld),a.setFromMatrixPosition(g.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(p),u++}else if(g.isRectAreaLight){let b=i.rectArea[d];b.position.setFromMatrixPosition(g.matrixWorld),b.position.applyMatrix4(p),s.identity(),r.copy(g.matrixWorld),r.premultiply(p),s.extractRotation(r),b.halfWidth.set(.5*g.width,0,0),b.halfHeight.set(0,.5*g.height,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let b=i.point[h];b.position.setFromMatrixPosition(g.matrixWorld),b.position.applyMatrix4(p),h++}else if(g.isHemisphereLight){let b=i.hemi[f];b.direction.setFromMatrixPosition(g.matrixWorld),b.direction.transformDirection(p),f++}}},state:i}}function jm(n){let e=new Zv(n),t=[],i=[],a={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(r){a.camera=r,t.length=0,i.length=0},state:a,setupLights:function(){e.setup(t)},setupLightsView:function(r){e.setupView(t,r)},pushLight:function(r){t.push(r)},pushShadow:function(r){i.push(r)}}}function Qv(n){let e=new WeakMap;return{get:function(t,i=0){let a=e.get(t),r;return a===void 0?(r=new jm(n),e.set(t,[r])):i>=a.length?(r=new jm(n),a.push(r)):r=a[i],r},dispose:function(){e=new WeakMap}}}var Ad=class extends di{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ed=class extends di{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $v(n,e,t){let i=new oo,a=new oe,r=new oe,s=new xt,o=new Ad({depthPacking:3201}),l=new Ed,c={},h=t.maxTextureSize,u={[sf]:1,[rh]:0,[Xn]:2},d=new ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ve;p.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Be(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function b(_,S){let C=e.update(v);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Rn(a.x,a.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(S,null,C,d,v,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(S,null,C,f,v,null)}function x(_,S,C,P){let N=null,H=C.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(H!==void 0)N=H;else if(N=C.isPointLight===!0?l:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let G=N.uuid,q=S.uuid,B=c[G];B===void 0&&(B={},c[G]=B);let $=B[q];$===void 0&&($=N.clone(),B[q]=$,S.addEventListener("dispose",M)),N=$}return N.visible=S.visible,N.wireframe=S.wireframe,N.side=P===3?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:u[S.side],N.alphaMap=S.alphaMap,N.alphaTest=S.alphaTest,N.map=S.map,N.clipShadows=S.clipShadows,N.clippingPlanes=S.clippingPlanes,N.clipIntersection=S.clipIntersection,N.displacementMap=S.displacementMap,N.displacementScale=S.displacementScale,N.displacementBias=S.displacementBias,N.wireframeLinewidth=S.wireframeLinewidth,N.linewidth=S.linewidth,C.isPointLight===!0&&N.isMeshDistanceMaterial===!0&&(n.properties.get(N).light=C),N}function y(_,S,C,P,N){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&N===3)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,_.matrixWorld);let G=e.update(_),q=_.material;if(Array.isArray(q)){let B=G.groups;for(let $=0,K=B.length;$<K;$++){let re=B[$],ie=q[re.materialIndex];if(ie&&ie.visible){let ae=x(_,ie,P,N);_.onBeforeShadow(n,_,S,C,G,ae,re),n.renderBufferDirect(C,null,G,ae,_,re),_.onAfterShadow(n,_,S,C,G,ae,re)}}}else if(q.visible){let B=x(_,q,P,N);_.onBeforeShadow(n,_,S,C,G,B,null),n.renderBufferDirect(C,null,G,B,_,null),_.onAfterShadow(n,_,S,C,G,B,null)}}let H=_.children;for(let G=0,q=H.length;G<q;G++)y(H[G],S,C,P,N)}function M(_){_.target.removeEventListener("dispose",M);for(let S in c){let C=c[S],P=_.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}this.render=function(_,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let P=n.getRenderTarget(),N=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),G=n.state;G.setBlending(0),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let q=g!==3&&this.type===3,B=g===3&&this.type!==3;for(let $=0,K=_.length;$<K;$++){let re=_[$],ie=re.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;a.copy(ie.mapSize);let ae=ie.getFrameExtents();if(a.multiply(ae),r.copy(ie.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(r.x=Math.floor(h/ae.x),a.x=r.x*ae.x,ie.mapSize.x=r.x),a.y>h&&(r.y=Math.floor(h/ae.y),a.y=r.y*ae.y,ie.mapSize.y=r.y)),ie.map===null||q===!0||B===!0){let ee=this.type!==3?{minFilter:hi,magFilter:hi}:{};ie.map!==null&&ie.map.dispose(),ie.map=new Rn(a.x,a.y,ee),ie.map.texture.name=re.name+".shadowMap",ie.camera.updateProjectionMatrix()}n.setRenderTarget(ie.map),n.clear();let he=ie.getViewportCount();for(let ee=0;ee<he;ee++){let le=ie.getViewport(ee);s.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),G.viewport(s),ie.updateMatrices(re,ee),i=ie.getFrustum(),y(S,C,ie.camera,re,this.type)}ie.isPointLightShadow!==!0&&this.type===3&&b(ie,C),ie.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,N,H)}}var ex={[eb]:1,[nb]:6,[ab]:7,[ib]:5,[tb]:0,[sb]:2,[ob]:4,[rb]:3};function tx(n,e){let t=new function(){let w=!1,D=new xt,V=null,k=new xt(0,0,0,0);return{setMask:function(I){V===I||w||(n.colorMask(I,I,I,I),V=I)},setLocked:function(I){w=I},setClear:function(I,W,Y,z,j){j===!0&&(I*=z,W*=z,Y*=z),D.set(I,W,Y,z),k.equals(D)===!1&&(n.clearColor(I,W,Y,z),k.copy(D))},reset:function(){w=!1,V=null,k.set(-1,0,0,0)}}},i=new function(){let w=!1,D=!1,V=null,k=null,I=null;return{setReversed:function(W){if(D!==W){let Y=e.get("EXT_clip_control");D?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT);let z=I;I=null,this.setClear(z)}D=W},getReversed:function(){return D},setTest:function(W){W?me(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(W){V===W||w||(n.depthMask(W),V=W)},setFunc:function(W){if(D&&(W=ex[W]),k!==W){switch(W){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}k=W}},setLocked:function(W){w=W},setClear:function(W){I!==W&&(D&&(W=1-W),n.clearDepth(W),I=W)},reset:function(){w=!1,V=null,k=null,I=null,D=!1}}},a=new function(){let w=!1,D=null,V=null,k=null,I=null,W=null,Y=null,z=null,j=null;return{setTest:function(te){w||(te?me(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(te){D===te||w||(n.stencilMask(te),D=te)},setFunc:function(te,pe,be){V===te&&k===pe&&I===be||(n.stencilFunc(te,pe,be),V=te,k=pe,I=be)},setOp:function(te,pe,be){W===te&&Y===pe&&z===be||(n.stencilOp(te,pe,be),W=te,Y=pe,z=be)},setLocked:function(te){w=te},setClear:function(te){j!==te&&(n.clearStencil(te),j=te)},reset:function(){w=!1,D=null,V=null,k=null,I=null,W=null,Y=null,z=null,j=null}}},r=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,p=null,v=null,m=null,g=null,b=null,x=null,y=new ve(0,0,0),M=0,_=!1,S=null,C=null,P=null,N=null,H=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,B=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec($)[1]),q=B>=1):$.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),q=B>=2);let K=null,re={},ie=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),he=new xt().fromArray(ie),ee=new xt().fromArray(ae);function le(w,D,V,k){let I=new Uint8Array(4),W=n.createTexture();n.bindTexture(w,W),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Y=0;Y<V;Y++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(D,0,n.RGBA,1,1,k,0,n.RGBA,n.UNSIGNED_BYTE,I):n.texImage2D(D+Y,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,I);return W}let fe={};function me(w){o[w]!==!0&&(n.enable(w),o[w]=!0)}function xe(w){o[w]!==!1&&(n.disable(w),o[w]=!1)}fe[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),a.setClear(0),me(n.DEPTH_TEST),i.setFunc(3),O(!1),L(1),me(n.CULL_FACE),F(0);let A={[Vr]:n.FUNC_ADD,[B1]:n.FUNC_SUBTRACT,[z1]:n.FUNC_REVERSE_SUBTRACT};A[103]=n.MIN,A[104]=n.MAX;let E={[G1]:n.ZERO,[V1]:n.ONE,[H1]:n.SRC_COLOR,[Ou]:n.SRC_ALPHA,[Y1]:n.SRC_ALPHA_SATURATE,[X1]:n.DST_COLOR,[j1]:n.DST_ALPHA,[W1]:n.ONE_MINUS_SRC_COLOR,[Fu]:n.ONE_MINUS_SRC_ALPHA,[K1]:n.ONE_MINUS_DST_COLOR,[q1]:n.ONE_MINUS_DST_ALPHA,[J1]:n.CONSTANT_COLOR,[Z1]:n.ONE_MINUS_CONSTANT_COLOR,[Q1]:n.CONSTANT_ALPHA,[$1]:n.ONE_MINUS_CONSTANT_ALPHA};function F(w,D,V,k,I,W,Y,z,j,te){if(w!==0){if(d===!1&&(me(n.BLEND),d=!0),w===5)I=I||D,W=W||V,Y=Y||k,D===p&&I===g||(n.blendEquationSeparate(A[D],A[I]),p=D,g=I),V===v&&k===m&&W===b&&Y===x||(n.blendFuncSeparate(E[V],E[k],E[W],E[Y]),v=V,m=k,b=W,x=Y),z.equals(y)!==!1&&j===M||(n.blendColor(z.r,z.g,z.b,j),y.copy(z),M=j),f=w,_=!1;else if(w!==f||te!==_){if(p===Vr&&g===Vr||(n.blendEquation(n.FUNC_ADD),p=Vr,g=Vr),te)switch(w){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}v=null,m=null,b=null,x=null,y.set(0,0,0),M=0,f=w,_=te}}else d===!0&&(xe(n.BLEND),d=!1)}function O(w){S!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),S=w)}function L(w){w!==0?(me(n.CULL_FACE),w!==C&&(w===1?n.cullFace(n.BACK):w===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),C=w}function U(w,D,V){w?(me(n.POLYGON_OFFSET_FILL),N===D&&H===V||(n.polygonOffset(D,V),N=D,H=V)):xe(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:a},enable:me,disable:xe,bindFramebuffer:function(w,D){return l[w]!==D&&(n.bindFramebuffer(w,D),l[w]=D,w===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=D),w===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=D),!0)},drawBuffers:function(w,D){let V=h,k=!1;if(w){V=c.get(D),V===void 0&&(V=[],c.set(D,V));let I=w.textures;if(V.length!==I.length||V[0]!==n.COLOR_ATTACHMENT0){for(let W=0,Y=I.length;W<Y;W++)V[W]=n.COLOR_ATTACHMENT0+W;V.length=I.length,k=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,k=!0);k&&n.drawBuffers(V)},useProgram:function(w){return u!==w&&(n.useProgram(w),u=w,!0)},setBlending:F,setMaterial:function(w,D){w.side===2?xe(n.CULL_FACE):me(n.CULL_FACE);let V=w.side===1;D&&(V=!V),O(V),w.blending===1&&w.transparent===!1?F(0):F(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),i.setFunc(w.depthFunc),i.setTest(w.depthTest),i.setMask(w.depthWrite),t.setMask(w.colorWrite);let k=w.stencilWrite;a.setTest(k),k&&(a.setMask(w.stencilWriteMask),a.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),a.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),U(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:O,setCullFace:L,setLineWidth:function(w){w!==P&&(q&&n.lineWidth(w),P=w)},setPolygonOffset:U,setScissorTest:function(w){w?me(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=n.TEXTURE0+G-1),K!==w&&(n.activeTexture(w),K=w)},bindTexture:function(w,D,V){V===void 0&&(V=K===null?n.TEXTURE0+G-1:K);let k=re[V];k===void 0&&(k={type:void 0,texture:void 0},re[V]=k),k.type===w&&k.texture===D||(K!==V&&(n.activeTexture(V),K=V),n.bindTexture(w,D||fe[w]),k.type=w,k.texture=D)},unbindTexture:function(){let w=re[K];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,D){let V=s.get(D);V===void 0&&(V=new WeakMap,s.set(D,V));let k=V.get(w);k===void 0&&(k=n.getUniformBlockIndex(D,w.name),V.set(w,k))},uniformBlockBinding:function(w,D){let V=s.get(D).get(w);r.get(D)!==V&&(n.uniformBlockBinding(D,V,w.__bindingPointIndex),r.set(D,V))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){he.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),he.copy(w))},viewport:function(w){ee.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),ee.copy(w))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},K=null,re={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,p=null,v=null,m=null,g=null,b=null,x=null,y=new ve(0,0,0),M=0,_=!1,S=null,C=null,P=null,N=null,H=null,he.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),a.reset()}}}function qm(n,e,t,i){let a=(function(r){switch(r){case or:case Cg:return{byteLength:1,components:1};case sl:case Pg:case wi:return{byteLength:2,components:1};case hf:case uf:return{byteLength:2,components:4};case jr:case cf:case $i:return{byteLength:4,components:1};case Ig:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)})(i);switch(t){case Lg:case Ug:return n*e;case kg:return n*e*2;case df:case ff:return n*e/a.components*a.byteLength;case Ng:case pf:return n*e*2/a.components*a.byteLength;case Dg:return n*e*3/a.components*a.byteLength;case ea:case mf:return n*e*4/a.components*a.byteLength;case Ec:case Rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cc:case Pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vu:case Wu:return Math.max(n,16)*Math.max(e,8)/4;case Gu:case Hu:return Math.max(n,8)*Math.max(e,8)/2;case ju:case qu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xu:case Ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ju:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Zu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Qu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $u:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ed:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case td:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case nd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case id:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ad:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case rd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case sd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case od:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ic:case ld:case cd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Og:case hd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ud:case dd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nx(n,e,t,i,a,r,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,E){return f?new OffscreenCanvas(A,E):ll("canvas")}function v(A,E,F){let O=1,L=xe(A);if((L.width>F||L.height>F)&&(O=F/Math.max(L.width,L.height)),O<1){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let U=Math.floor(O*L.width),w=Math.floor(O*L.height);u===void 0&&(u=p(U,w));let D=E?p(U,w):u;return D.width=U,D.height=w,D.getContext("2d").drawImage(A,0,0,U,w),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+U+"x"+w+")."),D}return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),A}return A}function m(A){return A.generateMipmaps}function g(A){n.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(A,E,F,O,L=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let U=E;if(E===n.RED&&(F===n.FLOAT&&(U=n.R32F),F===n.HALF_FLOAT&&(U=n.R16F),F===n.UNSIGNED_BYTE&&(U=n.R8)),E===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(U=n.R8UI),F===n.UNSIGNED_SHORT&&(U=n.R16UI),F===n.UNSIGNED_INT&&(U=n.R32UI),F===n.BYTE&&(U=n.R8I),F===n.SHORT&&(U=n.R16I),F===n.INT&&(U=n.R32I)),E===n.RG&&(F===n.FLOAT&&(U=n.RG32F),F===n.HALF_FLOAT&&(U=n.RG16F),F===n.UNSIGNED_BYTE&&(U=n.RG8)),E===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(U=n.RG8UI),F===n.UNSIGNED_SHORT&&(U=n.RG16UI),F===n.UNSIGNED_INT&&(U=n.RG32UI),F===n.BYTE&&(U=n.RG8I),F===n.SHORT&&(U=n.RG16I),F===n.INT&&(U=n.RG32I)),E===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(U=n.RGB8UI),F===n.UNSIGNED_SHORT&&(U=n.RGB16UI),F===n.UNSIGNED_INT&&(U=n.RGB32UI),F===n.BYTE&&(U=n.RGB8I),F===n.SHORT&&(U=n.RGB16I),F===n.INT&&(U=n.RGB32I)),E===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(U=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(U=n.RGBA16UI),F===n.UNSIGNED_INT&&(U=n.RGBA32UI),F===n.BYTE&&(U=n.RGBA8I),F===n.SHORT&&(U=n.RGBA16I),F===n.INT&&(U=n.RGBA32I)),E===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(U=n.RGB9_E5),E===n.RGBA){let w=L?ch:nt.getTransfer(O);F===n.FLOAT&&(U=n.RGBA32F),F===n.HALF_FLOAT&&(U=n.RGBA16F),F===n.UNSIGNED_BYTE&&(U=w===Mt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(U=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(U=n.RGB5_A1)}return U!==n.R16F&&U!==n.R32F&&U!==n.RG16F&&U!==n.RG32F&&U!==n.RGBA16F&&U!==n.RGBA32F||e.get("EXT_color_buffer_float"),U}function y(A,E){let F;return A?E===null||E===jr||E===eo?F=n.DEPTH24_STENCIL8:E===$i?F=n.DEPTH32F_STENCIL8:E===sl&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===jr||E===eo?F=n.DEPTH_COMPONENT24:E===$i?F=n.DEPTH_COMPONENT32F:E===sl&&(F=n.DEPTH_COMPONENT16),F}function M(A,E){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==hi&&A.minFilter!==xi?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function _(A){let E=A.target;E.removeEventListener("dispose",_),(function(F){let O=i.get(F);if(O.__webglInit===void 0)return;let L=F.source,U=d.get(L);if(U){let w=U[O.__cacheKey];w.usedTimes--,w.usedTimes===0&&C(F),Object.keys(U).length===0&&d.delete(L)}i.remove(F)})(E),E.isVideoTexture&&h.delete(E)}function S(A){let E=A.target;E.removeEventListener("dispose",S),(function(F){let O=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(O.__webglFramebuffer[U]))for(let w=0;w<O.__webglFramebuffer[U].length;w++)n.deleteFramebuffer(O.__webglFramebuffer[U][w]);else n.deleteFramebuffer(O.__webglFramebuffer[U]);O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer[U])}else{if(Array.isArray(O.__webglFramebuffer))for(let U=0;U<O.__webglFramebuffer.length;U++)n.deleteFramebuffer(O.__webglFramebuffer[U]);else n.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&n.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let U=0;U<O.__webglColorRenderbuffer.length;U++)O.__webglColorRenderbuffer[U]&&n.deleteRenderbuffer(O.__webglColorRenderbuffer[U]);O.__webglDepthRenderbuffer&&n.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let L=F.textures;for(let U=0,w=L.length;U<w;U++){let D=i.get(L[U]);D.__webglTexture&&(n.deleteTexture(D.__webglTexture),s.memory.textures--),i.remove(L[U])}i.remove(F)})(E)}function C(A){let E=i.get(A);n.deleteTexture(E.__webglTexture);let F=A.source;delete d.get(F)[E.__cacheKey],s.memory.textures--}let P=0;function N(A,E){let F=i.get(A);if(A.isVideoTexture&&(function(O){let L=s.render.frame;h.get(O)!==L&&(h.set(O,L),O.update())})(A),A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){let O=A.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(O.complete!==!1)return void K(F,A,E);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+E)}let H={[yi]:n.REPEAT,[Wr]:n.CLAMP_TO_EDGE,[rl]:n.MIRRORED_REPEAT},G={[hi]:n.NEAREST,[lf]:n.NEAREST_MIPMAP_NEAREST,[js]:n.NEAREST_MIPMAP_LINEAR,[xi]:n.LINEAR,[el]:n.LINEAR_MIPMAP_NEAREST,[Ia]:n.LINEAR_MIPMAP_LINEAR},q={[hb]:n.NEVER,[bb]:n.ALWAYS,[ub]:n.LESS,[fb]:n.LEQUAL,[db]:n.EQUAL,[gb]:n.GEQUAL,[pb]:n.GREATER,[mb]:n.NOTEQUAL};function B(A,E){if(E.type!==$i||e.has("OES_texture_float_linear")!==!1||E.magFilter!==xi&&E.magFilter!==el&&E.magFilter!==js&&E.magFilter!==Ia&&E.minFilter!==xi&&E.minFilter!==el&&E.minFilter!==js&&E.minFilter!==Ia||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,H[E.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,H[E.wrapT]),A!==n.TEXTURE_3D&&A!==n.TEXTURE_2D_ARRAY||n.texParameteri(A,n.TEXTURE_WRAP_R,H[E.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,G[E.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,G[E.minFilter]),E.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,q[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===hi||E.minFilter!==js&&E.minFilter!==Ia||E.type===$i&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function $(A,E){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",_));let O=E.source,L=d.get(O);L===void 0&&(L={},d.set(O,L));let U=(function(w){let D=[];return D.push(w.wrapS),D.push(w.wrapT),D.push(w.wrapR||0),D.push(w.magFilter),D.push(w.minFilter),D.push(w.anisotropy),D.push(w.internalFormat),D.push(w.format),D.push(w.type),D.push(w.generateMipmaps),D.push(w.premultiplyAlpha),D.push(w.flipY),D.push(w.unpackAlignment),D.push(w.colorSpace),D.join()})(E);if(U!==A.__cacheKey){L[U]===void 0&&(L[U]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,F=!0),L[U].usedTimes++;let w=L[A.__cacheKey];w!==void 0&&(L[A.__cacheKey].usedTimes--,w.usedTimes===0&&C(E)),A.__cacheKey=U,A.__webglTexture=L[U].texture}return F}function K(A,E,F){let O=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(O=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(O=n.TEXTURE_3D);let L=$(A,E),U=E.source;t.bindTexture(O,A.__webglTexture,n.TEXTURE0+F);let w=i.get(U);if(U.version!==w.__version||L===!0){t.activeTexture(n.TEXTURE0+F);let D=nt.getPrimaries(nt.workingColorSpace),V=E.colorSpace===Ws?null:nt.getPrimaries(E.colorSpace),k=E.colorSpace===Ws||D===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let I=v(E.image,!1,a.maxTextureSize);I=me(E,I);let W=r.convert(E.format,E.colorSpace),Y=r.convert(E.type),z,j=x(E.internalFormat,W,Y,E.colorSpace,E.isVideoTexture);B(O,E);let te=E.mipmaps,pe=E.isVideoTexture!==!0,be=w.__version===void 0||L===!0,Te=U.dataReady,Re=M(E,I);if(E.isDepthTexture)j=y(E.format===to,E.type),be&&(pe?t.texStorage2D(n.TEXTURE_2D,1,j,I.width,I.height):t.texImage2D(n.TEXTURE_2D,0,j,I.width,I.height,0,W,Y,null));else if(E.isDataTexture)if(te.length>0){pe&&be&&t.texStorage2D(n.TEXTURE_2D,Re,j,te[0].width,te[0].height);for(let ce=0,Me=te.length;ce<Me;ce++)z=te[ce],pe?Te&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,z.width,z.height,W,Y,z.data):t.texImage2D(n.TEXTURE_2D,ce,j,z.width,z.height,0,W,Y,z.data);E.generateMipmaps=!1}else pe?(be&&t.texStorage2D(n.TEXTURE_2D,Re,j,I.width,I.height),Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,W,Y,I.data)):t.texImage2D(n.TEXTURE_2D,0,j,I.width,I.height,0,W,Y,I.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){pe&&be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,j,te[0].width,te[0].height,I.depth);for(let ce=0,Me=te.length;ce<Me;ce++)if(z=te[ce],E.format!==ea)if(W!==null)if(pe){if(Te)if(E.layerUpdates.size>0){let je=qm(z.width,z.height,E.format,E.type);for(let Oe of E.layerUpdates){let we=z.data.subarray(Oe*je/z.data.BYTES_PER_ELEMENT,(Oe+1)*je/z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Oe,z.width,z.height,1,W,we)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,z.width,z.height,I.depth,W,z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,j,z.width,z.height,I.depth,0,z.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,z.width,z.height,I.depth,W,Y,z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,j,z.width,z.height,I.depth,0,W,Y,z.data)}else{pe&&be&&t.texStorage2D(n.TEXTURE_2D,Re,j,te[0].width,te[0].height);for(let ce=0,Me=te.length;ce<Me;ce++)z=te[ce],E.format!==ea?W!==null?pe?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,z.width,z.height,W,z.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,j,z.width,z.height,0,z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Te&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,z.width,z.height,W,Y,z.data):t.texImage2D(n.TEXTURE_2D,ce,j,z.width,z.height,0,W,Y,z.data)}else if(E.isDataArrayTexture)if(pe){if(be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,j,I.width,I.height,I.depth),Te)if(E.layerUpdates.size>0){let ce=qm(I.width,I.height,E.format,E.type);for(let Me of E.layerUpdates){let je=I.data.subarray(Me*ce/I.data.BYTES_PER_ELEMENT,(Me+1)*ce/I.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,I.width,I.height,1,W,Y,je)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,W,Y,I.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,I.width,I.height,I.depth,0,W,Y,I.data);else if(E.isData3DTexture)pe?(be&&t.texStorage3D(n.TEXTURE_3D,Re,j,I.width,I.height,I.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,W,Y,I.data)):t.texImage3D(n.TEXTURE_3D,0,j,I.width,I.height,I.depth,0,W,Y,I.data);else if(E.isFramebufferTexture){if(be)if(pe)t.texStorage2D(n.TEXTURE_2D,Re,j,I.width,I.height);else{let ce=I.width,Me=I.height;for(let je=0;je<Re;je++)t.texImage2D(n.TEXTURE_2D,je,j,ce,Me,0,W,Y,null),ce>>=1,Me>>=1}}else if(te.length>0){if(pe&&be){let ce=xe(te[0]);t.texStorage2D(n.TEXTURE_2D,Re,j,ce.width,ce.height)}for(let ce=0,Me=te.length;ce<Me;ce++)z=te[ce],pe?Te&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,W,Y,z):t.texImage2D(n.TEXTURE_2D,ce,j,W,Y,z);E.generateMipmaps=!1}else if(pe){if(be){let ce=xe(I);t.texStorage2D(n.TEXTURE_2D,Re,j,ce.width,ce.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,W,Y,I)}else t.texImage2D(n.TEXTURE_2D,0,j,W,Y,I);m(E)&&g(O),w.__version=U.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function re(A,E,F,O,L,U){let w=r.convert(F.format,F.colorSpace),D=r.convert(F.type),V=x(F.internalFormat,w,D,F.colorSpace),k=i.get(E),I=i.get(F);if(I.__renderTarget=E,!k.__hasExternalTextures){let W=Math.max(1,E.width>>U),Y=Math.max(1,E.height>>U);L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?t.texImage3D(L,U,V,W,Y,E.depth,0,w,D,null):t.texImage2D(L,U,V,W,Y,0,w,D,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),fe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,L,I.__webglTexture,0,le(E)):(L===n.TEXTURE_2D||L>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,O,L,I.__webglTexture,U),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(A,E,F){if(n.bindRenderbuffer(n.RENDERBUFFER,A),E.depthBuffer){let O=E.depthTexture,L=O&&O.isDepthTexture?O.type:null,U=y(E.stencilBuffer,L),w=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,D=le(E);fe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,D,U,E.width,E.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,D,U,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,U,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,w,n.RENDERBUFFER,A)}else{let O=E.textures;for(let L=0;L<O.length;L++){let U=O[L],w=r.convert(U.format,U.colorSpace),D=r.convert(U.type),V=x(U.internalFormat,w,D,U.colorSpace),k=le(E);F&&fe(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,k,V,E.width,E.height):fe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,k,V,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,V,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ae(A){let E=i.get(A),F=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){let O=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),O){let L=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,O.removeEventListener("dispose",L)};O.addEventListener("dispose",L),E.__depthDisposeCallback=L}E.__boundDepthTexture=O}if(A.depthTexture&&!E.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");(function(O,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,O),!L.depthTexture||!L.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=i.get(L.depthTexture);U.__renderTarget=L,U.__webglTexture&&L.depthTexture.image.width===L.width&&L.depthTexture.image.height===L.height||(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),N(L.depthTexture,0);let w=U.__webglTexture,D=le(L);if(L.depthTexture.format===ol)fe(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0,D):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0);else{if(L.depthTexture.format!==to)throw new Error("Unknown depthTexture format");fe(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0,D):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0)}})(E.__webglFramebuffer,A)}else if(F){E.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[O]),E.__webglDepthbuffer[O]===void 0)E.__webglDepthbuffer[O]=n.createRenderbuffer(),ie(E.__webglDepthbuffer[O],A,!1);else{let L=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=E.__webglDepthbuffer[O];n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,L,n.RENDERBUFFER,U)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ie(E.__webglDepthbuffer,A,!1);else{let O=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,L),n.framebufferRenderbuffer(n.FRAMEBUFFER,O,n.RENDERBUFFER,L)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let he=[],ee=[];function le(A){return Math.min(a.maxSamples,A.samples)}function fe(A){let E=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function me(A,E){let F=A.colorSpace,O=A.format,L=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==nn&&F!==Ws&&(nt.getTransfer(F)===Mt?O===ea&&L===or||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),E}function xe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=function(){let A=P;return A>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+a.maxTextures),P+=1,A},this.resetTextureUnits=function(){P=0},this.setTexture2D=N,this.setTexture2DArray=function(A,E){let F=i.get(A);A.version>0&&F.__version!==A.version?K(F,A,E):t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+E)},this.setTexture3D=function(A,E){let F=i.get(A);A.version>0&&F.__version!==A.version?K(F,A,E):t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+E)},this.setTextureCube=function(A,E){let F=i.get(A);A.version>0&&F.__version!==A.version?(function(O,L,U){if(L.image.length!==6)return;let w=$(O,L),D=L.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+U);let V=i.get(D);if(D.version!==V.__version||w===!0){t.activeTexture(n.TEXTURE0+U);let k=nt.getPrimaries(nt.workingColorSpace),I=L.colorSpace===Ws?null:nt.getPrimaries(L.colorSpace),W=L.colorSpace===Ws||k===I?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let Y=L.isCompressedTexture||L.image[0].isCompressedTexture,z=L.image[0]&&L.image[0].isDataTexture,j=[];for(let we=0;we<6;we++)j[we]=Y||z?z?L.image[we].image:L.image[we]:v(L.image[we],!0,a.maxCubemapSize),j[we]=me(L,j[we]);let te=j[0],pe=r.convert(L.format,L.colorSpace),be=r.convert(L.type),Te=x(L.internalFormat,pe,be,L.colorSpace),Re=L.isVideoTexture!==!0,ce=V.__version===void 0||w===!0,Me=D.dataReady,je,Oe=M(L,te);if(B(n.TEXTURE_CUBE_MAP,L),Y){Re&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,Te,te.width,te.height);for(let we=0;we<6;we++){je=j[we].mipmaps;for(let Ee=0;Ee<je.length;Ee++){let pt=je[Ee];L.format!==ea?pe!==null?Re?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ee,0,0,pt.width,pt.height,pe,pt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ee,Te,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ee,0,0,pt.width,pt.height,pe,be,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ee,Te,pt.width,pt.height,0,pe,be,pt.data)}}}else{if(je=L.mipmaps,Re&&ce){je.length>0&&Oe++;let we=xe(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,Te,we.width,we.height)}for(let we=0;we<6;we++)if(z){Re?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,j[we].width,j[we].height,pe,be,j[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Te,j[we].width,j[we].height,0,pe,be,j[we].data);for(let Ee=0;Ee<je.length;Ee++){let pt=je[Ee].image[we].image;Re?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ee+1,0,0,pt.width,pt.height,pe,be,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ee+1,Te,pt.width,pt.height,0,pe,be,pt.data)}}else{Re?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,pe,be,j[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Te,pe,be,j[we]);for(let Ee=0;Ee<je.length;Ee++){let pt=je[Ee];Re?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ee+1,0,0,pe,be,pt.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ee+1,Te,pe,be,pt.image[we])}}}m(L)&&g(n.TEXTURE_CUBE_MAP),V.__version=D.version,L.onUpdate&&L.onUpdate(L)}O.__version=L.version})(F,A,E):t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+E)},this.rebindTextures=function(A,E,F){let O=i.get(A);E!==void 0&&re(O.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&ae(A)},this.setupRenderTarget=function(A){let E=A.texture,F=i.get(A),O=i.get(E);A.addEventListener("dispose",S);let L=A.textures,U=A.isWebGLCubeRenderTarget===!0,w=L.length>1;if(w||(O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture()),O.__version=E.version,s.memory.textures++),U){F.__webglFramebuffer=[];for(let D=0;D<6;D++)if(E.mipmaps&&E.mipmaps.length>0){F.__webglFramebuffer[D]=[];for(let V=0;V<E.mipmaps.length;V++)F.__webglFramebuffer[D][V]=n.createFramebuffer()}else F.__webglFramebuffer[D]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){F.__webglFramebuffer=[];for(let D=0;D<E.mipmaps.length;D++)F.__webglFramebuffer[D]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(w)for(let D=0,V=L.length;D<V;D++){let k=i.get(L[D]);k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture(),s.memory.textures++)}if(A.samples>0&&fe(A)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let D=0;D<L.length;D++){let V=L[D];F.__webglColorRenderbuffer[D]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[D]);let k=r.convert(V.format,V.colorSpace),I=r.convert(V.type),W=x(V.internalFormat,k,I,V.colorSpace,A.isXRRenderTarget===!0),Y=le(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,W,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+D,n.RENDERBUFFER,F.__webglColorRenderbuffer[D])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(F.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(U){t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture),B(n.TEXTURE_CUBE_MAP,E);for(let D=0;D<6;D++)if(E.mipmaps&&E.mipmaps.length>0)for(let V=0;V<E.mipmaps.length;V++)re(F.__webglFramebuffer[D][V],A,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+D,V);else re(F.__webglFramebuffer[D],A,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);m(E)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(w){for(let D=0,V=L.length;D<V;D++){let k=L[D],I=i.get(k);t.bindTexture(n.TEXTURE_2D,I.__webglTexture),B(n.TEXTURE_2D,k),re(F.__webglFramebuffer,A,k,n.COLOR_ATTACHMENT0+D,n.TEXTURE_2D,0),m(k)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let D=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(D=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,O.__webglTexture),B(D,E),E.mipmaps&&E.mipmaps.length>0)for(let V=0;V<E.mipmaps.length;V++)re(F.__webglFramebuffer[V],A,E,n.COLOR_ATTACHMENT0,D,V);else re(F.__webglFramebuffer,A,E,n.COLOR_ATTACHMENT0,D,0);m(E)&&g(D),t.unbindTexture()}A.depthBuffer&&ae(A)},this.updateRenderTargetMipmap=function(A){let E=A.textures;for(let F=0,O=E.length;F<O;F++){let L=E[F];if(m(L)){let U=b(A),w=i.get(L).__webglTexture;t.bindTexture(U,w),g(U),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(A.samples>0){if(fe(A)===!1){let E=A.textures,F=A.width,O=A.height,L=n.COLOR_BUFFER_BIT,U=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,w=i.get(A),D=E.length>1;if(D)for(let V=0;V<E.length;V++)t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let V=0;V<E.length;V++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(L|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(L|=n.STENCIL_BUFFER_BIT)),D){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,w.__webglColorRenderbuffer[V]);let k=i.get(E[V]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,F,O,0,0,F,O,L,n.NEAREST),l===!0&&(he.length=0,ee.length=0,he.push(n.COLOR_ATTACHMENT0+V),A.depthBuffer&&A.resolveDepthBuffer===!1&&(he.push(U),ee.push(U),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ee)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),D)for(let V=0;V<E.length;V++){t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,w.__webglColorRenderbuffer[V]);let k=i.get(E[V]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let E=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=re,this.useMultisampledRTT=fe}function ix(n,e){return{convert:function(t,i=""){let a,r=nt.getTransfer(i);if(t===or)return n.UNSIGNED_BYTE;if(t===hf)return n.UNSIGNED_SHORT_4_4_4_4;if(t===uf)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Ig)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Cg)return n.BYTE;if(t===Pg)return n.SHORT;if(t===sl)return n.UNSIGNED_SHORT;if(t===cf)return n.INT;if(t===jr)return n.UNSIGNED_INT;if(t===$i)return n.FLOAT;if(t===wi)return n.HALF_FLOAT;if(t===Lg)return n.ALPHA;if(t===Dg)return n.RGB;if(t===ea)return n.RGBA;if(t===Ug)return n.LUMINANCE;if(t===kg)return n.LUMINANCE_ALPHA;if(t===ol)return n.DEPTH_COMPONENT;if(t===to)return n.DEPTH_STENCIL;if(t===df)return n.RED;if(t===ff)return n.RED_INTEGER;if(t===Ng)return n.RG;if(t===pf)return n.RG_INTEGER;if(t===mf)return n.RGBA_INTEGER;if(t===Ec||t===Rc||t===Cc||t===Pc)if(r===Mt){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(t===Ec)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Rc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Cc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Pc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(t===Ec)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Rc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Cc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Pc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Gu||t===Vu||t===Hu||t===Wu){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(t===Gu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Vu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Hu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Wu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===ju||t===qu||t===Xu){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(t===ju||t===qu)return r===Mt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(t===Xu)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(t===Ku||t===Yu||t===Ju||t===Zu||t===Qu||t===$u||t===ed||t===td||t===nd||t===id||t===ad||t===rd||t===sd||t===od){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(t===Ku)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Yu)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Ju)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Zu)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Qu)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===$u)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===ed)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===td)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===nd)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===id)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===ad)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===rd)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===sd)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===od)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Ic||t===ld||t===cd){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(t===Ic)return r===Mt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ld)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===cd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Og||t===hd||t===ud||t===dd){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(t===Ic)return a.COMPRESSED_RED_RGTC1_EXT;if(t===hd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ud)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===dd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===eo?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var Rd=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},He=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ax={type:"move"},nl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,r=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ax)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new He;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let a=new En;e.properties.get(a).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ft({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pd=class extends Da{constructor(e,t){super();let i=this,a=null,r=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=new Cd,m=t.getContextAttributes(),g=null,b=null,x=[],y=[],M=new oe,_=null,S=new $t;S.viewport=new xt;let C=new $t;C.viewport=new xt;let P=[S,C],N=new Rd,H=null,G=null;function q(ee){let le=y.indexOf(ee.inputSource);if(le===-1)return;let fe=x[le];fe!==void 0&&(fe.update(ee.inputSource,ee.frame,c||s),fe.dispatchEvent({type:ee.type,data:ee.inputSource}))}function B(){a.removeEventListener("select",q),a.removeEventListener("selectstart",q),a.removeEventListener("selectend",q),a.removeEventListener("squeeze",q),a.removeEventListener("squeezestart",q),a.removeEventListener("squeezeend",q),a.removeEventListener("end",B),a.removeEventListener("inputsourceschange",$);for(let ee=0;ee<x.length;ee++){let le=y[ee];le!==null&&(y[ee]=null,x[ee].disconnect(le))}H=null,G=null,v.reset(),e.setRenderTarget(g),f=null,d=null,u=null,a=null,b=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}function $(ee){for(let le=0;le<ee.removed.length;le++){let fe=ee.removed[le],me=y.indexOf(fe);me>=0&&(y[me]=null,x[me].disconnect(fe))}for(let le=0;le<ee.added.length;le++){let fe=ee.added[le],me=y.indexOf(fe);if(me===-1){for(let A=0;A<x.length;A++){if(A>=y.length){y.push(fe),me=A;break}if(y[A]===null){y[A]=fe,me=A;break}}if(me===-1)break}let xe=x[me];xe&&xe.connect(fe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let le=x[ee];return le===void 0&&(le=new nl,x[ee]=le),le.getTargetRaySpace()},this.getControllerGrip=function(ee){let le=x[ee];return le===void 0&&(le=new nl,x[ee]=le),le.getGripSpace()},this.getHand=function(ee){let le=x[ee];return le===void 0&&(le=new nl,x[ee]=le),le.getHandSpace()},this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return a},this.setSession=async function(ee){if(a=ee,a!==null){if(g=e.getRenderTarget(),a.addEventListener("select",q),a.addEventListener("selectstart",q),a.addEventListener("selectend",q),a.addEventListener("squeeze",q),a.addEventListener("squeezestart",q),a.addEventListener("squeezeend",q),a.addEventListener("end",B),a.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(M),a.renderState.layers===void 0){let le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(a,t,le),a.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Rn(f.framebufferWidth,f.framebufferHeight,{format:ea,type:or,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let le=null,fe=null,me=null;m.depth&&(me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=m.stencil?to:ol,fe=m.stencil?eo:jr);let xe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=new XRWebGLBinding(a,t),d=u.createProjectionLayer(xe),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Rn(d.textureWidth,d.textureHeight,{format:ea,type:or,depthTexture:new zc(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await a.requestReferenceSpace(o),he.setContext(a),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let K=new T,re=new T;function ie(ee,le){le===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(le.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(a===null)return;let le=ee.near,fe=ee.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(fe=v.depthFar)),N.near=C.near=S.near=le,N.far=C.far=S.far=fe,H===N.near&&G===N.far||(a.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,G=N.far),S.layers.mask=2|ee.layers.mask,C.layers.mask=4|ee.layers.mask,N.layers.mask=S.layers.mask|C.layers.mask;let me=ee.parent,xe=N.cameras;ie(N,me);for(let A=0;A<xe.length;A++)ie(xe[A],me);xe.length===2?(function(A,E,F){K.setFromMatrixPosition(E.matrixWorld),re.setFromMatrixPosition(F.matrixWorld);let O=K.distanceTo(re),L=E.projectionMatrix.elements,U=F.projectionMatrix.elements,w=L[14]/(L[10]-1),D=L[14]/(L[10]+1),V=(L[9]+1)/L[5],k=(L[9]-1)/L[5],I=(L[8]-1)/L[0],W=(U[8]+1)/U[0],Y=w*I,z=w*W,j=O/(-I+W),te=j*-I;if(E.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(te),A.translateZ(j),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),L[10]===-1)A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse);else{let pe=w+j,be=D+j,Te=Y-te,Re=z+(O-te),ce=V*D/be*pe,Me=k*D/be*pe;A.projectionMatrix.makePerspective(Te,Re,ce,Me,pe,be),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}})(N,S,C):N.projectionMatrix.copy(S.projectionMatrix),(function(A,E,F){F===null?A.matrix.copy(E.matrixWorld):(A.matrix.copy(F.matrixWorld),A.matrix.invert(),A.matrix.multiply(E.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*ro*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)})(ee,N,me)},this.getCamera=function(){return N},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)};let ae=null,he=new Vg;he.setAnimationLoop((function(ee,le){if(h=le.getViewerPose(c||s),p=le,h!==null){let fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let me=!1;fe.length!==N.cameras.length&&(N.cameras.length=0,me=!0);for(let A=0;A<fe.length;A++){let E=fe[A],F=null;if(f!==null)F=f.getViewport(E);else{let L=u.getViewSubImage(d,E);F=L.viewport,A===0&&(e.setRenderTargetTextures(b,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(b))}let O=P[A];O===void 0&&(O=new $t,O.layers.enable(A),O.viewport=new xt,P[A]=O),O.matrix.fromArray(E.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(E.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(F.x,F.y,F.width,F.height),A===0&&(N.matrix.copy(O.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),me===!0&&N.cameras.push(O)}let xe=a.enabledFeatures;if(xe&&xe.includes("depth-sensing")){let A=u.getDepthInformation(fe[0]);A&&A.isValid&&A.texture&&v.init(e,A,a.renderState)}}for(let fe=0;fe<x.length;fe++){let me=y[fe],xe=x[fe];me!==null&&xe!==void 0&&xe.update(me,le,c||s)}ae&&ae(ee,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),p=null})),this.setAnimationLoop=function(ee){ae=ee},this.dispose=function(){}}},zr=new da,rx=new Pe;function sx(n,e){function t(a,r){a.matrixAutoUpdate===!0&&a.updateMatrix(),r.value.copy(a.matrix)}function i(a,r){a.opacity.value=r.opacity,r.color&&a.diffuse.value.copy(r.color),r.emissive&&a.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(a.map.value=r.map,t(r.map,a.mapTransform)),r.alphaMap&&(a.alphaMap.value=r.alphaMap,t(r.alphaMap,a.alphaMapTransform)),r.bumpMap&&(a.bumpMap.value=r.bumpMap,t(r.bumpMap,a.bumpMapTransform),a.bumpScale.value=r.bumpScale,r.side===1&&(a.bumpScale.value*=-1)),r.normalMap&&(a.normalMap.value=r.normalMap,t(r.normalMap,a.normalMapTransform),a.normalScale.value.copy(r.normalScale),r.side===1&&a.normalScale.value.negate()),r.displacementMap&&(a.displacementMap.value=r.displacementMap,t(r.displacementMap,a.displacementMapTransform),a.displacementScale.value=r.displacementScale,a.displacementBias.value=r.displacementBias),r.emissiveMap&&(a.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,a.emissiveMapTransform)),r.specularMap&&(a.specularMap.value=r.specularMap,t(r.specularMap,a.specularMapTransform)),r.alphaTest>0&&(a.alphaTest.value=r.alphaTest);let s=e.get(r),o=s.envMap,l=s.envMapRotation;o&&(a.envMap.value=o,zr.copy(l),zr.x*=-1,zr.y*=-1,zr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),a.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(zr)),a.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,a.reflectivity.value=r.reflectivity,a.ior.value=r.ior,a.refractionRatio.value=r.refractionRatio),r.lightMap&&(a.lightMap.value=r.lightMap,a.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,a.lightMapTransform)),r.aoMap&&(a.aoMap.value=r.aoMap,a.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,a.aoMapTransform))}return{refreshFogUniforms:function(a,r){r.color.getRGB(a.fogColor.value,Gg(n)),r.isFog?(a.fogNear.value=r.near,a.fogFar.value=r.far):r.isFogExp2&&(a.fogDensity.value=r.density)},refreshMaterialUniforms:function(a,r,s,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(a,r):r.isMeshToonMaterial?(i(a,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(a,r)):r.isMeshPhongMaterial?(i(a,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(a,r)):r.isMeshStandardMaterial?(i(a,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(a,r),r.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(a,r,l)):r.isMeshMatcapMaterial?(i(a,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(a,r)):r.isMeshDepthMaterial?i(a,r):r.isMeshDistanceMaterial?(i(a,r),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(a,r)):r.isMeshNormalMaterial?i(a,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(a,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(a,r)):r.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(a,r,s,o):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(a,r):r.isShadowMaterial?(a.color.value.copy(r.color),a.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function ox(n,e,t,i){let a={},r={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,f,p){let v=u.value,m=d+"_"+f;if(p[m]===void 0)return p[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=p[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return p[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=s.indexOf(d.__bindingPointIndex);s.splice(f,1),n.deleteBuffer(a[d.id]),delete a[d.id],delete r[d.id]}return{bind:function(u,d){let f=d.program;i.uniformBlockBinding(u,f)},update:function(u,d){let f=a[u.id];f===void 0&&((function(m){let g=m.uniforms,b=0,x=16;for(let M=0,_=g.length;M<_;M++){let S=Array.isArray(g[M])?g[M]:[g[M]];for(let C=0,P=S.length;C<P;C++){let N=S[C],H=Array.isArray(N.value)?N.value:[N.value];for(let G=0,q=H.length;G<q;G++){let B=c(H[G]),$=b%x,K=$%B.boundary,re=$+K;b+=K,re!==0&&x-re<B.storage&&(b+=x-re),N.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=B.storage}}}let y=b%x;y>0&&(b+=x-y),m.__size=b,m.__cache={}})(u),f=(function(m){let g=(function(){for(let M=0;M<o;M++)if(s.indexOf(M)===-1)return s.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let b=n.createBuffer(),x=m.__size,y=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,x,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,b),b})(u),a[u.id]=f,u.addEventListener("dispose",h));let p=d.program;i.updateUBOMapping(u,p);let v=e.render.frame;r[u.id]!==v&&((function(m){let g=a[m.id],b=m.uniforms,x=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let y=0,M=b.length;y<M;y++){let _=Array.isArray(b[y])?b[y]:[b[y]];for(let S=0,C=_.length;S<C;S++){let P=_[S];if(l(P,y,S,x)===!0){let N=P.__offset,H=Array.isArray(P.value)?P.value:[P.value],G=0;for(let q=0;q<H.length;q++){let B=H[q],$=c(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,N+G,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,G),G+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),r[u.id]=v)},dispose:function(){for(let u in a)n.deleteBuffer(a[u]);s=[],a={},r={}}}}var lo=class{constructor(e={}){let{canvas:t=vb(),context:i=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,f;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=s;let p=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=0,this.toneMappingExposure=1;let y=this,M=!1,_=0,S=0,C=null,P=-1,N=null,H=new xt,G=new xt,q=null,B=new ve(0),$=0,K=t.width,re=t.height,ie=1,ae=null,he=null,ee=new xt(0,0,K,re),le=new xt(0,0,K,re),fe=!1,me=new oo,xe=!1,A=!1,E=new Pe,F=new Pe,O=new T,L=new xt,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},w=!1;function D(){return C===null?ie:1}let V,k,I,W,Y,z,j,te,pe,be,Te,Re,ce,Me,je,Oe,we,Ee,pt,Rt,dn,On,ci,Hi,X=i;function la(R,J){return t.getContext(R,J)}try{let R={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Ir,!1),t.addEventListener("webglcontextrestored",qh,!1),t.addEventListener("webglcontextcreationerror",Oo,!1),X===null){let J="webgl2";if(X=la(J,R),X===null)throw la(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}function ca(){V=new Vb(X),V.init(),On=new ix(X,V),k=new Fb(X,V,e,On),I=new tx(X,V),k.reverseDepthBuffer&&d&&I.buffers.depth.setReversed(!0),W=new jb(X),Y=new jv,z=new nx(X,V,I,Y,k,On,W),j=new zb(y),te=new Gb(y),pe=new Db(X),ci=new Nb(X,pe),be=new Hb(X,pe,W,ci),Te=new Xb(X,be,pe,W),pt=new qb(X,k,z),Oe=new Bb(Y),Re=new Wv(y,j,te,V,k,ci,Oe),ce=new sx(y,Y),Me=new Xv,je=new Qv(V),Ee=new kb(y,j,te,I,Te,f,l),we=new $v(y,Te,k),Hi=new ox(X,W,k,I),Rt=new Ob(X,V,W),dn=new Wb(X,V,W),W.programs=Re.programs,y.capabilities=k,y.extensions=V,y.properties=Y,y.renderLists=Me,y.shadowMap=we,y.state=I,y.info=W}ca();let Lt=new Pd(y,X);function Ir(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function qh(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=W.autoReset,J=we.enabled,ne=we.autoUpdate,se=we.needsUpdate,Q=we.type;ca(),W.autoReset=R,we.enabled=J,we.autoUpdate=ne,we.needsUpdate=se,we.type=Q}function Oo(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Hl(R){let J=R.target;J.removeEventListener("dispose",Hl),(function(ne){(function(se){let Q=Y.get(se).programs;Q!==void 0&&(Q.forEach((function(ue){Re.releaseProgram(ue)})),se.isShaderMaterial&&Re.releaseShaderCache(se))})(ne),Y.remove(ne)})(J)}function Xa(R,J,ne){R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=1,R.needsUpdate=!0,Tn(R,J,ne),R.side=0,R.needsUpdate=!0,Tn(R,J,ne),R.side=2):Tn(R,J,ne)}this.xr=Lt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let R=V.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=V.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(R){R!==void 0&&(ie=R,this.setSize(K,re,!1))},this.getSize=function(R){return R.set(K,re)},this.setSize=function(R,J,ne=!0){Lt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(K=R,re=J,t.width=Math.floor(R*ie),t.height=Math.floor(J*ie),ne===!0&&(t.style.width=R+"px",t.style.height=J+"px"),this.setViewport(0,0,R,J))},this.getDrawingBufferSize=function(R){return R.set(K*ie,re*ie).floor()},this.setDrawingBufferSize=function(R,J,ne){K=R,re=J,ie=ne,t.width=Math.floor(R*ne),t.height=Math.floor(J*ne),this.setViewport(0,0,R,J)},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(ee)},this.setViewport=function(R,J,ne,se){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,J,ne,se),I.viewport(H.copy(ee).multiplyScalar(ie).round())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,J,ne,se){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,J,ne,se),I.scissor(G.copy(le).multiplyScalar(ie).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(R){I.setScissorTest(fe=R)},this.setOpaqueSort=function(R){ae=R},this.setTransparentSort=function(R){he=R},this.getClearColor=function(R){return R.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor.apply(Ee,arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha.apply(Ee,arguments)},this.clear=function(R=!0,J=!0,ne=!0){let se=0;if(R){let Q=!1;if(C!==null){let ue=C.texture.format;Q=ue===mf||ue===pf||ue===ff}if(Q){let ue=C.texture.type,Se=ue===or||ue===jr||ue===sl||ue===eo||ue===hf||ue===uf,Ce=Ee.getClearColor(),Fe=Ee.getClearAlpha(),Ke=Ce.r,Ze=Ce.g,ze=Ce.b;Se?(p[0]=Ke,p[1]=Ze,p[2]=ze,p[3]=Fe,X.clearBufferuiv(X.COLOR,0,p)):(v[0]=Ke,v[1]=Ze,v[2]=ze,v[3]=Fe,X.clearBufferiv(X.COLOR,0,v))}else se|=X.COLOR_BUFFER_BIT}J&&(se|=X.DEPTH_BUFFER_BIT),ne&&(se|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ir,!1),t.removeEventListener("webglcontextrestored",qh,!1),t.removeEventListener("webglcontextcreationerror",Oo,!1),Me.dispose(),je.dispose(),Y.dispose(),j.dispose(),te.dispose(),Te.dispose(),ci.dispose(),Hi.dispose(),Re.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",Wl),Lt.removeEventListener("sessionend",jl),qe.stop()},this.renderBufferDirect=function(R,J,ne,se,Q,ue){J===null&&(J=U);let Se=Q.isMesh&&Q.matrixWorld.determinant()<0,Ce=(function(ct,$n,Fn,tt,We){$n.isScene!==!0&&($n=U),z.resetTextureUnits();let qi=$n.fog,Xh=tt.isMeshStandardMaterial?$n.environment:null,Fo=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:nn,Ts=(tt.isMeshStandardMaterial?te:j).get(tt.envMap||Xh),Kh=tt.vertexColors===!0&&!!Fn.attributes.color&&Fn.attributes.color.itemSize===4,Yh=!!Fn.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Jh=!!Fn.morphAttributes.position,Ya=!!Fn.morphAttributes.normal,N1=!!Fn.morphAttributes.color,Jp=0;tt.toneMapped&&(C!==null&&C.isXRRenderTarget!==!0||(Jp=y.toneMapping));let Zp=Fn.morphAttributes.position||Fn.morphAttributes.normal||Fn.morphAttributes.color,O1=Zp!==void 0?Zp.length:0,ot=Y.get(tt),F1=g.state.lights;if(xe===!0&&(A===!0||ct!==N)){let Ci=ct===N&&tt.id===P;Oe.setState(tt,ct,Ci)}let Xi=!1;tt.version===ot.__version?ot.needsLights&&ot.lightsStateVersion!==F1.state.version||ot.outputColorSpace!==Fo||We.isBatchedMesh&&ot.batching===!1?Xi=!0:We.isBatchedMesh||ot.batching!==!0?We.isBatchedMesh&&ot.batchingColor===!0&&We.colorTexture===null||We.isBatchedMesh&&ot.batchingColor===!1&&We.colorTexture!==null||We.isInstancedMesh&&ot.instancing===!1?Xi=!0:We.isInstancedMesh||ot.instancing!==!0?We.isSkinnedMesh&&ot.skinning===!1?Xi=!0:We.isSkinnedMesh||ot.skinning!==!0?We.isInstancedMesh&&ot.instancingColor===!0&&We.instanceColor===null||We.isInstancedMesh&&ot.instancingColor===!1&&We.instanceColor!==null||We.isInstancedMesh&&ot.instancingMorph===!0&&We.morphTexture===null||We.isInstancedMesh&&ot.instancingMorph===!1&&We.morphTexture!==null||ot.envMap!==Ts||tt.fog===!0&&ot.fog!==qi?Xi=!0:ot.numClippingPlanes===void 0||ot.numClippingPlanes===Oe.numPlanes&&ot.numIntersection===Oe.numIntersection?(ot.vertexAlphas!==Kh||ot.vertexTangents!==Yh||ot.morphTargets!==Jh||ot.morphNormals!==Ya||ot.morphColors!==N1||ot.toneMapping!==Jp||ot.morphTargetsCount!==O1)&&(Xi=!0):Xi=!0:Xi=!0:Xi=!0:Xi=!0:(Xi=!0,ot.__version=tt.version);let Dr=ot.currentProgram;Xi===!0&&(Dr=Tn(tt,$n,We));let Qp=!1,Bo=!1,Zh=!1,fn=Dr.getUniforms(),Ja=ot.uniforms;if(I.useProgram(Dr.program)&&(Qp=!0,Bo=!0,Zh=!0),tt.id!==P&&(P=tt.id,Bo=!0),Qp||N!==ct){I.buffers.depth.getReversed()?(E.copy(ct.projectionMatrix),(function(Ur){let Jt=Ur.elements;Jt[2]=.5*Jt[2]+.5*Jt[3],Jt[6]=.5*Jt[6]+.5*Jt[7],Jt[10]=.5*Jt[10]+.5*Jt[11],Jt[14]=.5*Jt[14]+.5*Jt[15]})(E),(function(Ur){let Jt=Ur.elements;Jt[11]===-1?(Jt[10]=-Jt[10]-1,Jt[14]=-Jt[14]):(Jt[10]=-Jt[10],Jt[14]=1-Jt[14])})(E),fn.setValue(X,"projectionMatrix",E)):fn.setValue(X,"projectionMatrix",ct.projectionMatrix),fn.setValue(X,"viewMatrix",ct.matrixWorldInverse);let Ci=fn.map.cameraPosition;Ci!==void 0&&Ci.setValue(X,O.setFromMatrixPosition(ct.matrixWorld)),k.logarithmicDepthBuffer&&fn.setValue(X,"logDepthBufFC",2/(Math.log(ct.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&fn.setValue(X,"isOrthographic",ct.isOrthographicCamera===!0),N!==ct&&(N=ct,Bo=!0,Zh=!0)}if(We.isSkinnedMesh){fn.setOptional(X,We,"bindMatrix"),fn.setOptional(X,We,"bindMatrixInverse");let Ci=We.skeleton;Ci&&(Ci.boneTexture===null&&Ci.computeBoneTexture(),fn.setValue(X,"boneTexture",Ci.boneTexture,z))}We.isBatchedMesh&&(fn.setOptional(X,We,"batchingTexture"),fn.setValue(X,"batchingTexture",We._matricesTexture,z),fn.setOptional(X,We,"batchingIdTexture"),fn.setValue(X,"batchingIdTexture",We._indirectTexture,z),fn.setOptional(X,We,"batchingColorTexture"),We._colorsTexture!==null&&fn.setValue(X,"batchingColorTexture",We._colorsTexture,z));let Qh=Fn.morphAttributes;Qh.position===void 0&&Qh.normal===void 0&&Qh.color===void 0||pt.update(We,Fn,Dr),(Bo||ot.receiveShadow!==We.receiveShadow)&&(ot.receiveShadow=We.receiveShadow,fn.setValue(X,"receiveShadow",We.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Ja.envMap.value=Ts,Ja.flipEnvMap.value=Ts.isCubeTexture&&Ts.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&$n.environment!==null&&(Ja.envMapIntensity.value=$n.environmentIntensity),Bo&&(fn.setValue(X,"toneMappingExposure",y.toneMappingExposure),ot.needsLights&&(Ki=Zh,(ha=Ja).ambientLightColor.needsUpdate=Ki,ha.lightProbe.needsUpdate=Ki,ha.directionalLights.needsUpdate=Ki,ha.directionalLightShadows.needsUpdate=Ki,ha.pointLights.needsUpdate=Ki,ha.pointLightShadows.needsUpdate=Ki,ha.spotLights.needsUpdate=Ki,ha.spotLightShadows.needsUpdate=Ki,ha.rectAreaLights.needsUpdate=Ki,ha.hemisphereLights.needsUpdate=Ki),qi&&tt.fog===!0&&ce.refreshFogUniforms(Ja,qi),ce.refreshMaterialUniforms(Ja,tt,ie,re,g.state.transmissionRenderTarget[ct.id]),Zs.upload(X,Ri(ot),Ja,z));var ha,Ki;if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Zs.upload(X,Ri(ot),Ja,z),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&fn.setValue(X,"center",We.center),fn.setValue(X,"modelViewMatrix",We.modelViewMatrix),fn.setValue(X,"normalMatrix",We.normalMatrix),fn.setValue(X,"modelMatrix",We.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let Ci=tt.uniformsGroups;for(let Ur=0,Jt=Ci.length;Ur<Jt;Ur++){let $p=Ci[Ur];Hi.update($p,Dr),Hi.bind($p,Dr)}}return Dr})(R,J,ne,se,Q);I.setMaterial(se,Se);let Fe=ne.index,Ke=1;if(se.wireframe===!0){if(Fe=be.getWireframeAttribute(ne),Fe===void 0)return;Ke=2}let Ze=ne.drawRange,ze=ne.attributes.position,it=Ze.start*Ke,ln=(Ze.start+Ze.count)*Ke;ue!==null&&(it=Math.max(it,ue.start*Ke),ln=Math.min(ln,(ue.start+ue.count)*Ke)),Fe!==null?(it=Math.max(it,0),ln=Math.min(ln,Fe.count)):ze!=null&&(it=Math.max(it,0),ln=Math.min(ln,ze.count));let Bt=ln-it;if(Bt<0||Bt===1/0)return;let bn;ci.setup(Q,se,Ce,ne,Fe);let Ht=Rt;if(Fe!==null&&(bn=pe.get(Fe),Ht=dn,Ht.setIndex(bn)),Q.isMesh)se.wireframe===!0?(I.setLineWidth(se.wireframeLinewidth*D()),Ht.setMode(X.LINES)):Ht.setMode(X.TRIANGLES);else if(Q.isLine){let ct=se.linewidth;ct===void 0&&(ct=1),I.setLineWidth(ct*D()),Q.isLineSegments?Ht.setMode(X.LINES):Q.isLineLoop?Ht.setMode(X.LINE_LOOP):Ht.setMode(X.LINE_STRIP)}else Q.isPoints?Ht.setMode(X.POINTS):Q.isSprite&&Ht.setMode(X.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Ht.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(V.get("WEBGL_multi_draw"))Ht.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let ct=Q._multiDrawStarts,$n=Q._multiDrawCounts,Fn=Q._multiDrawCount,tt=Fe?pe.get(Fe).bytesPerElement:1,We=Y.get(se).currentProgram.getUniforms();for(let qi=0;qi<Fn;qi++)We.setValue(X,"_gl_DrawID",qi),Ht.render(ct[qi]/tt,$n[qi])}else if(Q.isInstancedMesh)Ht.renderInstances(it,Bt,Q.count);else if(ne.isInstancedBufferGeometry){let ct=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,$n=Math.min(ne.instanceCount,ct);Ht.renderInstances(it,Bt,$n)}else Ht.render(it,Bt)},this.compile=function(R,J,ne=null){ne===null&&(ne=R),g=je.get(ne),g.init(J),x.push(g),ne.traverseVisible((function(Q){Q.isLight&&Q.layers.test(J.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))})),R!==ne&&R.traverseVisible((function(Q){Q.isLight&&Q.layers.test(J.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))})),g.setupLights();let se=new Set;return R.traverse((function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let ue=Q.material;if(ue)if(Array.isArray(ue))for(let Se=0;Se<ue.length;Se++){let Ce=ue[Se];Xa(Ce,ne,Q),se.add(Ce)}else Xa(ue,ne,Q),se.add(ue)})),x.pop(),g=null,se},this.compileAsync=function(R,J,ne=null){let se=this.compile(R,J,ne);return new Promise((Q=>{function ue(){se.forEach((function(Se){Y.get(Se).currentProgram.isReady()&&se.delete(Se)})),se.size!==0?setTimeout(ue,10):Q(R)}V.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)}))};let Lr=null;function Wl(){qe.stop()}function jl(){qe.start()}let qe=new Vg;function dt(R,J,ne,se){if(R.visible===!1)return;if(R.layers.test(J.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(J);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||me.intersectsSprite(R)){se&&L.setFromMatrixPosition(R.matrixWorld).applyMatrix4(F);let ue=Te.update(R),Se=R.material;Se.visible&&m.push(R,ue,Se,ne,L.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||me.intersectsObject(R))){let ue=Te.update(R),Se=R.material;if(se&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),L.copy(R.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),L.copy(ue.boundingSphere.center)),L.applyMatrix4(R.matrixWorld).applyMatrix4(F)),Array.isArray(Se)){let Ce=ue.groups;for(let Fe=0,Ke=Ce.length;Fe<Ke;Fe++){let Ze=Ce[Fe],ze=Se[Ze.materialIndex];ze&&ze.visible&&m.push(R,ue,ze,ne,L.z,Ze)}}else Se.visible&&m.push(R,ue,Se,ne,L.z,null)}}let Q=R.children;for(let ue=0,Se=Q.length;ue<Se;ue++)dt(Q[ue],J,ne,se)}function Dt(R,J,ne,se){let Q=R.opaque,ue=R.transmissive,Se=R.transparent;g.setupLightsView(ne),xe===!0&&Oe.setGlobalState(y.clippingPlanes,ne),se&&I.viewport(H.copy(se)),Q.length>0&&Wi(Q,J,ne),ue.length>0&&Wi(ue,J,ne),Se.length>0&&Wi(Se,J,ne),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Qt(R,J,ne,se){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[se.id]===void 0&&(g.state.transmissionRenderTarget[se.id]=new Rn(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float")?wi:or,minFilter:Ia,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let Q=g.state.transmissionRenderTarget[se.id],ue=se.viewport||H;Q.setSize(ue.z,ue.w);let Se=y.getRenderTarget();y.setRenderTarget(Q),y.getClearColor(B),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),w&&Ee.render(ne);let Ce=y.toneMapping;y.toneMapping=0;let Fe=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),g.setupLightsView(se),xe===!0&&Oe.setGlobalState(y.clippingPlanes,se),Wi(R,ne,se),z.updateMultisampleRenderTarget(Q),z.updateRenderTargetMipmap(Q),V.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Ze=0,ze=J.length;Ze<ze;Ze++){let it=J[Ze],ln=it.object,Bt=it.geometry,bn=it.material,Ht=it.group;if(bn.side===2&&ln.layers.test(se.layers)){let ct=bn.side;bn.side=1,bn.needsUpdate=!0,ji(ln,ne,se,Bt,bn,Ht),bn.side=ct,bn.needsUpdate=!0,Ke=!0}}Ke===!0&&(z.updateMultisampleRenderTarget(Q),z.updateRenderTargetMipmap(Q))}y.setRenderTarget(Se),y.setClearColor(B,$),Fe!==void 0&&(se.viewport=Fe),y.toneMapping=Ce}function Wi(R,J,ne){let se=J.isScene===!0?J.overrideMaterial:null;for(let Q=0,ue=R.length;Q<ue;Q++){let Se=R[Q],Ce=Se.object,Fe=Se.geometry,Ke=se===null?Se.material:se,Ze=Se.group;Ce.layers.test(ne.layers)&&ji(Ce,J,ne,Fe,Ke,Ze)}}function ji(R,J,ne,se,Q,ue){R.onBeforeRender(y,J,ne,se,Q,ue),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(y,J,ne,se,R,ue),Q.transparent===!0&&Q.side===2&&Q.forceSinglePass===!1?(Q.side=1,Q.needsUpdate=!0,y.renderBufferDirect(ne,J,se,Q,R,ue),Q.side=0,Q.needsUpdate=!0,y.renderBufferDirect(ne,J,se,Q,R,ue),Q.side=2):y.renderBufferDirect(ne,J,se,Q,R,ue),R.onAfterRender(y,J,ne,se,Q,ue)}function Tn(R,J,ne){J.isScene!==!0&&(J=U);let se=Y.get(R),Q=g.state.lights,ue=g.state.shadowsArray,Se=Q.state.version,Ce=Re.getParameters(R,Q.state,ue,J,ne),Fe=Re.getProgramCacheKey(Ce),Ke=se.programs;se.environment=R.isMeshStandardMaterial?J.environment:null,se.fog=J.fog,se.envMap=(R.isMeshStandardMaterial?te:j).get(R.envMap||se.environment),se.envMapRotation=se.environment!==null&&R.envMap===null?J.environmentRotation:R.envMapRotation,Ke===void 0&&(R.addEventListener("dispose",Hl),Ke=new Map,se.programs=Ke);let Ze=Ke.get(Fe);if(Ze!==void 0){if(se.currentProgram===Ze&&se.lightsStateVersion===Se)return Ka(R,Ce),Ze}else Ce.uniforms=Re.getUniforms(R),R.onBeforeCompile(Ce,y),Ze=Re.acquireProgram(Ce,Fe),Ke.set(Fe,Ze),se.uniforms=Ce.uniforms;let ze=se.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||(ze.clippingPlanes=Oe.uniform),Ka(R,Ce),se.needsLights=(function(it){return it.isMeshLambertMaterial||it.isMeshToonMaterial||it.isMeshPhongMaterial||it.isMeshStandardMaterial||it.isShadowMaterial||it.isShaderMaterial&&it.lights===!0})(R),se.lightsStateVersion=Se,se.needsLights&&(ze.ambientLightColor.value=Q.state.ambient,ze.lightProbe.value=Q.state.probe,ze.directionalLights.value=Q.state.directional,ze.directionalLightShadows.value=Q.state.directionalShadow,ze.spotLights.value=Q.state.spot,ze.spotLightShadows.value=Q.state.spotShadow,ze.rectAreaLights.value=Q.state.rectArea,ze.ltc_1.value=Q.state.rectAreaLTC1,ze.ltc_2.value=Q.state.rectAreaLTC2,ze.pointLights.value=Q.state.point,ze.pointLightShadows.value=Q.state.pointShadow,ze.hemisphereLights.value=Q.state.hemi,ze.directionalShadowMap.value=Q.state.directionalShadowMap,ze.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ze.spotShadowMap.value=Q.state.spotShadowMap,ze.spotLightMatrix.value=Q.state.spotLightMatrix,ze.spotLightMap.value=Q.state.spotLightMap,ze.pointShadowMap.value=Q.state.pointShadowMap,ze.pointShadowMatrix.value=Q.state.pointShadowMatrix),se.currentProgram=Ze,se.uniformsList=null,Ze}function Ri(R){if(R.uniformsList===null){let J=R.currentProgram.getUniforms();R.uniformsList=Zs.seqWithValue(J.seq,R.uniforms)}return R.uniformsList}function Ka(R,J){let ne=Y.get(R);ne.outputColorSpace=J.outputColorSpace,ne.batching=J.batching,ne.batchingColor=J.batchingColor,ne.instancing=J.instancing,ne.instancingColor=J.instancingColor,ne.instancingMorph=J.instancingMorph,ne.skinning=J.skinning,ne.morphTargets=J.morphTargets,ne.morphNormals=J.morphNormals,ne.morphColors=J.morphColors,ne.morphTargetsCount=J.morphTargetsCount,ne.numClippingPlanes=J.numClippingPlanes,ne.numIntersection=J.numClipIntersection,ne.vertexAlphas=J.vertexAlphas,ne.vertexTangents=J.vertexTangents,ne.toneMapping=J.toneMapping}qe.setAnimationLoop((function(R){Lr&&Lr(R)})),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(R){Lr=R,Lt.setAnimationLoop(R),R===null?qe.stop():qe.start()},Lt.addEventListener("sessionstart",Wl),Lt.addEventListener("sessionend",jl),this.render=function(R,J){if(J!==void 0&&J.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(J),J=Lt.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,J,C),g=je.get(R,x.length),g.init(J),x.push(g),F.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),me.setFromProjectionMatrix(F),A=this.localClippingEnabled,xe=Oe.init(this.clippingPlanes,A),m=Me.get(R,b.length),m.init(),b.push(m),Lt.enabled===!0&&Lt.isPresenting===!0){let ue=y.xr.getDepthSensingMesh();ue!==null&&dt(ue,J,-1/0,y.sortObjects)}dt(R,J,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ae,he),w=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,w&&Ee.addToRenderList(m,R),this.info.render.frame++,xe===!0&&Oe.beginShadows();let ne=g.state.shadowsArray;we.render(ne,R,J),xe===!0&&Oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=m.opaque,Q=m.transmissive;if(g.setupLights(),J.isArrayCamera){let ue=J.cameras;if(Q.length>0)for(let Se=0,Ce=ue.length;Se<Ce;Se++)Qt(se,Q,R,ue[Se]);w&&Ee.render(R);for(let Se=0,Ce=ue.length;Se<Ce;Se++){let Fe=ue[Se];Dt(m,R,Fe,Fe.viewport)}}else Q.length>0&&Qt(se,Q,R,J),w&&Ee.render(R),Dt(m,R,J);C!==null&&(z.updateMultisampleRenderTarget(C),z.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(y,R,J),ci.resetDefaultState(),P=-1,N=null,x.pop(),x.length>0?(g=x[x.length-1],xe===!0&&Oe.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,b.pop(),m=b.length>0?b[b.length-1]:null},this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,J,ne){Y.get(R.texture).__webglTexture=J,Y.get(R.depthTexture).__webglTexture=ne;let se=Y.get(R);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=ne===void 0,se.__autoAllocateDepthBuffer||V.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,J){let ne=Y.get(R);ne.__webglFramebuffer=J,ne.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(R,J=0,ne=0){C=R,_=J,S=ne;let se=!0,Q=null,ue=!1,Se=!1;if(R){let Ce=Y.get(R);if(Ce.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(X.FRAMEBUFFER,null),se=!1;else if(Ce.__webglFramebuffer===void 0)z.setupRenderTarget(R);else if(Ce.__hasExternalTextures)z.rebindTextures(R,Y.get(R.texture).__webglTexture,Y.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ze=R.depthTexture;if(Ce.__boundDepthTexture!==Ze){if(Ze!==null&&Y.has(Ze)&&(R.width!==Ze.image.width||R.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(R)}}let Fe=R.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Se=!0);let Ke=Y.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Q=Array.isArray(Ke[J])?Ke[J][ne]:Ke[J],ue=!0):Q=R.samples>0&&z.useMultisampledRTT(R)===!1?Y.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?Ke[ne]:Ke,H.copy(R.viewport),G.copy(R.scissor),q=R.scissorTest}else H.copy(ee).multiplyScalar(ie).floor(),G.copy(le).multiplyScalar(ie).floor(),q=fe;if(I.bindFramebuffer(X.FRAMEBUFFER,Q)&&se&&I.drawBuffers(R,Q),I.viewport(H),I.scissor(G),I.setScissorTest(q),ue){let Ce=Y.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ce.__webglTexture,ne)}else if(Se){let Ce=Y.get(R.texture),Fe=J||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ce.__webglTexture,ne||0,Fe)}P=-1},this.readRenderTargetPixels=function(R,J,ne,se,Q,ue,Se){if(!R||!R.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(Ce=Ce[Se]),Ce){I.bindFramebuffer(X.FRAMEBUFFER,Ce);try{let Fe=R.texture,Ke=Fe.format,Ze=Fe.type;if(!k.textureFormatReadable(Ke))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(Ze))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");J>=0&&J<=R.width-se&&ne>=0&&ne<=R.height-Q&&X.readPixels(J,ne,se,Q,On.convert(Ke),On.convert(Ze),ue)}finally{let Fe=C!==null?Y.get(C).__webglFramebuffer:null;I.bindFramebuffer(X.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(R,J,ne,se,Q,ue,Se){if(!R||!R.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(Ce=Ce[Se]),Ce){let Fe=R.texture,Ke=Fe.format,Ze=Fe.type;if(!k.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=R.width-se&&ne>=0&&ne<=R.height-Q){I.bindFramebuffer(X.FRAMEBUFFER,Ce);let ze=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,ze),X.bufferData(X.PIXEL_PACK_BUFFER,ue.byteLength,X.STREAM_READ),X.readPixels(J,ne,se,Q,On.convert(Ke),On.convert(Ze),0);let it=C!==null?Y.get(C).__webglFramebuffer:null;I.bindFramebuffer(X.FRAMEBUFFER,it);let ln=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await(function(Bt,bn,Ht){return new Promise((function(ct,$n){setTimeout((function Fn(){switch(Bt.clientWaitSync(bn,Bt.SYNC_FLUSH_COMMANDS_BIT,0)){case Bt.WAIT_FAILED:$n();break;case Bt.TIMEOUT_EXPIRED:setTimeout(Fn,Ht);break;default:ct()}}),Ht)}))})(X,ln,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,ze),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,ue),X.deleteBuffer(ze),X.deleteSync(ln),ue}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,J=null,ne=0){R.isTexture!==!0&&($o("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1]);let se=Math.pow(2,-ne),Q=Math.floor(R.image.width*se),ue=Math.floor(R.image.height*se),Se=J!==null?J.x:0,Ce=J!==null?J.y:0;z.setTexture2D(R,0),X.copyTexSubImage2D(X.TEXTURE_2D,ne,0,0,Se,Ce,Q,ue),I.unbindTexture()},this.copyTextureToTexture=function(R,J,ne=null,se=null,Q=0){let ue,Se,Ce,Fe,Ke,Ze,ze,it,ln;R.isTexture!==!0&&($o("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,R=arguments[1],J=arguments[2],Q=arguments[3]||0,ne=null);let Bt=R.isCompressedTexture?R.mipmaps[Q]:R.image;ne!==null?(ue=ne.max.x-ne.min.x,Se=ne.max.y-ne.min.y,Ce=ne.isBox3?ne.max.z-ne.min.z:1,Fe=ne.min.x,Ke=ne.min.y,Ze=ne.isBox3?ne.min.z:0):(ue=Bt.width,Se=Bt.height,Ce=Bt.depth||1,Fe=0,Ke=0,Ze=0),se!==null?(ze=se.x,it=se.y,ln=se.z):(ze=0,it=0,ln=0);let bn=On.convert(J.format),Ht=On.convert(J.type),ct;J.isData3DTexture?(z.setTexture3D(J,0),ct=X.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(z.setTexture2DArray(J,0),ct=X.TEXTURE_2D_ARRAY):(z.setTexture2D(J,0),ct=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,J.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,J.unpackAlignment);let $n=X.getParameter(X.UNPACK_ROW_LENGTH),Fn=X.getParameter(X.UNPACK_IMAGE_HEIGHT),tt=X.getParameter(X.UNPACK_SKIP_PIXELS),We=X.getParameter(X.UNPACK_SKIP_ROWS),qi=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Bt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Bt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Fe),X.pixelStorei(X.UNPACK_SKIP_ROWS,Ke),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Ze);let Xh=R.isDataArrayTexture||R.isData3DTexture,Fo=J.isDataArrayTexture||J.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Ts=Y.get(R),Kh=Y.get(J),Yh=Y.get(Ts.__renderTarget),Jh=Y.get(Kh.__renderTarget);I.bindFramebuffer(X.READ_FRAMEBUFFER,Yh.__webglFramebuffer),I.bindFramebuffer(X.DRAW_FRAMEBUFFER,Jh.__webglFramebuffer);for(let Ya=0;Ya<Ce;Ya++)Xh&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Y.get(R).__webglTexture,Q,Ze+Ya),R.isDepthTexture?(Fo&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Y.get(J).__webglTexture,Q,ln+Ya),X.blitFramebuffer(Fe,Ke,ue,Se,ze,it,ue,Se,X.DEPTH_BUFFER_BIT,X.NEAREST)):Fo?X.copyTexSubImage3D(ct,Q,ze,it,ln+Ya,Fe,Ke,ue,Se):X.copyTexSubImage2D(ct,Q,ze,it,ln+Ya,Fe,Ke,ue,Se);I.bindFramebuffer(X.READ_FRAMEBUFFER,null),I.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Fo?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(ct,Q,ze,it,ln,ue,Se,Ce,bn,Ht,Bt.data):J.isCompressedArrayTexture?X.compressedTexSubImage3D(ct,Q,ze,it,ln,ue,Se,Ce,bn,Bt.data):X.texSubImage3D(ct,Q,ze,it,ln,ue,Se,Ce,bn,Ht,Bt):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Q,ze,it,ue,Se,bn,Ht,Bt.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Q,ze,it,Bt.width,Bt.height,bn,Bt.data):X.texSubImage2D(X.TEXTURE_2D,Q,ze,it,ue,Se,bn,Ht,Bt);X.pixelStorei(X.UNPACK_ROW_LENGTH,$n),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Fn),X.pixelStorei(X.UNPACK_SKIP_PIXELS,tt),X.pixelStorei(X.UNPACK_SKIP_ROWS,We),X.pixelStorei(X.UNPACK_SKIP_IMAGES,qi),Q===0&&J.generateMipmaps&&X.generateMipmap(ct),I.unbindTexture()},this.copyTextureToTexture3D=function(R,J,ne=null,se=null,Q=0){return R.isTexture!==!0&&($o("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ne=arguments[0]||null,se=arguments[1]||null,R=arguments[2],J=arguments[3],Q=arguments[4]||0),$o('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,J,ne,se,Q)},this.initRenderTarget=function(R){Y.get(R).__webglFramebuffer===void 0&&z.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?z.setTextureCube(R,0):R.isData3DTexture?z.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?z.setTexture2DArray(R,0):z.setTexture2D(R,0),I.unbindTexture()},this.resetState=function(){_=0,S=0,C=null,I.reset(),ci.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ao}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}},Gc=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qr=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new da,this.environmentIntensity=1,this.environmentRotation=new da,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},co=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fd,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let a=0,r=this.stride;a<r;a++)this.array[e+a]=t.array[i+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ei=new T,Xr=class n{constructor(e,t,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Qi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Tt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),a=Tt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),a=Tt(a,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[a+r])}return new ht(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[a+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},lr=class extends di{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bs,qo=new T,zs=new T,Gs=new T,Vs=new oe,Xo=new oe,Xg=new Pe,dc=new T,Ko=new T,fc=new T,Xm=new oe,Au=new oe,Km=new oe,Kr=class extends yt{constructor(e=new lr){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new Ve;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new co(t,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new Xr(i,3,0,!1)),Bs.setAttribute("uv",new Xr(i,2,3,!1))}this.geometry=Bs,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),Xg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-Gs.z);let i=this.material.rotation,a,r;i!==0&&(r=Math.cos(i),a=Math.sin(i));let s=this.center;pc(dc.set(-.5,-.5,0),Gs,s,zs,a,r),pc(Ko.set(.5,-.5,0),Gs,s,zs,a,r),pc(fc.set(.5,.5,0),Gs,s,zs,a,r),Xm.set(0,0),Au.set(1,0),Km.set(1,1);let o=e.ray.intersectTriangle(dc,Ko,fc,!1,qo);if(o===null&&(pc(Ko.set(-.5,.5,0),Gs,s,zs,a,r),Au.set(0,1),o=e.ray.intersectTriangle(dc,fc,Ko,!1,qo),o===null))return;let l=e.ray.origin.distanceTo(qo);l<e.near||l>e.far||t.push({distance:l,point:qo.clone(),uv:Pa.getInterpolation(qo,dc,Ko,fc,Xm,Au,Km,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function pc(n,e,t,i,a,r){Vs.subVectors(n,t).addScalar(.5).multiply(i),a!==void 0?(Xo.x=r*Vs.x-a*Vs.y,Xo.y=a*Vs.x+r*Vs.y):Xo.copy(Vs),n.copy(e),n.x+=Xo.x,n.y+=Xo.y,n.applyMatrix4(Xg)}var t2=new T,n2=new T;var Ym=new T,Jm=new xt,Zm=new xt,lx=new T,Qm=new Pe,mc=new T,Eu=new ui,$m=new Pe,Ru=new Ua,Vc=class extends Be{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=em,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,mc),this.boundingBox.expandByPoint(mc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ui),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,mc),this.boundingSphere.expandByPoint(mc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,a=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eu.copy(this.boundingSphere),Eu.applyMatrix4(a),e.ray.intersectsSphere(Eu)!==!1&&($m.copy(a).invert(),Ru.copy(e.ray).applyMatrix4($m),this.boundingBox!==null&&Ru.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Ru)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let i=0,a=t.count;i<a;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===em?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lb?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,a=this.geometry;Jm.fromBufferAttribute(a.attributes.skinIndex,e),Zm.fromBufferAttribute(a.attributes.skinWeight,e),Ym.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let s=Zm.getComponent(r);if(s!==0){let o=Jm.getComponent(r);Qm.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(lx.copy(Ym).applyMatrix4(Qm),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},ul=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hc=class extends En{constructor(e=null,t=1,i=1,a,r,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,a,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},eg=new Pe,cx=new Pe,Wc=class n{constructor(e=[],t=[]){this.uuid=Ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,a=this.bones.length;i<a;i++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Pe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,a=this.boneTexture;for(let r=0,s=e.length;r<s;r++){let o=e[r]?e[r].matrixWorld:cx;eg.multiplyMatrices(o,t[r]),eg.toArray(i,16*r)}a!==null&&(a.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Hc(t,e,e,ea,$i);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let a=this.bones[t];if(a.name===e)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,a=e.bones.length;i<a;i++){let r=e.bones[i],s=t[r];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),s=new ul),this.bones.push(s),this.boneInverses.push(new Pe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let a=0,r=t.length;a<r;a++){let s=t[a];e.bones.push(s.uuid);let o=i[a];e.boneInverses.push(o.toArray())}return e}},Yr=class extends ht{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hs=new Pe,tg=new Pe,gc=[],ng=new Nt,hx=new Pe,Yo=new Be,Jo=new ui,Di=class extends Be{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,hx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hs),ng.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(ng)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hs),Jo.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,a=this.morphTexture.source.data.data,r=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=a[r+s]}raycast(e,t){let i=this.matrixWorld,a=this.count;if(Yo.geometry=this.geometry,Yo.material=this.material,Yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(i),e.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<a;r++){this.getMatrixAt(r,Hs),tg.multiplyMatrices(i,Hs),Yo.matrixWorld=tg,Yo.raycast(e,gc);for(let s=0,o=gc.length;s<o;s++){let l=gc[s];l.instanceId=r,l.object=this,t.push(l)}gc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hc(new Float32Array(a*this.count),a,this.count,df,$i));let r=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=a*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Id=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,a){let r=this.pool,s=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=a}reset(){this.list.length=0,this.index=0}},i2=new Pe,a2=new ve(1,1,1),r2=new oo,s2=new Nt,o2=new ui,l2=new T,c2=new T,h2=new T,u2=new Id,d2=new Be;var ka=class extends di{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jc=new T,qc=new T,ig=new Pe,Zo=new Ua,bc=new ui,Cu=new T,ag=new T,cr=class extends yt{constructor(e=new Ve,t=new ka){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let a=1,r=t.count;a<r;a++)jc.fromBufferAttribute(t,a-1),qc.fromBufferAttribute(t,a),i[a]=i[a-1],i[a]+=jc.distanceTo(qc);e.setAttribute("lineDistance",new De(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,a=this.matrixWorld,r=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bc.copy(i.boundingSphere),bc.applyMatrix4(a),bc.radius+=r,e.ray.intersectsSphere(bc)===!1)return;ig.copy(a).invert(),Zo.copy(e.ray).applyMatrix4(ig);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,s.start),f=Math.min(h.count,s.start+s.count);for(let p=d,v=f-1;p<v;p+=c){let m=h.getX(p),g=h.getX(p+1),b=vc(this,e,Zo,l,m,g);b&&t.push(b)}if(this.isLineLoop){let p=h.getX(f-1),v=h.getX(d),m=vc(this,e,Zo,l,p,v);m&&t.push(m)}}else{let d=Math.max(0,s.start),f=Math.min(u.count,s.start+s.count);for(let p=d,v=f-1;p<v;p+=c){let m=vc(this,e,Zo,l,p,p+1);m&&t.push(m)}if(this.isLineLoop){let p=vc(this,e,Zo,l,f-1,d);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}};function vc(n,e,t,i,a,r){let s=n.geometry.attributes.position;if(jc.fromBufferAttribute(s,a),qc.fromBufferAttribute(s,r),t.distanceSqToSegment(jc,qc,Cu,ag)>i)return;Cu.applyMatrix4(n.matrixWorld);let o=e.ray.origin.distanceTo(Cu);return o<e.near||o>e.far?void 0:{distance:o,point:ag.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var rg=new T,sg=new T,Jr=class extends cr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let a=0,r=t.count;a<r;a+=2)rg.fromBufferAttribute(t,a),sg.fromBufferAttribute(t,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+rg.distanceTo(sg);e.setAttribute("lineDistance",new De(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xc=class extends cr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Na=class extends di{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},og=new Pe,Ld=new Ua,xc=new ui,yc=new T,qn=class extends yt{constructor(e=new Ve,t=new Na){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,a=this.matrixWorld,r=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(a),xc.radius+=r,e.ray.intersectsSphere(xc)===!1)return;og.copy(a).invert(),Ld.copy(e.ray).applyMatrix4(og);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let u=Math.max(0,s.start),d=Math.min(c.count,s.start+s.count);u<d;u++){let f=c.getX(u);yc.fromBufferAttribute(h,f),lg(yc,f,l,a,e,t,this)}else for(let u=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);u<d;u++)yc.fromBufferAttribute(h,u),lg(yc,u,l,a,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}};function lg(n,e,t,i,a,r,s){let o=Ld.distanceSqToPoint(n);if(o<t){let l=new T;Ld.closestPointToPoint(n,l),l.applyMatrix4(i);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Cn=class extends En{constructor(e,t,i,a,r,s,o,l,c){super(e,t,i,a,r,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,a=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),r+=i.distanceTo(a),t.push(r),a=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),a=0,r=i.length,s;s=t||e*i[r-1];let o,l=0,c=r-1;for(;l<=c;)if(a=Math.floor(l+(c-l)/2),o=i[a]-s,o<0)l=a+1;else{if(!(o>0)){c=a;break}c=a-1}if(a=c,i[a]===s)return a/(r-1);let h=i[a];return(a+(s-h)/(i[a+1]-h))/(r-1)}getTangent(e,t){let a=e-1e-4,r=e+1e-4;a<0&&(a=0),r>1&&(r=1);let s=this.getPoint(a),o=this.getPoint(r),l=t||(s.isVector2?new oe:new T);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new T,a=[],r=[],s=[],o=new T,l=new Pe;for(let f=0;f<=e;f++){let p=f/e;a[f]=this.getTangentAt(p,new T)}r[0]=new T,s[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(a[0].x),u=Math.abs(a[0].y),d=Math.abs(a[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(a[0],i).normalize(),r[0].crossVectors(a[0],o),s[0].crossVectors(a[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(a[f-1],a[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(vn(a[f-1].dot(a[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}s[f].crossVectors(a[f],r[f])}if(t===!0){let f=Math.acos(vn(r[0].dot(r[e]),-1,1));f/=e,a[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(a[p],f*p)),s[p].crossVectors(a[p],r[p])}return{tangents:a,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},dl=class extends Ui{constructor(e=0,t=0,i=1,a=1,r=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=a,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new oe){let i=t,a=2*Math.PI,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=a;for(;r>a;)r-=a;r<Number.EPSILON&&(r=s?0:a),this.aClockwise!==!0||s||(r===a?r=-a:r-=a);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dd=class extends dl{constructor(e,t,i,a,r,s){super(e,t,i,i,a,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function bf(){let n=0,e=0,t=0,i=0;function a(r,s,o,l){n=r,e=o,t=-3*r+3*s-2*o-l,i=2*r-2*s+o+l}return{initCatmullRom:function(r,s,o,l,c){a(s,o,c*(o-r),c*(l-s))},initNonuniformCatmullRom:function(r,s,o,l,c,h,u){let d=(s-r)/c-(o-r)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,f*=h,a(s,o,d,f)},calc:function(r){let s=r*r;return n+e*r+t*s+i*(s*r)}}}var _c=new T,Pu=new bf,Iu=new bf,Lu=new bf,ta=class extends Ui{constructor(e=[],t=!1,i="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=a}getPoint(e,t=new T){let i=t,a=this.points,r=a.length,s=(r-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=a[(c-1)%r]:(_c.subVectors(a[0],a[1]).add(a[0]),o=_c);let u=a[c%r],d=a[(c+1)%r];if(this.closed||c+2<r?l=a[(c+2)%r]:(_c.subVectors(a[r-1],a[r-2]).add(a[r-1]),l=_c),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(l),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Pu.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,p,v,m),Iu.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,p,v,m),Lu.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,p,v,m)}else this.curveType==="catmullrom"&&(Pu.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Iu.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Lu.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(Pu.calc(h),Iu.calc(h),Lu.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new T().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cg(n,e,t,i,a){let r=.5*(i-e),s=.5*(a-t),o=n*n;return(2*t-2*i+r+s)*(n*o)+(-3*t+3*i-2*r-s)*o+r*n+t}function il(n,e,t,i){return(function(a,r){let s=1-a;return s*s*r})(n,e)+(function(a,r){return 2*(1-a)*a*r})(n,t)+(function(a,r){return a*a*r})(n,i)}function al(n,e,t,i,a){return(function(r,s){let o=1-r;return o*o*o*s})(n,e)+(function(r,s){let o=1-r;return 3*o*o*r*s})(n,t)+(function(r,s){return 3*(1-r)*r*r*s})(n,i)+(function(r,s){return r*r*r*s})(n,a)}var Kc=class extends Ui{constructor(e=new oe,t=new oe,i=new oe,a=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new oe){let i=t,a=this.v0,r=this.v1,s=this.v2,o=this.v3;return i.set(al(e,a.x,r.x,s.x,o.x),al(e,a.y,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ud=class extends Ui{constructor(e=new T,t=new T,i=new T,a=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new T){let i=t,a=this.v0,r=this.v1,s=this.v2,o=this.v3;return i.set(al(e,a.x,r.x,s.x,o.x),al(e,a.y,r.y,s.y,o.y),al(e,a.z,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yc=class extends Ui{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kd=class extends Ui{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jc=class extends Ui{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,a=this.v0,r=this.v1,s=this.v2;return i.set(il(e,a.x,r.x,s.x),il(e,a.y,r.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hr=class extends Ui{constructor(e=new T,t=new T,i=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new T){let i=t,a=this.v0,r=this.v1,s=this.v2;return i.set(il(e,a.x,r.x,s.x),il(e,a.y,r.y,s.y),il(e,a.z,r.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zc=class extends Ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,a=this.points,r=(a.length-1)*e,s=Math.floor(r),o=r-s,l=a[s===0?s:s-1],c=a[s],h=a[s>a.length-2?a.length-1:s+1],u=a[s>a.length-3?a.length-1:s+2];return i.set(cg(o,l.x,c.x,h.x,u.x),cg(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new oe().fromArray(a))}return this}},Qc=Object.freeze({__proto__:null,ArcCurve:Dd,CatmullRomCurve3:ta,CubicBezierCurve:Kc,CubicBezierCurve3:Ud,EllipseCurve:dl,LineCurve:Yc,LineCurve3:kd,QuadraticBezierCurve:Jc,QuadraticBezierCurve3:hr,SplineCurve:Zc}),Nd=class extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),a=this.getCurveLengths(),r=0;for(;r<a.length;){if(a[r]>=i){let s=a[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,a=this.curves.length;i<a;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let a=0,r=this.curves;a<r.length;a++){let s=r[a],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(new Qc[a.type]().fromJSON(a))}return this}},fl=class extends Nd{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Yc(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,a){let r=new Jc(this.currentPoint.clone(),new oe(e,t),new oe(i,a));return this.curves.push(r),this.currentPoint.set(i,a),this}bezierCurveTo(e,t,i,a,r,s){let o=new Kc(this.currentPoint.clone(),new oe(e,t),new oe(i,a),new oe(r,s));return this.curves.push(o),this.currentPoint.set(r,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Zc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,a,r,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,a,r,s),this}absarc(e,t,i,a,r,s){return this.absellipse(e,t,i,i,a,r,s),this}ellipse(e,t,i,a,r,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,a,r,s,o,l),this}absellipse(e,t,i,a,r,s,o,l){let c=new dl(e,t,i,a,r,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$c=class n extends Ve{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,i=0,a=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:a},t=Math.floor(t),a=vn(a,0,2*Math.PI);let r=[],s=[],o=[],l=[],c=[],h=1/t,u=new T,d=new oe,f=new T,p=new T,v=new T,m=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,f.x=1*g,f.y=-m,f.z=0*g,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,f.x=1*g,f.y=-m,f.z=0*g,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let b=0;b<=t;b++){let x=i+b*h*a,y=Math.sin(x),M=Math.cos(x);for(let _=0;_<=e.length-1;_++){u.x=e[_].x*y,u.y=e[_].y,u.z=e[_].x*M,s.push(u.x,u.y,u.z),d.x=b/t,d.y=_/(e.length-1),o.push(d.x,d.y);let S=l[3*_+0]*y,C=l[3*_+1],P=l[3*_+0]*M;c.push(S,C,P)}}for(let b=0;b<t;b++)for(let x=0;x<e.length-1;x++){let y=x+b*e.length,M=y,_=y+e.length,S=y+e.length+1,C=y+1;r.push(M,_,C),r.push(S,C,_)}this.setIndex(r),this.setAttribute("position",new De(s,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Od=class n extends $c{constructor(e=1,t=1,i=4,a=8){let r=new fl;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(i),a),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:a}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},pl=class n extends Ve{constructor(e=1,t=32,i=0,a=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:a},t=Math.max(3,t);let r=[],s=[],o=[],l=[],c=new T,h=new oe;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*a;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bn=class n extends Ve{constructor(e=1,t=1,i=1,a=32,r=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],m=i/2,g=0;function b(x){let y=p,M=new oe,_=new T,S=0,C=x===!0?e:t,P=x===!0?1:-1;for(let H=1;H<=a;H++)u.push(0,m*P,0),d.push(0,P,0),f.push(.5,.5),p++;let N=p;for(let H=0;H<=a;H++){let G=H/a*l+o,q=Math.cos(G),B=Math.sin(G);_.x=C*B,_.y=m*P,_.z=C*q,u.push(_.x,_.y,_.z),d.push(0,P,0),M.x=.5*q+.5,M.y=.5*B*P+.5,f.push(M.x,M.y),p++}for(let H=0;H<a;H++){let G=y+H,q=N+H;x===!0?h.push(q,q+1,G):h.push(q+1,q,G),S+=3}c.addGroup(g,S,x===!0?1:2),g+=S}(function(){let x=new T,y=new T,M=0,_=(t-e)/i;for(let S=0;S<=r;S++){let C=[],P=S/r,N=P*(t-e)+e;for(let H=0;H<=a;H++){let G=H/a,q=G*l+o,B=Math.sin(q),$=Math.cos(q);y.x=N*B,y.y=-P*i+m,y.z=N*$,u.push(y.x,y.y,y.z),x.set(B,_,$).normalize(),d.push(x.x,x.y,x.z),f.push(G,1-P),C.push(p++)}v.push(C)}for(let S=0;S<a;S++)for(let C=0;C<r;C++){let P=v[C][S],N=v[C+1][S],H=v[C+1][S+1],G=v[C][S+1];(e>0||C!==0)&&(h.push(P,N,G),M+=3),(t>0||C!==r-1)&&(h.push(N,H,G),M+=3)}c.addGroup(g,M,0),g+=M})(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ur=class n extends Bn{constructor(e=1,t=1,i=32,a=1,r=!1,s=0,o=2*Math.PI){super(0,e,t,i,a,r,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zr=class n extends Ve{constructor(e=[],t=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:a};let r=[],s=[];function o(d,f,p,v){let m=v+1,g=[];for(let b=0;b<=m;b++){g[b]=[];let x=d.clone().lerp(p,b/m),y=f.clone().lerp(p,b/m),M=m-b;for(let _=0;_<=M;_++)g[b][_]=_===0&&b===m?x:x.clone().lerp(y,_/M)}for(let b=0;b<m;b++)for(let x=0;x<2*(m-b)-1;x++){let y=Math.floor(x/2);x%2==0?(l(g[b][y+1]),l(g[b+1][y]),l(g[b][y])):(l(g[b][y+1]),l(g[b+1][y+1]),l(g[b+1][y]))}}function l(d){r.push(d.x,d.y,d.z)}function c(d,f){let p=3*d;f.x=e[p+0],f.y=e[p+1],f.z=e[p+2]}function h(d,f,p,v){v<0&&d.x===1&&(s[f]=d.x-1),p.x===0&&p.z===0&&(s[f]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new T,p=new T,v=new T;for(let m=0;m<t.length;m+=3)c(t[m+0],f),c(t[m+1],p),c(t[m+2],v),o(f,p,v,d)})(a),(function(d){let f=new T;for(let p=0;p<r.length;p+=3)f.x=r[p+0],f.y=r[p+1],f.z=r[p+2],f.normalize().multiplyScalar(d),r[p+0]=f.x,r[p+1]=f.y,r[p+2]=f.z})(i),(function(){let d=new T;for(let p=0;p<r.length;p+=3){d.x=r[p+0],d.y=r[p+1],d.z=r[p+2];let v=u(d)/2/Math.PI+.5,m=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);s.push(v,1-m)}var f;(function(){let p=new T,v=new T,m=new T,g=new T,b=new oe,x=new oe,y=new oe;for(let M=0,_=0;M<r.length;M+=9,_+=6){p.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),m.set(r[M+6],r[M+7],r[M+8]),b.set(s[_+0],s[_+1]),x.set(s[_+2],s[_+3]),y.set(s[_+4],s[_+5]),g.copy(p).add(v).add(m).divideScalar(3);let S=u(g);h(b,_+0,p,S),h(x,_+2,v,S),h(y,_+4,m,S)}})(),(function(){for(let p=0;p<s.length;p+=6){let v=s[p+0],m=s[p+2],g=s[p+4],b=Math.max(v,m,g),x=Math.min(v,m,g);b>.9&&x<.1&&(v<.2&&(s[p+0]+=1),m<.2&&(s[p+2]+=1),g<.2&&(s[p+4]+=1))}})()})(),this.setAttribute("position",new De(r,3)),this.setAttribute("normal",new De(r.slice(),3)),this.setAttribute("uv",new De(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Fd=class n extends Zr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,a=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-i,0,-a,i,0,a,-i,0,a,i,-a,-i,0,-a,i,0,a,-i,0,a,i,0,-i,0,-a,i,0,-a,-i,0,a,i,0,a],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Mc=new T,wc=new T,Du=new T,Sc=new Pa,Bd=class extends Ve{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let a=Math.pow(10,4),r=Math.cos(Ys*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let p=0;p<l;p+=3){s?(c[0]=s.getX(p),c[1]=s.getX(p+1),c[2]=s.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:m,c:g}=Sc;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Sc.getNormal(Du),u[0]=`${Math.round(v.x*a)},${Math.round(v.y*a)},${Math.round(v.z*a)}`,u[1]=`${Math.round(m.x*a)},${Math.round(m.y*a)},${Math.round(m.z*a)}`,u[2]=`${Math.round(g.x*a)},${Math.round(g.y*a)},${Math.round(g.z*a)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let b=0;b<3;b++){let x=(b+1)%3,y=u[b],M=u[x],_=Sc[h[b]],S=Sc[h[x]],C=`${y}_${M}`,P=`${M}_${y}`;P in d&&d[P]?(Du.dot(d[P].normal)<=r&&(f.push(_.x,_.y,_.z),f.push(S.x,S.y,S.z)),d[P]=null):C in d||(d[C]={index0:c[b],index1:c[x],normal:Du.clone()})}}for(let p in d)if(d[p]){let{index0:v,index1:m}=d[p];Mc.fromBufferAttribute(o,v),wc.fromBufferAttribute(o,m),f.push(Mc.x,Mc.y,Mc.z),f.push(wc.x,wc.y,wc.z)}this.setAttribute("position",new De(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ki=class extends fl{constructor(e){super(e),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,a=this.holes.length;i<a;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(new fl().fromJSON(a))}return this}},ux=function(n,e,t=2){let i=e&&e.length,a=i?e[0]*t:n.length,r=hg(n,0,a,t,!0),s=[];if(!r||r.next===r.prev)return s;let o,l,c,h,u,d,f;if(i&&(r=(function(p,v,m,g){let b=[],x,y,M,_,S;for(x=0,y=v.length;x<y;x++)M=v[x]*g,_=x<y-1?v[x+1]*g:p.length,S=hg(p,M,_,g,!1),S===S.next&&(S.steiner=!0),b.push(xx(S));for(b.sort(gx),x=0;x<b.length;x++)m=bx(b[x],m);return m})(n,e,r,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let p=t;p<a;p+=t)u=n[p],d=n[p+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return ml(r,s,t,o,l,f,0),s};function hg(n,e,t,i,a){let r,s;if(a===(function(o,l,c,h){let u=0;for(let d=l,f=c-h;d<c;d+=h)u+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return u})(n,e,t,i)>0)for(r=e;r<t;r+=i)s=ug(r,n[r],n[r+1],s);else for(r=t-i;r>=e;r-=i)s=ug(r,n[r],n[r+1],s);return s&&uh(s,s.next)&&(bl(s),s=s.next),s}function Qr(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!uh(i,i.next)&&en(i.prev,i,i.next)!==0)i=i.next;else{if(bl(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function ml(n,e,t,i,a,r,s){if(!n)return;!s&&r&&(function(h,u,d,f){let p=h;do p.z===0&&(p.z=zd(p.x,p.y,u,d,f)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==h);p.prevZ.nextZ=null,p.prevZ=null,(function(v){let m,g,b,x,y,M,_,S,C=1;do{for(g=v,v=null,y=null,M=0;g;){for(M++,b=g,_=0,m=0;m<C&&(_++,b=b.nextZ,b);m++);for(S=C;_>0||S>0&&b;)_!==0&&(S===0||!b||g.z<=b.z)?(x=g,g=g.nextZ,_--):(x=b,b=b.nextZ,S--),y?y.nextZ=x:v=x,x.prevZ=y,y=x;g=b}y.nextZ=null,C*=2}while(M>1)})(p)})(n,i,a,r);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,r?fx(n,i,a,r):dx(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),bl(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?ml(n=px(Qr(n),e,t),e,t,i,a,r,2):s===2&&mx(n,e,t,i,a,r):ml(Qr(n),e,t,i,a,r,1);break}}function dx(n){let e=n.prev,t=n,i=n.next;if(en(e,t,i)>=0)return!1;let a=e.x,r=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=a<r?a<s?a:s:r<s?r:s,u=o<l?o<c?o:c:l<c?l:c,d=a>r?a>s?a:s:r>s?r:s,f=o>l?o>c?o:c:l>c?l:c,p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Ks(a,o,r,l,s,c,p.x,p.y)&&en(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function fx(n,e,t,i){let a=n.prev,r=n,s=n.next;if(en(a,r,s)>=0)return!1;let o=a.x,l=r.x,c=s.x,h=a.y,u=r.y,d=s.y,f=o<l?o<c?o:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=zd(f,p,e,t,i),b=zd(v,m,e,t,i),x=n.prevZ,y=n.nextZ;for(;x&&x.z>=g&&y&&y.z<=b;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==a&&x!==s&&Ks(o,h,l,u,c,d,x.x,x.y)&&en(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==a&&y!==s&&Ks(o,h,l,u,c,d,y.x,y.y)&&en(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==a&&x!==s&&Ks(o,h,l,u,c,d,x.x,x.y)&&en(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=b;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==a&&y!==s&&Ks(o,h,l,u,c,d,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function px(n,e,t){let i=n;do{let a=i.prev,r=i.next.next;!uh(a,r)&&Kg(a,i,i.next,r)&&gl(a,r)&&gl(r,a)&&(e.push(a.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),bl(i),bl(i.next),i=n=r),i=i.next}while(i!==n);return Qr(i)}function mx(n,e,t,i,a,r){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&yx(s,o)){let l=Yg(s,o);return s=Qr(s,s.next),l=Qr(l,l.next),ml(s,e,t,i,a,r,0),void ml(l,e,t,i,a,r,0)}o=o.next}s=s.next}while(s!==n)}function gx(n,e){return n.x-e.x}function bx(n,e){let t=(function(a,r){let s,o=r,l=-1/0,c=a.x,h=a.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,s=o.x<o.next.x?o:o.next,m===c))return s}o=o.next}while(o!==r);if(!s)return null;let u=s,d=s.x,f=s.y,p,v=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&Ks(h<f?c:l,h,d,f,h<f?l:c,h,o.x,o.y)&&(p=Math.abs(h-o.y)/(c-o.x),gl(o,a)&&(p<v||p===v&&(o.x>s.x||o.x===s.x&&vx(s,o)))&&(s=o,v=p)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=Yg(t,n);return Qr(i,i.next),Qr(t,t.next)}function vx(n,e){return en(n.prev,n,e.prev)<0&&en(e.next,n,n.next)<0}function zd(n,e,t,i,a){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*a|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*a|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function xx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ks(n,e,t,i,a,r,s,o){return(a-s)*(e-o)>=(n-s)*(r-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(r-o)>=(a-s)*(i-o)}function yx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let a=t;do{if(a.i!==t.i&&a.next.i!==t.i&&a.i!==i.i&&a.next.i!==i.i&&Kg(a,a.next,t,i))return!0;a=a.next}while(a!==t);return!1})(n,e)&&(gl(n,e)&&gl(e,n)&&(function(t,i){let a=t,r=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do a.y>o!=a.next.y>o&&a.next.y!==a.y&&s<(a.next.x-a.x)*(o-a.y)/(a.next.y-a.y)+a.x&&(r=!r),a=a.next;while(a!==t);return r})(n,e)&&(en(n.prev,n,e.prev)||en(n,e.prev,e))||uh(n,e)&&en(n.prev,n,n.next)>0&&en(e.prev,e,e.next)>0)}function en(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function uh(n,e){return n.x===e.x&&n.y===e.y}function Kg(n,e,t,i){let a=Ac(en(n,e,t)),r=Ac(en(n,e,i)),s=Ac(en(t,i,n)),o=Ac(en(t,i,e));return a!==r&&s!==o||!(a!==0||!Tc(n,t,e))||!(r!==0||!Tc(n,i,e))||!(s!==0||!Tc(t,n,i))||!(o!==0||!Tc(t,e,i))}function Tc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ac(n){return n>0?1:n<0?-1:0}function gl(n,e){return en(n.prev,n,n.next)<0?en(n,e,n.next)>=0&&en(n,n.prev,e)>=0:en(n,e,n.prev)<0||en(n,n.next,e)<0}function Yg(n,e){let t=new Gd(n.i,n.x,n.y),i=new Gd(e.i,e.x,e.y),a=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=a,a.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ug(n,e,t,i){let a=new Gd(n,e,t);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function bl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gd(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var sr=class n{static area(e){let t=e.length,i=0;for(let a=t-1,r=0;r<t;a=r++)i+=e[a].x*e[r].y-e[r].x*e[a].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],a=[],r=[];dg(e),fg(i,e);let s=e.length;t.forEach(dg);for(let l=0;l<t.length;l++)a.push(s),s+=t[l].length,fg(i,t[l]);let o=ux(i,a);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function dg(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function fg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var dr=class n extends Ve{constructor(e=new ki([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,a=[],r=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:_x,x,y,M,_,S,C=!1;g&&(x=g.getSpacedPoints(h),C=!0,d=!1,y=g.computeFrenetFrames(h,!1),M=new T,_=new T,S=new T),d||(m=0,f=0,p=0,v=0);let P=o.extractPoints(c),N=P.shape,H=P.holes;if(!sr.isClockWise(N)){N=N.reverse();for(let O=0,L=H.length;O<L;O++){let U=H[O];sr.isClockWise(U)&&(H[O]=U.reverse())}}let G=sr.triangulateShape(N,H),q=N;for(let O=0,L=H.length;O<L;O++){let U=H[O];N=N.concat(U)}function B(O,L,U){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(L,U)}let $=N.length,K=G.length;function re(O,L,U){let w,D,V,k=O.x-L.x,I=O.y-L.y,W=U.x-O.x,Y=U.y-O.y,z=k*k+I*I,j=k*Y-I*W;if(Math.abs(j)>Number.EPSILON){let te=Math.sqrt(z),pe=Math.sqrt(W*W+Y*Y),be=L.x-I/te,Te=L.y+k/te,Re=((U.x-Y/pe-be)*Y-(U.y+W/pe-Te)*W)/(k*Y-I*W);w=be+k*Re-O.x,D=Te+I*Re-O.y;let ce=w*w+D*D;if(ce<=2)return new oe(w,D);V=Math.sqrt(ce/2)}else{let te=!1;k>Number.EPSILON?W>Number.EPSILON&&(te=!0):k<-Number.EPSILON?W<-Number.EPSILON&&(te=!0):Math.sign(I)===Math.sign(Y)&&(te=!0),te?(w=-I,D=k,V=Math.sqrt(z)):(w=k,D=I,V=Math.sqrt(z/2))}return new oe(w/V,D/V)}let ie=[];for(let O=0,L=q.length,U=L-1,w=O+1;O<L;O++,U++,w++)U===L&&(U=0),w===L&&(w=0),ie[O]=re(q[O],q[U],q[w]);let ae=[],he,ee=ie.concat();for(let O=0,L=H.length;O<L;O++){let U=H[O];he=[];for(let w=0,D=U.length,V=D-1,k=w+1;w<D;w++,V++,k++)V===D&&(V=0),k===D&&(k=0),he[w]=re(U[w],U[V],U[k]);ae.push(he),ee=ee.concat(he)}for(let O=0;O<m;O++){let L=O/m,U=f*Math.cos(L*Math.PI/2),w=p*Math.sin(L*Math.PI/2)+v;for(let D=0,V=q.length;D<V;D++){let k=B(q[D],ie[D],w);me(k.x,k.y,-U)}for(let D=0,V=H.length;D<V;D++){let k=H[D];he=ae[D];for(let I=0,W=k.length;I<W;I++){let Y=B(k[I],he[I],w);me(Y.x,Y.y,-U)}}}let le=p+v;for(let O=0;O<$;O++){let L=d?B(N[O],ee[O],le):N[O];C?(_.copy(y.normals[0]).multiplyScalar(L.x),M.copy(y.binormals[0]).multiplyScalar(L.y),S.copy(x[0]).add(_).add(M),me(S.x,S.y,S.z)):me(L.x,L.y,0)}for(let O=1;O<=h;O++)for(let L=0;L<$;L++){let U=d?B(N[L],ee[L],le):N[L];C?(_.copy(y.normals[O]).multiplyScalar(U.x),M.copy(y.binormals[O]).multiplyScalar(U.y),S.copy(x[O]).add(_).add(M),me(S.x,S.y,S.z)):me(U.x,U.y,u/h*O)}for(let O=m-1;O>=0;O--){let L=O/m,U=f*Math.cos(L*Math.PI/2),w=p*Math.sin(L*Math.PI/2)+v;for(let D=0,V=q.length;D<V;D++){let k=B(q[D],ie[D],w);me(k.x,k.y,u+U)}for(let D=0,V=H.length;D<V;D++){let k=H[D];he=ae[D];for(let I=0,W=k.length;I<W;I++){let Y=B(k[I],he[I],w);C?me(Y.x,Y.y+x[h-1].y,x[h-1].x+U):me(Y.x,Y.y,u+U)}}}function fe(O,L){let U=O.length;for(;--U>=0;){let w=U,D=U-1;D<0&&(D=O.length-1);for(let V=0,k=h+2*m;V<k;V++){let I=$*V,W=$*(V+1);A(L+w+I,L+D+I,L+D+W,L+w+W)}}}function me(O,L,U){l.push(O),l.push(L),l.push(U)}function xe(O,L,U){E(O),E(L),E(U);let w=a.length/3,D=b.generateTopUV(i,a,w-3,w-2,w-1);F(D[0]),F(D[1]),F(D[2])}function A(O,L,U,w){E(O),E(L),E(w),E(L),E(U),E(w);let D=a.length/3,V=b.generateSideWallUV(i,a,D-6,D-3,D-2,D-1);F(V[0]),F(V[1]),F(V[3]),F(V[1]),F(V[2]),F(V[3])}function E(O){a.push(l[3*O+0]),a.push(l[3*O+1]),a.push(l[3*O+2])}function F(O){r.push(O.x),r.push(O.y)}(function(){let O=a.length/3;if(d){let L=0,U=$*L;for(let w=0;w<K;w++){let D=G[w];xe(D[2]+U,D[1]+U,D[0]+U)}L=h+2*m,U=$*L;for(let w=0;w<K;w++){let D=G[w];xe(D[0]+U,D[1]+U,D[2]+U)}}else{for(let L=0;L<K;L++){let U=G[L];xe(U[2],U[1],U[0])}for(let L=0;L<K;L++){let U=G[L];xe(U[0]+$*h,U[1]+$*h,U[2]+$*h)}}i.addGroup(O,a.length/3-O,0)})(),(function(){let O=a.length/3,L=0;fe(q,L),L+=q.length;for(let U=0,w=H.length;U<w;U++){let D=H[U];fe(D,L),L+=D.length}i.addGroup(O,a.length/3-O,1)})()}this.setAttribute("position",new De(a,3)),this.setAttribute("uv",new De(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,a){if(a.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let o=t[r];a.shapes.push(o.uuid)}else a.shapes.push(t.uuid);return a.options=Object.assign({},i),i.extrudePath!==void 0&&(a.options.extrudePath=i.extrudePath.toJSON()),a})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new Qc[a.type]().fromJSON(a)),new n(i,e.options)}},_x={generateTopUV:function(n,e,t,i,a){let r=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*a],h=e[3*a+1];return[new oe(r,s),new oe(o,l),new oe(c,h)]},generateSideWallUV:function(n,e,t,i,a,r){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*a],f=e[3*a+1],p=e[3*a+2],v=e[3*r],m=e[3*r+1],g=e[3*r+2];return Math.abs(o-h)<Math.abs(s-c)?[new oe(s,1-l),new oe(c,1-u),new oe(d,1-p),new oe(v,1-g)]:[new oe(o,1-l),new oe(h,1-u),new oe(f,1-p),new oe(m,1-g)]}},$r=class n extends Zr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Vd=class n extends Zr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},vl=class n extends Ve{constructor(e=.5,t=1,i=32,a=1,r=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:a,thetaStart:r,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(a=Math.max(1,a)),f=new T,p=new oe;for(let v=0;v<=a;v++){for(let m=0;m<=i;m++){let g=r+m/i*s;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let v=0;v<a;v++){let m=v*(i+1);for(let g=0;g<i;g++){let b=g+m,x=b,y=b+i+1,M=b+i+2,_=b+1;o.push(x,y,_),o.push(y,M,_)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},es=class n extends Ve{constructor(e=new ki([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],a=[],r=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=a.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;sr.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let b=p[m];sr.isClockWise(b)===!0&&(p[m]=b.reverse())}let v=sr.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let b=p[m];f=f.concat(b)}for(let m=0,g=f.length;m<g;m++){let b=f[m];a.push(b.x,b.y,0),r.push(0,0,1),s.push(b.x,b.y)}for(let m=0,g=v.length;m<g;m++){let b=v[m],x=b[0]+u,y=b[1]+u,M=b[2]+u;i.push(x,y,M),l+=3}}this.setIndex(i),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(r,3)),this.setAttribute("uv",new De(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let a=0,r=t.length;a<r;a++){let s=t[a];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let a=0,r=e.shapes.length;a<r;a++){let s=t[e.shapes[a]];i.push(s)}return new n(i,e.curveSegments)}},Oa=class n extends Ve{constructor(e=1,t=32,i=16,a=0,r=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:r,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new T,d=new T,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let b=[],x=g/i,y=0;g===0&&s===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let _=M/t;u.x=-e*Math.cos(a+_*r)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(a+_*r)*Math.sin(s+x*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(_+y,1-x),b.push(c++)}h.push(b)}for(let g=0;g<i;g++)for(let b=0;b<t;b++){let x=h[g][b+1],y=h[g][b],M=h[g+1][b],_=h[g+1][b+1];(g!==0||s>0)&&f.push(x,y,_),(g!==i-1||l<Math.PI)&&f.push(y,M,_)}this.setIndex(f),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Hd=class n extends Zr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ts=class n extends Ve{constructor(e=1,t=.4,i=12,a=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:a,arc:r},i=Math.floor(i),a=Math.floor(a);let s=[],o=[],l=[],c=[],h=new T,u=new T,d=new T;for(let f=0;f<=i;f++)for(let p=0;p<=a;p++){let v=p/a*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/a),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=a;p++){let v=(a+1)*f+p-1,m=(a+1)*(f-1)+p-1,g=(a+1)*(f-1)+p,b=(a+1)*f+p;s.push(v,m,b),s.push(m,g,b)}this.setIndex(s),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Wd=class n extends Ve{constructor(e=1,t=.4,i=64,a=8,r=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:a,p:r,q:s},i=Math.floor(i),a=Math.floor(a);let o=[],l=[],c=[],h=[],u=new T,d=new T,f=new T,p=new T,v=new T,m=new T,g=new T;for(let x=0;x<=i;++x){let y=x/i*r*Math.PI*2;b(y,r,s,e,f),b(y+.01,r,s,e,p),m.subVectors(p,f),g.addVectors(p,f),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let M=0;M<=a;++M){let _=M/a*Math.PI*2,S=-t*Math.cos(_),C=t*Math.sin(_);u.x=f.x+(S*g.x+C*v.x),u.y=f.y+(S*g.y+C*v.y),u.z=f.z+(S*g.z+C*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(x/i),h.push(M/a)}}for(let x=1;x<=i;x++)for(let y=1;y<=a;y++){let M=(a+1)*(x-1)+(y-1),_=(a+1)*x+(y-1),S=(a+1)*x+y,C=(a+1)*(x-1)+y;o.push(M,_,C),o.push(_,S,C)}function b(x,y,M,_,S){let C=Math.cos(x),P=Math.sin(x),N=M/y*x,H=Math.cos(N);S.x=_*(2+H)*.5*C,S.y=_*(2+H)*P*.5,S.z=_*Math.sin(N)*.5}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},fi=class n extends Ve{constructor(e=new hr(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,i=1,a=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:a,closed:r};let s=e.computeFrenetFrames(t,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new T,l=new T,c=new oe,h=new T,u=[],d=[],f=[],p=[];function v(m){h=e.getPointAt(m/t,h);let g=s.normals[m],b=s.binormals[m];for(let x=0;x<=a;x++){let y=x/a*Math.PI*2,M=Math.sin(y),_=-Math.cos(y);l.x=_*g.x+M*b.x,l.y=_*g.y+M*b.y,l.z=_*g.z+M*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=a;g++)c.x=m/t,c.y=g/a,f.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=a;g++){let b=(a+1)*(m-1)+(g-1),x=(a+1)*m+(g-1),y=(a+1)*m+g,M=(a+1)*(m-1)+g;p.push(b,x,M),p.push(x,y,M)}})()})(),this.setIndex(p),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Qc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},jd=class extends Ve{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,a=new T,r=new T;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let f=d,p=d+u.count;f<p;f+=3)for(let v=0;v<3;v++){let m=o.getX(f+v),g=o.getX(f+(v+1)%3);a.fromBufferAttribute(s,m),r.fromBufferAttribute(s,g),pg(a,r,i)===!0&&(t.push(a.x,a.y,a.z),t.push(r.x,r.y,r.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;a.fromBufferAttribute(s,h),r.fromBufferAttribute(s,u),pg(a,r,i)===!0&&(t.push(a.x,a.y,a.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function pg(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,a=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(a)!==!0&&(t.add(i),t.add(a),!0)}var f2=Object.freeze({__proto__:null,BoxGeometry:fa,CapsuleGeometry:Od,CircleGeometry:pl,ConeGeometry:ur,CylinderGeometry:Bn,DodecahedronGeometry:Fd,EdgesGeometry:Bd,ExtrudeGeometry:dr,IcosahedronGeometry:$r,LatheGeometry:$c,OctahedronGeometry:Vd,PlaneGeometry:tn,PolyhedronGeometry:Zr,RingGeometry:vl,ShapeGeometry:es,SphereGeometry:Oa,TetrahedronGeometry:Hd,TorusGeometry:ts,TorusKnotGeometry:Wd,TubeGeometry:fi,WireframeGeometry:jd});var eh=class extends ft{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},wt=class extends di{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new da,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_i=class extends wt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Hr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Jg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Zg(n){let e=n.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort((function(i,a){return n[i]-n[a]})),t}function qd(n,e,t){let i=n.length,a=new n.constructor(i);for(let r=0,s=0;s!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)a[s++]=n[o+l]}return a}function vf(n,e,t,i){let a=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[a++];if(r===void 0)return;let s=r[i];if(s!==void 0)if(Array.isArray(s))do s=r[i],s!==void 0&&(e.push(r.time),t.push.apply(t,s)),r=n[a++];while(r!==void 0);else if(s.toArray!==void 0)do s=r[i],s!==void 0&&(e.push(r.time),s.toArray(t,t.length)),r=n[a++];while(r!==void 0);else do s=r[i],s!==void 0&&(e.push(r.time),t.push(s)),r=n[a++];while(r!==void 0)}var Qg={convertArray:Hr,isTypedArray:Jg,getKeyframeOrder:Zg,sortedArray:qd,flattenJSON:vf,subclip:function(n,e,t,i,a=30){let r=n.clone();r.name=e;let s=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],d=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*a;if(!(p<t||p>=i)){u.push(c.times[f]);for(let v=0;v<h;++v)d.push(c.values[f*h+v])}}u.length!==0&&(c.times=Hr(u,c.times.constructor),c.values=Hr(d,c.values.constructor),s.push(c))}r.tracks=s;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r},makeClipAdditive:function(n,e=0,t=n,i=30){i<=0&&(i=30);let a=t.tracks.length,r=e/i;for(let s=0;s<a;++s){let o=t.tracks[s],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=n.tracks.find((function(g){return g.name===o.name&&g.ValueTypeName===l}));if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let p=o.times.length-1,v;if(r<=o.times[0]){let g=h,b=u-h;v=o.values.slice(g,b)}else if(r>=o.times[p]){let g=p*u+h,b=g+u-h;v=o.values.slice(g,b)}else{let g=o.createInterpolant(),b=h,x=u-h;g.evaluate(r),v=g.resultBuffer.slice(b,x)}l==="quaternion"&&new kt().fromArray(v).normalize().conjugate().toArray(v);let m=c.times.length;for(let g=0;g<m;++g){let b=g*f+d;if(l==="quaternion")kt.multiplyQuaternionsFlat(c.values,b,v,0,c.values,b);else{let x=f-2*d;for(let y=0;y<x;++y)c.values[b+y]-=v[y]}}}return n.blendMode=oh,n}},fr=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],r=t[i-1];e:{t:{let s;n:{i:if(!(e<a)){for(let o=i+2;;){if(a===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=a,a=t[++i],e<a)break t}s=t.length;break n}if(e>=r)break e;{let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=r,r=t[--i-1],e>=r)break t}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(a=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,a)}return this.interpolate_(i,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=e*a;for(let s=0;s!==a;++s)t[s]=i[r+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xd=class extends fr{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qs,endingEnd:qs}}intervalChanged_(e,t,i){let a=this.parameterPositions,r=e-2,s=e+1,o=a[r],l=a[s];if(o===void 0)switch(this.getSettings_().endingStart){case Xs:r=e,o=2*t-i;break;case Lc:r=a.length-2,o=t+a[r]-a[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xs:s=e,l=2*i-t;break;case Lc:s=1,l=i+a[1]-a[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=s*h}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(a-t),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,b=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,x=(-1-f)*m+(1.5+f)*v+.5*p,y=f*m-f*v;for(let M=0;M!==o;++M)r[M]=g*s[h+M]+b*s[c+M]+x*s[l+M]+y*s[u+M];return r}},th=class extends fr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(a-t),u=1-h;for(let d=0;d!==o;++d)r[d]=s[c+d]*u+s[l+d]*h;return r}},Kd=class extends fr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Li=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hr(t,this.TimeBufferType),this.values=Hr(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Hr(e.times,Array),values:Hr(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case no:t=this.InterpolantFactoryMethodDiscrete;break;case io:t=this.InterpolantFactoryMethodLinear;break;case $h:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return io;case this.InterpolantFactoryMethodSmooth:return $h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e}return this}trim(e,t){let i=this.times,a=i.length,r=0,s=a-1;for(;r!==a&&i[r]<e;)++r;for(;s!==-1&&i[s]>t;)--s;if(++s,r!==0||s!==a){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=i.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(a!==void 0&&Jg(a))for(let o=0,l=a.length;o!==l;++o){let c=a[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===$h,r=e.length-1,s=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(a)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let f=0;f!==i;++f){let p=t[h+f];if(p!==t[u+f]||p!==t[d+f]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(r>0){e[s]=e[r];for(let o=r*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Li.prototype.TimeBufferType=Float32Array,Li.prototype.ValueBufferType=Float32Array,Li.prototype.DefaultInterpolation=io;var ir=class extends Li{constructor(e,t,i){super(e,t,i)}};ir.prototype.ValueTypeName="bool",ir.prototype.ValueBufferType=Array,ir.prototype.DefaultInterpolation=no,ir.prototype.InterpolantFactoryMethodLinear=void 0,ir.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends Li{};nh.prototype.ValueTypeName="color";var Fa=class extends Li{};Fa.prototype.ValueTypeName="number";var Yd=class extends fr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(a-t),c=e*o;for(let h=c+o;c!==h;c+=4)kt.slerpFlat(r,0,s,c-o,s,c,l);return r}},ma=class extends Li{InterpolantFactoryMethodLinear(e){return new Yd(this.times,this.values,this.getValueSize(),e)}};ma.prototype.ValueTypeName="quaternion",ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends Li{constructor(e,t,i){super(e,t,i)}};ar.prototype.ValueTypeName="string",ar.prototype.ValueBufferType=Array,ar.prototype.DefaultInterpolation=no,ar.prototype.InterpolantFactoryMethodLinear=void 0,ar.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends Li{};ga.prototype.ValueTypeName="vector";var ns=class{constructor(e="",t=-1,i=[],a=2500){this.name=e,this.tracks=i,this.duration=t,this.blendMode=a,this.uuid=Ii(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,a=1/(e.fps||1);for(let s=0,o=i.length;s!==o;++s)t.push(Mx(i[s]).scale(a));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,a={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,s=i.length;r!==s;++r)t.push(Li.toJSON(i[r]));return a}static CreateFromMorphTargetSequence(e,t,i,a){let r=t.length,s=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Zg(l);l=qd(l,1,h),c=qd(c,1,h),a||l[0]!==0||(l.push(r),c.push(c[0])),s.push(new Fa(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,s)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let a=e;i=a.geometry&&a.geometry.animations||a.animations}for(let a=0;a<i.length;a++)if(i[a].name===t)return i[a];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let a={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=a[u];d||(a[u]=d=[]),d.push(c)}}let s=[];for(let o in a)s.push(this.CreateFromMorphTargetSequence(o,a[o],t,i));return s}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,u,d,f,p){if(d.length!==0){let v=[],m=[];vf(d,v,m,f),v.length!==0&&p.push(new h(u,v,m))}},a=[],r=e.name||"default",s=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},f;for(f=0;f<u.length;f++)if(u[f].morphTargets)for(let p=0;p<u[f].morphTargets.length;p++)d[u[f].morphTargets[p]]=-1;for(let p in d){let v=[],m=[];for(let g=0;g!==u[f].morphTargets.length;++g){let b=u[f];v.push(b.time),m.push(b.morphTarget===p?1:0)}a.push(new Fa(".morphTargetInfluence["+p+"]",v,m))}l=d.length*s}else{let d=".bones["+t[h].name+"]";i(ga,d+".position",u,"pos",a),i(ma,d+".quaternion",u,"rot",a),i(ga,d+".scale",u,"scl",a)}}return a.length===0?null:new this(r,l,a,o)}resetDuration(){let e=0;for(let t=0,i=this.tracks.length;t!==i;++t){let a=this.tracks[t];e=Math.max(e,a.times[a.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Mx(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fa;case"vector":case"vector2":case"vector3":case"vector4":return ga;case"color":return nh;case"quaternion":return ma;case"bool":case"boolean":return ir;case"string":return ar}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(n.type);if(n.times===void 0){let t=[],i=[];vf(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var rr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Jd=class{constructor(e,t,i){let a=this,r,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&a.onStart!==void 0&&a.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,a.onProgress!==void 0&&a.onProgress(h,o,l),o===l&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},wx=new Jd,Ba=class{constructor(e){this.manager=e!==void 0?e:wx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(a,r){i.load(e,a,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ca={},Zd=class extends Error{constructor(e,t){super(e),this.response=t}},xl=class extends Ba{constructor(e){super(e)}load(e,t,i,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=rr.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(r),this.manager.itemEnd(e)}),0),r;if(Ca[e]!==void 0)return void Ca[e].push({onLoad:t,onProgress:i,onError:a});Ca[e]=[],Ca[e].push({onLoad:t,onProgress:i,onError:a});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(s).then((c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ca[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,v=0,m=new ReadableStream({start(g){(function b(){u.read().then((({done:x,value:y})=>{if(x)g.close();else{v+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let _=0,S=h.length;_<S;_++){let C=h[_];C.onProgress&&C.onProgress(M)}g.enqueue(y),b()}}),(x=>{g.error(x)}))})()}});return new Response(m)}throw new Zd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)})).then((c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((h=>new DOMParser().parseFromString(h,o)));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then((f=>d.decode(f)))}}})).then((c=>{rr.add(e,c);let h=Ca[e];delete Ca[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}})).catch((c=>{let h=Ca[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ca[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Qd=class extends Ba{constructor(e){super(e)}load(e,t,i,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,s=rr.get(e);if(s!==void 0)return r.manager.itemStart(e),setTimeout((function(){t&&t(s),r.manager.itemEnd(e)}),0),s;let o=ll("img");function l(){h(),rr.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),a&&a(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var na=class extends Ba{constructor(e){super(e)}load(e,t,i,a){let r=new En,s=new Qd(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)}),i,a),r}},ho=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},pr=class extends ho{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Uu=new Pe,mg=new T,gg=new T,yl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oo,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;mg.setFromMatrixPosition(e.matrixWorld),t.position.copy(mg),gg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gg),t.updateMatrixWorld(),Uu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$d=class extends yl{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=2*ro*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;i===t.fov&&a===t.aspect&&r===t.far||(t.fov=i,t.aspect=a,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},is=class extends ho{constructor(e,t,i=0,a=Math.PI/3,r=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=i,this.angle=a,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new $d}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bg=new Pe,Qo=new T,ku=new T,ef=class extends yl{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,a=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Qo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Qo),ku.copy(i.position),ku.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ku),i.updateMatrixWorld(),a.makeTranslation(-Qo.x,-Qo.y,-Qo.z),bg.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bg)}},ni=class extends ho{constructor(e,t,i=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new ef}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},tf=class extends yl{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mi=class extends ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new tf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var mr=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,a=e.length;i<a;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ih=class extends Ba{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,s=rr.get(e);if(s!==void 0)return r.manager.itemStart(e),s.then?void s.then((c=>{t&&t(c),r.manager.itemEnd(e)})).catch((c=>{a&&a(c)})):(setTimeout((function(){t&&t(s),r.manager.itemEnd(e)}),0),s);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then((function(c){return c.blob()})).then((function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))})).then((function(c){return rr.add(e,c),t&&t(c),r.manager.itemEnd(e),c})).catch((function(c){a&&a(c),rr.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)}));rr.add(e,l),r.manager.itemStart(e)}};var p2=new Pe,m2=new Pe,g2=new Pe;var ah=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=vg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function vg(){return performance.now()}var b2=new T,v2=new kt,x2=new T,y2=new T;var _2=new T,M2=new kt,w2=new T,S2=new T;var nf=class{constructor(e,t,i){let a,r,s;switch(this.binding=e,this.valueSize=i,t){case"quaternion":a=this._slerp,r=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*i),this._workIndex=5;break;case"string":case"bool":a=this._select,r=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(5*i);break;default:a=this._lerp,r=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*i)}this._mixBufferRegion=a,this._mixBufferRegionAdditive=r,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,a=this.valueSize,r=e*a+a,s=this.cumulativeWeight;if(s===0){for(let o=0;o!==a;++o)i[r+o]=i[o];s=t}else{s+=t;let o=t/s;this._mixBufferRegion(i,r,0,o,a)}this.cumulativeWeight=s}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,a=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,a,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,a=e*t+t,r=this.cumulativeWeight,s=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,a,l,1-r,t)}s>0&&this._mixBufferRegionAdditive(i,a,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,a);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,a=i*this._origIndex;e.getValue(t,a);for(let r=i,s=a;r!==s;++r)t[r]=t[a+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=3*this.valueSize;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,a,r){if(a>=.5)for(let s=0;s!==r;++s)e[t+s]=e[i+s]}_slerp(e,t,i,a){kt.slerpFlat(e,t,e,t,e,i,a)}_slerpAdditive(e,t,i,a,r){let s=this._workIndex*r;kt.multiplyQuaternionsFlat(e,s,e,t,e,i),kt.slerpFlat(e,t,e,t,e,s,a)}_lerp(e,t,i,a,r){let s=1-a;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*s+e[i+o]*a}}_lerpAdditive(e,t,i,a,r){for(let s=0;s!==r;++s){let o=t+s;e[o]=e[o]+e[i+s]*a}}},xf="\\[\\]\\.:\\/",Sx=new RegExp("["+xf+"]","g"),Nu="[^"+xf+"]",Tx="[^"+xf.replace("\\.","")+"]",Ax=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Nu)+/(WCOD+)?/.source.replace("WCOD",Tx)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu)+"$"),Ex=["material","materials","bones","map"],Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sx,"")}static parseTrackName(e){let t=Ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=i.nodeName.substring(a+1);Ex.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,a=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[a];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=class{constructor(n,e,t){let i=t||Ut.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=t.length;i!==a;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray],Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var af=class{constructor(e,t,i=null,a=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=a;let r=t.tracks,s=r.length,o=new Array(s),l={endingStart:qs,endingEnd:qs};for(let c=0;c!==s;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let a=this._clip.duration,r=e._clip.duration,s=r/a,o=a/r;e.warp(1,s,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let a=this._mixer,r=a.time,s=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=a._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/s,c[1]=t/s,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,a){if(!this.enabled)return void this._updateWeight(e);let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let s=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;if(this.blendMode===oh)for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(s),c[h].accumulateAdditive(o);else for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(s),c[h].accumulate(a,o)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let a=i.evaluate(e)[0];t*=a,e>i.parameterPositions[1]&&(this.stopFading(),a===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;i!==null&&(t*=i.evaluate(e)[0],e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t))}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,a=this.time+e,r=this._loopCount,s=i===2202;if(e===0)return r===-1||!s||1&~r?a:t-a;if(i===2200){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(a>=t)a=t;else{if(!(a<0)){this.time=a;break e}a=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=a,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,s)):this._setEndings(this.repetitions===0,!0,s)),a>=t||a<0){let o=Math.floor(a/t);a-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,a=e>0?t:0,this.time=a,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,s)}else this._setEndings(!1,!1,s);this._loopCount=r,this.time=a,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=a;if(s&&!(1&~r))return t-a}return a}_setEndings(e,t,i){let a=this._interpolantSettings;i?(a.endingStart=Xs,a.endingEnd=Xs):(a.endingStart=e?this.zeroSlopeAtStart?Xs:qs:Lc,a.endingEnd=t?this.zeroSlopeAtEnd?Xs:qs:Lc)}_scheduleFading(e,t,i){let a=this._mixer,r=a.time,s=this._weightInterpolant;s===null&&(s=a._lendControlInterpolant(),this._weightInterpolant=s);let o=s.parameterPositions,l=s.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=i,this}},Rx=new Float32Array(1),_l=class extends Da{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,a=e._clip.tracks,r=a.length,s=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=a[u],f=d.name,p=h[f];if(p!==void 0)++p.referenceCount,s[u]=p;else{if(p=s[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;p=new nf(Ut.create(i,f,v),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),s[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,a=e._clip.uuid,r=this._actionsByClip[a];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,a,i)}let t=e._propertyBindings;for(let i=0,a=t.length;i!==a;++i){let r=t[i];r.useCount++==0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,a=t.length;i!==a;++i){let r=t[i];--r.useCount==0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let a=this._actions,r=this._actionsByClip,s=r[t];if(s===void 0)s={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=s;else{let o=s.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=a.length,a.push(e),s.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],a=e._cacheIndex;i._cacheIndex=a,t[a]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,s=this._actionsByClip,o=s[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null,delete o.actionByRoot[(e._localRoot||this._root).uuid],l.length===0&&delete s[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,a=t.length;i!==a;++i){let r=t[i];--r.referenceCount==0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,a=this._nActiveActions++,r=t[a];e._cacheIndex=a,t[a]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,a=--this._nActiveActions,r=t[a];e._cacheIndex=a,t[a]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let a=this._bindingsByRootAndName,r=this._bindings,s=a[t];s===void 0&&(s={},a[t]=s),s[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,a=i.rootNode.uuid,r=i.path,s=this._bindingsByRootAndName,o=s[a],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete s[a]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,a=this._nActiveBindings++,r=t[a];e._cacheIndex=a,t[a]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,a=--this._nActiveBindings,r=t[a];e._cacheIndex=a,t[a]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new th(new Float32Array(2),new Float32Array(2),1,Rx),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,a=--this._nActiveControlInterpolants,r=t[a];e.__cacheIndex=a,t[a]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let a=t||this._root,r=a.uuid,s=typeof e=="string"?ns.findByName(a,e):e,o=s!==null?s.uuid:e,l=this._actionsByClip[o],c=null;if(i===void 0&&(i=s!==null?s.blendMode:cb),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],s===null&&(s=c._clip)}if(s===null)return null;let h=new af(this,s,t,i);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let i=t||this._root,a=i.uuid,r=typeof e=="string"?ns.findByName(i,e):e,s=r?r.uuid:e,o=this._actionsByClip[s];return o!==void 0&&o.actionByRoot[a]||null}stopAllAction(){let e=this._actions;for(let t=this._nActiveActions-1;t>=0;--t)e[t].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,a=this.time+=e,r=Math.sign(e),s=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(a,e,r,s);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(s);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,a=this._actionsByClip,r=a[i];if(r!==void 0){let s=r.knownActions;for(let o=0,l=s.length;o!==l;++o){let c=s[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete a[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let r in i){let s=i[r].actionByRoot[t];s!==void 0&&(this._deactivateAction(s),this._removeInactiveAction(s))}let a=this._bindingsByRootAndName[t];if(a!==void 0)for(let r in a){let s=a[r];s.restoreOriginalState(),this._removeInactiveBinding(s)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var xg=new Pe,as=class{constructor(e,t,i=0,a=1/0){this.ray=new Ua(e,t),this.near=i,this.far=a,this.camera=null,this.layers=new cl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xg),this}intersectObject(e,t=!0,i=[]){return rf(e,this,i,t),i.sort(yg),i}intersectObjects(e,t=!0,i=[]){for(let a=0,r=e.length;a<r;a++)rf(e[a],this,i,t);return i.sort(yg),i}};function yg(n,e){return n.distance-e.distance}function rf(n,e,t,i){let a=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(a=!1),a===!0&&i===!0){let r=n.children;for(let s=0,o=r.length;s<o;s++)rf(r[s],e,t,!0)}}var T2=new oe;var A2=new T,E2=new T;var R2=new T;var C2=new T,P2=new Pe,I2=new Pe;var L2=new T,D2=new ve,U2=new ve;var k2=new T,N2=new T,O2=new T;var F2=new T,B2=new hl;var z2=new Nt;var G2=new T;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var dh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Si=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Cx=new pa(-1,1,1,-1,0,1),yf=class extends Ve{constructor(){super(),this.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new De([0,2,0,0,2,0],2))}},Px=new yf,br=class{constructor(e){this._mesh=new Be(Px,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Cx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var fh=class extends Si{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ba.clone(e.uniforms),this.material=new ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new br(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var wl=class extends Si{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let a=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let s,o;this.inverse?(s=0,o=1):(s=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),r.buffers.stencil.setFunc(a.ALWAYS,s,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(a.EQUAL,1,4294967295),r.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),r.buffers.stencil.setLocked(!0)}},ph=class extends Si{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var mh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new oe);this._width=i.width,this._height=i.height,t=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fh(dh),this.copyPass.material.blending=Mg,this.clock=new ah}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let a=0,r=this.passes.length;a<r;a++){let s=this.passes[a];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}wl!==void 0&&(s instanceof wl?i=!0:s instanceof ph&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(i,a),this.renderTarget2.setSize(i,a);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var gh=class extends Si{constructor(e,t,i=null,a=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ve}render(e,t,i){let a=e.autoClear;e.autoClear=!1;let r,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=a}};var $g={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var po=class n extends Si{constructor(e,t,i,a){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=a,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new ve(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(r,s,{type:wi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Rn(r,s,{type:wi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Rn(r,s,{type:wi});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),s=Math.round(s/2)}let o=$g;this.highPassUniforms=ba.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ft({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new oe(1/r,1/s),r=Math.round(r/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=dh;this.copyUniforms=ba.clone(h.uniforms),this.blendMaterial=new ft({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Pn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ve,this.oldClearAlpha=1,this.basic=new Ot,this.fsQuad=new br(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(i,a);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,a),this.renderTargetsVertical[r].setSize(i,a),this.separableBlurMaterials[r].uniforms.invSize.value=new oe(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(e,t,i,a,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=s}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new ft({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new ft({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};po.BlurDirectionX=new oe(1,0);po.BlurDirectionY=new oe(0,1);var e0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var bh=class extends Si{constructor(){super();let e=e0;this.uniforms=ba.clone(e.uniforms),this.material=new eh({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new br(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nt.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wg?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Sg?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Tg?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===uo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ag?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Eg&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var zn={width:1672,height:941,yaw:.11,distance:11.8,elevation:5.48,lookHeight:.47,lookDepth:1.37,fieldWidth:14.94,shiftX:-.0269,shiftY:.0648};function t0(){let n=zn,e=new $t(42,n.width/n.height,.12,100),t=new T(0,n.lookHeight,n.lookDepth);return e.position.set(Math.sin(n.yaw)*n.distance,n.elevation,n.lookDepth+Math.cos(n.yaw)*n.distance),e.fov=Ct.radToDeg(2*Math.atan(n.fieldWidth/e.aspect/(2*e.position.distanceTo(t)))),e.lookAt(t),e.setViewOffset(n.width,n.height,n.width*n.shiftX,n.height*n.shiftY,n.width,n.height),e.updateMatrixWorld(),e}function i0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),a=new Set(Object.keys(n[0].morphAttributes)),r={},s={},o=n[0].morphTargetsRelative,l=new Ve,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!a.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=n0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in s){let u=s[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<s[h].length;++v)f.push(s[h][v][d]);let p=n0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function n0(n){let e,t,i,a=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=h.gpuType),a!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let s=new e(r),o=new ht(s,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let v=h.getComponent(d,p);o.setComponent(d+u,p,v)}}else s.set(h.array,l);l+=h.count*t}return a!==void 0&&(o.gpuType=a),o}function _f(n,e){if(e===Fg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ml||e===lh){let t=n.getIndex();if(t===null){let s=[],o=n.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)s.push(l);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,a=[];if(e===Ml)for(let s=1;s<=i;s++)a.push(t.getX(0)),a.push(t.getX(s)),a.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(a.push(t.getX(s)),a.push(t.getX(s+1)),a.push(t.getX(s+2))):(a.push(t.getX(s+2)),a.push(t.getX(s+1)),a.push(t.getX(s)));a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(a),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var ss=class extends Ba{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Vf(t)})}load(e,t,i,a){let r=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=mr.extractUrlBase(e);s=mr.resolveURL(c,this.path)}else s=mr.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){a?a(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new xl(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,s,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,a){let r,s={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===l0){try{s[at.KHR_BINARY_GLTF]=new Hf(e)}catch(u){a&&a(u);return}r=JSON.parse(s[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Jf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,s[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:s[u]=new Af;break;case at.KHR_DRACO_MESH_COMPRESSION:s[u]=new Wf(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:s[u]=new jf;break;case at.KHR_MESH_QUANTIZATION:s[u]=new qf;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(i,a)}parseAsync(e,t){let i=this;return new Promise(function(a,r){i.parse(e,t,a,r)})}};function Ix(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Tf=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,a=t.cache.get(i);if(a)return a;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ve(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],nn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Mi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ni(h),c.distance=u;break;case"spot":c=new is(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,za(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),a=Promise.resolve(c),t.cache.add(i,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},Af=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,i){let a=[];e.color=new ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let s=r.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],nn),e.opacity=s[3]}r.baseColorTexture!==void 0&&a.push(i.assignTexture(e,"map",r.baseColorTexture,$e))}return Promise.all(a)}},Ef=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();let r=a.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Rf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){let i=this.parser,a=i.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();let r=[],s=a.extensions[this.name];if(s.clearcoatFactor!==void 0&&(t.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let o=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new oe(o,o)}return Promise.all(r)}},Cf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){let a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();let r=a.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Pf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){let i=this.parser,a=i.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();let r=[],s=a.extensions[this.name];return s.iridescenceFactor!==void 0&&(t.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(t.iridescenceIOR=s.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(r)}},If=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){let i=this.parser,a=i.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ve(0,0,0),t.sheenRoughness=0,t.sheen=1;let s=a.extensions[this.name];if(s.sheenColorFactor!==void 0){let o=s.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],nn)}return s.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",s.sheenColorTexture,$e)),s.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(r)}},Lf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){let i=this.parser,a=i.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();let r=[],s=a.extensions[this.name];return s.transmissionFactor!==void 0&&(t.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",s.transmissionTexture)),Promise.all(r)}},Df=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){let i=this.parser,a=i.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();let r=[],s=a.extensions[this.name];t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",s.thicknessTexture)),t.attenuationDistance=s.attenuationDistance||1/0;let o=s.attenuationColor||[1,1,1];return t.attenuationColor=new ve().setRGB(o[0],o[1],o[2],nn),Promise.all(r)}},Uf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){let a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();let r=a.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},kf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){let i=this.parser,a=i.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();let r=[],s=a.extensions[this.name];t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",s.specularTexture));let o=s.specularColorFactor||[1,1,1];return t.specularColor=new ve().setRGB(o[0],o[1],o[2],nn),s.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",s.specularColorTexture,$e)),Promise.all(r)}},Nf=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){let i=this.parser,a=i.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();let r=[],s=a.extensions[this.name];return t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",s.bumpTexture)),Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_i}extendMaterialParams(e,t){let i=this.parser,a=i.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();let r=[],s=a.extensions[this.name];return s.anisotropyStrength!==void 0&&(t.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(t.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",s.anisotropyTexture)),Promise.all(r)}},Ff=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,a=i.textures[e];if(!a.extensions||!a.extensions[this.name])return null;let r=a.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,s)}},Bf=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,a=i.json,r=a.textures[e];if(!r.extensions||!r.extensions[t])return null;let s=r.extensions[t],o=a.images[s.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,s.source,l);if(a.extensionsRequired&&a.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},zf=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,a=i.json,r=a.textures[e];if(!r.extensions||!r.extensions[t])return null;let s=r.extensions[t],o=a.images[s.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,s.source,l);if(a.extensionsRequired&&a.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Gf=class{constructor(e){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let a=i.extensions[this.name],r=this.parser.getDependency("buffer",a.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=a.byteOffset||0,c=a.byteLength||0,h=a.count,u=a.byteStride,d=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,u,d,a.mode,a.filter).then(function(f){return f.buffer}):s.ready.then(function(){let f=new ArrayBuffer(h*u);return s.decodeGltfBuffer(new Uint8Array(f),h,u,d,a.mode,a.filter),f})})}else return null}},Vf=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let a=t.meshes[i.mesh];for(let c of a.primitives)if(c.mode!==Ni.TRIANGLES&&c.mode!==Ni.TRIANGLE_STRIP&&c.mode!==Ni.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=i.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let v=new Pe,m=new T,g=new kt,b=new T(1,1,1),x=new Di(p.geometry,p.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,y),l.SCALE&&b.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,v.compose(m,g,b));for(let y in l)if(y==="_COLOR_0"){let M=l[y];x.instanceColor=new Yr(M.array,M.itemSize,M.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,l[y]);yt.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},l0="glTF",Sl=12,a0={JSON:1313821514,BIN:5130562},Hf=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Sl),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==l0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let a=this.header.length-Sl,r=new DataView(e,Sl),s=0;for(;s<a;){let o=r.getUint32(s,!0);s+=4;let l=r.getUint32(s,!0);if(s+=4,l===a0.JSON){let c=new Uint8Array(e,Sl+s,o);this.content=i.decode(c)}else if(l===a0.BIN){let c=Sl+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,a=this.dracoLoader,r=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let h in s){let u=Kf[h]||h.toLowerCase();o[u]=s[h]}for(let h in e.attributes){let u=Kf[h]||h.toLowerCase();if(s[h]!==void 0){let d=i.accessors[e.attributes[h]],f=mo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){a.decodeDracoFile(h,function(f){for(let p in f.attributes){let v=f.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}u(f)},o,c,nn,d)})})}},jf=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},qf=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},vh=class extends fr{constructor(e,t,i,a){super(e,t,i,a)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=e*a*3+a;for(let s=0;s!==a;s++)t[s]=i[r+s];return t}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=a-t,u=(i-t)/h,d=u*u,f=d*u,p=e*c,v=p-c,m=-2*f+3*d,g=f-d,b=1-m,x=g-d+u;for(let y=0;y!==o;y++){let M=s[v+y+o],_=s[v+y+l]*h,S=s[p+y+o],C=s[p+y]*h;r[y]=b*M+x*_+m*S+g*C}return r}},Lx=new kt,Xf=class extends vh{interpolate_(e,t,i,a){let r=super.interpolate_(e,t,i,a);return Lx.fromArray(r).normalize().toArray(r),r}},Ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},mo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},r0={9728:hi,9729:xi,9984:lf,9985:el,9986:js,9987:Ia},s0={33071:Wr,33648:rl,10497:yi},Mf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Dx={CUBICSPLINE:void 0,LINEAR:io,STEP:no},wf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ux(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:sf})),n.DefaultMaterial}function rs(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function za(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function kx(n,e,t){let i=!1,a=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(a=!0),u.COLOR_0!==void 0&&(r=!0),i&&a&&r)break}if(!i&&!a&&!r)return Promise.resolve(n);let s=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;s.push(d)}if(a){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(n.morphAttributes.position=h),a&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function Nx(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ox(n){let e,t=n.extensions&&n.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sf(t.attributes):e=n.indices+":"+Sf(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,a=n.targets.length;i<a;i++)e+=":"+Sf(n.targets[i]);return e}function Sf(n){let e="",t=Object.keys(n).sort();for(let i=0,a=t.length;i<a;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Yf(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Fx(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Bx=new Pe,Jf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ix,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,r=!1,s=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);a=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,s=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||r&&s<98?this.textureLoader=new na(this.options.manager):this.textureLoader=new ih(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xl(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,a=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(s){let o={scene:s[0][a.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:a.asset,parser:i,userData:{}};return rs(r,o,a),za(o,a),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,r=t.length;a<r;a++){let s=t[a].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let a=0,r=e.length;a<r;a++){let s=e[a];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(i[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let a=i.clone(),r=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,h]of s.children.entries())r(h,o.children[c])};return r(i,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let a=e(t[i]);if(a)return a}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let a=0;a<t.length;a++){let r=e(t[a]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,a=this.cache.get(i);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":a=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(i,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(r,s){return i.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let a=this.options;return new Promise(function(r,s){i.load(mr.resolveURL(t.uri,a.path),r,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let a=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+a)})}loadAccessor(e){let t=this,i=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){let s=Mf[a.type],o=mo[a.componentType],l=a.normalized===!0,c=new o(a.count*s);return Promise.resolve(new ht(c,s,l))}let r=[];return a.bufferView!==void 0?r.push(this.getDependency("bufferView",a.bufferView)):r.push(null),a.sparse!==void 0&&(r.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(r).then(function(s){let o=s[0],l=Mf[a.type],c=mo[a.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=a.byteOffset||0,f=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,p=a.normalized===!0,v,m;if(f&&f!==u){let g=Math.floor(d/f),b="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+g+":"+a.count,x=t.cache.get(b);x||(v=new c(o,g*f,a.count*f/h),x=new co(v,f/h),t.cache.add(b,x)),m=new Xr(x,l,d%f/h,p)}else o===null?v=new c(a.count*l):v=new c(o,d,a.count*l),m=new ht(v,l,p);if(a.sparse!==void 0){let g=Mf.SCALAR,b=mo[a.sparse.indices.componentType],x=a.sparse.indices.byteOffset||0,y=a.sparse.values.byteOffset||0,M=new b(s[1],x,a.sparse.count*g),_=new c(s[2],y,a.sparse.count*l);o!==null&&(m=new ht(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,C=M.length;S<C;S++){let P=M[S];if(m.setX(P,_[S*l]),l>=2&&m.setY(P,_[S*l+1]),l>=3&&m.setZ(P,_[S*l+2]),l>=4&&m.setW(P,_[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,s=t.images[r],o=this.textureLoader;if(s.uri){let l=i.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let a=this,r=this.json,s=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=s.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[s.sampler]||{};return h.magFilter=r0[d.magFilter]||xi,h.minFilter=r0[d.minFilter]||Ia,h.wrapS=s0[d.wrapS]||yi,h.wrapT=s0[d.wrapT]||yi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==hi&&h.minFilter!==xi,a.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,a=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let s=a.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1;if(s.bufferView!==void 0)l=i.getDependency("bufferView",s.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:s.mimeType});return l=o.createObjectURL(d),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(v){let m=new En(v);m.needsUpdate=!0,d(m)}),t.load(mr.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),za(u,s),u.userData.mimeType=s.mimeType||Fx(s.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,a){let r=this;return this.getDependency("texture",i.index).then(function(s){if(!s)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(s=s.clone(),s.channel=i.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(s);s=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),r.associations.set(s,l)}}return a!==void 0&&(s.colorSpace=a),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,i=e.material,a=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Na,di.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new ka,di.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(a||r||s){let o="ClonedMaterial:"+i.uuid+":";a&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),s&&(l.flatShading=!0),a&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return wt}loadMaterial(e){let t=this,i=this.json,a=this.extensions,r=i.materials[e],s,o={},l=r.extensions||{},c=[];if(l[at.KHR_MATERIALS_UNLIT]){let u=a[at.KHR_MATERIALS_UNLIT];s=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new ve(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],nn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,$e)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),s=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Xn);let h=r.alphaMode||wf.OPAQUE;if(h===wf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===wf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&s!==Ot&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new oe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&s!==Ot&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&s!==Ot){let u=r.emissiveFactor;o.emissive=new ve().setRGB(u[0],u[1],u[2],nn)}return r.emissiveTexture!==void 0&&s!==Ot&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,$e)),Promise.all(c).then(function(){let u=new s(o);return r.name&&(u.name=r.name),za(u,r),t.associations.set(u,{materials:e}),r.extensions&&rs(a,u,r),u})}createUniqueName(e){let t=Ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,a=this.primitiveCache;function r(o){return i[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return o0(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Ox(c),u=a[h];if(u)s.push(u.promise);else{let d;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=o0(new Ve,c,t),a[h]={primitive:c,promise:d},s.push(d)}}return Promise.all(s)}loadMesh(e){let t=this,i=this.json,a=this.extensions,r=i.meshes[e],s=r.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let h=s[l].material===void 0?Ux(this.cache):this.getDependency("material",s[l].material);o.push(h)}return o.push(t.loadGeometries(s)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let v=h[f],m=s[f],g,b=c[f];if(m.mode===Ni.TRIANGLES||m.mode===Ni.TRIANGLE_STRIP||m.mode===Ni.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new Vc(v,b):new Be(v,b),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Ni.TRIANGLE_STRIP?g.geometry=_f(g.geometry,lh):m.mode===Ni.TRIANGLE_FAN&&(g.geometry=_f(g.geometry,Ml));else if(m.mode===Ni.LINES)g=new Jr(v,b);else if(m.mode===Ni.LINE_STRIP)g=new cr(v,b);else if(m.mode===Ni.LINE_LOOP)g=new Xc(v,b);else if(m.mode===Ni.POINTS)g=new qn(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Nx(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),za(g,r),m.extensions&&rs(a,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&rs(a,u[0],r),u[0];let d=new He;r.extensions&&rs(a,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new $t(Ct.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new pa(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),za(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let a=0,r=t.joints.length;a<r;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){let r=a.pop(),s=a,o=[],l=[];for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u){o.push(u);let d=new Pe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Wc(o,l)})}loadAnimation(e){let t=this.json,i=this,a=t.animations[e],r=a.name?a.name:"animation_"+e,s=[],o=[],l=[],c=[],h=[];for(let u=0,d=a.channels.length;u<d;u++){let f=a.channels[u],p=a.samplers[f.sampler],v=f.target,m=v.node,g=a.parameters!==void 0?a.parameters[p.input]:p.input,b=a.parameters!==void 0?a.parameters[p.output]:p.output;v.node!==void 0&&(s.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",b)),c.push(p),h.push(v))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],v=u[3],m=u[4],g=[];for(let b=0,x=d.length;b<x;b++){let y=d[b],M=f[b],_=p[b],S=v[b],C=m[b];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let P=i._createAnimationTracks(y,M,_,S,C);if(P)for(let N=0;N<P.length;N++)g.push(P[N])}return new ns(r,void 0,g)})}createNodeMesh(e){let t=this.json,i=this,a=t.nodes[e];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(r){let s=i._getNodeRef(i.meshCache,a.mesh,r);return a.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=a.weights.length;l<c;l++)o.morphTargetInfluences[l]=a.weights[l]}),s})}loadNode(e){let t=this.json,i=this,a=t.nodes[e],r=i._loadNodeShallow(e),s=[],o=a.children||[];for(let c=0,h=o.length;c<h;c++)s.push(i.getDependency("node",o[c]));let l=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([r,Promise.all(s),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Bx)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],s=r.name?a.createUniqueName(r.name):"",o=[],l=a._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(a.getDependency("camera",r.camera).then(function(c){return a._getNodeRef(a.cameraCache,r.camera,c)})),a._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new ul:c.length>1?h=new He:c.length===1?h=c[0]:h=new yt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=s),za(h,r),r.extensions&&rs(i,h,r),r.matrix!==void 0){let u=new Pe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return a.associations.has(h)||a.associations.set(h,{}),a.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],a=this,r=new He;i.name&&(r.name=a.createUniqueName(i.name)),za(r,i),i.extensions&&rs(t,r,i);let s=i.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(a.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of a.associations)(d instanceof di||d instanceof En)&&u.set(d,f);return h.traverse(d=>{let f=a.associations.get(d);f!=null&&u.set(d,f)}),u};return a.associations=c(r),r})}_createAnimationTracks(e,t,i,a,r){let s=[],o=e.name?e.name:e.uuid,l=[];vr[r.path]===vr.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(vr[r.path]){case vr.weights:c=Fa;break;case vr.rotation:c=ma;break;case vr.position:case vr.scale:c=ga;break;default:i.itemSize===1?c=Fa:c=ga;break}let h=a.interpolation!==void 0?Dx[a.interpolation]:io,u=this._getArrayFromAccessor(i);for(let d=0,f=l.length;d<f;d++){let p=new c(l[d]+"."+vr[r.path],t.array,u,h);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),s.push(p)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Yf(t.constructor),a=new Float32Array(t.length);for(let r=0,s=t.length;r<s;r++)a[r]=t[r]*i;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let a=this instanceof ma?Xf:vh;return new a(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function zx(n,e,t){let i=e.attributes,a=new Nt;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(a.set(new T(l[0],l[1],l[2]),new T(c[0],c[1],c[2])),o.normalized){let h=Yf(mo[o.componentType]);a.min.multiplyScalar(h),a.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new T,l=new T;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let v=Yf(mo[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(o)}n.boundingBox=a;let s=new ui;a.getCenter(s.center),s.radius=a.min.distanceTo(a.max)/2,n.boundingSphere=s}function o0(n,e,t){let i=e.attributes,a=[];function r(s,o){return t.getDependency("accessor",s).then(function(l){n.setAttribute(o,l)})}for(let s in i){let o=Kf[s]||s.toLowerCase();o in n.attributes||a.push(r(i[s],o))}if(e.indices!==void 0&&!n.index){let s=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});a.push(s)}return nt.workingColorSpace!==nn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),za(n,e),zx(n,e,t),Promise.all(a).then(function(){return e.targets!==void 0?kx(n,e.targets,t):n})}var Tl=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a=WebAssembly.validate(t)?o(e):o(n),r,s=WebAssembly.instantiate(a,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var b=new Uint8Array(g.length),x=0;x<g.length;++x){var y=g.charCodeAt(x);b[x]=y>96?y-97:y>64?y-39:y+4}for(var M=0,x=0;x<g.length;++x)b[M++]=b[x]<60?i[b[x]]:(b[x]-60)*64+b[++x];return b.buffer.slice(0,M)}function l(g,b,x,y,M,_,S){var C=g.exports.sbrk,P=y+3&-4,N=C(P*M),H=C(_.length),G=new Uint8Array(g.exports.memory.buffer);G.set(_,H);var q=b(N,y,M,H,_.length);if(q==0&&S&&S(N,P,M),x.set(G.subarray(N,N+y*M)),C(N-C(0)),q!=0)throw new Error("Malformed buffer data: "+q)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(g){var b={object:new Worker(g),pending:0,requests:{}};return b.object.onmessage=function(x){var y=x.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function p(g){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),x=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(x),M=u.length;M<g;++M)u[M]=f(y);for(var M=g;M<u.length;++M)u[M].object.postMessage({});u.length=g,URL.revokeObjectURL(y)}function v(g,b,x,y,M){for(var _=u[0],S=1;S<u.length;++S)u[S].pending<_.pending&&(_=u[S]);return new Promise(function(C,P){var N=new Uint8Array(x),H=++d;_.pending+=g,_.requests[H]={resolve:C,reject:P},_.object.postMessage({id:H,count:g,size:b,source:N,mode:y,filter:M},[N.buffer])})}function m(g){var b=g.data;self.ready.then(function(x){if(!b.id)return self.close();try{var y=new Uint8Array(b.count*b.size);l(x,x.exports[b.mode],y,b.count,b.size,b.source,x.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:y},[y.buffer])}catch(M){self.postMessage({id:b.id,count:b.count,action:"reject",value:M})}})}return{ready:s,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,b,x,y,M){l(r,r.exports.meshopt_decodeVertexBuffer,g,b,x,y,r.exports[c[M]])},decodeIndexBuffer:function(g,b,x,y){l(r,r.exports.meshopt_decodeIndexBuffer,g,b,x,y)},decodeIndexSequence:function(g,b,x,y){l(r,r.exports.meshopt_decodeIndexSequence,g,b,x,y)},decodeGltfBuffer:function(g,b,x,y,M,_){l(r,r.exports[h[M]],g,b,x,y,r.exports[c[_]])},decodeGltfBufferAsync:function(g,b,x,y,M){return u.length>0?v(g,b,x,h[y],c[M]):s.then(function(){var _=new Uint8Array(g*b);return l(r,r.exports[h[y]],_,g,b,x,r.exports[c[M]]),_})}}})();function Zf(n){let e=new Map,t=new Map,i=n.clone();return c0(n,i,function(a,r){e.set(r,a),t.set(a,r)}),i.traverse(function(a){if(!a.isSkinnedMesh)return;let r=a,s=e.get(a),o=s.skeleton.bones;r.skeleton=s.skeleton.clone(),r.bindMatrix.copy(s.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function c0(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)c0(n.children[i],e.children[i],t)}var h0={pyrrit:{hue:15832677,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},sootling:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},flarrow:{hue:15832677,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},kindra:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},emberhorn:{hue:15832677,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},scoriax:{hue:15832677,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:1.24},tindertusk:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},ashwing:{hue:15832677,reach:.32,leap:.3,profile:"sweep",scale:.92,pace:1.11,hover:.15},forgepup:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},magmole:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},cairnflare:{hue:15832677,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},vulkit:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},slagmaw:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:.92,pace:.98},pyrelisk:{hue:15832677,reach:.34,leap:.12,profile:"sweep",scale:1,pace:.98},furnax:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},coalossus:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.98},ignarok:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:.98,limb:.5},embermane:{hue:15832677,reach:.34,leap:.14,profile:"ram",scale:1,pace:.85,limb:.5},solfurn:{hue:15832677,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.85,hover:.15},calderon:{hue:15832677,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},dribble:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.37,hover:.12},murl:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.37,hover:.12},skimmit:{hue:8506821,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},brinket:{hue:8506821,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},lapwyn:{hue:8506821,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},ondeel:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:1.24},coralump:{hue:8506821,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},swashle:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.11,hover:.12},mistrel:{hue:8506821,reach:.32,leap:.3,profile:"sweep",scale:.92,pace:1.11,hover:.15},tidewhisk:{hue:8506821,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},pearlback:{hue:8506821,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},keluma:{hue:8506821,reach:.31,leap:.06,profile:"ram",scale:.92,pace:.98},surgefin:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1,pace:.98,hover:.12},nautilux:{hue:8506821,reach:.32,leap:.3,profile:"sweep",scale:1,pace:.98,hover:.15},harbrook:{hue:8506821,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},glacielle:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:.98},marrowave:{hue:8506821,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.85},abyssoth:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1.06,pace:.85,hover:.12},thalmora:{hue:8506821,reach:.34,leap:.12,profile:"sweep",scale:1.12,pace:.85},leviarch:{hue:8506821,reach:.36,leap:.22,profile:"dash",scale:1.12,pace:.72,hover:.12},spriggle:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:1.37},mothlet:{hue:11586947,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},budlow:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1,pace:1.37},thornip:{hue:11586947,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},loamy:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},fernwick:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},burrowl:{hue:11586947,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},petalynx:{hue:11586947,reach:.4,leap:.26,profile:"dash",scale:1.06,pace:1.24,limb:.5},barkbit:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},hollo:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:1.11},mulchin:{hue:11586947,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},briarback:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},willowisp:{hue:11586947,reach:.32,leap:.3,profile:"sweep",scale:1,pace:1.11,hover:.15},grumroot:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:.92,pace:.98},mosshorn:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},thicketusk:{hue:11586947,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},oldbough:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1.06,pace:.85},sylvara:{hue:11586947,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.85},heartwood:{hue:11586947,reach:.31,leap:.06,profile:"ram",scale:1.12,pace:.85},yggrum:{hue:11586947,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},wispin:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},noxlet:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.37,hover:.15},lullamoth:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},duskit:{hue:12886243,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},shadeling:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},veilet:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},hushwing:{hue:12886243,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.24,hover:.15},mirrow:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},gloamer:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},inkmaw:{hue:12886243,reach:.36,leap:.22,profile:"dash",scale:.92,pace:1.11,hover:.12},umbrette:{hue:12886243,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},phantusk:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:1,pace:1.11,limb:.5},somnol:{hue:12886243,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},creptile:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:.92,pace:.98},eclipsa:{hue:12886243,reach:.32,leap:.3,profile:"sweep",scale:1,pace:.98,hover:.15},moonmask:{hue:12886243,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},revenor:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:1.06,pace:.98},noctilus:{hue:12886243,reach:.36,leap:.22,profile:"dash",scale:1.06,pace:.85,hover:.12},umbralisk:{hue:12886243,reach:.34,leap:.12,profile:"sweep",scale:1.12,pace:.85},nihilune:{hue:12886243,reach:.32,leap:.3,profile:"sweep",scale:1.12,pace:.72,hover:.15},cobbit:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.37,limb:.5},rivvet:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.37},tinkit:{hue:11586527,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},gravlet:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},latchkin:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.24},bulwink:{hue:11586527,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},slabbo:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.24},keystone:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},mortarr:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},gatelin:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},anvilon:{hue:11586527,reach:.34,leap:.16,profile:"jab",scale:1,pace:1.11},gearling:{hue:11586527,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:1.11,hover:.15},turrum:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:.92,pace:.98,limb:.5},cragmaw:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},buttress:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1,pace:.98},wardstone:{hue:11586527,reach:.31,leap:.06,profile:"ram",scale:1.06,pace:.98},colossum:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.06,pace:.98},rampor:{hue:11586527,reach:.34,leap:.14,profile:"ram",scale:.92,pace:.85,limb:.5},bastior:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.85},citadrel:{hue:11586527,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.72},twinkit:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.37,limb:.5},lumlet:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.37},zipzap:{hue:15455643,reach:.32,leap:.3,profile:"dive",scale:1,pace:1.37,hover:.15},dawnlet:{hue:15455643,reach:.32,leap:.3,profile:"dive",scale:.92,pace:1.24,hover:.15},beamish:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},prismew:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:.92,pace:1.24,limb:.5},voltik:{hue:15455643,reach:.4,leap:.26,profile:"dash",scale:1,pace:1.24,limb:.5},solette:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:1.06,pace:1.24},raylynx:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:.92,pace:1.11,limb:.5},glintor:{hue:15455643,reach:.34,leap:.16,profile:"jab",scale:.92,pace:1.11},stellit:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1,pace:1.11,hover:.15},auroram:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1.06,pace:1.11,limb:.5},lanternaut:{hue:15455643,reach:.34,leap:.1,profile:"ram",scale:.92,pace:.98},thundrum:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1,pace:.98,limb:.5},corusk:{hue:15455643,reach:.34,leap:.12,profile:"sweep",scale:1,pace:.98},heliora:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.98,hover:.15},zenithar:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.06,pace:.85,hover:.15},astralon:{hue:15455643,reach:.34,leap:.1,profile:"ram",scale:1.12,pace:.85},solarch:{hue:15455643,reach:.34,leap:.14,profile:"ram",scale:1.12,pace:.85,limb:.5},novaryn:{hue:15455643,reach:.32,leap:.3,profile:"sweep",scale:1.12,pace:.72,hover:.15}};var an={...h0,ombi:{hue:16741430,reach:.39,leap:.39,profile:"dash",scale:1.02,pace:1.3,limb:.5},tuffel:{hue:10213119,reach:.3,leap:0,profile:"slam",scale:1.1,pace:.75},skifer:{hue:9815800,reach:.32,leap:.054},mossum:{hue:10211674,reach:.33,leap:.12,profile:"sweep",scale:1,pace:1},askefroe:{hue:16746289,reach:.36,leap:.15,profile:"jab",scale:.94,pace:1.28},revling:{hue:6810872,reach:.43,leap:.23,profile:"dash",scale:1.03,pace:1.45},rillik:{hue:5433287,reach:.37,leap:.25,profile:"dash",scale:1.03,pace:1.31},brontik:{hue:11632895,reach:.33,leap:.17,profile:"ram",scale:1.05,pace:.92},glintfin:{hue:10479103,reach:.4,leap:.28,profile:"jab",scale:1,pace:1.42},cindervale:{hue:15707490,reach:.34,leap:.29,profile:"sweep",scale:1.02,pace:1.19,hover:.11},plumm:{hue:11830522,reach:.36,leap:.28,profile:"sweep",scale:.99,pace:1.08,hover:.17},bulo:{hue:3727089,reach:.29,leap:.19,profile:"roll",scale:1.09,pace:.72,hover:.2},olumo:{hue:16042359,reach:.3,leap:.37,profile:"dive",scale:1.06,pace:1.43,hover:.14},agerly:{hue:11460203,reach:.36,leap:.085,profile:"sweep",scale:1.03,pace:.88},vexara:{hue:8816637,reach:.28,leap:.17,profile:"sweep",scale:1.03,pace:.73,hover:.12},kazrith:{hue:16738106,reach:.29,leap:.2,profile:"slam",scale:1.12,pace:.77},cindrel:{hue:16747068,reach:.4,leap:.27,profile:"dash",scale:.92,pace:1.48},brazik:{hue:16742958,reach:.34,leap:.14,profile:"jab",scale:.98,pace:1.12},pipple:{hue:6284274,reach:.35,leap:.2,profile:"jab",scale:.98,pace:1.36},nubbin:{hue:11130983,reach:.33,leap:.16,profile:"jab",scale:.9,pace:1.3},verdantler:{hue:10474588,reach:.36,leap:.2,profile:"ram",scale:1.1,pace:.86},murkit:{hue:10517503,reach:.4,leap:.3,profile:"dash",scale:.92,pace:1.4},nyxie:{hue:11832575,reach:.33,leap:.3,profile:"dive",scale:.96,pace:1.22,hover:.16},lunessa:{hue:9403903,reach:.3,leap:.12,profile:"sweep",scale:1.08,pace:.78,hover:.06},pebblo:{hue:9422066,reach:.31,leap:.08,profile:"ram",scale:.94,pace:.9},ironhide:{hue:9288168,reach:.32,leap:.1,profile:"ram",scale:1.06,pace:.8},aegisaur:{hue:10276341,reach:.3,leap:.06,profile:"ram",scale:1.12,pace:.7},glimmo:{hue:16767370,reach:.33,leap:.32,profile:"dive",scale:.92,pace:1.38,hover:.15},halowl:{hue:16174972,reach:.32,leap:.22,profile:"sweep",scale:1,pace:1.02},prismane:{hue:16769704,reach:.36,leap:.24,profile:"ram",scale:1.1,pace:1.05}};var mn={ombi:{seconds:2.37,pattern:0,stride:.1,sway:.34,reach:1.23,crossing:.3},tuffel:{seconds:2.37,pattern:0,stride:.055,sway:.14,reach:1.23,crossing:.3},skifer:{seconds:2.48,pattern:1,stride:.027,sway:.11,reach:1.07,crossing:.32},mossum:{seconds:2.4,pattern:2,stride:.158,sway:.43,reach:1.02,crossing:.29},askefroe:{seconds:2.35,pattern:3,stride:.21,sway:.28,reach:.89,crossing:.28,motion:"hop",beats:5,head:.31,limbs:.5,crouch:.13,bank:.22,accent:16756305,echo:15092260,trail:.12},revling:{seconds:2.41,pattern:4,stride:.085,sway:-.52,reach:.96,crossing:.27,motion:"swim",beats:2,head:.12,limbs:.54,crouch:.055,bank:.37,accent:10354670,echo:2533090,trail:.25},plumm:{seconds:2.48,pattern:5,stride:.12,sway:.74,reach:.88,crossing:.32,motion:"unfurl",beats:2,head:.21,limbs:.65,crouch:.11,bank:-.47,accent:14263807,echo:8802805,trail:.27},bulo:{seconds:2.53,pattern:6,stride:.071,sway:-.27,reach:.93,crossing:.3,motion:"roll",beats:2,head:.23,limbs:.7,crouch:.12,bank:1.32,accent:10284799,echo:2466779,trail:.25},olumo:{seconds:2.45,pattern:7,stride:.19,sway:.35,reach:.96,crossing:.27,motion:"glide",beats:3,head:.2,limbs:.89,crouch:.075,bank:.41,accent:16770705,echo:16360503,trail:.52},agerly:{seconds:2.57,pattern:8,stride:.047,sway:-.28,reach:.83,crossing:.33,motion:"root",beats:2,head:.35,limbs:.67,crouch:.32,bank:-.13,accent:13235591,echo:6666342,trail:.045},vexara:{seconds:2.47,pattern:9,stride:.065,sway:.61,reach:.89,crossing:.29,motion:"veil",beats:2,head:.19,limbs:.81,crouch:.14,bank:.59,accent:13220351,echo:6973672,trail:.33},kazrith:{seconds:2.65,pattern:10,stride:.054,sway:-.33,reach:1.15,crossing:.31,motion:"stomp",beats:2,head:.27,limbs:1.02,crouch:.21,bank:-.21,accent:16755543,echo:15813668,trail:.1}},Gx={hop:{seconds:2.35,stride:.21,sway:.28,reach:.89,crossing:.28,beats:5,head:.31,limbs:.5,crouch:.13,bank:.22,trail:.12},swim:{seconds:2.41,stride:.085,sway:-.52,reach:.96,crossing:.27,beats:2,head:.12,limbs:.54,crouch:.055,bank:.37,trail:.25},unfurl:{seconds:2.48,stride:.12,sway:.74,reach:.88,crossing:.32,beats:2,head:.21,limbs:.65,crouch:.11,bank:-.47,trail:.27},roll:{seconds:2.53,stride:.071,sway:-.27,reach:.93,crossing:.3,beats:2,head:.23,limbs:.7,crouch:.12,bank:.62,trail:.25},glide:{seconds:2.45,stride:.19,sway:.35,reach:.96,crossing:.27,beats:3,head:.2,limbs:.89,crouch:.075,bank:.41,trail:.52},root:{seconds:2.57,stride:.047,sway:-.28,reach:.83,crossing:.33,beats:2,head:.35,limbs:.67,crouch:.32,bank:-.13,trail:.045},veil:{seconds:2.47,stride:.065,sway:.61,reach:.89,crossing:.29,beats:2,head:.19,limbs:.81,crouch:.14,bank:.59,trail:.33},stomp:{seconds:2.65,stride:.054,sway:-.33,reach:1.15,crossing:.31,beats:2,head:.27,limbs:1.02,crouch:.21,bank:-.21,trail:.1}},Vx={ember:{motion:["hop","stomp"],pattern:[3,10],accent:16756305,echo:15092260},tide:{motion:["swim","roll"],pattern:[4,6],accent:10354670,echo:2533090},grove:{motion:["unfurl","root"],pattern:[2,8],accent:13235591,echo:6666342},veil:{motion:["veil","unfurl"],pattern:[9,5],accent:14263807,echo:8802805},bastion:{motion:["roll","stomp"],pattern:[1,6],accent:14084607,echo:7314372},lumen:{motion:["glide","hop"],pattern:[7,3],accent:16770705,echo:16360503}};function Hx(n){let e=2166136261;for(let t of n)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return()=>(e=Math.imul(e^e>>>15,2246822507)>>>0,e=Math.imul(e^e>>>13,3266489909)>>>0,((e^=e>>>16)>>>0)/4294967296)}for(let[n,e]of Object.entries(globalThis.Animyth?.cards??{})){let t=Vx[e.faction];if(mn[n]||!t)continue;let i=Hx(n),a=e.cost>=4?1:0,r=t.motion[a],s=Gx[r],o=(c,h=.14)=>+(c*(1+(i()*2-1)*h)).toFixed(3),l=i()<.5?-1:1;mn[n]={auto:!0,motion:r,pattern:t.pattern[a],beats:s.beats,seconds:+(s.seconds+(a?.08:-.06)+(i()-.5)*.1).toFixed(2),stride:o(s.stride),sway:o(Math.abs(s.sway))*l,reach:o(s.reach,.07),crossing:o(s.crossing,.06),head:o(s.head),limbs:o(s.limbs),crouch:o(s.crouch),bank:o(Math.abs(s.bank))*l,trail:o(s.trail),accent:t.accent,echo:t.echo}}function Qf(n,e,t){let i=e*Math.PI,a=Math.sin(i),r=Math.sin(Math.min(1,e*1.65)*Math.PI),s=Math.sin(i*n.beats)*a,o=r*n.crouch,l=a*n.limbs;return{fold:o,open:l,rhythm:s,turn:n.bank*t*r,head:r*n.head}}var go=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<=820||new URLSearchParams(location.search).has("handheld"),d0=[["map",1024],["normalMap",1024],["emissiveMap",1024],["roughnessMap",512],["metalnessMap",512],["aoMap",512]],u0=new WeakSet;function xr(n){return go&&n.traverse(e=>{if(e.isMesh)for(let t of[].concat(e.material))for(let[i,a]of d0){let r=t[i],s=r?.image;if(!s||u0.has(r))continue;u0.add(r);let o=Math.max(s.width,s.height);if(!(o>a))continue;let l=document.createElement("canvas");l.width=Math.round(s.width*a/o),l.height=Math.round(s.height*a/o);let c=l.getContext("2d");c.imageSmoothingQuality="high",c.drawImage(s,0,0,l.width,l.height),s.close?.(),r.image=l,r.needsUpdate=!0}}),n}function $f(n){n.traverse(e=>{if(e.isMesh){e.geometry?.dispose();for(let t of[].concat(e.material))for(let[i]of d0)t[i]?.dispose()}})}var El=new Map,xh=new Map,f0=new ss().setMeshoptDecoder(Tl),tp=n=>El.has(n),va={askefroe:{yaw:-Math.PI/2,attack:{contact:.625,end:1.7},hit:[0,1.29],hitWeight:.55,wake:[1.5,3.9],wakeWeight:.45,fall:[0,1.5],fallWeight:.5}};for(let n of["brazik","pipple","pebblo","agerly"])va[n]={...va.askefroe};for(let n of["mossum","tuffel"])va[n]={...va.askefroe};for(let n of["calderon","yggrum","astralon"])va[n]={...va.askefroe};for(let n of["coalossus","mirrow","colossum"])va[n]={...va.askefroe};var Mh=new Map,Wx=(()=>{try{return new URLSearchParams(location.search).get("rig")??localStorage.getItem("animyth.rig")??"full"}catch{return"full"}})()!=="classic";function jx(n){return tp(n)?Promise.resolve():(xh.has(n)||xh.set(n,f0.loadAsync("assets/"+n+"-tripo.glb?v="+(n==="kazrith"?"roster-10":"roster-9")).then(({scene:e})=>{if(e.userData.bones){El.set(n,xr(e));return}if(!e.getObjectByName("head")?.isBone||!e.getObjectByName("fore_L")?.isBone)throw new Error("Missing combat joints: "+n);if(El.set(n,xr(e)),!(!Wx||!va[n]))return f0.loadAsync("assets/"+n+"-full.glb?v=full-6").then(t=>{t.animations.some(i=>i.name==="idle")&&t.animations.some(i=>i.name==="attack")&&(xr(t.scene),Mh.set(n,t))},()=>{})}).finally(()=>xh.delete(n))),xh.get(n))}function p0(n){let e=new Set(n);for(let[t,i]of El)e.has(t)||$f(i);for(let[t,i]of Mh)e.has(t)||$f(i.scene)}function bo(n){return Promise.all(n.filter(e=>Object.hasOwn(an,e)).map(jx))}function m0(n,e,t,i){if(n.map&&(n.map.anisotropy=16),n.normalMap&&n.normalScale.set(.82,.82),n.roughness=.86,n.metalness=.08,an[e].profile&&e!=="kazrith"){n.roughness=.73,n.metalness=["revling","bulo","vexara"].includes(e)?.17:.055,e==="agerly"&&n.color.set(10926188),n.emissive.set(an[e].hue),n.emissiveIntensity=.015;return}n.onBeforeCompile=a=>{a.uniforms.animythHeat=t,a.uniforms.animythBreath=i,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBindStone;
uniform float animythBreath;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBindStone = position;
${e==="ombi"||e==="tuffel"?`
vec3 ribs = position - ${e==="ombi"?"vec3(0.,.70,-.06)":"vec3(0.,.83,-.12)"};
float ribVolume = 1.0-smoothstep(.22,1.0,length(ribs / vec3(.63,.42,.71)));
transformed += vec3(ribs.x*.095, .035 + ribs.y*.063, ribs.z*.057) * ribVolume * animythBreath;
`:""}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
`)},n.customProgramCacheKey=()=>"animyth-tripo-finish-"+e}var Ga=(n,e,t)=>{let i=Math.min(1,Math.abs(n-e)/t);return(1-i*i)**2},yh=n=>Math.min(1,Math.max(0,n)),_h=n=>{let e=yh(n);return e*e*(3-2*e)},np=n=>_h(n/.28)*(1-_h((n-.44)/.07)),yr=n=>{let e=yh((n-.47)/.11);return e*e*(3-2*e)*(1+.28*Math.sin(yh((n-.58)/.1)*Math.PI))*(1-_h((n-.68)/.26))},qx=n=>e=>{if(e<=n[0][0])return n[0][1]*(n[0][0]?e/n[0][0]:1);for(let t=1;t<n.length;t++)if(e<=n[t][0]){let[i,a]=n[t-1],[r,s,o]=n[t],l=(e-i)/(r-i);return a+(s-a)*(o==="s"?l*l*l:l*l*(3-2*l))}return n.at(-1)[1]*(1-yh((e-n.at(-1)[0])/Math.max(.001,1-n.at(-1)[0])))},Xx=["y","bx","by","hx","hy","fa","fb","fs","hd","ty","tx","mn","run","shake"],ii=n=>Object.fromEntries(Xx.map(e=>[e,n[e]?qx(n[e]):null])),ep={y:[[.3,-.05],[.5,-.06],[.59,.02,"s"],[.72,0]],bx:[[.3,-.06],[.5,-.08],[.59,.22,"s"],[.66,.14],[.86,0]],by:[[.3,.32],[.5,.36],[.59,-.42,"s"],[.68,-.3],[.9,0]],hx:[[.3,-.08],[.59,.12,"s"],[.82,0]],hy:[[.3,-.2],[.59,.2,"s"],[.86,0]],fa:[[.3,.62],[.5,.7],[.59,-1,"s"],[.64,-.85],[.8,-.1]],fb:[[.3,-.25],[.59,.35,"s"],[.86,0]],hd:[[.3,-.14],[.59,.2,"s"],[.86,0]],ty:[[.3,-.2],[.59,.4,"s"],[.9,0]]},Al={core:ii(ep),jab:ii(ep),"jab+":ii({...ep,by:[[.3,.3],[.42,-.32,"s"],[.5,-.1],[.59,.42,"s"],[.7,.3],[.9,0]],fa:[[.2,.5],[.33,.62],[.42,-.9,"s"],[.48,-.2],[.59,.35],[.85,0]],fb:[[.33,-.2],[.42,.3],[.5,.66],[.59,-1,"s"],[.66,-.8],[.86,0]]}),dash:ii({y:[[.3,-.08],[.46,-.1],[.59,-.02],[.8,0]],bx:[[.3,.1],[.46,.3],[.59,.12,"s"],[.7,.2],[.9,0]],by:[[.3,.25],[.5,.3],[.59,-.55,"s"],[.7,-.4],[.92,0]],hx:[[.46,-.2],[.59,.05],[.9,0]],fa:[[.5,.5],[.59,-.9,"s"],[.7,-.5],[.9,0]],fb:[[.5,.3],[.59,-.6,"s"],[.9,0]],fs:[[.5,.35],[.59,-.15,"s"],[.86,0]],hd:[[.3,-.2],[.59,.25,"s"],[.86,0]],ty:[[.46,-.3],[.59,.5,"s"],[.9,0]],run:[[.44,0],[.48,1],[.55,1],[.59,0]]}),ram:ii({y:[[.2,-.06],[.34,-.13],[.5,-.09],[.59,-.02],[.66,.03],[.86,0]],bx:[[.2,-.12],[.34,-.26],[.44,-.1],[.59,.38,"s"],[.64,.26],[.72,-.1],[.9,0]],hx:[[.34,.3],[.5,.34],[.59,-.2,"s"],[.72,.15],[.9,0]],fa:[[.5,.2],[.59,-.4,"s"],[.8,0]],fb:[[.5,.2],[.59,-.4,"s"],[.8,0]],hd:[[.34,-.3],[.59,.42,"s"],[.8,0]],tx:[[.34,.3],[.59,-.2],[.9,0]],run:[[.36,0],[.42,1],[.55,1],[.59,0]]}),pounce:ii({y:[[.15,-.05],[.32,-.15],[.44,-.16],[.5,.04],[.59,-.06,"s"],[.7,-.1],[.9,0]],bx:[[.32,-.3],[.44,-.34],[.52,-.42],[.59,.32,"s"],[.66,.2],[.9,0]],hx:[[.32,.2],[.52,.3],[.59,-.25,"s"],[.9,0]],fa:[[.32,.3],[.44,.35],[.52,-1],[.59,-.35,"s"],[.66,.1],[.9,0]],fb:[[.32,.26],[.44,.3],[.52,-.9],[.59,-.3,"s"],[.66,.1],[.9,0]],fs:[[.52,.3],[.59,-.1,"s"],[.9,0]],hd:[[.32,-.45],[.44,-.5],[.52,.7],[.59,.2],[.9,0]],tx:[[.32,-.3],[.52,.4],[.9,0]]}),slam:ii({y:[[.3,.08],[.48,.12],[.59,-.14,"s"],[.68,-.1],[.9,0]],bx:[[.3,-.26],[.48,-.34],[.59,.3,"s"],[.68,.22],[.9,0]],hx:[[.3,-.25],[.59,.3,"s"],[.9,0]],fa:[[.3,-1],[.48,-1.25],[.59,.5,"s"],[.68,.35],[.9,0]],fb:[[.3,-1],[.48,-1.25],[.59,.5,"s"],[.68,.35],[.9,0]],fs:[[.3,.5],[.48,.7],[.59,-.3,"s"],[.9,0]],hd:[[.3,-.1],[.59,.15],[.9,0]],mn:[[.48,.3],[.59,.5],[.9,0]]}),sweep:ii({y:[[.3,-.05],[.59,.02],[.8,0]],bx:[[.3,.05],[.59,.15],[.9,0]],by:[[.3,.6],[.46,.7],[.59,-.5,"s"],[.7,-.3],[.9,0]],hy:[[.3,-.4],[.59,.3],[.9,0]],fa:[[.3,.4],[.59,-.7,"s"],[.9,0]],fs:[[.3,.2],[.5,.7],[.59,.85,"s"],[.75,.3],[.9,0]],ty:[[.3,-.5],[.59,.9,"s"],[.72,.5],[.92,0]],mn:[[.3,.1],[.59,.5],[.9,0]]}),roll:ii({y:[[.3,-.08],[.6,-.08],[.85,0]],hx:[[.3,.5],[.6,.5],[.82,0]],fa:[[.3,.6],[.6,.6],[.85,0]],fb:[[.3,.6],[.6,.6],[.85,0]],hd:[[.3,-.5],[.6,-.5],[.85,0]],tx:[[.3,.4],[.6,.4],[.85,0]]}),blink:ii({y:[[.2,-.1],[.3,-.14],[.46,-.05],[.59,.02],[.8,0]],bx:[[.3,.3],[.46,.1],[.59,.2,"s"],[.8,0]],by:[[.46,.5],[.59,-.55,"s"],[.7,-.4],[.84,0]],hx:[[.3,.35],[.46,0],[.59,.1],[.84,0]],fa:[[.3,.3],[.46,.7],[.59,-1,"s"],[.66,-.8],[.82,0]],fs:[[.3,-.2],[.46,.4],[.59,-.2,"s"],[.84,0]],ty:[[.46,-.4],[.59,.6,"s"],[.85,0]]}),dive:ii({y:[[.3,.1],[.44,.14],[.59,-.08,"s"],[.7,0]],bx:[[.3,-.25],[.44,-.3],[.52,.3],[.59,.42,"s"],[.66,.12],[.8,-.1],[.95,0]],hx:[[.44,-.15],[.52,.25],[.59,.1],[.9,0]],fs:[[.3,.7],[.44,.8],[.5,-.55],[.59,-.6],[.64,.7],[.8,.2],[.95,0]],hd:[[.44,.2],[.59,-.6,"s"],[.76,0]],tx:[[.5,-.3],[.59,.2],[.9,0]]}),cast:ii({y:[[.2,.03],[.42,.1],[.5,.12],[.59,-.03,"s"],[.76,-.02],[.95,0]],bx:[[.42,-.22],[.5,-.26],[.59,.3,"s"],[.76,.24],[.95,0]],by:[[.42,.35],[.5,.4],[.59,-.35,"s"],[.76,-.25],[.95,0]],hx:[[.42,-.2],[.59,.15,"s"],[.76,.1],[.95,0]],fa:[[.42,.55],[.5,.7],[.59,-1.05,"s"],[.76,-.9],[.95,0]],fb:[[.42,-.3],[.59,.3,"s"],[.76,.2],[.95,0]],fs:[[.42,.5],[.5,.6],[.59,-.1,"s"],[.76,0]],mn:[[.42,.3],[.59,.5],[.95,0]],ty:[[.5,-.3],[.59,.4,"s"],[.95,0]]}),volley:ii({y:[[.38,.1],[.66,.04],[.95,0]],bx:[[.42,-.15],[.59,.18,"s"],[.8,.14],[.95,0]],by:[[.42,.3],[.59,-.3,"s"],[.624,.3,"s"],[.657,-.35,"s"],[.8,-.2],[.95,0]],fa:[[.42,.6],[.59,-.95,"s"],[.62,-.3],[.657,-.95,"s"],[.8,-.6],[.95,0]],fb:[[.5,.5],[.624,-.95,"s"],[.66,-.3],[.8,0]],fs:[[.42,.5],[.59,.1],[.624,.4],[.657,-.1],[.95,0]],ty:[[.5,-.2],[.657,.4],[.95,0]]}),breath:ii({y:[[.2,.04],[.42,.1],[.5,.12],[.59,.02,"s"],[.85,.02]],bx:[[.42,-.3],[.5,-.36],[.59,.28,"s"],[.85,.24]],hx:[[.42,-.45],[.5,-.5],[.59,.32,"s"],[.85,.26]],fa:[[.42,.3],[.59,-.3,"s"],[.85,-.25]],fb:[[.42,.3],[.59,-.3,"s"],[.85,-.25]],fs:[[.42,.4],[.59,.6,"s"],[.85,.5]],tx:[[.42,.3],[.59,-.2],[.9,0]],mn:[[.42,.4],[.59,.6],[.85,.5]],shake:[[.59,0],[.62,1],[.82,1],[.88,0]]}),erupt:ii({y:[[.2,.03],[.42,.09],[.5,.1],[.59,-.16,"s"],[.8,-.14]],bx:[[.42,-.2],[.5,-.24],[.59,.3,"s"],[.8,.26]],hx:[[.42,-.2],[.59,.35,"s"],[.8,.3]],fa:[[.42,-.9],[.5,-1.05],[.59,.45,"s"],[.8,.4]],fb:[[.42,-.9],[.5,-1.05],[.59,.45,"s"],[.8,.4]],fs:[[.42,.5],[.59,.15,"s"],[.9,0]],mn:[[.42,.3],[.59,.6],[.8,.4]],shake:[[.59,0],[.61,1],[.76,.6],[.82,0]]})},g0=n=>Math.min(1,n/.1)*Math.exp(-3.4*Math.max(0,n-.1))*(1-_h((n-.7)/.3));function os(n,e){let t=n.getObjectByName(e);if(!t)throw new Error("Missing combat joint: "+e);return t}function Rl(n,{classic:e=!1}={}){let t=Zf(El.get(n)),i=new Map,a={value:0},r={value:0},o=mn[n]?new vi(new T(0,0,1),1e3):null;if(t.traverse(b=>{if(b.isMesh){if(!i.has(b.material)){let x=b.material.clone();m0(x,n,a,r),o&&(x.clippingPlanes=[o],x.clipShadows=!0),i.set(b.material,x)}b.material=i.get(b.material),b.castShadow=!0,b.receiveShadow=!0}}),t.userData.bones){let b=Yx(n,t,a,i);if(b)return{...b,threshold:o};let x=new He;return x.add(t),{root:x,threshold:o,scale:an[n]?.scale??1,full:!0,pose(){}}}if(Mh.has(n)&&!e)return Kx(n,t,a,r,o);let l=new He;l.add(t);let c=n==="tuffel",h=os(t,"body"),u=os(t,"head"),d=["L","R"].map(b=>os(t,"fore_"+b)),f=["L","R"].map(b=>os(t,"paw_"+b)),p=["L","R"].map(b=>os(t,"hind_"+b));if(an[n].profile)return Qx(n,l,o,t,h,u,d,p,i,a);let v=n!=="ombi"?[]:Array.from({length:6},(b,x)=>os(t,"tail_"+x)),m=u.position.y,g=h.position.y;return n==="skifer"?Jx(l,o,h,u,d,f,p,a):n==="mossum"?Zx(l,o,h,u,d,p,os(t,"mantle"),a):{root:l,threshold:o,scale:c?1.06:1.07,pose({t:b,action:x,progress:y,charged:M,facing:_,recoil:S=0,look:C=0,tilt:P=0}){let N=x==="enter"?Math.sin(Math.PI*y):0,H=x==="attack",G=H?np(y):0,q=H?yr(y):0,B=x==="wake"?Ga(y,.57,.53):0,$=x==="hit"?Math.sin(y*Math.PI):S,K=x==="fall"?y:0,re=(b+.62)%(c?4.9:3.8)/(c?4.9:3.8);r.value=b===0?0:Ct.smoothstep(re,0,.39)*(1-Ct.smoothstep(re,.39,.96));let ie=r.value,ae=y*(c?7.65:9.4),he=x==="enter"?Ga(y,.33,.24):0;h.position.y=g+N*Math.abs(Math.sin(ae))*(c?.053:.092)+G*.09+B*.13-q*(c?.13:-.04)-K*.55,h.rotation.set((c?.108:.04)-G*.13+q*(c?.26:.13)-B*.17-$*.1-K*.15,-_*G*.13+_*q*.16+$*.07,-_*$*.14-K*.91),u.position.y=m+B*.02,u.rotation.set(.013-ie*.018-he*.12+q*.088-B*.19,Math.sin(b*1.12)*.043+_*(q*.1-$*.1)+C,(c?-.091:-.023)+$*.07+G*.046+P),d.forEach((ee,le)=>{let fe=le===0?-1:1,me=N*Math.sin(ae+le*Math.PI),xe=le===0?G:G*.52,A=le===0?he*(c?.48:.69):-he*.19;ee.rotation.set((le===0?-.232:-.098)-me*.52-A-xe*(c?1.53:.83)+q*(c?.21:-.69)*(le===0?1:.35)-B*.27,(c?-.06:-.13)*fe+fe*(q*.1-xe*.13),fe*(.08+G*.19-B*.07)),f[le].rotation.set(me*.31+xe*.34+q*(c?-.17:.4),fe*xe*.08,0),p[le].rotation.set(me*.47+G*.25-q*.22,c?fe*.04:0,fe*(.012+B*.11))}),v.forEach((ee,le)=>{ee.rotation.y=Math.sin(b*3.1-le*.6)*(.062+q*.1)+G*.083,ee.rotation.x=Math.cos(b*2.2-le*.53)*.039+B*.079-q*.066}),a.value=.46+B*1.63+Number(M)*.42+q*.32}}}function Kx(n,e,t,i,a){let r=Mh.get(n),s=va[n],o=Zf(r.scene),l=new Map;o.traverse(M=>{if(M.isMesh){if(!l.has(M.material)){let _=M.material.clone();m0(_,n,t,i),a&&(_.clippingPlanes=[a],_.clipShadows=!0),l.set(M.material,_)}M.material=l.get(M.material),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1}});let c=new Nt().setFromObject(e),h=new Nt().setFromObject(o),u=new He;u.rotation.y=s.yaw??0,u.add(o);let d=(c.max.y-c.min.y)/(h.max.y-h.min.y);u.scale.setScalar(d);let f=h.getCenter(new T);o.position.set(-f.x,-h.min.y,-f.z);let p=new He,v=new He;v.add(u),p.add(v);let m=new _l(o),g={};for(let M of r.animations){let _=M.clone(),S=_.tracks.find(P=>P.name.endsWith(".position"));if(S)for(let P=0;P<S.values.length;P+=3)S.values[P]=S.values[0],S.values[P+2]=S.values[2];Qg.makeClipAdditive(_,0,_,24);let C=m.clipAction(_);C.blendMode=oh,C.play(),C.setEffectiveWeight(0),C.paused=!0,g[M.name]={action:C,length:M.duration,weight:0}}g.idle.weight=1;let b=o.getObjectByName("Head")??o.getObjectByName("head"),x=an[n].scale??(n==="tuffel"?1.06:1.07),y=0;return{root:p,threshold:a,scale:x,full:!0,pose({t:M,action:_,progress:S=0,charged:C,recoil:P=0,look:N=0,tilt:H=0}){let G=Math.min(.1,Math.max(0,M-y));y=M;let q="idle",B=M%g.idle.length;if(_==="attack"&&g.attack){let{contact:ae,end:he}=s.attack,ee=.53;q="attack",B=S<ee?ae*(S/ee)**1.35:ae+(he-ae)*((S-ee)/(1-ee))}else _==="hit"&&g.hit?(q="hit",B=s.hit[0]+(s.hit[1]-s.hit[0])*S):_==="wake"&&g.wake?(q="wake",B=s.wake[0]+(s.wake[1]-s.wake[0])*S):_==="fall"&&g.fall&&(q="fall",B=s.fall[0]+(s.fall[1]-s.fall[0])*S);let $=M===0?1:1-Math.exp(-G*16);for(let[ae,he]of Object.entries(g)){let ee=+(ae===q)*(s[ae+"Weight"]??1);P&&g.hit&&q==="attack"&&(ee=ae==="hit"?P*.6:ae==="attack"?1-P*.6:0),he.weight+=(ee-he.weight)*$,he.action.setEffectiveWeight(he.weight),ae===q?he.action.time=Math.min(he.length-.001,Math.max(0,B)):ae==="hit"&&P?he.action.time=s.hit[0]+(s.hit[1]-s.hit[0])*.3:ae==="idle"&&(he.action.time=M%he.length)}m.update(0),b&&(b.rotation.y+=N,b.rotation.z+=H);let K=_==="attack"?yr(S):0,re=_==="wake"?Ga(S,.57,.45):0,ie=_==="fall"?S:0;u.position.y=re*.12*d-ie*.38*d,u.rotation.set(0,s.yaw??0,0),v.rotation.z=ie*.76,t.value=.29+re*1.12+K*.35+Number(C)*.17;for(let ae of l.values())ae.emissiveIntensity=.015+re*.15+K*.033+Number(C)*.026}}}function Yx(n,e,t,i){e.traverse(k=>{k.isMesh&&(k.frustumCulled=!1)});let a=[];e.traverse(k=>{k.isBone&&a.push(k)});let r=k=>k.getWorldPosition(new T),s=k=>a.filter(I=>k.test(I.name)).sort((I,W)=>I.name.localeCompare(W.name,"en",{numeric:!0})),o=k=>a.find(I=>I.name===k),l=!!(o("L_Thigh")&&o("R_Thigh")),c=k=>k.map(o).filter(Boolean),h=l?c(["Waist","Spine01","Spine02"]):s(/Spine_\d+$/),u=l?c(["NeckTwist01","NeckTwist02","Head"]):s(/Head_\d+$/),d=s(/Tail_\d+$/),f=r(h[0]??a[0]),p=new T(0,1,0),v=new T(0,0,1),m=new T().crossVectors(p,v),g=new Map;for(let k of a){let I=k.name.match(/(\d+)_(Left|Right)_Limb_(\d+)$/);if(!I)continue;let W=I[1]+I[2];g.has(W)||g.set(W,[]),g.get(W).push(k)}let b=[...g.values()].map(k=>{k.sort((Y,z)=>Y.name.localeCompare(z.name,"en",{numeric:!0}));let I=r(k[0]),W=r(k.at(-1));return{chain:k,along:I.clone().sub(f).dot(v),side:Math.sign(W.clone().sub(f).dot(m))||1,length:Math.max(.01,I.y-W.y)}}),x=new Map;for(let k of b){let I=k.chain[0].name.match(/(\d+)_(?:Left|Right)_Limb/)[1];x.set(I,[...x.get(I)??[],k])}if(l)for(let[k,I]of[[!0,["Upperarm","Forearm","Hand"]],[!1,["Thigh","Calf","Foot"]]]){let W=["L_","R_"].map(Y=>c(I.map(z=>Y+z))).filter(Y=>Y.length>=2).map(Y=>{let z=r(Y[0]),j=r(Y.at(-1));return{chain:Y,arm:k,along:k?1:0,side:1,length:Math.max(.01,k?z.distanceTo(j):z.y-j.y)}});x.set(k?"arms":"legs",W),b.push(...W)}let y=[...x.values()].sort((k,I)=>I.reduce((W,Y)=>W+Y.along,0)/I.length-k.reduce((W,Y)=>W+Y.along,0)/k.length);for(let[k,I]of y.entries()){let W=Y=>r(Y.chain.at(-1)).dot(m);I.sort((Y,z)=>W(Y)-W(z));for(let[Y,z]of I.entries())z.front=k===0,z.side=I.length===2?Y?1:-1:z.side}let M=b.flatMap(k=>k.chain);b.splice(0,b.length,...y.filter(k=>k.length===2&&k.every(I=>I.chain.length>=2)).flat());let _=e.userData.kind==="avian",S=[];if(_)for(let k of[...b]){let I=r(k.chain[0]),W=r(k.chain.at(-1));Math.abs(W.clone().sub(I).dot(m))>Math.abs(W.y-I.y)*.8&&(S.push(k),b.splice(b.indexOf(k),1))}for(let k of b)_&&(k.front=!1);if(!h.length||!(_?S.length||u.length:b.length&&u.length))return null;let C=new Set([...h,...u,...d,...M]),P=(k,I)=>{for(let W=k.parent;W&&W!==e;W=W.parent)if(I.test(W.name))return!0;return!1},N=a.filter(k=>!C.has(k)&&/bone_\d+$/.test(k.name)&&P(k,/Head_\d+$/)&&!P(k,/Limb_\d+$/)&&!k.children.some(I=>C.has(I))),H=[];if(e.userData.wings&&!_)for(let k of a){if(!/^bone_\d+$/.test(k.name)||!h.includes(k.parent))continue;let I=[];if(k.traverse(z=>{z!==k&&I.push(z)}),I.length<4||I.some(z=>C.has(z)))continue;let W=[k];for(;W.at(-1).children.length===1;)W.push(W.at(-1).children[0]);let Y=W.at(-1).children.filter(z=>z.isBone).sort((z,j)=>r(j.children[0]??j).z-r(z.children[0]??z).z);W.length<2||Y.length<2||H.push({arm:W,fingers:Y,side:Math.sign(r(W.at(-1)).dot(m))||1})}let G=H.length?mn[n]:null,q=new T,B=H.length?b.map(k=>k.chain.at(-1)):[],$=k=>e.worldToLocal(k.getWorldPosition(q)).y;e.updateWorldMatrix(!0,!0);let K=B.map($),re=new Map(a.map(k=>[k,{q:k.quaternion.clone(),w:k.getWorldQuaternion(new kt)}])),ie=new Nt().setFromObject(e),ae=new He;ae.add(e);let he=e.userData.height/(ie.max.y-ie.min.y);ae.scale.setScalar(he);let ee=ie.getCenter(new T);e.position.set(-ee.x,-ie.min.y,-ee.z);let le=e.position.y,fe=new He,me=new He;me.add(ae),fe.add(me);let{scale:xe=1.05,pace:A=1,hover:E=0}=an[n],F=new kt,O=new kt,L=new Map,U=(k,I,W)=>{if(!k||!W)return;let{w:Y}=re.get(k);F.setFromAxisAngle(I,W),k.quaternion.multiply(O.copy(Y).invert()).multiply(F).multiply(Y)},w=(k,I)=>{k&&(U(k,m,I),L.set(k,(L.get(k)??0)+I))},D=k=>{let I=0;for(let W=k.parent;W&&W!==e;W=W.parent)I+=L.get(W)??0;return I},V=[...n].reduce((k,I)=>k+I.charCodeAt(0),0);return{root:fe,scale:xe,full:!0,bones:!0,nose:(ie.max.z-ie.min.z)*.5*he,about:{forward:v.toArray().map(k=>+k.toFixed(2)),legs:b.map(k=>(k.front?"F":"H")+(k.side<0?"L":"R")+k.chain.length+":"+k.length.toFixed(2)),spine:h.length,neck:u.length,tail:d.length,loose:N.length,size:+he.toFixed(3)},pose({t:k,action:I,progress:W=0,charged:Y,recoil:z=0,look:j=0,tilt:te=0,style:pe=null,hand:be=1,power:Te=.4,facing:Re=1}){for(let[qe,{q:dt}]of re)qe.quaternion.copy(dt);L.clear();let ce=I==="attack"?Al[pe]??Al.core:null,Me=(qe,dt=W)=>ce?.[qe]?.(dt)??0,je=I==="attack"?yr(W):0,Oe=I==="wake"?Ga(W,.57,.45):0,we=I==="enter"?Math.sin(Math.PI*W):0,Ee=I==="fall"?W:0,pt=Ee?Math.sin(Math.PI*Math.min(1,W*1.7)):0,Rt=I==="hit"?g0(W)*(.75+.9*Te):z,dn=I==="cheer"?Math.sin(Math.PI*W)**.6:0,On=Math.sin(k*2.7*A),ci=Math.sin(k*.83+V),Hi=Me("shake")*Math.sin(W*190),X=Me("run")+we,la=I==="attack"?W*58:W*24*A,ca=I==="idle"?1:0,Lt=G&&we?Qf(G,W,Re):null,Ir=_?1:b.length<4?.15:1,Oo=(_?(E+Math.sin(k*2.1*A)*.035)*(1-Ee):0)+Math.max(0,Me("y"))+Math.min(0,Me("y"))*Ir+Oe*.1-Ee*.3-Rt*.03*Ir+dn*.04+X*Math.abs(Math.sin(la))*.03+On*.006,Hl=_?0:(Math.max(0,-Me("y"))+Rt*.06)*Ir+Ee*.25+ca*(.012+.008*On)*Ir+(Lt?.fold??0)*.4;e.position.y=le+Oo/he;let Xa=Me("bx")-Oe*.14-Rt*.22-pt*.28-dn*.34+X*Math.sin(la*2)*.07+Hi*.012+(Lt?.fold??0)*.8,Lr=be*Me("by")+ca*ci*.03+(Lt?.turn??0)*.41;w(h[0],Xa*.55),w(h[1]??h[0],Xa*.45+On*.012),U(h[0],p,Lr*.4),U(h[1]??h[0],p,Lr*.6),U(h[0],v,be*Rt*.1+ca*ci*.015);let Wl=Me("hx")-Oe*.19-Rt*.36+Ee*.5-dn*.2-Xa*.45+On*.015-(Lt?.head??0),jl=be*Me("hy")+j+Hi*.05-be*Rt*.12+ca*Math.sin(k*1.41*A)*.05-(Lt?.turn??0)*.34;for(let[qe,dt]of u.entries()){let Dt=1/u.length,Qt=Me("hx",W-.02*qe)-Me("hx");w(dt,(Wl+Qt)*Dt),U(dt,p,jl*Dt),qe===u.length-1&&U(dt,v,te+Rt*.14)}for(let qe of b){let{chain:dt,side:Dt,front:Qt,length:Wi}=qe,ji=Dt<0==(be===1),Tn=la+(Qt?0:Math.PI*.6)+(Dt<0?0:Math.PI),Ri=X*Math.sin(Tn)*.5,Ka=X*Math.max(0,Math.cos(Tn))*.5,R=Qt?Me(ji?"fa":"fb"):0,J=Qt?0:Me("hd"),ne=qe.arm?R*1.5+Ri*.8-je*(ji?1.25:.3)-dn*2.3+Rt*.5+Ee*.5:Qt?R*.8+Ri-dn*.9+Rt*.2+Ee*.3:J*.85-Ri+Rt*.1-Ee*.25,se=H.length&&Qt?Math.max(0,Math.sin(Xa))*Math.max(0,qe.along)*he*2.6:0,Q=qe.arm?0:Math.min(.92,(Hl+se)/(1.15*Wi*he)),ue=Math.acos(1-Q)*.9+Ka*(qe.arm?.5:1)+Ee*.7+(qe.arm?Math.max(0,R)*1.1+dn*.25-je*.3:Qt?Math.max(0,R)*.55+dn*.5:Math.max(0,-J)*.5)+(ca&&qe===b[V%Math.max(1,b.length)]?Math.max(0,Math.sin(k*.31+V)-.93)*5:0),Se=Qt?1:-1;w(dt[0],ne-D(dt[0])*.88+Se*ue*.5),U(dt[0],v,-Dt*(Me("fs")*(Qt?.32:.08)+Oe*.12+Ee*.3+Rt*.1)),dt.length>2?(w(dt[1],-Se*ue),w(dt[2],Se*ue*.5-(Qt?R*.15:0))):dt[1]&&w(dt[1],-Se*ue*.7)}for(let qe of S){let{chain:dt,side:Dt}=qe,Qt=Math.min(dt.length,4),Wi=6.4*A*(1+X*.6+dn*.5),ji=Me("fa")*.5-je*.55+Rt*.35;for(let Tn=0;Tn<Qt;Tn++){let Ri=Tn===0?.5:.5/(Qt-1),Ka=Math.sin(k*Wi-Tn*.55)*(.42+X*.2+dn*.25)*(1-Ee);U(dt[Tn],v,Dt*((Ka+dn*.5-Ee*1.1-Rt*.3)*Ri)),U(dt[Tn],p,Dt*ji*Ri)}}for(let{arm:qe,fingers:dt,side:Dt}of H){let Qt=Math.sin(k*1.7*A+Dt*.3),Wi=Math.max(0,Math.sin(k*.43+V+Dt)-.9)*10*Math.sin(k*17),ji=se=>Math.max(0,Me("fs",se))+Math.max(0,-Me("fa",se))*.35,Tn=Lt?.open??0,Ri=I==="attack"?yr(W):0,Ka=I==="attack"?yr(W-.05):0,R=Qt*.06+Wi*.04+ji(W)*.4-Ri*.55+Oe*.4-Rt*.2-Ee*.8+dn*(.3+.12*Math.sin(k*11))+Tn*.3+(Lt?.rhythm??0)*.16+X*Math.sin(la)*.08,J=ji(W)*.22-Ri*.4+Rt*.42+Ee*.3-Oe*.1-Tn*.12+ca*ci*.03,ne=Math.sin(k*1.7*A+Dt*.3-.7)*.09+Wi*.06+ji(W-.04)*.32+Ka*.3+Oe*.5-Rt*.12-Ee*.6+dn*.3+Tn*.3;U(qe[0],v,Dt*R*.6),U(qe[1],v,Dt*R*.4),U(qe[0],p,Dt*J);for(let[se,Q]of dt.entries())U(Q,v,Dt*ne*(.75+.25*se/(dt.length-1)))}for(let[qe,dt]of d.entries()){let Dt=W-.03*(qe+1),Qt=(qe+1)/d.length;U(dt,p,Math.sin(k*(3.2+dn*9)*A-qe*.62)*(.07+dn*.22+ca*.03)+be*Me("ty",Dt)*(.25+Qt*.3)-Lr*.3+Hi*.05+(Lt?.rhythm??0)*.12*Qt),w(dt,Me("tx",Dt)*.35+Rt*.14*Qt-Ee*.2-Xa*.25*(qe===0?1:0)+On*.012)}for(let[qe,dt]of N.entries()){let Dt=Math.max(0,Math.sin(k*.9+qe*2.3+V)-.96)*9;w(dt,Rt*.45+je*.28-dn*.2+Dt*.25+Math.sin(k*2.1+qe)*.02)}if(B.length&&!Ee){e.updateWorldMatrix(!0,!0);let qe=0;for(let[dt,Dt]of B.entries())qe=Math.max(qe,K[dt]-$(Dt)-Oo/he);e.position.y+=qe}me.rotation.z=Ee*.76,t.value=.29+Oe*1.12+je*.35+Number(Y)*.17+dn*.25;for(let qe of i.values())qe.emissiveIntensity=.015+Oe*.15+je*.033+Number(Y)*.026}}}function Jx(n,e,t,i,a,r,s,o){let l=t.position.y;return{root:n,threshold:e,scale:1.15,pose({t:c,action:h,progress:u,recoil:d}){let f=h==="attack"?np(u):0,p=h==="attack"?yr(u):0,v=h==="wake"?Ga(u,.55,.44):0,m=h==="enter"?Math.sin(Math.PI*u):0,g=h==="hit"?Math.sin(u*Math.PI):d,b=h==="fall"?u:0,x=Math.sin(c*2.7)*.011;o.value=.4+v*.84+p*.19,t.position.y=l+x+m*.033-f*.097+p*.034+v*.043-b*.19,t.rotation.set(f*.122-p*.185+g*.115,Math.sin(c*1.1)*.025,x*.4+g*.12-b*.67),i.rotation.set(f*.15-p*.12-v*.21,Math.sin(c*1.5)*.045,0);for(let y=0;y<2;y++){let M=m*Math.sin(u*27+y*Math.PI);a[y].rotation.set(-M*.2+f*.2-p*.39,0,(y?.07:-.07)*v),r[y].rotation.x=M*.16-f*.16+p*.28,s[y].rotation.x=M*.24-f*.21+p*.15}}}}function Zx(n,e,t,i,a,r,s,o){let l=t.position.y;return{root:n,threshold:e,scale:1.07,pose({t:c,action:h,progress:u,recoil:d,facing:f}){let p=h==="enter"?Math.sin(Math.PI*u):0,v=h==="enter"?Ga(u,.31,.28):0,m=h==="enter"?Ga(u,.71,.22):0,g=h==="attack"?np(u):0,b=h==="attack"?yr(u):0,x=h==="wake"?Ga(u,.56,.45):0,y=h==="hit"?Math.sin(u*Math.PI):d,M=h==="fall"?u:0,_=Math.sin(c*2.2)*.012;o.value=.42+x*.85+b*.17,t.position.y=l+p*Math.abs(Math.sin(u*13))*.092-m*.055-g*.054+b*.051+x*.12-M*.51,t.rotation.set(g*.08-b*.17-x*.19+y*.14-v*.14+m*.14,f*(g*.49-b*.58)+p*Math.cos(u*13)*.145,f*(g*.15-b*.11+y*.1)-M*.68),i.rotation.set(_*1.2-g*.077+b*.12-x*.13-v*.1,f*(b*.27-g*.22)+Math.sin(c*1.4)*.06,y*.095),s.rotation.set(Math.sin(c*3.2)*.049+v*.33+p*.12+b*.25+x*.18,Math.sin(c*2.1)*.052+f*g*.14-f*b*.17,Math.cos(c*2.3)*.035+b*.1);for(let[S,C]of r.entries()){let P=S?1:-1,N=p*Math.sin(u*13+S*Math.PI);C.rotation.set(N*.51+g*.12-b*(S?.2:-.17),-f*(g*.22-b*.21),x*P*.055),a[S].rotation.set(-v*.42-N*.39-g*.31+b*(S?-.23:-.58),P*(v*.34+b*.31),P*(v*.43+g*.19-x*.06))}}}}function Qx(n,e,t,i,a,r,s,o,l,c){let{profile:h,scale:u,pace:d,hover:f=0,limb:p=1}=an[n],v=a.position.y,m=i.getObjectByName("mantle"),g=Array.from({length:3},(S,C)=>i.getObjectByName("tail_"+C)).filter(Boolean),b=["roll","dive","slam"].includes(h),x=h==="sweep",y=["slam","roll","ram"].includes(h),M=[...l.values()],_=mn[n];return{root:e,threshold:t,scale:u,pose({t:S,action:C,progress:P,facing:N,recoil:H=0,charged:G,look:q=0,tilt:B=0,style:$=null,hand:K=N,power:re=.4}){let ie=C==="attack"?Al[$]??Al[h]??Al.core:null,ae=w=>ie?.[w]?.(P)??0,he=C==="attack"?yr(P):0,ee=C==="wake"?Ga(P,.57,.45):0,le=C==="enter"?Math.sin(Math.PI*P):0,fe=le&&_?Qf(_,P,N):null,me=C==="fall"?P:0,xe=me?Math.sin(Math.PI*Math.min(1,P*1.7)):0,A=C==="hit"?g0(P)*(.75+.9*re):H,E=C==="cheer"?Math.sin(Math.PI*P)**.6:0,F=Math.sin(S*2.7*d),O=ae("shake")*Math.sin(P*190),L=ae("run");c.value=.29+ee*1.12+he*.35+Number(G)*.17+E*.25;let U=f?(f+F*.033)*(1-me):Math.abs(Math.sin(P*22*d))*le*.064;a.position.y=v+U+F*.011-(fe?.fold??0)*.62+ae("y")+ee*.12-me*.38-A*.03+L*Math.abs(Math.sin(P*58))*.035+O*.006,a.rotation.set(ae("bx")-ee*.14-A*.24-xe*.3-E*.2+(fe?.fold??0)*1.24+O*.012,K*ae("by")+(fe?.turn??0)*.41+N*A*.12,N*(F*.022+he*(h==="roll"?.49:0))+me*.76+(fe?.rhythm??0)*.12+K*A*.1),r.rotation.set(ae("hx")-ee*.19-A*.34+me*.5-E*.28-(fe?.head??0),Math.sin(S*1.41*d)*.046*(ie?0:1)+K*ae("hy")-N*A*.14-(fe?.turn??0)*.34+q+O*.05,A*.16+B);for(let w=0;w<2;w++){let D=w===0?-1:1,V=fe?fe.rhythm*D:Math.sin(P*24*d+w*Math.PI)*le,k=Math.sin(S*5.7*d+D*.4)*(f?.14:.052)*(ie?.4:1),I=fe?.open??0,Y=ae(w===0==(K===1)?"fa":"fb"),z=L*Math.sin(P*58+w*Math.PI)*.5;if(b){let j=I*(_?.motion==="roll"?-.59:.34+V*.74);s[w].rotation.set(Y*.25-I*.17+me*.2,D*(I*.3-Y*.12),D*(k+j+ae("fs")-Y*.3+ee*.46+A*.4+me*.5+E*.8))}else{let j=w===0==(N===1)?1:.4;s[w].rotation.set(-V*.54-I*.78*j+Y+z-ee*.37+me*.4-E*1.1+A*.25,D*(I*.26-Y*.14),D*(I*.34+ae("fs")*.6+ee*.4+A*.32+me*.45+E*.3)),s[w].rotation.x*=p}o[w].rotation.set(V*.38+ae("hd")-z*.8-me*.3+A*.12,0,D*(.04+ee*.12+me*.2))}m&&m.rotation.set(F*.055+ae("mn")+A*.25+(fe?.open??0)*.28,K*ae("by")*-.5+(fe?.turn??0)*.61,ee*.18);for(let[w,D]of g.entries())D.rotation.y=Math.sin(S*(3.24+E*9)*d-w*.61)*(.1+E*.2)+K*ae("ty")*(.5+w*.25)+O*.1+(fe?.rhythm??0)*.36*(w+1)/3,D.rotation.x=F*.043+ee*.14+ae("tx")+A*.2-me*.3;for(let w of M)w.emissiveIntensity=.015+ee*.15+he*.033+Number(G)*.026}}}var cs={side:.42,top:.2},$x=.13,ey=.72,ty=1.2,ny=.058,iy={},b0=matchMedia("(prefers-reduced-motion: reduce)"),Mr,_r,ls,hs,us,Cl=0,gn=null;function ay(){us=document.createElement("canvas"),us.className="live-legend",us.setAttribute("aria-hidden","true"),Mr=new lo({canvas:us,antialias:!0,alpha:!0,powerPreference:"low-power"}),Mr.outputColorSpace=$e,Mr.toneMapping=uo,Mr.toneMappingExposure=1.02,_r=new qr,_r.add(new pr(15134719,3811870,1));let n=new Mi(16773336,2);n.position.set(1.6,3.2,4),_r.add(n),hs=new Mi(16777215,2.2),hs.position.set(-2.5,2.2,-3),_r.add(hs);let e=new ni(16777215,0,6);e.position.set(0,.15,1.2),_r.add(e),hs.userData.under=e,ls=new $t(22,1,.1,60)}function v0(){if(!gn)return;let n=gn.host.getBoundingClientRect();if(!n.width)return;let e=n.width*(1+cs.side*2),t=n.height*(1+cs.top);Mr.setPixelRatio(Math.min(devicePixelRatio,2)),Mr.setSize(e,t,!1);let i=1+cs.top,a=i/2/Math.tan(Ct.degToRad(ls.fov/2));ls.aspect=e/t,ls.position.set(0,i/2,a),ls.lookAt(0,i/2,0),ls.updateProjectionMatrix()}function x0(n){Cl=0;let e=gn;if(!e||!e.host.isConnected)return Sh();if(e.host.offsetParent!==null||e.host.getClientRects().length){let t=n/1e3-e.start;e.look+=(e.aim.x-e.look)*.08,e.lean+=(e.aim.y-e.lean)*.08,!b0.matches&&t>e.next&&(e.flourish=t,e.next=t+9+Math.random()*5);let i=t-e.flourish,a=i>=0&&i<2.2;e.rig.pose({t,action:a?"wake":"idle",progress:a?i/2.2:0,charged:a,facing:1,recoil:0,look:e.look*.5,tilt:e.look*-.06}),e.turn.rotation.y=e.face+e.look*.34,e.turn.rotation.x=.07+e.lean*.09,Mr.render(_r,ls)}(!b0.matches||!e.drawn)&&(Cl=requestAnimationFrame(x0)),e.drawn=!0}function Sh(){cancelAnimationFrame(Cl),Cl=0,gn&&(_r.remove(gn.turn),gn.host.classList.remove("is-alive"),gn.host.removeEventListener("pointermove",gn.move),gn.host.removeEventListener("pointerleave",gn.leave),gn.host.removeEventListener("pointerdown",gn.press),gn.sizes.disconnect(),us.remove(),gn=null)}async function wh(n,e){if(gn?.host===n&&gn.id===e||(Sh(),!an[e]))return;let t=wh.ticket=Symbol();try{await bo([e])}catch{return}if(wh.ticket!==t||!n.isConnected)return;Mr||ay();let i=Rl(e);i.threshold&&(i.threshold.constant=1e3),i.pose({t:0,action:"idle",progress:0,charged:!1,facing:1,recoil:0}),i.root.scale.setScalar(1),i.root.updateMatrixWorld(!0);let a=new Nt().setFromObject(i.root).getSize(new T),r=Math.min(ey/a.y,2/3*ty/Math.max(a.x,.01));i.root.scale.setScalar(r);let s=new He;s.position.set(0,$x,0),s.add(i.root),_r.add(s);let o=new ve(an[e].hue??16763274);hs.color.copy(o).lerp(new ve(16777215),.25),hs.userData.under.color.copy(o),hs.userData.under.intensity=.7;let l=gn={host:n,id:e,rig:i,turn:s,start:performance.now()/1e3,flourish:-9,next:7,face:iy[e]??0,look:0,lean:0,aim:{x:0,y:0},drawn:!1};l.move=c=>{let h=n.getBoundingClientRect();l.aim.x=Math.max(-1,Math.min(1,((c.clientX-h.left)/h.width-.5)*2)),l.aim.y=Math.max(-1,Math.min(1,((c.clientY-h.top)/h.height-.5)*2)),n.style.setProperty("--tilt-x",l.aim.x.toFixed(3)),n.style.setProperty("--tilt-y",l.aim.y.toFixed(3))},l.leave=()=>{l.aim.x=l.aim.y=0,n.style.setProperty("--tilt-x",0),n.style.setProperty("--tilt-y",0)},l.press=()=>{l.flourish=performance.now()/1e3-l.start},n.addEventListener("pointermove",l.move),n.addEventListener("pointerleave",l.leave),n.addEventListener("pointerdown",l.press),us.style.cssText=`left:${-cs.side*100}%;right:${-cs.side*100}%;top:${-cs.top*100}%;bottom:0;clip-path:inset(0 0 ${(ny/(1+cs.top)*100).toFixed(2)}% 0)`,n.append(us),l.sizes=new ResizeObserver(v0),l.sizes.observe(n),v0(),n.classList.add("is-alive"),Cl=requestAnimationFrame(x0)}function ip(){let n=document.querySelector("[data-live]");n?wh(n,n.dataset.live):gn&&!gn.host.isConnected&&Sh()}new MutationObserver(ip).observe(document.body,{childList:!0,subtree:!0});window.addEventListener("animyth:live-card",ip);ip();window.Animyth.liveCard={mount:wh,clear:Sh,peek:()=>gn};var ry=`
  varying vec2 field;
  void main() {
    field = (uv - .5) * 2.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
  }
`,sy=`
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
`,oy=`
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
`,ly=`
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
`;function cy(){let e=new Ve,t=new Float32Array(210),i=new Float32Array(280);for(let a=0;a<70;a++){let r=a*.61803398875%1,s=(a+1)*.4718%1,o=(a+1)*.7236%1,l=a%4!==0,c=a%2===0,h=a%8<4?-1:1,u=c||!l?(r-.5)*2.68:h*(1.16+o*.2),d=!c||!l?(s-.5)*1.71:h*(.63+o*.16);i.set([u,d,s,o],a*4)}return e.setAttribute("position",new ht(t,3)),e.setAttribute("ember",new ht(i,4)),e}function y0(n){let e=new tn(3.19,2.16).rotateX(-Math.PI/2),t=cy(),i=new ni(16755256,0,3.8,2);n.add(i);let a=Array.from({length:3},(l,c)=>{let h={available:{value:new T(.08,.77,.79)},aimed:{value:new T(1,.41,.047)},focus:{value:0},shadowed:{value:0},wave:{value:1},drift:{value:0},pixelRatio:{value:Math.min(devicePixelRatio||1,1.35)}},u=new He,d=new Be(e,new ft({uniforms:h,vertexShader:ry,fragmentShader:sy,transparent:!0,depthWrite:!1,blending:Pn,toneMapped:!1})),f=new qn(t,new ft({uniforms:h,vertexShader:oy,fragmentShader:ly,transparent:!0,depthWrite:!1,blending:Pn,toneMapped:!1}));return d.renderOrder=2,f.renderOrder=3,f.frustumCulled=!1,u.add(d,f),u.visible=f.visible=!1,n.add(u),{lane:c,holder:u,stars:f,uniforms:h,button:null,landedAt:-1/0,aimedAt:-1/0,wasAiming:!1}});function r(l){for(let c of a){let h=l.find(u=>u.dropLane===c.lane);c.button=h?.element.firstElementChild??null,c.holder.visible=!!h,h?c.holder.position.copy(h.point):(c.wasAiming=!1,c.uniforms.focus.value=0)}}function s(l,c,h){let u=null;for(let f of a){let{button:p,uniforms:v}=f;if(!p)continue;let m=h===f.lane;m&&!f.wasAiming&&(f.aimedAt=l),f.wasAiming=m;let g=p.getAttribute("aria-pressed")==="true",b=c?1:.24,x=m?1:g&&h===null?.86:0;v.focus.value+=(x-v.focus.value)*b;let y=h!==null&&!m&&!g;v.shadowed.value+=(Number(y)-v.shadowed.value)*b;let M=Math.max(f.landedAt,f.aimedAt);v.wave.value=c?1:Math.min(1,Math.max(0,(l-M)/.62)),v.drift.value=c?0:l,f.stars.visible=!c&&v.focus.value>.025,(!u||x>u.brightness)&&(u={position:f.holder.position,brightness:x})}u?.brightness&&(i.position.copy(u.position),i.position.y+=.44);let d=(u?.brightness??0)*6.2;i.intensity+=(d-i.intensity)*(c?1:.22)}function o(l,c){let h=a[l];return h?.button?(h.landedAt=c,h.holder.position):null}return{sync:r,update:s,land:o}}var _0=`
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
`,pi={skyLow:{value:new ve(.045,.079,.123)},skyTop:{value:new ve(.012,.036,.076)},mist:{value:new ve(1,1,1)},skyline:{value:null},gain:{value:1.07}};function M0(n,e){let t=new Be(new Oa(77,32,14),new ft({side:rh,depthWrite:!1,uniforms:{skyLow:pi.skyLow,skyTop:pi.skyTop},vertexShader:`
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
    `}));if(t.renderOrder=-10,n.add(t),!e)return;e.colorSpace=$e,e.anisotropy=4,pi.skyline.value=e;let i=new Bn(56,56,30,44,1,!0,Math.PI*.61,Math.PI*.78),a=new Be(i,new ft({side:rh,transparent:!0,depthWrite:!1,uniforms:{skyline:pi.skyline,gain:pi.gain},vertexShader:`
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
    `}));a.position.y=-4.5,a.renderOrder=-9,n.add(a)}function hy(n,e){let t=new tn(1,1),i=[[-2.04,-1.44,.42,2.1,.69,.15],[-2.21,-.78,-3.96,2.6,.57,.17],[-2.29,-1.82,-5.43,2.9,.95,.2],[2.1,-1.61,-4.88,2.73,.86,.27],[2.2,-2.36,-3.71,2.52,1.02,.27],[2.03,-1.38,1.32,2.15,.84,.21],[6.61,-2.41,.4,2.62,1.03,.22],[6.49,-1.27,-1.96,1.75,.61,.16]];for(let[a,[r,s,o,l,c,h]]of i.entries()){let u=new Be(t,new ft({transparent:!0,depthWrite:!1,uniforms:{time:e,breath:{value:h},tint:pi.mist,showSize:{value:new oe(l,c)},seed:{value:a*1.72}},vertexShader:`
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
        ${_0}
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
      `}));u.position.set(r,s,o),u.frustumCulled=!1,u.renderOrder=-3,n.add(u)}}function w0(n){let e={value:0},t=new tn(1,1),i=new He;n.add(i);let a=[{center:[-2.15,-2.57,.22],span:[2.68,16.3],depth:3.26,density:.43,count:10},{center:[2.23,-2.7,-.06],span:[2.81,15.8],depth:3.47,density:.54,count:11},{center:[6.64,-3.31,-.86],span:[4.14,16.2],depth:2.86,density:.38,count:8},{center:[-8.34,-3.35,-1.24],span:[3.92,16.2],depth:2.79,density:.32,count:7},{center:[-1.1,-3.82,-19.5],span:[34,21],depth:2.6,density:.24,count:7}];for(let[r,{center:s,span:o,depth:l,density:c,count:h}]of a.entries())for(let u=0;u<h;u++){let d=u/(h-1),f=new Be(t,new ft({side:Xn,transparent:!0,depthWrite:!1,uniforms:{time:e,seed:{value:r*1.41+u*.183},glow:{value:d},strength:{value:c*.67/h},tint:pi.mist},vertexShader:`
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
          ${_0}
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
        `}));f.rotation.set(-Math.PI/2+Math.sin(u*2.7+r)*.105,0,Math.sin(u*2.2+r)*.044),f.position.set(s[0]+Math.sin(u*1.93+r)*.18,s[1]+(d-.5)*l,s[2]),f.scale.set(o[0]*(.93+d*.09),o[1],1),f.renderOrder=-4+u*.06,i.add(f)}return hy(i,e),e}var xo=t0(),uy=new Pe().multiplyMatrices(xo.projectionMatrix,xo.matrixWorldInverse),dy=new T(0,1,0);function T0(n,e,t){let i=new Pe().makeBasis(e,dy,t).setPosition(n),a=new vi().setFromNormalAndCoplanarPoint(t,n);return{transform:i,point([r,s]){let l=new T(r/zn.width*2-1,1-s/zn.height*2,.4).unproject(xo).sub(xo.position).normalize(),c=new Ua(xo.position,l).intersectPlane(a,new T).sub(n);return[c.dot(e),c.y]}}}function yo(n){return T0(new T(0,0,n),new T(1,0,0),new T(0,0,1))}function fy(n,e,t){let i=yo(t);return new T(...i.point([n,e]),0).applyMatrix4(i.transform)}function vo(n){return T0(new T(n,0,0),new T(0,0,1),new T(-1,0,0))}function py(n,e){let t=n.clone();return t.onBeforeCompile=i=>{n.onBeforeCompile(i),i.uniforms.ruinSurface={value:e},i.uniforms.referenceView={value:uy},i.uniforms.referenceEye={value:xo.position},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ruinSurface;
uniform mat4 referenceView;
uniform vec3 referenceEye;`).replace("#include <opaque_fragment>",`vec4 surveyed = referenceView*vec4(vStonePosition,1.0);
vec2 original = surveyed.xy/max(surveyed.w,.001)*.5+.5;
vec4 stoneInk = texture2D(ruinSurface,clamp(original,0.0,1.0));
float inside = step(0.0,original.x)*step(original.x,1.0)*step(0.0,original.y)*step(original.y,1.0);
float straightOn = 1.0-smoothstep(.22,4.2,distance(cameraPosition,referenceEye));
outgoingLight = mix(outgoingLight,stoneInk.rgb*1.04,stoneInk.a*inside*straightOn*.90);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"reference-masonry-v1",t}function xa(n,e,t,i,a,r=.024){let s=new ki(i.map(c=>new oe(...t.point(c)))),o=new dr(s,{depth:a,bevelEnabled:r>0,bevelSize:r,bevelThickness:r*.63,bevelSegments:2});o.translate(0,0,-a),o.applyMatrix4(t.transform);let l=new Be(o,e);return l.castShadow=!0,l.receiveShadow=!0,n.add(l),l}var my=[[-2.77,1.48,[[-24,79],[13,71],[41,75],[52,96],[28,132],[-24,153]]],[-2.84,1.46,[[49,75],[80,67],[112,71],[119,87],[104,109],[63,117],[46,107]]],[-2.95,1.62,[[105,72],[143,68],[174,76],[188,92],[170,110],[121,114],[115,94]]],[-2.91,1.46,[[165,78],[210,88],[236,99],[232,123],[208,124],[181,110]]],[-2.92,1.42,[[226,92],[254,92],[275,109],[279,134],[250,132],[230,121]]],[-3.06,1.42,[[276,111],[300,116],[310,140],[313,185],[284,176],[271,146]]],[-3.18,1.72,[[302,134],[329,140],[338,161],[335,200],[307,204],[299,181]]],[-3.35,1.68,[[330,146],[360,153],[372,174],[377,219],[350,235],[332,205]]],[-3.42,1.4,[[369,179],[381,185],[387,213],[392,235],[382,251],[360,250],[364,219]]],[-2.61,1.6,[[-24,148],[25,130],[51,137],[57,174],[40,194],[-24,208]]],[-2.54,1.53,[[43,123],[75,113],[106,113],[119,129],[116,163],[81,170],[61,160]]],[-2.55,1.44,[[70,166],[110,156],[126,174],[122,211],[106,225],[75,226],[62,203]]],[-2.49,1.55,[[-24,209],[32,194],[61,207],[68,243],[41,272],[-24,273]]],[-2.46,1.56,[[52,233],[72,219],[113,221],[125,247],[113,281],[76,290],[48,275]]],[-2.47,1.45,[[-28,272],[35,258],[61,278],[53,314],[24,344],[-28,349]]],[-2.38,1.45,[[39,294],[71,285],[106,288],[113,313],[105,350],[65,376],[33,356]]],[-2.4,1.56,[[-29,352],[34,331],[57,346],[66,380],[41,402],[3,407],[-28,417]]],[-2.35,1.54,[[49,371],[75,350],[115,352],[135,374],[134,402],[111,418],[62,423]]],[-2.31,1.4,[[106,347],[150,335],[180,353],[176,376],[153,393],[115,386]]],[-2.67,1.25,[[141,103],[167,106],[189,125],[174,153],[158,178],[132,178],[127,140]]],[-2.67,1.25,[[137,172],[174,168],[181,191],[178,222],[161,243],[133,234],[125,209]]],[-2.65,1.25,[[137,229],[175,221],[182,254],[174,286],[160,308],[128,300],[124,262]]],[-2.62,1.2,[[134,285],[175,278],[185,300],[201,312],[174,338],[151,350],[125,328]]],[-2.79,1.36,[[272,163],[297,157],[312,185],[318,208],[293,222],[270,205]]],[-2.71,1.32,[[276,204],[302,199],[318,221],[319,246],[301,264],[273,252]]],[-2.68,1.23,[[273,247],[302,241],[318,258],[316,281],[305,297],[273,292],[259,272]]],[-2.66,1.2,[[273,284],[305,278],[321,296],[303,321],[267,331],[243,314],[253,292]]],[-1.33,1.19,[[-29,449],[22,419],[69,413],[91,439],[78,473],[35,490],[-29,481]]],[-.63,1.03,[[-24,512],[36,484],[82,485],[109,511],[91,532],[45,559],[-27,564]]],[.25,1.03,[[48,529],[79,513],[105,511],[145,528],[152,551],[132,573],[91,579],[59,562]]],[.91,1.11,[[106,572],[141,557],[167,568],[184,590],[165,607],[127,616],[102,600]]],[1.32,1.1,[[-25,579],[27,557],[68,568],[79,602],[53,633],[-27,637]]],[2.91,1.4,[[-31,610],[-8,575],[27,570],[60,579],[75,593],[92,633],[74,670],[34,700],[-30,709]]],[3.91,1.3,[[-11,699],[35,668],[82,650],[123,640],[166,642],[201,659],[214,680],[191,703],[140,718],[71,727],[21,719]]],[4.23,1.1,[[189,672],[216,651],[253,651],[281,660],[304,684],[303,707],[273,724],[223,721],[195,705]]]];function S0(n){return new ta(n.map(([e,t])=>new T(e,t,0)))}function Pl(n,e,t,i,a,r,s){let o=S0(i),l=S0(a);for(let c=0;c<r;c++){let h=c/r+.003,u=(c+1)/r-.003,d=(h+u)*.5,f=[o.getPoint(h),o.getPoint(d),o.getPoint(u)],p=[l.getPoint(u),l.getPoint(d),l.getPoint(h)];xa(n,e,t,[...f,...p].map(v=>[v.x,v.y]),s,.021)}}function gy(n,e,t){let i=new He;n.add(i);for(let[c,h,u]of my){let d=u[0][1]<252?.44:.66;xa(i,e,yo(c),u,h*d,.036)}let a=yo(-2.51);Pl(i,e,a,[[158,207],[158,177],[169,147],[192,129],[224,125],[250,135],[271,153],[283,182],[287,237]],[[177,207],[178,183],[188,161],[206,149],[225,147],[245,153],[257,170],[265,191],[269,237]],13,.89);let r=yo(-2.84);for(let[c,h]of[182,196,211,226,240,254].entries()){let u=[176,157,150,149,157,169][c];xa(i,t,r,[[h-3,u],[h+2,u-1],[h+2,231],[h-1,248-c*1.35],[h-5,229]],.077,.009)}for(let c of[177,200,224])xa(i,t,r,[[179,c],[258,c+1],[260,c+7],[177,c+8]],.098,.01);let s=[[[9,522,.27],[43,499,.13],[60,474,-.12],[77,448,-.57],[90,433,-.67],[108,413,-1.14],[112,395,-1.29]],[[74,453,-.53],[68,434,-.85],[68,418,-1.04],[76,409,-1.29]],[[58,477,-.04],[87,470,.02],[111,454,-.19],[132,426,-.68],[161,411,-1.02]],[[10,553,.68],[40,537,.61],[58,533,.56],[95,525,.43],[123,510,.28]]],o=new wt({color:3742480,emissive:16597774,emissiveIntensity:1.75,roughness:.83}),l=new Ot({color:16756262,toneMapped:!1});for(let c of s){let h=new ta(c.map(u=>fy(...u)));i.add(new Be(new fi(h,22,.031,5,!1),o)),i.add(new Be(new fi(h,22,.01,5,!1),l))}}var by=[{top:[[1380,177],[1404,170],[1413,182],[1411,190],[1380,200],[1375,192]],shaft:[[1381,198],[1407,187],[1404,234],[1397,259],[1380,265],[1378,247]],foot:[[1375,257],[1402,248],[1410,259],[1408,277],[1371,282],[1367,268]]},{top:[[1427,182],[1460,177],[1467,185],[1465,195],[1428,204],[1421,195]],shaft:[[1430,200],[1460,194],[1457,232],[1447,291],[1421,298],[1424,249]],foot:[[1416,286],[1451,282],[1463,292],[1457,311],[1418,317],[1409,303]]},{top:[[1495,180],[1541,170],[1553,179],[1550,192],[1517,201],[1489,198],[1487,188]],shaft:[[1496,194],[1537,191],[1531,247],[1525,280],[1514,320],[1484,335],[1481,311],[1489,254]],foot:[[1474,320],[1511,313],[1523,321],[1516,343],[1478,351],[1468,339]]},{top:[[1608,142],[1660,132],[1682,134],[1688,147],[1662,163],[1604,167],[1601,156]],shaft:[[1607,162],[1663,154],[1662,214],[1658,253],[1649,315],[1639,366],[1608,397],[1591,381],[1598,325],[1602,253]],foot:[[1580,371],[1633,362],[1648,371],[1649,393],[1634,411],[1591,416],[1576,402]]}];function vy(n,e){let t=new He;n.add(t);let i=vo(6.76);for(let s of by)xa(t,e,vo(6.65),s.top,.63,.029),xa(t,e,vo(6.76),s.shaft,.57,.031),xa(t,e,vo(6.53),s.foot,.73,.027);Pl(t,e,i,[[1372,186],[1377,165],[1387,147],[1402,139],[1420,139],[1435,147],[1446,161],[1455,187]],[[1386,188],[1390,170],[1400,157],[1411,153],[1423,153],[1435,163],[1441,173],[1444,190]],9,.44),Pl(t,e,i,[[1422,195],[1426,165],[1441,137],[1457,121],[1476,116],[1491,124],[1504,144],[1517,182]],[[1438,196],[1442,173],[1451,153],[1464,140],[1476,136],[1488,145],[1499,163],[1504,188]],11,.54),Pl(t,e,i,[[1482,198],[1487,158],[1504,114],[1530,78],[1553,63],[1577,58],[1600,66],[1621,90],[1635,151]],[[1507,197],[1515,170],[1537,136],[1556,115],[1577,103],[1595,105],[1606,115],[1616,129],[1621,153]],15,.64);let a=[[[1358,276],[1398,273],[1412,283],[1409,304],[1371,310],[1351,299]],[[1406,304],[1449,294],[1464,308],[1461,329],[1420,338],[1403,326]],[[1458,334],[1503,323],[1517,333],[1511,362],[1470,363],[1453,350]],[[1556,391],[1604,383],[1630,402],[1634,434],[1622,459],[1585,453],[1555,434]],[[1606,419],[1653,407],[1688,422],[1690,483],[1668,510],[1620,490],[1598,464]]];for(let s of a)xa(t,e,vo(6.47),s,.78,.041);let r=[[[1518,348],[1535,340],[1571,338],[1592,348],[1597,363],[1576,372],[1530,372],[1515,363]],[[1515,367],[1544,372],[1576,368],[1590,375],[1583,395],[1568,406],[1531,400],[1514,387]],[[1507,393],[1537,396],[1567,404],[1574,428],[1545,439],[1512,425],[1500,409]]];for(let s of r)xa(t,e,vo(6.04),s,.86,.036)}function xy(n,e){let t=new He;n.add(t),Pl(t,e,yo(3.61),[[536,688],[559,646],[594,606],[644,577],[706,556],[777,546],[845,548],[913,554],[973,575],[1020,603],[1064,651],[1080,685]],[[567,687],[588,650],[623,618],[662,600],[722,583],[784,574],[845,575],[907,578],[961,595],[1e3,620],[1034,660],[1041,686]],20,.82);let i=[[[542,548],[551,528],[608,508],[627,522],[624,556],[606,576],[548,580]],[[547,574],[610,566],[616,588],[605,615],[554,622],[543,602]],[[551,610],[605,603],[608,631],[596,657],[551,659],[544,639]],[[1032,535],[1052,512],[1103,513],[1121,532],[1124,556],[1111,579],[1050,572]],[[1047,566],[1109,572],[1124,593],[1109,620],[1068,623],[1048,605]],[[1066,613],[1119,615],[1128,646],[1112,667],[1070,663],[1059,644]]];for(let[a,r]of i.entries())xa(t,e,yo(3.48+a%3*.06),r,.92,.037)}function A0(n,e,t){let i=py(e,t),a=new wt({color:3221278,metalness:.61,roughness:.72});gy(n,i,a),vy(n,i),xy(n,i)}var ya=[{far:[-5.03,-5.14],near:[-4.62,3.74],width:3.52,elevation:.03,seats:[[2.03,3.13],[-3.94,-4.76]],offset:[[-.18,.39],[-.11,.12]]},{far:[-.43,-6.18],near:[-.11,3.3],width:4.24,elevation:.15,seats:[[.88,2.58],[-4.67,-5.61]],offset:[[-.35,-.07],[-.07,.21]]},{far:[4,-7.51],near:[4.76,2.31],width:3.44,elevation:-.14,seats:[[.52,1.66],[-4.96,-6.52]],offset:[[.29,-.25],[.12,.14]]}],Z=(n,e,t)=>new T(n,e,t);function ps(n,e){let t=(e-n.far[1])/(n.near[1]-n.far[1]);return Ct.lerp(n.far[0],n.near[0],t)}var Ah=[15245924,9619944],lp=ya.map(n=>ps(n,0)),D0=!1;function Dl(n,e,t){let i=ya[e],[a,r]=D0&&n===0&&e===0?[.42,-.6]:[0,0],s=i.seats[n][t]+r;return Z(ps(i,s)+i.offset[n][t]+a,i.elevation,s)}function U0(n,e){let t=ya[n],i=t.near[1]+e;return Z(ps(t,i),t.elevation,i)}function k0(){let n=document.createElement("canvas");n.width=n.height=96;let e=n.getContext("2d"),t=e.createRadialGradient(48,48,2,48,48,48);return t.addColorStop(0,"#fff"),t.addColorStop(.24,"#ffffffcf"),t.addColorStop(.52,"#fff5"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,96,96),new Cn(n)}function N0(){let n=document.createElement("canvas");n.width=n.height=96;let e=n.getContext("2d"),t=e.createRadialGradient(48,48,6,48,48,48);return t.addColorStop(0,"#040507e9"),t.addColorStop(.42,"#03050999"),t.addColorStop(1,"#0000"),e.fillStyle=t,e.fillRect(0,0,96,96),new Cn(n)}function Oi(n,e,t=.08){let i=new ki;for(let[r,[s,o]]of n.entries())r===0?i.moveTo(s,-o):i.lineTo(s,-o);i.closePath();let a=new dr(i,{depth:e,steps:1,bevelEnabled:t>0,bevelSize:t,bevelThickness:t*.62,bevelSegments:2});return a.rotateX(-Math.PI/2),a}function Mo(n,e,t=8,i=Math.PI/t){return Array.from({length:t},(a,r)=>{let s=r*Math.PI*2/t+i;return[Math.cos(s)*n,Math.sin(s)*e]})}function et(n,e,t,i,a,r,s=!0){let o=new Be(t,e);return o.position.set(i,a,r),o.castShadow=s,o.receiveShadow=!0,n.add(o),o}function bt(n,e,t,i){let a=new Kr(new lr({map:n,color:e,transparent:!0,opacity:i,depthWrite:!1,blending:Pn,toneMapped:!1}));return a.scale.setScalar(t),a}function mt(n,e=0){let t=Math.sin(n*19.312+e*392.56)*7331.8293;return t-Math.floor(t)}async function O0(){let n=new ss().setMeshoptDecoder(Tl),e=n.loadAsync("assets/askekammeret-rampart-tripo.glb?v=4").then(l=>xr(l.scene),()=>null),[t,i,a,r,s,o]=await Promise.all([n.loadAsync("assets/askebroen-tripo.glb?v=4"),n.loadAsync("assets/askekammeret-gate-tripo.glb?v=4"),n.loadAsync("assets/world-tripo.glb?v=2"),new na().loadAsync("assets/askekammeret-skyline.webp").catch(()=>null),new na().loadAsync("assets/askekammeret-basalt.webp"),new na().loadAsync("assets/askekammeret-murvaerk.webp")]);for(let l of[t,i,a])l&&xr(l.scene);return{bridge:t.scene,gate:i.scene,world:a.scene,rampart:e,skyline:r,stoneDetail:s,masonry:o}}function F0(n,e,t){return n.onBeforeCompile=i=>{i.uniforms.stoneDetail={value:e},t&&(i.uniforms.ruinAtlas={value:t},Object.assign(i.uniforms,n.userData.growth)),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
normal = chipNormal(-vViewPosition,normal,relief*${t?".056":".048"});`)},n.customProgramCacheKey=()=>t?"ruin-world-stone":"ruin-tripo-stone",n}function yy(n,e){let t=new wt({color:11641750,roughness:.89,metalness:.035,side:Xn});return t.userData.growth={growthAtlas:{value:n},growth:{value:0}},F0(t,e,n)}function B0(n,e,t=Z(0,0,0)){let i=new He;i.add(n);let a=new Nt().setFromObject(i),r=a.getSize(Z(0,0,0)),s=a.getCenter(Z(0,0,0));return i.scale.set(e.x/r.x,e.y/r.y,e.z/r.z),i.position.set(-s.x*i.scale.x,-a.min.y*i.scale.y,-s.z*i.scale.z).add(t),i.updateMatrixWorld(!0),i}var E0=-4.55;function rp(n,e,t){n.traverse(i=>{i.isMesh&&(i.material=i.material.clone(),i.material.color.multiply(new ve(e)),i.material.roughnessMap=null,i.material.metalnessMap=null,i.material.roughness=.92,i.material.metalness=.02,i.material.map&&(i.material.map.anisotropy=8),i.material.normalMap&&i.material.normalScale.set(.91,.91),t&&F0(i.material,t),i.receiveShadow=!0,i.castShadow=!0)})}function R0(n,e,t,i=(a,r)=>rp(a,[14400655,13156012,11387862][r],t)){let a=new He;a.add(e);let r=new Nt().setFromObject(e).getSize(new T);r.x>r.z&&(e.rotation.y+=Math.PI/2);let s=new as(Z(0,5,0),Z(0,-1,0),0,7),o=18,l=[];return{profiles:ya.map((h,u)=>{let{far:d,near:f,width:p,elevation:v}=h,m=f[0]-d[0],g=f[1]-d[1],b=a.clone(!0);b.rotation.y=u===1?0:Math.PI,i(b,u);let x=new He;x.userData.live=!0,x.add(B0(b,Z(p,3.98,Math.hypot(m,g)),Z(0,-3.93,0))),x.position.set((f[0]+d[0])*.5,0,(f[1]+d[1])*.5),x.rotation.y=Math.atan2(m,g);function y(_){let S=ps(h,_),C=[-.52,0,.52].map(P=>(s.ray.origin.set(S+P,5,_),s.intersectObject(x,!0)[0]?.point.y)).filter(Number.isFinite).sort((P,N)=>P-N);return C[Math.floor(C.length/2)]??-.21}x.updateMatrixWorld(!0),x.position.y+=v-y((d[1]+f[1])*.5),x.updateMatrixWorld(!0);let M=Array.from({length:o+1},(_,S)=>{let C=Ct.lerp(d[1]+.17,f[1]-.17,S/o);return Ct.clamp(y(C),v-.24,v+.2)});return n.add(x),l.push(x),M}),foundations:l}}function _y(n,e,t){let i=n[0].length-1;{let a=0;for(let c=1;c<ya.length;c++)Math.abs(ps(ya[c],t)-e)<Math.abs(ps(ya[a],t)-e)&&(a=c);let{near:r,far:s}=ya[a],o=i*Ct.clamp((t-s[1]-.17)/(r[1]-s[1]-.34),0,1),l=Math.floor(o);return Ct.lerp(n[a][l],n[a][Math.min(i,l+1)],o-l)}}function _o(n,e=1,t=!0){return n.traverse(i=>{i.isMesh&&(i.castShadow=t,i.receiveShadow=!0,i.material.roughness=Math.max(i.material.roughness,.82),i.material.metalness=0,i.material.color.multiplyScalar(e),i.material.map&&(i.material.map.anisotropy=8))}),n}var ds=(n,e)=>`assets/places/${n}-${e}.glb?v=2`,sp={grove:{bridge:ds("grove","bridge"),gate:ds("grove","gate"),lantern:ds("grove","lantern"),tall:ds("grove","tree"),small:ds("grove","mushrooms"),mid:ds("grove","roots"),ground:"assets/places/grove-ground.webp?v=1"},...Object.fromEntries(["bastion","lumen","veil","tide"].map(n=>[n,{...Object.fromEntries(["bridge","gate","lantern","tall","mid","small"].map(e=>[e,ds(n,e)])),ground:`assets/places/${n}-ground.webp?v=1`}]))},C0={grove:{glow:10479792,big:[1,1,1]},bastion:{glow:10474751,big:[1.05,1.7,1.15],bridge:.56},lumen:{glow:16765562,big:[.95,1.6,1.1],bridge:.5},veil:{glow:14263039,big:[.9,1.7,1.15],bridge:.8},tide:{glow:8384740,big:[.9,1.8,1.3],bridge:.56}},Th=new Map;function My(n){if(!sp[n])return null;if(!Th.has(n)){let e=new ss().setMeshoptDecoder(Tl);Th.set(n,Promise.all(Object.entries(sp[n]).map(async([t,i])=>[t,await(i.includes(".glb")?e.loadAsync(i).then(a=>xr(a.scene)):new na().loadAsync(i)).catch(()=>null)])).then(Object.fromEntries,()=>(Th.delete(n),null)))}return Th.get(n)}function Il(n,e,t,i,a=0){let r=new He,s=new Nt().setFromObject(e),o=s.getSize(Z(0,0,0)),l=s.getCenter(Z(0,0,0)),c=t/o.y;return e.position.set(-l.x,-s.min.y,-l.z),r.add(e),r.scale.setScalar(c),r.position.copy(i),r.rotation.y=a,n.add(r),r}var z0={value:new ve(1,1,1)};function P0(n){return new ft({transparent:n,depthWrite:!n,side:Xn,fog:!0,uniforms:{...ba.clone(_e.fog),time:{value:0},tint:z0},vertexShader:`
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
    `})}function wy(n,e,t){let i=new ki;i.moveTo(-.71,0),i.lineTo(-.71,1.52),i.quadraticCurveTo(-.71,2.14,0,2.65),i.quadraticCurveTo(.71,2.14,.71,1.52),i.lineTo(.71,0),i.closePath();let a=new ft({side:Xn,uniforms:{deep:{value:new ve(.004,.105,.32)},bright:{value:new ve(.025,.31,.9)}},vertexShader:`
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
    `});et(n,a,new es(i,28),t.x,.27,t.z+.47,!1).scale.set(.69,.46,1);let s=bt(e,2461439,4.4,.51);s.scale.y=3.1,s.position.set(t.x,1.02,t.z+.58),n.add(s);let o=new ni(3647231,75,11,1.8);return o.position.set(t.x,.92,t.z+1.49),n.add(o),{veil:s,light:o,aperture:a}}var op={ember:{warm:["#361713","#78321c","#291211"],cold:["#173148","#304754","#152c43"],trim:"#b59159",mark:"#d7aa69",heart:["#672b1c","#304754"]},grove:{warm:["#12301a","#2f6a34","#0e2414"],cold:["#1c3324","#3f6048","#142a1c"],trim:"#c9b46a",mark:"#e4dd8a",heart:["#2f6a34","#3f6048"],leaf:!0},bastion:{warm:["#13264a","#2a4f93","#0e1c38"],cold:["#1a2c4c","#3a5a8c","#12203a"],trim:"#c8d2de",mark:"#e6eef8",heart:["#2a4f93","#3a5a8c"]},lumen:{warm:["#5a3d0c","#c08a1e","#3f2a08"],cold:["#4c3a18","#a8873a","#33260e"],trim:"#fff0c0",mark:"#fff6d6",heart:["#c08a1e","#a8873a"]},veil:{warm:["#2a1248","#6a2fa8","#1c0c33"],cold:["#24163f","#55388c","#170e2b"],trim:"#d8c4f0",mark:"#f0d8ff",heart:["#6a2fa8","#55388c"]},tide:{warm:["#0c3a40","#1c8c8c","#082a2e"],cold:["#103840","#2a7c84","#0a282e"],trim:"#f0d8b0",mark:"#d8fff6",heart:["#1c8c8c","#2a7c84"]}};function I0(n,e){let t=op[n]??op.ember,i=e?t.cold:t.warm,a=document.createElement("canvas");a.width=128,a.height=192;let r=a.getContext("2d"),s=r.createLinearGradient(0,0,128,20);if(i.forEach((l,c)=>s.addColorStop(c*.5,l)),r.fillStyle=s,r.fillRect(0,0,128,192),r.strokeStyle=t.trim,r.lineWidth=3,r.strokeRect(9,8,110,175),r.fillStyle=t.mark,r.beginPath(),t.leaf){r.moveTo(64,44),r.bezierCurveTo(104,72,100,122,64,150),r.bezierCurveTo(28,122,24,72,64,44),r.fill(),r.strokeStyle=t.heart[e?1:0],r.lineWidth=4,r.lineCap="round",r.beginPath(),r.moveTo(64,58),r.lineTo(64,160);for(let[l,c]of[[82,17],[102,21],[122,16]])r.moveTo(64,l+9),r.lineTo(64-c,l-5),r.moveTo(64,l+9),r.lineTo(64+c,l-5);r.stroke()}else r.moveTo(64,51),r.bezierCurveTo(93,92,95,118,64,142),r.bezierCurveTo(34,116,32,93,64,51),r.fill(),r.fillStyle=t.heart[e?1:0],r.beginPath(),r.moveTo(65,75),r.quadraticCurveTo(85,106,64,128),r.quadraticCurveTo(50,103,65,75),r.fill();let o=new Cn(a);return o.colorSpace=$e,o}function ap(n,e,t,i,a,r=!1){let s={ember:I0("ember",a)},o=s.ember,l=r?.66:.83,c=r?1.36:1.48,h=new tn(l,c,10,16),u=new wt({map:o,roughness:1,side:Xn}),d=et(n,u,h,e,t,i,!1);d.userData.live=!0,d.rotation.set(0,a?-.24:.24,r?-.18:0);let f=new wt({color:6836799,metalness:.43,roughness:.74}),p=new He;n.add(p),p.position.copy(d.position),p.rotation.copy(d.rotation);let v=et(p,f,new Bn(.036,.036,l+.25,7),0,c*.52,0);v.rotation.z=Math.PI/2;let m=(a?1:-1)*(l*.5+.1);r||et(p,f,new Bn(.041,.077,t+.79,7),m,(.76-t)*.5,-.05),et(p,f,new Oa(.068,8,6),m,c*.52,-.05);let g=h.attributes.position,b=x=>{for(let y=0;y<g.count;y++){let M=.5-g.getY(y)/c,_=Math.sin(x*2.3+g.getX(y)*3.1+M*2.8);g.setZ(y,M*.14*_)}g.needsUpdate=!0,h.computeVertexNormals()};return b.dye=x=>{let y=op[x]?x:"ember";u.map=s[y]??=I0(y,a)},b}var Sy=new tn(.89,1.075);function Ty(n,e,t,i,a,r){let s={value:a},o=new ft({transparent:!0,depthWrite:!1,uniforms:{phase:s,size:{value:r}},vertexShader:`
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
    `}),l=et(n,o,Sy,e,t+.52*r,i,!1);return l.receiveShadow=!1,l.frustumCulled=!1,s}function Ll(n,e,t,i,a=0){let r=new He;return r.add(B0(e,t)),r.position.copy(i),r.rotation.y=a,n.add(r),r}function Ay(n,e,t){let i=Oi([[-.59,-.41],[.36,-.45],[.56,-.3],[.53,.39],[.19,.47],[-.51,.43]],.13,.027),a=new Di(i,e,76),r=new yt,s=0;for(let l=0;l<76;l++){let c=Math.floor(l/14),h=(l%14-6.5)*.995+c%2*.34,u=-5.15-c*.72+(mt(l,7)-.5)*.15,d=h<-2.45?0:h>2?2:1;u>ya[d].far[1]-.31||(r.position.set(h,-.239+mt(l,6)*.035,u),r.rotation.set((mt(l,8)-.5)*.05,mt(l,9)*.26-.13,(mt(l,10)-.5)*.058),r.scale.set(.73+mt(l,11)*.36,.71+mt(l,12)*.36,.7+mt(l,13)*.38),r.updateMatrix(),a.setMatrixAt(s++,r.matrix))}a.count=s,a.castShadow=!0,a.receiveShadow=!0,n.add(a);let o=Oi([[-1.42,-.22],[1.37,-.23],[1.32,.29],[-1.34,.26]],.16,.045);for(let l=0;l<4;l++)et(n,e,o,t-.17,-.27+l*.055,-6.46-l*.34)}function Ey(n,e,t,i,a,r){for(let o=0;o<15;o++){let l=o*Math.PI/15+.011,c=(o+1)*Math.PI/15-.011,h=1.18+mt(o,23)*.035,u=new ki;u.moveTo(i*Math.cos(l),a+t*Math.sin(l)),u.lineTo(i*h*Math.cos(l),a+t*h*Math.sin(l)),u.lineTo(i*h*Math.cos(c),a+t*h*Math.sin(c)),u.lineTo(i*Math.cos(c),a+t*Math.sin(c)),u.closePath();let d=new dr(u,{depth:r,bevelEnabled:!0,bevelSize:.038,bevelThickness:.033,bevelSegments:2});et(n,e,d,0,0,0)}}function Ry(n,e){let t=new He;t.position.set(1.95,-.16,-4.04),Ey(t,e,.7,.72,-1.36,.36),n.add(t)}function Cy(n,e,t){let a=new $r(1,0),r=new Di(a,e,108),s=new Di(a,new wt({roughness:.98}),108),o=[6517051,5463858,9533242].map(d=>new ve(d)),l=new yt,c=new as(Z(0,5,0),Z(0,-1,0),0,7),h=0,u=0;for(let[d,f]of ya.entries())for(let p of[-1,1])for(let v=0;v<18;v++){let m=v+d*37+p*5,g=mt(m,34),b=Ct.lerp(f.far[1]+.3,f.near[1]-.26,g),x=ps(f,b)+p*(f.width*.45+mt(m,18)*.14);c.ray.origin.set(x,5,b);let y=c.intersectObject(t[d],!0)[0];if(!y||y.point.y<f.elevation-.15)continue;let M=.046+mt(m,12)*.095;l.position.copy(y.point),l.position.y+=M*.15,l.scale.set(M*(.8+mt(m,5)*1.5),M*.69,M*(1+mt(m,9))),l.rotation.set(mt(m,14)*3.1,mt(m,15)*6.26,mt(m,19)*3.8),l.updateMatrix(),r.setMatrixAt(h++,l.matrix),mt(m,31)<.47&&(l.position.y+=M*.44,l.scale.set(M*1.41,M*.36,M*1.55),l.updateMatrix(),s.setMatrixAt(u,l.matrix),s.setColorAt(u++,o[Math.floor(mt(m,16)*o.length)]))}r.count=h,s.count=u,r.receiveShadow=!0,r.castShadow=!0,s.receiveShadow=!0,n.add(r,s)}function Py(n){let e=new wt({color:4797480,roughness:.72,metalness:.64}),t=new ts(.075,.018,7,12),i=new yt,a=new kt,r=Z(1,0,0),s=[[Z(-9.24,1.97,-2.21),Z(-10.19,.81,-2.15),Z(-10.15,-.05,-1.11)],[Z(-8.02,1.67,-2.23),Z(-7.29,1.3,-1.5),Z(-6.57,1.14,-1.06),Z(-5.89,.9,-.8)]];for(let o of s){let l=new ta(o),c=Math.ceil(l.getLength()/.088),h=new Di(t,e,c);for(let u=0;u<c;u++){let d=u/(c-1);i.position.copy(l.getPointAt(d)),i.quaternion.setFromUnitVectors(r,l.getTangentAt(d)),a.setFromAxisAngle(r,u%2?1.28:.23),i.quaternion.multiply(a),i.scale.set(1.18,.81,1),i.updateMatrix(),h.setMatrixAt(u,i.matrix)}h.castShadow=!0,n.add(h)}}function Iy(n,e,t,i,a,r){et(n,e,new Bn(.123,.15,.09,6),i,a+.055,r),et(n,t,new Bn(.103,.118,.275,5),i,a+.228,r,!1);let s=new Bn(.017,.015,.313,5);for(let o=0;o<5;o++){let l=o*Math.PI*2/5;et(n,e,s,i+Math.sin(l)*.118,a+.225,r+Math.cos(l)*.118)}et(n,e,new ur(.184,.19,5),i,a+.423,r),et(n,e,new ts(.044,.014,6,9),i,a+.543,r)}function Ly(n,e,t){let i=[],a=new Ot({color:16751143,toneMapped:!1}),r=new wt({color:4205090,emissive:16726304,emissiveIntensity:1.55,roughness:.72}),s=Oi([[-1,-.38],[-.59,-.76],[.71,-.68],[.98,-.25],[.64,.63],[-.55,.6]],.18,.081);for(let[l,[c,h]]of[[4.7,-.49],[3.36,-.56],[2.12,-.7],[.85,-.76]].entries()){let u=-6.42-l*.06;et(n,t,s,u,h-.22,c).rotation.y=.26+l*.17;let d=new ta([Z(u-.56,h,c+.48),Z(u-.24,h+.006,c+.22),Z(u-.35,h+.009,c),Z(u-.11,h+.014,c-.22),Z(u-.2,h+.009,c-.43)]);et(n,r,new fi(d,10,.031,5,!1),0,0,0,!1),et(n,a,new fi(d,10,.012,4,!1),0,0,0,!1);let f=bt(e,16738338,1.1,.29);f.scale.y=.46,f.position.copy(d.getPoint(.55)),n.add(f),i.push(f)}let o=new ni(16739869,40,6.6,1.83);return o.position.set(-6.07,-.49,2.4),n.add(o),{hot:a,crust:r,streaks:i,bounce:o}}function L0(n){try{if(new URLSearchParams(location.search).get("bake")==="0")return 0}catch{}n.updateMatrixWorld(!0);let e=new Map;n.traverse(i=>{if(!i.isMesh||i.isSkinnedMesh||i.isInstancedMesh||i.isBatchedMesh)return;let a=i.material,r=i.geometry;if(Array.isArray(a)||!a.isMeshStandardMaterial||a.transparent||a.alphaTest>0||!r?.attributes.position||!r.attributes.normal||r.morphAttributes.position||r.attributes.color||(r.index?r.index.count:r.attributes.position.count)>3e4||i.children.length||i.renderOrder||i.onBeforeRender!==yt.prototype.onBeforeRender)return;for(let l=i;l;l=l.parent)if(l.userData.live||!l.visible)return;let s=!!r.attributes.uv,o=[a.uuid,i.castShadow,i.receiveShadow,s,i.layers.mask].join("|");e.has(o)||e.set(o,{material:a,cast:i.castShadow,receive:i.receiveShadow,uv:s,parts:[]}),e.get(o).parts.push(i)});let t=0;for(let i of e.values()){if(i.parts.length<2)continue;let a=i.parts.map(o=>{let l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone(),c=new Ve;if(c.setAttribute("position",l.attributes.position),c.setAttribute("normal",l.attributes.normal),i.uv&&c.setAttribute("uv",l.attributes.uv),c.applyMatrix4(o.matrixWorld),o.matrixWorld.determinant()<0)for(let h of Object.values(c.attributes)){let{array:u,itemSize:d}=h;for(let f=0;f<u.length;f+=d*3)for(let p=0;p<d;p++){let v=f+d+p,m=f+d*2+p,g=u[v];u[v]=u[m],u[m]=g}}return c}),r=i0(a,!1);if(!r)continue;let s=new Be(r,i.material);s.name="welded",s.castShadow=i.cast,s.receiveShadow=i.receive,s.layers.mask=i.parts[0].layers.mask,s.matrixAutoUpdate=!1,n.add(s);for(let o of i.parts)o.removeFromParent();for(let o of a)o.dispose();t+=i.parts.length-1}return t}var fs={ember:{id:"ember",name:"The Ash Chamber",horizon:"assets/askekammeret-skyline.webp",gain:1.07,back:1716814,fog:[4218490,.023],sky:[726047,198931],mist:16777215,water:16777215,ambient:[12111343,9200455,1.51],sun:[16766372,3.45],rim:[8567551,2.05],gate:[3647231,72530,413670],seam:[16751143,16726304],motes:[16172172,1,.075]},grove:{id:"grove",name:"The Rootway",horizon:"assets/skyline-grove.webp?v=1",gain:.92,back:1388575,fog:[4677711,.021],sky:[860182,266507],mist:12185780,water:10479266,ambient:[14083784,8020536,1.5],sun:[16769952,3.5],rim:[10479754,2],gate:[5234826,210970,2086492],seam:[14221178,5824570],motes:[14221210,.45,.09],lamp:15335306},bastion:{id:"bastion",name:"The High Wall",horizon:"assets/skyline-bastion.webp?v=1",gain:.62,back:2767436,fog:[7308440,.024],sky:[1779766,659997],mist:15134975,water:14214902,ambient:[14083832,7106424,1.42],sun:[15922687,2.8],rim:[12575743,1.9],gate:[9425151,666706,6272255],seam:[14086399,4892927],motes:[16777215,-1.6,.07],lamp:11065599,lamps:.3,expose:.9},lumen:{id:"lumen",name:"The Sun Stair",horizon:"assets/skyline-lumen.webp?v=1",gain:.6,back:1909064,fog:[7038064,.021],sky:[1710908,526882],mist:16771512,water:15264968,ambient:[16773320,8219464,1.38],sun:[16770982,3.05],rim:[16774082,1.6],gate:[16767082,4860932,16758842],seam:[16774064,16761402],motes:[16774857,.7,.085],lamp:16767096,lamps:.16,expose:.86},veil:{id:"veil",name:"The Moon Court",horizon:"assets/skyline-veil.webp?v=1",gain:.85,back:1906486,fog:[5194360,.025],sky:[1380393,459796],mist:14271743,water:13215999,ambient:[13352178,6046048,1.5],sun:[15390463,3.15],rim:[16751317,2.2],gate:[11561727,2229838,10108144],seam:[15774975,10501375],motes:[16751317,.3,.085],lamp:14199039},tide:{id:"tide",name:"The Reef Gate",horizon:"assets/skyline-tide.webp?v=1",gain:.9,back:997698,fog:[3635072,.023],sky:[666161,201498],mist:11859182,water:10482406,ambient:[12121324,5598818,1.52],sun:[16773330,3.4],rim:[10479336,2.1],gate:[3135708,80448,1365724],seam:[11927540,2082752],motes:[13172726,-.9,.07],lamp:9433830}};function G0(n,e,t){n.background=new ve(1716814),n.fog=new Gc(4218490,.023),M0(n,t.skyline);let i=w0(n),a={ember:t.skyline},r=new na().load("assets/battle-terrain.webp");r.colorSpace=$e,r.wrapS=r.wrapT=yi,r.anisotropy=6;let s=t.stoneDetail;s.colorSpace=$e,s.wrapS=s.wrapT=yi,s.anisotropy=8;let o=yy(r,s),{profiles:l,foundations:c}=R0(n,t.bridge,s),h=l,u=(z,j)=>_y(h,z,j),d=[...c],f=new He;f.userData.live=!0,n.add(f),d.push(f),t.world.traverse(z=>{z.isMesh&&(z.material=o,z.receiveShadow=!0)});let p=[[Z(21,8,12),Z(-17,-5.85,-23),.27],[Z(21,7.92,12),Z(16,-5.65,-25),-.38],[Z(35,9.5,17),Z(-8,-8,-38),.39]],v=new He;n.add(v);for(let[z,j,te]of p)Ll(v,t.world.clone(!0),z,j,te);rp(t.gate,11123405,s),t.gate.rotation.y=-Math.PI/2;let m=Z(3.64,-.19,-8.74),g=Ll(n,t.gate,Z(7.46,5.08,3.79),m);g.userData.live=!0,d.push(g),t.masonry.colorSpace=$e,A0(v,o,t.masonry),t.rampart?.then(z=>{if(!z)return;let j=new Nt().setFromObject(z).getSize(new T);j.z>j.x&&(z.rotation.y=-Math.PI/2),rp(z,11577755,s),Ll(v,z.clone(!0),Z(12.1,5.6,3.4),Z(-5.4,-3.3,-22.2),-.24),Ll(v,z.clone(!0),Z(10.9,5.1,3.7),Z(15.1,-2.22,-14.5),.76),Ll(v,z,Z(15.1,6.45,3.8),Z(-19.1,-3.69,-28.1),.34)});let b=wy(n,e,m),x=b.veil,y=[[-8,-2.14],[7.81,-2.14],[8.65,-.31],[7.51,2.18],[-7.35,2.1],[-8.23,.54]];for(let[z,j,te]of[[-8.35,-1.23,1.47],[6.06,-2.08,.88]]){let pe=et(n,o,Oi(y,1,.12),0,j,z);pe.scale.z=te}Ay(n,o,m.x),Ry(v,o),Cy(n,o,c),Py(v);for(let z of[-1,1]){let j=Oi(Mo(.49,.31,7),.23,.1);for(let te=0;te<11;te++){let pe=z*(4.78+mt(te,6+z)*2.66),be=te<6?-6.32-mt(te,3)*2.85:-9.9-mt(te,9)*2.35,Te=et(n,o,j,pe,-.06,be);Te.rotation.y=mt(te,7)*6,Te.scale.setScalar(.52+mt(te,11)*.72)}}for(let[z,j]of[-7.8,7.8].entries())for(let te=0;te<13;te++){let pe=te*1.24-8,be=1.3+mt(te,6+z)*2.1,Te=te+z*23,Re=Oi(Mo(be,.8+mt(Te,2)*.62,6),2.1+mt(Te,4)*2.6,.21),ce=et(n,o,Re,j+(z?1:-1)*mt(Te,8)*2.18,-4.6,pe);ce.rotation.y=mt(Te,9)*1.4}let M=P0(!1),_=et(n,M,new tn(34,43),0,E0,-3,!1);_.rotation.x=-Math.PI/2;let S=P0(!0);for(let[z,j,te,pe,be,Te]of[[2.12,-2.52,-5.8,.84,4.04,.18],[6.82,-2.51,.21,1.21,4.1,-.58],[-6.42,-2.66,-7.7,.62,3.85,.9],[-9.1,-1.47,-17.2,1.51,6,-.24]]){let Re=et(n,S,new tn(pe,be),z,j,te,!1);Re.rotation.y=Te,Re.rotation.x=-.085;let ce=bt(e,8240330,2.35,.17);ce.position.set(z,E0+.2,te+.31),ce.scale.y=.48,n.add(ce)}let C=Ly(n,e,o),P=new pr(12111343,9200455,1.51);n.add(P);let N=new Mi(16766372,3.45);N.position.set(-7.3,7.7,4.27),N.castShadow=!0,Object.assign(N.shadow.camera,{left:-12,right:12,top:11,bottom:-11,near:.4,far:34}),N.shadow.mapSize.set(go?1024:2048,go?1024:2048),N.shadow.radius=2.2,N.shadow.bias=-25e-5,N.shadow.normalBias=.044,n.add(N);let H=new Mi(8567551,2.05);H.position.set(6,6,-8),n.add(H);let G=new ni(3710975,52,9.3,1.84);G.position.set(5.85,1.11,-1.76),n.add(G);let q=new wt({color:10254673,metalness:.53,roughness:.71}),B=[ap(n,-8.97,1.16,-2.22,!1,!0),ap(n,-4.3,1.66,-8.95,!1),ap(n,5.65,1.77,-9.6,!0)],$=[],K=new Bn(.275,.16,.13,12),re=new ts(.267,.02,8,18),ie=Oi(Mo(.33,.31,8),.29,.047),ae=Oi(Mo(.255,.24,8),.11,.029),he=Oi([[-.62,-.48],[.54,-.58],[.72,-.27],[.63,.43],[.37,.59],[-.64,.5],[-.73,.11]],.64,.079),ee=new pl(.253,18),le=new wt({color:6171156,emissive:16738846,emissiveIntensity:1.04,roughness:.89}),fe=new wt({color:1789539,emissive:1489151,emissiveIntensity:1.1,roughness:.61}),me=new wt({color:1452084,metalness:.61,roughness:.64}),xe=[[-8.05,.27,.12],[6.26,-.21,.66,!0],[-5.56,-4.04,.24],[5.66,-3.8,.12,!0],[-3.32,-8.22,.13],[6.35,-8.2,.25]];for(let[z,[j,te,pe,be=!1]]of xe.entries()){let Te=be?6273791:16751170,Re=z*1.57;if(z===0)for(let Oe=0;Oe<3;Oe++){let we=et(n,o,he,j-.075*Oe,pe-(Oe+1)*.31,te+.09*Oe);we.rotation.y=Math.sin(Oe*6.9)*.19,we.scale.set(.55+.16*Oe,.52,.52+.11*Oe)}et(f,o,ie,j,pe,te),et(f,q,ae,j,pe+.24,te);let ce=new ni(Te,be?12:23,be?4.1:7,1.73);ce.position.set(j,pe+(be?.64:.77),te),n.add(ce),be?Iy(f,me,fe,j,pe+.38,te):(et(f,q,K,j,pe+.34,te),et(f,q,re,j,pe+.397,te).rotation.x=-Math.PI/2,et(f,le,ee,j,pe+.392,te,!1).rotation.x=-Math.PI/2);let Me=bt(e,Te,be?.56:1.16,be?.22:.25);Me.position.copy(ce.position),n.add(Me);let je=be?void 0:Ty(f,j,pe+.38,te,Re,[1,.9,.96,1,.79,.79][z]);$.push({lantern:ce,aura:Me,flame:je,seed:Re,cold:be,hue:Te,at:Z(j,pe,te)})}let A=95,E=new Ve;E.setAttribute("position",new ht(new Float32Array(A*3),3));let F=Array.from({length:A},(z,j)=>Z((mt(j,4)-.5)*20,mt(j,2)*4.5,(mt(j,5)-.57)*26)),O=new qn(E,new Na({size:.075,color:16172172,map:e,transparent:!0,opacity:.73,depthWrite:!1,blending:Pn,toneMapped:!1}));O.frustumCulled=!1,n.add(O);let L=L0(v);v.userData.live=!0,d.push(v),L0(n);let U=1,w=null,D=1,V={};function k(z,j){let te=new He;te.userData.live=!0;let{glow:pe,big:be,bridge:Te=.62}=C0[z]??C0.grove,Re=R0(te,_o(j.bridge,Te),s,ce=>ce);Il(te,_o(j.gate,.9,!1),5.7,Z(m.x,-.62,m.z-.35),Math.PI/2);for(let[ce,{at:Me}]of $.entries())Il(te,_o(ce?j.lantern.clone(!0):j.lantern,1,!1),1.55,Me,ce*2.1+.4);if(j.tall)for(let[ce,[Me,je,Oe,we,Ee]]of[[-17,-6.4,-23,17,.4],[16,-6.2,-25,16,2.3],[-10.6,-.9,-3.4,8.6,1.2],[10.4,-1.2,-4.6,9.4,3.5]].entries())Il(te,_o(ce?j.tall.clone(!0):j.tall,.92,!1),we*be[0],Z(Me,je,Oe),Ee);if(j.mid)for(let[ce,[Me,je,Oe,we,Ee]]of[[.1,-2.3,4.45,2.5,0],[8.7,-.5,-.9,2.1,1.4],[-8.9,-.4,1.3,1.9,2.6]].entries())Il(te,_o(ce?j.mid.clone(!0):j.mid,.85,!1),we*(ce?be[1]:1),Z(Me,je,Oe),Ee);if(j.small)for(let[ce,[Me,je,Oe,we,Ee]]of[[-7.6,.1,-4.6,1.5,0],[7.3,-.1,-6.3,1.7,2],[-3,.05,-9,1.3,4],[7.7,-.25,2.1,1.2,1],[-6.9,-.5,3.6,1.1,3.3]].entries()){let pt=we*be[2];Il(te,_o(ce?j.small.clone(!0):j.small,.8,!1),pt,Z(Me,je,Oe),Ee);let Rt=bt(e,pe,pt*1.1,.11);Rt.position.set(Me,je+pt*.62,Oe),te.add(Rt)}return j.ground&&(j.ground.colorSpace=$e,j.ground.wrapS=j.ground.wrapT=yi,j.ground.anisotropy=8),n.add(te),V[z]={group:te,profiles:Re.profiles,ground:j.ground}}function I(){let z=V[Y];for(let j of d)j.visible=!z;D0=!!z;for(let[j,{group:te}]of Object.entries(V))te.visible=j===Y;h=z?.profiles??l,o.userData.growth.growth.value=z?.ground?1:0,z?.ground&&(o.userData.growth.growthAtlas.value=z.ground);for(let j of B)j.dye(z?Y:"ember");w=z?fs[Y].lamp??null:null;for(let{lantern:j,aura:te,hue:pe}of $)j.color.set(w??pe),te.material.color.set(w??pe)}function W(z){let j=fs[z]??fs.ember;n.background.set(j.back),n.fog.color.set(j.fog[0]),n.fog.density=j.fog[1],pi.skyLow.value.setHex(j.sky[0],nn),pi.skyTop.value.setHex(j.sky[1],nn),pi.mist.value.setHex(j.mist,nn),pi.gain.value=j.gain,z0.value.setHex(j.water,nn),P.color.set(j.ambient[0]),P.groundColor.set(j.ambient[1]),P.intensity=j.ambient[2],N.color.set(j.sun[0]),N.intensity=j.sun[1],H.color.set(j.rim[0]),H.intensity=j.rim[1],G.color.set(j.gate[0]),G.intensity=52*(j.lamps??1),D=j.lamps??1,b.aperture.uniforms.deep.value.setHex(j.gate[1],nn),b.aperture.uniforms.bright.value.setHex(j.gate[2],nn),b.veil.material.color.set(j.gate[0]),b.light.color.set(j.gate[0]),C.hot.color.set(j.seam[0]),C.crust.emissive.set(j.seam[1]),C.bounce.color.set(j.seam[1]);for(let te of C.streaks)te.material.color.set(j.seam[1]);if(O.material.color.set(j.motes[0]),O.material.size=j.motes[2],U=j.motes[1],Y=j.id,I(),sp[j.id]&&!V[j.id]&&My(j.id)?.then(te=>{!te?.bridge||!te.gate||!te.lantern||V[j.id]||(k(j.id,te),I())}),a[j.id]){pi.skyline.value=a[j.id];return}new na().load(j.horizon,te=>{te.colorSpace=$e,te.anisotropy=4,a[j.id]=te,Y===j.id&&(pi.skyline.value=te)})}let Y="ember";return{heightAt:u,welded:L,setPlace:W,get place(){return Y},update(z,j){if(O.visible=!j,!j){M.uniforms.time.value=z,S.uniforms.time.value=z,i.value=z,x.material.opacity=.36+Math.sin(z*1.6)*.056;for(let te of B)te(z);F.forEach((te,pe)=>{let be=z*(.043+mt(pe,2)*.24),Te=(te.y+be*.56*Math.abs(U))%5.1;E.attributes.position.setXYZ(pe,te.x+Math.sin(be+pe)*.59,U<0?5.1-Te:Te,te.z+Math.cos(be*.32)*1.07)}),E.attributes.position.needsUpdate=!0;for(let{lantern:te,aura:pe,flame:be,seed:Te,cold:Re}of $){be&&(be.value=z+Te);let ce=Math.sin(z*7.7+Te)*1.8+Math.cos(z*10.2+Te)*.86;te.intensity=(w?15+Math.sin(z*1.3+Te)*2.4:Re?12:23+ce)*D,pe.material.opacity=w?.34+Math.sin(z*1.3+Te)*.05:Re?.29:.26+ce*.026}}}}}var V0=null,Fp,Dy=new Promise(n=>{Fp=n});setTimeout(()=>Fp(),15e3);var lt=document.getElementById("arenaStage"),Ha=document.getElementById("arenaCanvas"),cp=document.getElementById("boardStatus"),h1=document.querySelector(".player-panel"),Io=document.getElementById("orbitCamera"),Bp=document.getElementById("cameraAngle"),{cards:li,factions:Oh}=window.Animyth,{t:Dn,move:Ap,card:Uy}=window.AnimythLocale,de=matchMedia("(prefers-reduced-motion: reduce)"),Vi=tp,kn=n=>an[n]?.hue??Oh[li[n].faction].color,Xe=n=>Ct.clamp(n,0,1),Ae=n=>Ct.smootherstep(Xe(n),0,1),It=()=>performance.now()/1e3,Fl=1.25,Wa=It(),Ph=Wa,Ms=0,Bl=0,u1=1,Ep=!1,ja=1,Rp=0;function Er(){if(Ep)return Wa;let n=It();return ja>1&&(Ms=0,Bl=0),n>=Ms&&(Wa+=(n-Ph)*Fl*ja*(n<Bl?u1:1)),ja>1&&Wa>=Rp&&(Wa=Math.max(Rp,Wa-(n-Ph)*Fl*(ja-1)),ja=1),Ph=n,Wa}function H0(n){!de.matches&&ja===1&&(Ms=Math.max(Ms,It()+n))}function So(n,e=.3){de.matches||ja>1||(Bl=It()+n,u1=e)}var Ma=go||(navigator.deviceMemory??8)<=4||(navigator.hardwareConcurrency??8)<=4,Fh=0,ys=Math.min(window.devicePixelRatio||1,2),hp=Math.min(ys,1),Ei=Ma?Math.min(ys,1.5):ys,ms=ys,wr=16,Cp=0,W0=2,Ul=null,j0=!1;function up(n){Ei=n,Cp=Fh,st.setPixelRatio(Ei),Ar.setPixelRatio(Ei),kh(),lt.dataset.sharpness=Ei.toFixed(2)}function ky(n){if(!Fh){Cp=n;return}let e=n-Fh;if(e>250)return;wr+=(e-wr)*.04;let t=n-Cp;if(Ul&&t>2500){let{from:i,cost:a}=Ul;if(Ul=null,wr>a*.88){j0=!0,ms=ys,up(i);return}}j0||Ul||(wr>24&&t>1500?Ei>hp+.01?(Ul={from:Ei,cost:wr},ms=Math.max(hp,Ei-.15),up(Math.max(hp,Ei-.25))):wr>30&&(Ma=!0):wr<17.6&&t>6e3&&Ei<ms-.01?up(Math.min(ms,Ei+.15)):wr<17.6&&t>4e4&&ms<ys-.01&&W0>0&&(W0-=1,ms=Math.min(ys,ms+.3)))}var Yt=n=>Ma?Math.ceil(n*.5):n,To=0,Ao=0,q0=It(),_s=0;function gt(n,e=n*.6){de.matches||(To=Math.min(1,To+n),Ao=Math.min(1,Ao+e))}var Vh=Er(),d1={reveal:580,awaken:820,call:2300,clash:820,score:510},Ny={guard:"#ffd76a",twin:"#ff9a4d",restore:"#7dffa8",gale:"#9fd8ff",crest:"#5fe6e0"},Oy={reveal:1850,awaken:1480,call:2300,clash:1340,score:510},zp=!1,Pp=0,Ip=0,oi=null,X0=0,K0=0,Y0=0,wo=new Map,Fy=new ve,f1=[["ombi","tuffel"],["skifer","mossum"]],p1=n=>n&&f1.find(e=>e.every(t=>n.ids.includes(t)));function m1(n){let e=0,t=n.events.filter(i=>i.type==="play"&&Object.hasOwn(mn,i.id)&&Vi(i.id));return t.map(i=>{let a=e;return e+=t.length>2?1.15:mn[i.id].seconds-.15,{event:i,offset:a}})}var dp=[{yaw:.88,label:"sideAngle"},{yaw:2.08,label:"rearAngle"},{yaw:3.47,label:"backAngle"},{yaw:4.96,label:"otherAngle"}],fp=new Map,pp=new Map,mp=new Map,Kt=new Map,Ih=[],Ue=new qr,Gp=y0(Ue),Gt=new $t(42,1,.12,100),Eo=new is(16770758,0,12,.62,.75,2),Ol=new is(12175583,0,12,.73,.77,2),Tr=new Mi(16771535,0);Ue.add(Eo,Eo.target,Ol,Ol.target,Tr,Tr.target);var sa=Z(0,0,0),ia=Z(0,0,0),Nn=k0(),g1=N0(),By=new Ot({map:g1,transparent:!0,opacity:.73,depthWrite:!1}),zy=new wt({color:8743245,metalness:.69,roughness:.48}),J0=new wt({color:2959400,metalness:.2,roughness:.78}),Gy=Oi(Mo(.68,.095,6),.076,.035),Vy=Oi([[-.21,-.19],[.15,-.21],[.23,-.09],[.19,.18],[-.16,.19],[-.24,.11]],.71,.052),b1=new $r(.1,0),Hy=new wt({color:6583937,roughness:.88,metalness:.16}),Wy=new vl(.69,1,80),Ss=new Na({size:.1,map:Nn,transparent:!0,depthWrite:!1,blending:Pn,toneMapped:!1}),st,Ar,Et,v1,Lp=[],Z0,aa,Jn,Zt=1,Qn=1,x1=1,y1=zn.yaw,gp=0,ai=y1,bp=zn.lookDepth,Kn=0,Vt=null;var Lh=0,Dh=0,Le=Vh,wa=!1,qa=-1,Hh=0,Lo=0,Ro=null;function _1(n){return n?.events.some(e=>e.id&&Vi(e.id)||e.ids?.some(Vi))??!1}function Dp(n){if(de.matches)return 80;let e=Vp(n).reduce((t,i)=>t+(i.fallen.some(Boolean)?620:0)+i.damage.filter(Boolean).length*150,0);return jy(n)/Fl+e+(n.name==="clash"?n.events.length*60:0)}function jy(n){let e=Vp(n);if(e.length)return(e.reduce((t,i)=>t+Hp(i).length,0)+.55*Un)*1e3;if(n.name==="reveal"){let t=m1(n).at(-1);if(t)return(t.offset+mn[t.event.id].seconds+.23)*1e3}return(_1(n)?Oy:d1)[n.name]}function Vp(n){if(n.name!=="clash")return[];function e(t){let i=f1.indexOf(p1(t));return i>=0?i:t.lane===Lo?2:3}return n.events.filter(t=>t.ids.every(Vi)&&t.damage.some(Boolean)).sort((t,i)=>e(t)-e(i))}function No(){return!Vt||Le>=Vt.until||de.matches?null:Vt.duels.findLast(n=>Le>=n.start)}function M1(n){let e="clash-"+(p1(n)??n.ids).join("-");lt.dataset.shot!==e&&(lt.dataset.shot=e,Rr(n.ids.filter(Vi).map(t=>Ap(t,"strike")).join(" \xB7 ")))}function zl(n,e){return[...Kt.values()].find(t=>t.side===n&&t.lane===e&&t.row===0)}function Do(){let e=[zl(0,Lo),...Kt.values()];for(let t of e){if(!t?.rig||t.side!==0||t.row!==0)continue;let i=zl(1,t.lane);if(i?.rig)return[t,i]}return null}function qy(n){n!==Lo&&(Lo=n,Vl())}function Vl(){qa=-1,Hh=0,Ro=null,lt.removeAttribute("data-orbit"),Io.setAttribute("aria-pressed","false"),Bp.textContent=""}Io.addEventListener("click",()=>{if(!Do())return;if(qa+=1,qa>=dp.length){Vl();return}lt.dataset.orbit=String(qa+1),Hh=dp[qa].yaw,Io.setAttribute("aria-pressed","true");let n=new Intl.ListFormat(document.documentElement.lang).format(Do().map(e=>li[e.id].name));Bp.textContent=Dn(dp[qa].label)+" \xB7 "+n});lt.addEventListener("pointerdown",n=>{qa<0||n.button!==0||n.target.closest("button")||(Ro={pointer:n.pointerId,x:n.clientX},lt.setPointerCapture(n.pointerId))});lt.addEventListener("pointermove",n=>{if(Ro?.pointer!==n.pointerId)return;let e=n.clientX-Ro.x;e!==0&&(Hh-=e*.014,Ro.x=n.clientX,Bp.textContent=Dn("freeAngle"))});lt.addEventListener("lostpointercapture",()=>{Ro=null});function Rr(n){document.getElementById("cinemaLabel").textContent=n,lt.classList.toggle("cinematic",!!n)}function Xy(n){if(!st||wa||!_1(n)||n.name==="score")return!1;let e=n.events.filter(t=>!Vi(t.id)&&!t.ids?.some(Vi));return window.Animyth.soundscape?.play({name:n.name,events:e}),!0}function Q0(n){return new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src="assets/"+n})}function Ky(n){if(pp.has(n))return pp.get(n);let e=li[n],t=document.createElement("canvas");t.width=528,t.height=792;let i=t.getContext("2d");i.scale(1.5,1.5),i.fillStyle="#171616",i.fillRect(0,0,352,528);let a=new Cn(t);a.colorSpace=$e,a.anisotropy=4,pp.set(n,a);let r=Oh[e.faction].color,s=Q0(e.faction==="ember"?"duel-frame-ombi.webp":"duel-frame-tuffel.webp");return Promise.all([s,Q0(e.art)]).then(([o,l])=>{o?i.drawImage(o,0,0,352,528):(i.fillStyle="#332d28",i.fillRect(5,5,342,518),i.strokeStyle=r,i.lineWidth=2.8,i.strokeRect(10,10,332,508),i.strokeStyle="#171614",i.strokeRect(17,17,318,493)),i.save();let c=[23,78,306,293];if(i.beginPath(),i.moveTo(40,78),i.lineTo(312,78),i.lineTo(329,94),i.lineTo(329,350),i.lineTo(312,367),i.lineTo(40,367),i.lineTo(23,350),i.lineTo(23,96),i.closePath(),i.clip(),l){let{x:f,y:p,zoom:v}=e.portrait,m=c[2]/c[3],g=Math.min(l.width,l.height*m)/v,b=g/m;i.drawImage(l,(l.width-g)*f,(l.height-b)*p,g,b,...c)}let h=i.createLinearGradient(0,76,0,373);h.addColorStop(0,"#1a131145"),h.addColorStop(.21,"#06050400"),h.addColorStop(.82,"#06050400"),h.addColorStop(1,"#0e0a09b8"),i.fillStyle=h,i.fillRect(...c),i.restore();let u=(f,p,v,m,g)=>{i.beginPath(),i.moveTo(f+g,p),i.lineTo(f+v-g,p),i.lineTo(f+v,p+g),i.lineTo(f+v,p+m-g),i.lineTo(f+v-g,p+m),i.lineTo(f+g,p+m),i.lineTo(f,p+m-g),i.lineTo(f,p+g),i.closePath(),i.fillStyle="#241e1b",i.strokeStyle="#a38063",i.lineWidth=1.7,i.fill(),i.stroke()};u(26,21,49,48,8),u(271,412,49,68,8),i.fillStyle="#f3e5d0",i.font="bold 41px Georgia",i.textAlign="center",i.fillText(e.cost,50,59),i.fillText(e.power,296,461),i.textAlign="left",i.font="bold 34px Georgia",i.fillText(e.name.toUpperCase(),85,57,222),i.fillStyle=r,i.font="bold 13px system-ui",i.fillText(Oh[e.faction].name.toUpperCase(),41,410),i.fillStyle="#f3e5d0",i.font="bold 24px Georgia";let d=Uy(n).ability;if(i.fillText((d?.name??Dn("baseCard")).toLocaleUpperCase(document.documentElement.lang),40,441,221),d){i.font="14px Georgia";let f=d.text.split(" "),p="",v=461;for(let m of f)i.measureText(p+" "+m).width>220&&(i.fillText(p,40,v),p="",v+=16),p=p?p+" "+m:m;p&&v<514&&i.fillText(p,40,v)}a.needsUpdate=!0}),a}var Yy=new tn(1.37,2.06),Jy=new fa(1.38,2.08,.12),Zy=new fa(1.405,2.102,.045);function Qy(n,e,t){let i={value:0},a={value:0};return n.onBeforeCompile=r=>{r.uniforms.gateOpening=i,r.uniforms.gateFlow=a,r.uniforms.gateColor={value:new ve(e)},r.uniforms.gatePattern={value:t},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec2 gateUV;`).replace("#include <uv_vertex>",`#include <uv_vertex>
gateUV = uv;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
diffuseColor.rgb += (gateColor*(seam*1.6+edge*.69) + vec3(1.,.79,.52)*seam*.38) * windowMask * gateOpening;`)},n.customProgramCacheKey=()=>"animyth-solid-card-threshold",{opening:i,flow:a}}function $y(n){let e=new He;Ue.add(e);let t=et(e,zy,Zy,0,1.076,.023),i=et(e,J0,Jy,0,1.072,-.02),a=new Ot({map:Ky(n),toneMapped:!1,transparent:!0}),r=mn[n]?Qy(a,kn(n),mn[n].pattern):null,s=et(e,a,Yy,0,1.075,.061,!1);s.receiveShadow=!1;let o=et(e,J0,Gy,0,.033,.02),l=bt(Nn,kn(n),1.82,.14);return l.position.set(0,1.08,.111),l.scale.y=2.34,e.add(l),{group:e,front:s,glowFace:l,rear:i,trim:t,base:o,gate:r}}function e_(n,e){let t=e+"-"+n;if(!fp.has(t)){let i=Rl(n);Ue.add(i.root),fp.set(t,i)}return fp.get(t)}function Gi(n,e,t){let i=Dl(n,e,t);return i.y=Et.heightAt(i.x,i.z)+.018,i}function w1(n,e){let t=Gi(0,n,e);return e===0&&(t.x+=[-.02,.23,-.26][n],t.z-=[.79,.52,.79][n],t.y=Et.heightAt(t.x,t.z)+.018),t.add(Z(0,.064,0))}function t_(n,e){let t=$y(n),i=Vi(n)?e_(n,e):null,a=new Be(new tn(1.66,1.38),By.clone());return a.rotation.x=-Math.PI/2,Ue.add(a),{id:n,side:e,card:t,rig:i,contact:a,wanted:Z(0,0,0),home:Z(0,0,0),current:Z(0,0,0),unit:null,motion:null,hit:null}}function $0(n){n.card.group.removeFromParent(),n.card.front.material.dispose(),n.card.glowFace.material.dispose(),n.contact.removeFromParent(),n.contact.geometry.dispose(),n.contact.material.dispose(),n.rig&&(n.rig.root.visible=!1),n.rig?.threshold&&(n.rig.threshold.constant=1e3)}function Je(n){Ih.push({start:Le,...n})}function ge(n,e,t=1.4,i=.75){let a={hue:{value:new ve(e)},opacity:{value:.67},age:{value:0}},r=new ft({uniforms:a,transparent:!0,depthWrite:!1,blending:Pn,side:Xn,vertexShader:`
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
    `}),s=et(Ue,r,Wy,n.x,Math.max(.055,n.y+.041),n.z,!1);s.receiveShadow=!1,s.rotation.x=-Math.PI/2,Je({duration:i,render(o){s.scale.setScalar(.095+(1-(1-o)**2.4)*t),a.opacity.value=.89*(1-o)**1.2,a.age.value=o},clear(){s.removeFromParent(),r.dispose()}})}function St(n){if(de.matches)return;let e=Hy.clone();e.transparent=!0;let t=Array.from({length:9},(i,a)=>{let r=a*2.39,s=.68+Math.random()*.83,o=et(Ue,e,b1,n.x,.08,n.z,!1);return o.scale.setScalar(.38+Math.random()*.62),{object:o,x:Math.cos(r)*s,z:Math.sin(r)*s,apex:.24+Math.random()*.53}});Je({duration:.76,render(i){for(let{object:a,x:r,z:s,apex:o}of t)a.position.set(n.x+r*i,.075+Math.max(0,4*i*(.86-i)*o),n.z+s*i),a.rotation.set(i*8+r,i*5+s,i*9);e.opacity=Math.min(1,(1-i)*4)},clear(){for(let{object:i}of t)i.removeFromParent();e.dispose()}})}var n_=[0,1].map(()=>{let n=new ni(16777215,0,4.2,1.7);return Ue.add(n),n});function i_(n,e,t){let i=bt(Nn,16777215,.5,.95),a=bt(Nn,t,1.1,.6),r=n.wanted.clone().add(Z(0,1.7,n.side?-1.6:1.6)),s=e.clone().lerp(r,.5).add(Z(0,1.5,0));Ue.add(i,a);let o=0;Je({duration:1.05*Un,render(l){let c=Ae(l),h=e.clone().lerp(s,c),u=s.clone().lerp(r,c);i.position.copy(h.lerp(u,c)),a.position.copy(i.position);let d=Math.sin(Xe(l/.2)*Math.PI/2)*(1-Ae((l-.82)/.18));i.scale.setScalar(.5*d),a.scale.setScalar(1.25*d),i.material.opacity=.95*d,a.material.opacity=.55*d,l-o>.07&&l<.9&&(o=l,Ie(i.position.clone(),t,3,.55,{spread:.12,rise:.1,gravity:.5,size:.07}))},clear(){i.removeFromParent(),a.removeFromParent(),i.material.dispose(),a.material.dispose(),ut(r,t,.8,.3)}})}function Zn(n,e,t,i){let a=bt(Nn,e,t,.83);a.position.copy(n),Ue.add(a);let r=n_.reduce((s,o)=>o.intensity<s.intensity?o:s);r.color.set(e),r.position.copy(n),Je({duration:i,render(s){a.scale.setScalar(t*(.36+.64*s)),a.material.opacity=.74*(1-s)**2,r.intensity=14*(1-s)**2},clear(){a.removeFromParent(),r.intensity=0,a.material.dispose()}})}function Sn(n,e,t,i,a){if(de.matches)return;let r=Array.from({length:t},()=>Z((Math.random()-.5)*i*1.65,.27+Math.random()*i,(Math.random()-.5)*i*1.48)),s=new ht(new Float32Array(t*3),3),o=new Ve().setAttribute("position",s),l=Ss.clone();l.color.set(e);let c=new qn(o,l);c.frustumCulled=!1,Ue.add(c),Je({duration:a,render(h){r.forEach((u,d)=>s.setXYZ(d,n.x+u.x*h,Math.max(.06,n.y+u.y*h-1.6*h*h),n.z+u.z*h)),s.needsUpdate=!0,l.opacity=.94*(1-h)**.8},clear(){c.removeFromParent(),o.dispose(),l.dispose()}})}var Wh=new ki;Wh.moveTo(-.056,0);Wh.quadraticCurveTo(-.03,.04,.066,.015);Wh.quadraticCurveTo(.019,-.044,-.056,0);var a_=new es(Wh,5),r_=new Ot({color:16777215,side:Xn});function un(n,e,t=!1){if(de.matches)return;let i=18,a=new Di(a_,r_,i),r=(t?[16770723,15244097,15318873,16767865]:[10602845,12627274,5733689,12046716]).map(l=>new ve(l)),s=Array.from({length:i},(l,c)=>(a.setColorAt(c,r[c%r.length]),Ct.randFloat(.38,1.1))),o=new yt;a.frustumCulled=!1,Ue.add(a),Je({duration:.83,render(l){for(let c=0;c<i;c++){let h=c*2.39996+l*1.6,u=(1-Math.pow(1-l,2))*s[c]*e;o.position.copy(n).add(Z(Math.cos(h)*u,Math.sin(l*Math.PI)*s[c]*.52-l*.43,Math.sin(h)*u)),o.rotation.set(h+l*4,c+l*8,h-l*3),o.scale.setScalar((.8+s[c]*.53)*(1-Ae((l-.64)/.36))),o.updateMatrix(),a.setMatrixAt(c,o.matrix)}a.instanceMatrix.needsUpdate=!0},clear(){a.removeFromParent(),a.dispose()}})}function Xt(n,e,t,i,a,r,s=0){if(de.matches)return;let o=n.clone().lerp(e,.49).add(Z(s,i,0)),l=new hr(n,o,e),c=new ft({uniforms:{ink:{value:new ve(t)},travel:{value:0}},transparent:!0,depthWrite:!1,blending:Pn,toneMapped:!1,vertexShader:`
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
    `}),h=new Be(new fi(l,24,a,7,!1),c);Ue.add(h),Je({duration:r,render(u){c.uniforms.travel.value=u},clear(){h.removeFromParent(),h.geometry.dispose(),c.dispose()}})}function s_(n,e,t,i){let{motion:a,accent:r,echo:s}=mn[n.id],o=c=>e.clone().addScaledVector(t,c),l=c=>e.clone().addScaledVector(i,c);switch(a){case"hop":Sn(e,r,37,1.13,.61),Xt(o(-.35),l(.77),s,.65,.025,.62);break;case"swim":Xt(o(-.66),l(1.06),r,.16,.054,.77,-.32),Xt(o(.72),l(.84),s,-.2,.039,.86,.27);break;case"unfurl":Xt(o(-.58),o(.59),s,.75,.052,.74,.36),Sn(e,r,18,.64,.9);break;case"roll":Xt(o(-.61),o(.66),r,-.56,.079,.81,.21),ge(n.home,s,1.17,.73);break;case"glide":Xt(o(-.86),l(.88),r,.49,.032,.87),Xt(o(.84),l(.88),s,.49,.032,.86),Sn(e,r,42,1.03,.82);break;case"root":Xt(n.home.clone(),e,s,.32,.034,.79,-.56),Xt(l(.37).setY(n.home.y+.045),e,r,.19,.027,.91,.41),un(e,.72);break;case"veil":Xt(o(-.82),o(.75),s,.28,.039,.82,.39),Xt(l(.53),o(-.57),r,-.34,.027,.71,-.25);break;case"stomp":Xt(o(-.98),o(.91),r,.92,.075,.68),Sn(e,s,48,1.53,.81),St(n.home);break}}function Pr(n,e,t){if(de.matches)return;let i=new hr(n,n.clone().lerp(e,.5).add(Z(0,.6,0)),e),a=new Ve().setFromPoints(i.getPoints(25)),r=new ka({color:t,transparent:!0,opacity:1,depthWrite:!1,blending:Pn}),s=new cr(a,r),o=bt(Nn,t,.45,.91);Ue.add(s,o),Je({duration:.54,render(l){let c=Xe(l*1.7),h=Math.max(1,Math.floor(c*25));a.setDrawRange(Math.max(0,h-7),Math.min(7,h)+1),i.getPoint(c,o.position),r.opacity=Math.min(1,(1-l)*2.1),o.material.opacity=r.opacity},clear(){s.removeFromParent(),o.removeFromParent(),a.dispose(),r.dispose(),o.material.dispose()}})}function Co(n,e,t=.82){if(de.matches)return;let i=new He,a=new wt({color:4543325,emissive:5403276,emissiveIntensity:.12,transparent:!0,depthWrite:!1,roughness:.72});i.position.copy(n).add(Z(0,0,e?.51:-.51)),Ue.add(i);for(let r=-2;r<=2;r++){let s=et(i,a,Vy,r*.34,0,Math.abs(r)*.068,!1);s.rotation.y=r*.22,s.scale.set(1,.62+Math.cos(r*.81)*.3,.85+(r+2)*.057)}Je({duration:t,render(r){i.scale.y=Math.max(.02,Ae(r*3.8)),a.opacity=.91*Math.min(1,(1-r)*2.15)},clear(){i.removeFromParent(),a.dispose()}})}function zt(n,e){if(ja>1&&n!=="fall"){if(It()-Y0<.14)return;Y0=It()}window.Animyth.soundscape?.duelCue?.(n,e)}var Bh=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.translate(64,64);for(let i=0;i<10;i++){let a=i%2===0,r=a?62:36,s=a?5.5:4;e.rotate(Math.PI/5+i%3*.07);let o=e.createLinearGradient(0,0,r,0);o.addColorStop(0,"#fff"),o.addColorStop(.35,"#ffffffb0"),o.addColorStop(1,"#fff0"),e.fillStyle=o,e.beginPath(),e.moveTo(0,-s),e.lineTo(r,0),e.lineTo(0,s),e.closePath(),e.fill()}let t=e.createRadialGradient(0,0,0,0,0,26);return t.addColorStop(0,"#fff"),t.addColorStop(.5,"#ffffffd0"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.beginPath(),e.arc(0,0,26,0,Math.PI*2),e.fill(),new Cn(n)})();function ut(n,e,t,i){let a=bt(Bh,e,t,1),r=bt(Bh,16777215,t*.5,1);a.material.rotation=Math.random()*Math.PI,r.material.rotation=a.material.rotation+.4;for(let s of[a,r])s.position.copy(n),s.renderOrder=6,Ue.add(s);Je({duration:i,render(s){let o=1-(1-s)**4;a.scale.setScalar(t*(.22+.78*o)),r.scale.setScalar(t*.5*(.3+.7*o)*(1-s*.5)),a.material.opacity=(1-s)**1.6,r.material.opacity=(1-s)**3},clear(){for(let s of[a,r])s.removeFromParent(),s.material.dispose()}})}function Ft(n,e,t,i,a,r=.35){if(de.matches)return;t=Yt(t);let s=Array.from({length:t},()=>{let u=Math.random()*Math.PI*2,d=(Math.random()-.5+r)*1.3;return Z(Math.cos(u)*Math.cos(d),Math.sin(d),Math.sin(u)*Math.cos(d)).multiplyScalar(i*(.55+Math.random()*.6))}),o=new ht(new Float32Array(t*6),3),l=new Ve().setAttribute("position",o),c=new ka({color:e,transparent:!0,depthWrite:!1,blending:Pn,toneMapped:!1}),h=new Jr(l,c);h.frustumCulled=!1,Ue.add(h),Je({duration:a,render(u){let d=1-(1-u)**3,f=1-(1-Math.max(0,u-.22))**3;s.forEach((p,v)=>{o.setXYZ(v*2,n.x+p.x*f,n.y+p.y*f,n.z+p.z*f),o.setXYZ(v*2+1,n.x+p.x*d,n.y+p.y*d,n.z+p.z*d)}),o.needsUpdate=!0,c.opacity=(1-u)**1.3},clear(){h.removeFromParent(),l.dispose(),c.dispose()}})}function Ie(n,e,t,i,{spread:a=.6,rise:r=1,gravity:s=3,size:o=.1}={}){if(de.matches)return;t=Yt(t);let l=Array.from({length:t},()=>Z((Math.random()-.5)*a*2,r*(.4+Math.random()*.6),(Math.random()-.5)*a*2)),c=l.map(()=>Math.random()*6.28),h=new ht(new Float32Array(t*3),3),u=new Ve().setAttribute("position",h),d=Ss.clone();d.color.set(e),d.size=o;let f=new qn(u,d);f.frustumCulled=!1,Ue.add(f),Je({duration:i,render(p){let v=p*i;l.forEach((m,g)=>h.setXYZ(g,n.x+m.x*v+Math.sin(c[g]+v*5)*.03,Math.max(.06,n.y+m.y*v-.5*s*v*v),n.z+m.z*v+Math.cos(c[g]+v*4)*.03)),h.needsUpdate=!0,d.opacity=Math.min(1,p*12)*(1-p)**1.1},clear(){f.removeFromParent(),u.dispose(),d.dispose()}})}function jt(n,e,t,i,a=.7){if(de.matches||Ma)return;let r=Array.from({length:t},(s,o)=>{let l=bt(Nn,e,.5,0),c=o/t*Math.PI*2+Math.random();return Ue.add(l),{sprite:l,drift:Z(Math.cos(c)*a,.35+Math.random()*.5,Math.sin(c)*a),size:.45+Math.random()*.4}});Je({duration:i,render(s){let o=1-(1-s)**2;for(let{sprite:l,drift:c,size:h}of r)l.position.copy(n).addScaledVector(c,o),l.scale.setScalar(h*(.5+o)),l.material.opacity=.5*Math.sin(Math.min(1,s*5)*Math.PI/2)*(1-s)},clear(){for(let{sprite:s}of r)s.removeFromParent(),s.material.dispose()}})}function on(n,e,t){if(de.matches)return;let i=bt(Nn,e,1,0),a=bt(Nn,16777215,1,0);for(let r of[i,a])Ue.add(r);Je({duration:t,render(r){let s=1-(1-Math.min(1,r*3.2))**3,o=(1-r)**1.4;i.scale.set(1.1-.5*r,5.6*s,1),a.scale.set(.34-.2*r,5.2*s,1),i.position.copy(n).add(Z(0,2.5*s,0)),a.position.copy(i.position),i.material.opacity=.62*o,a.material.opacity=.8*o},clear(){for(let r of[i,a])r.removeFromParent(),r.material.dispose()}})}var e1=new tn(1,1);function Yn(n,e,t){let i=new Be(e1,new Ot({map:g1,transparent:!0,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-2})),a=new Be(e1,new Ot({map:Nn,color:e,transparent:!0,depthWrite:!1,opacity:0,blending:Pn,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3}));for(let r of[i,a])r.rotation.x=-Math.PI/2,r.rotation.z=Math.random()*6.28,r.position.set(n.x,Et.heightAt(n.x,n.z)+.03,n.z),Ue.add(r);i.scale.setScalar(t*1.5),a.scale.setScalar(t*1.1),Je({duration:7,render(r){i.material.opacity=.62*Math.min(1,r*40)*(1-Ae((r-.6)/.4)),a.material.opacity=.5*(1-Xe(r/.3))**2},clear(){for(let r of[i,a])r.removeFromParent(),r.material.dispose()}})}var zh=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.translate(128,128),e.shadowColor="#fff",e.shadowBlur=16,e.fillStyle="#fff",e.beginPath(),e.arc(0,44,104,Math.PI*1.16,Math.PI*1.84),e.arc(0,70,118,Math.PI*1.79,Math.PI*1.21,!0),e.closePath(),e.fill();let t=new Cn(n);return t.colorSpace=$e,t})(),Up=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.shadowColor="#fff",e.shadowBlur=14,e.strokeStyle="#fff",e.lineWidth=9,e.beginPath(),e.arc(128,128,96,0,Math.PI*2),e.stroke();let t=new Cn(n);return t.colorSpace=$e,t})();function qt(n,e,t,i,a=.26,r=.8){if(de.matches)return;let s=bt(zh,e,t,1),o=bt(zh,16777215,t*.84,1);for(let l of[s,o])l.position.copy(n),l.renderOrder=7,Ue.add(l);Je({duration:a,render(l){let c=1-(1-l)**3;s.scale.setScalar(t*(.55+.62*c)),o.scale.setScalar(t*.84*(.55+.55*c)),s.material.rotation=o.material.rotation=i+r*(c-.5),s.material.opacity=(1-l)**1.5,o.material.opacity=(1-l)**3},clear(){for(let l of[s,o])l.removeFromParent(),l.material.dispose()}})}function Ge(n,e,t,i=.34){if(de.matches)return;let a=bt(Up,e,t,1),r=bt(Up,16777215,t,1);for(let s of[a,r])s.position.copy(n),s.renderOrder=7,Ue.add(s);Je({duration:i,render(s){let o=1-(1-s)**3;a.scale.setScalar(t*(.2+.8*o)),r.scale.setScalar(t*(.14+.7*o)),a.material.opacity=(1-s)**1.4,r.material.opacity=.8*(1-s)**3},clear(){for(let s of[a,r])s.removeFromParent(),s.material.dispose()}})}function Ln(n,e,t,i=.9){if(de.matches)return;let a=Yt(22),r=Array.from({length:a},(u,d)=>{let f=d*2.4,p=(Math.random()-.3)*i;return Z(Math.cos(f)*i,p,Math.sin(f)*i)}),s=new ht(new Float32Array(a*3),3),o=new Ve().setAttribute("position",s),l=Ss.clone();l.color.set(e),l.size=.085;let c=new qn(o,l);c.frustumCulled=!1;let h=bt(Nn,e,.3,0);Ue.add(c,h),Je({duration:t,render(u){r.forEach((d,f)=>{let p=1-((u*1.6+f/a)%1)**.7;s.setXYZ(f,n.x+d.x*p,n.y+d.y*p,n.z+d.z*p)}),s.needsUpdate=!0,l.opacity=Math.min(1,u*6)*(1-u**4),h.position.copy(n),h.scale.setScalar(.25+.75*u),h.material.opacity=.85*u*(1-u**6)},clear(){c.removeFromParent(),h.removeFromParent(),o.dispose(),l.dispose(),h.material.dispose()}})}var o_=new wt({color:9279654,roughness:.86,metalness:.12,flatShading:!0});function zi(n,e,t,i,{arc:a=.5,bend:r=0,wobble:s=0,size:o=.5,delay:l=0,rock:c=!1,tail:h=18}={}){if(de.matches)return;let u=bt(Nn,t,o,0),d=bt(Bh,16777215,o*.75,0),f=Z(e.z-n.z,0,-(e.x-n.x)).normalize(),p=new ht(new Float32Array(h*3),3),v=new Ve().setAttribute("position",p),m=Ss.clone();m.color.set(t),m.size=o*.36,m.opacity=0;let g=new qn(v,m);g.frustumCulled=!1;let b=c?new Be(b1,o_):null;b&&(b.scale.setScalar(o*3.2),b.castShadow=!1),u.renderOrder=d.renderOrder=7,Ue.add(u,d,g),b&&Ue.add(b);let x=Le+l,y=Z(),M=!1;Je({start:x,duration:i,render(_){if(Le<x)return;let S=_*_*(1.6-.6*_),C=Math.sin(S*Math.PI);if(y.copy(n).lerp(e,S),y.y+=C*a,y.addScaledVector(f,C*r+Math.sin(S*Math.PI*3)*s*(1-S)),!M){M=!0;for(let P=0;P<h;P++)p.setXYZ(P,y.x,y.y,y.z)}p.array.copyWithin(3,0,(h-1)*3),p.setXYZ(0,y.x,y.y,y.z),p.needsUpdate=!0,u.position.copy(y),d.position.copy(y),d.material.rotation+=.35,u.scale.setScalar(o*(1+.25*C)),d.scale.setScalar(o*.75*(.8+.4*C)),u.material.opacity=.95,d.material.opacity=c?.35:.9,m.opacity=.85,b&&(b.position.copy(y),b.rotation.set(_*9,_*7,_*5))},clear(){for(let _ of[u,d,g,b])_?.removeFromParent();v.dispose(),m.dispose(),u.material.dispose(),d.material.dispose()}})}function kp(n,e,t,i,a){if(de.matches)return;let r=Yt(70),s=Array.from({length:r},()=>({phase:Math.random(),side:(Math.random()-.5)*2,lift:(Math.random()-.5)*2})),o=Z(e.z-n.z,0,-(e.x-n.x)).normalize(),l=new ht(new Float32Array(r*3),3),c=new Ve().setAttribute("position",l),h=Ss.clone();h.color.set(t),h.size=.22;let u=new qn(c,h);u.frustumCulled=!1,Ue.add(u),Xt(n,e,i,.12,.12,a+.25,.12),Xt(n,e,t,.05,.08,a+.2,-.14),Xt(n,e,16777215,.08,.035,a+.15),ut(n,t,1.1,a+.2),Je({duration:a+.25,render(d){let f=Math.min(1,d*(a+.25)/a);s.forEach((p,v)=>{let m=(d*2.4+p.phase)%1*f,g=.06+.34*m;l.setXYZ(v,n.x+(e.x-n.x)*m+o.x*p.side*g,n.y+(e.y-n.y)*m+p.lift*g*.7,n.z+(e.z-n.z)*m+o.z*p.side*g)}),l.needsUpdate=!0,h.opacity=Math.min(1,d*8)*(1-Ae((d-.8)/.2))},clear(){u.removeFromParent(),c.dispose(),h.dispose()}})}var S1=new ur(.15,1,5);S1.translate(0,.5,0);var t1={grove:[5061154,3103260],bastion:[8359065,1845814],ember:[3809304,12072972],tide:[10476786,2060179],lumen:[15983536,11041300],veil:[3811932,4860576]};function xs(n,e,t=1.15){if(de.matches)return;let[i,a]=t1[e]??t1.bastion,r=new wt({color:i,emissive:a,emissiveIntensity:.9,roughness:.7,flatShading:!0}),s=Et.heightAt(n.x,n.z),o=Array.from({length:6},(l,c)=>{let h=c*1.05+Math.random()*.5,u=c?.22+Math.random()*.36:0,d=new Be(S1,r);return d.position.set(n.x+Math.cos(h)*u,s-.02,n.z+Math.sin(h)*u),d.rotation.set(Math.sin(h)*u*.9,h,-Math.cos(h)*u*.9),d.castShadow=!1,Ue.add(d),{object:d,tall:c?.55+Math.random()*.5:1.25,wait:c*.035}});Je({duration:t,render(l){let c=l*t;for(let{object:h,tall:u,wait:d}of o){let f=Xe((c-d)/.11),p=1+.22*Math.sin(f*Math.PI),v=Ae((l-.62)/.38);h.scale.set(1+.3*(1-f),Math.max(.001,u*f*p*(1-v)),1+.3*(1-f))}},clear(){for(let{object:l}of o)l.removeFromParent();r.dispose()}})}function Np(n,e,t,i,a){if(de.matches)return;let r=5,s=0;Je({duration:i,render(o){for(;s<r&&o>=s/r;){let l=n.clone().lerp(e,(s+.5)/r);l.y=Et.heightAt(l.x,l.z)+.04,ge(l,t,.5+.08*s,.4),a==="grove"?un(l.clone().add(Z(0,.2,0)),.35):s%2===0&&St(l),s+=1}},clear(){}})}var ye=(n,e)=>n.clone().add(Z(0,e,0)),vs=(n,e,t)=>n.clone().add(Z(Math.cos(t)*e,0,Math.sin(t)*e)),Pt=(n,e,t)=>n.clone().addScaledVector(e,t);function ke(n,e){Je({duration:Math.max(.001,n),render(){},clear:e})}var vp={};function ws(n){if(vp[n])return vp[n];let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.translate(128,128),t.strokeStyle=t.fillStyle="#fff",t.shadowColor="#fff",t.shadowBlur=9,t.lineCap=t.lineJoin="round";let i=(o,l)=>{t.lineWidth=l,t.beginPath(),t.arc(0,0,o,0,Math.PI*2),t.stroke()},a=(o,l,c,h,u=0)=>{t.lineWidth=h;for(let d=0;d<o;d++){let f=u+d/o*Math.PI*2;t.beginPath(),t.moveTo(Math.cos(f)*l,Math.sin(f)*l),t.lineTo(Math.cos(f)*c,Math.sin(f)*c),t.stroke()}},r=(o,l,c=0)=>{t.beginPath();for(let h=0;h<o;h++){let u=c+h/o*Math.PI*2;t[h?"lineTo":"moveTo"](Math.cos(u)*l,Math.sin(u)*l)}t.closePath()};switch(n){case"gear":t.lineCap="butt",i(72,16),a(12,78,108,21),a(4,24,66,10,.4),i(22,9);break;case"rune":i(112,5),i(88,3),a(24,92,108,3),t.lineWidth=4,r(3,84,-Math.PI/2),t.stroke(),r(3,84,Math.PI/2),t.stroke(),i(34,4);for(let o=0;o<6;o++)t.save(),t.rotate(o/6*Math.PI*2+.52),t.translate(0,-62),t.lineWidth=3.5,t.beginPath(),t.moveTo(-7,8),t.lineTo(0,-9),t.lineTo(7,8),t.moveTo(-4,1),t.lineTo(o%2?9:4,1),t.stroke(),t.restore();break;case"clock":i(110,7),i(96,2.5),a(12,78,92,7),a(60,86,92,2),t.lineWidth=8,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-70),t.stroke(),t.lineWidth=10,t.beginPath(),t.moveTo(0,0),t.lineTo(42,14),t.stroke(),t.beginPath(),t.arc(0,0,10,0,Math.PI*2),t.fill();break;case"keyhole":i(108,8),a(8,84,98,6,.39),t.beginPath(),t.arc(0,-24,30,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(-15,-6),t.lineTo(-29,62),t.lineTo(29,62),t.lineTo(15,-6),t.closePath(),t.fill();break;case"snow":a(6,0,108,7),i(18,5);for(let o=0;o<6;o++){t.save(),t.rotate(o/6*Math.PI*2),t.lineWidth=5;for(let[l,c]of[[48,24],[78,18]])t.beginPath(),t.moveTo(l+c*.7,-c),t.lineTo(l,0),t.lineTo(l+c*.7,c),t.stroke();t.restore()}break;case"sun":t.beginPath(),t.arc(0,0,44,0,Math.PI*2),t.fill(),i(60,5);for(let o=0;o<16;o++)t.save(),t.rotate(o/16*Math.PI*2),t.beginPath(),t.moveTo(70,-9),t.lineTo(o%2?98:122,0),t.lineTo(70,9),t.closePath(),t.fill(),t.restore();break;case"moon":t.beginPath(),t.arc(0,0,96,0,Math.PI*2),t.fill(),t.globalCompositeOperation="destination-out",t.shadowBlur=0,t.beginPath(),t.arc(40,-14,82,0,Math.PI*2),t.fill(),t.globalCompositeOperation="source-over",t.shadowBlur=9;for(let[o,l,c]of[[58,-52,9],[88,20,6],[40,56,7]]){t.beginPath();for(let h=0;h<8;h++){let u=h/8*Math.PI*2,d=h%2?c*.35:c;t[h?"lineTo":"moveTo"](o+Math.cos(u)*d,l+Math.sin(u)*d)}t.closePath(),t.fill()}break;case"eye":t.lineWidth=8,t.beginPath(),t.moveTo(-116,0),t.quadraticCurveTo(0,-98,116,0),t.quadraticCurveTo(0,98,-116,0),t.closePath(),t.stroke(),t.lineWidth=9,t.beginPath(),t.arc(0,0,40,0,Math.PI*2),t.stroke(),t.beginPath(),t.ellipse(0,0,10,33,0,0,Math.PI*2),t.fill(),a(7,64,84,4,Math.PI+.3);break;case"rose":for(let[o,l,c,h,u]of[[8,70,24,42,0],[6,40,20,30,.4],[5,16,13,19,.9]])for(let d=0;d<o;d++)t.save(),t.rotate(u+d/o*Math.PI*2),t.lineWidth=5,t.beginPath(),t.ellipse(l,0,h,c,0,0,Math.PI*2),t.stroke(),t.globalAlpha=.1,t.fill(),t.restore();break;case"stars":{let o=[[-86,-36],[-44,-74],[2,-30],[52,-64],[90,-8],[42,34],[-8,66],[-62,30]];t.lineWidth=2.5,t.globalAlpha=.8,t.beginPath(),o.forEach(([l,c],h)=>t[h?"lineTo":"moveTo"](l,c)),t.lineTo(o[2][0],o[2][1]),t.stroke(),t.globalAlpha=1;for(let[l,[c,h]]of o.entries()){let u=l%3?11:17;t.beginPath();for(let d=0;d<8;d++){let f=d/8*Math.PI*2,p=d%2?u*.3:u;t[d?"lineTo":"moveTo"](c+Math.cos(f)*p,h+Math.sin(f)*p)}t.closePath(),t.fill()}t.setLineDash([3,11]),i(116,3);break}case"hex":t.lineWidth=9,r(6,112,Math.PI/6),t.stroke(),t.lineWidth=4,r(6,34,Math.PI/6),t.stroke();for(let o=0;o<6;o++){let l=o/6*Math.PI*2;t.save(),t.translate(Math.cos(l)*60,Math.sin(l)*60),r(6,34,Math.PI/6),t.stroke(),t.restore()}break;case"disc":t.shadowBlur=5,t.beginPath(),t.arc(0,0,100,0,Math.PI*2),t.fill();break;case"pane":t.lineWidth=7,t.beginPath(),t.ellipse(0,0,74,112,0,0,Math.PI*2),t.stroke(),t.globalAlpha=.16,t.fill(),t.globalAlpha=.7,t.lineWidth=5;for(let[o,l,c]of[[-30,-46,34],[-6,-30,54],[22,-4,30]])t.beginPath(),t.moveTo(o-c*.5,l+c*.5),t.lineTo(o+c*.5,l-c*.5),t.stroke();break;case"fangs":t.lineWidth=4,t.globalAlpha=.7,t.beginPath(),t.arc(0,150,172,Math.PI*1.31,Math.PI*1.69),t.stroke(),t.globalAlpha=1;for(let o=0;o<6;o++){let l=Math.PI*(1.335+o*.066),c=o===1||o===4?96:52,h=(o===1||o===4?.02:.015)*Math.PI,u=(o-2.5)*5,d=Math.cos(l-h)*172,f=150+Math.sin(l-h)*172,p=Math.cos(l+h)*172,v=150+Math.sin(l+h)*172,m=Math.cos(l)*(172-c)-u,g=150+Math.sin(l)*(172-c);t.beginPath(),t.moveTo(d,f),t.quadraticCurveTo(d-u*.2,(f+g)*.5,m,g),t.quadraticCurveTo(p-u*.6,(v+g)*.5,p,v),t.closePath(),t.fill()}break;case"wave":{let o=h=>-34-26*Math.sin(h*.049)-15*Math.sin(h*.113+1.1),l=t.createLinearGradient(0,-80,0,128);l.addColorStop(0,"#ffffffe0"),l.addColorStop(.28,"#ffffff78"),l.addColorStop(.8,"#ffffff2a"),l.addColorStop(1,"#ffffff00"),t.shadowBlur=0,t.fillStyle=l,t.beginPath(),t.moveTo(-128,128);for(let h=-128;h<=128;h+=4)t.lineTo(h,o(h)*(1-(h/128)**6)+70*(h/128)**6);t.lineTo(128,128),t.closePath(),t.fill(),t.shadowBlur=12,t.lineWidth=8,t.beginPath();for(let h=-120;h<=120;h+=4)t[h===-120?"moveTo":"lineTo"](h,o(h)*(1-(h/128)**6)+70*(h/128)**6);t.stroke(),t.globalAlpha=.35,t.lineWidth=3;for(let h=-100;h<=100;h+=25)t.beginPath(),t.moveTo(h,o(h)+16),t.quadraticCurveTo(h+9,40,h-4,104),t.stroke();let c=t.createLinearGradient(-128,0,128,0);c.addColorStop(0,"#fff0"),c.addColorStop(.2,"#fff"),c.addColorStop(.8,"#fff"),c.addColorStop(1,"#fff0"),t.globalAlpha=1,t.shadowBlur=0,t.globalCompositeOperation="destination-in",t.fillStyle=c,t.fillRect(-128,-128,256,256);break}}let s=new Cn(e);return s.colorSpace=$e,vp[n]=s}var l_=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,64,0);t.addColorStop(0,"#fff0"),t.addColorStop(.32,"#ffffff70"),t.addColorStop(.5,"#fff"),t.addColorStop(.68,"#ffffff70"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=e.createLinearGradient(0,0,0,64);i.addColorStop(0,"#fff0"),i.addColorStop(.12,"#fff"),i.addColorStop(.88,"#fff"),i.addColorStop(1,"#fff0"),e.globalCompositeOperation="destination-in",e.fillStyle=i,e.fillRect(0,0,64,64);let a=new Cn(n);return a.colorSpace=$e,a})(),c_=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.strokeStyle="#fff",e.lineWidth=3,e.shadowColor="#fff",e.shadowBlur=4;for(let i=-4;i<=8;i++)e.beginPath(),e.moveTo(i*32,0),e.lineTo(i*32+64,128),e.stroke(),e.beginPath(),e.moveTo(i*32,0),e.lineTo(i*32-64,128),e.stroke();for(let i of[0,64,128])e.beginPath(),e.moveTo(0,i),e.lineTo(128,i),e.stroke();let t=new Cn(n);return t.wrapS=t.wrapT=yi,t.repeat.set(9,3),t.colorSpace=$e,t})(),Gl=(n,e)=>new Ot({map:n,color:e,transparent:!0,depthWrite:!1,opacity:0,blending:Pn,toneMapped:!1,side:Xn}),h_=new tn(1,1);function rt(n,e,t,i,a,{flat:r=!0,spin:s=1,grow:o=.3,rise:l=0,dark:c=!1,on:h=null}={}){if(de.matches)return;let u;r?(u=new Be(h_,Gl(ws(n),t)),u.material.polygonOffset=!0,u.material.polygonOffsetFactor=-4,u.rotation.x=-Math.PI/2,u.position.set(e.x,Et.heightAt(e.x,e.z)+.05,e.z)):(u=bt(ws(n),t,i,0),c&&(u.material.blending=of),u.position.copy(e),u.renderOrder=c?8:6);let d=u.material,f=r&&s?Math.random()*6.28:0,p=h?.current.clone();Ue.add(u),Je({duration:a,render(v){let m=1-(1-Xe(v/o))**3,g=1-Ae((v-.72)/.28),b=i*(.2+.8*m);u.scale.set(b,b,1),r?u.rotation.z=f+s*v*a:(d.rotation=s*v*a,u.position.copy(e),h&&u.position.add(h.current).sub(p),u.position.y+=l*v),d.opacity=(c?1:.92)*Math.min(1,m*1.4)*g},clear(){u.removeFromParent(),d.dispose()}})}function Gn(n,e,t,i,a,{map:r=Nn,size:s=.3,close:o=1,turns:l=1,tilt:c=0,rise:h=0,face:u=!1,upright:d=!1,on:f=null}={}){if(de.matches)return;t=Yt(t);let p=Array.from({length:t},()=>{let b=bt(r,e,s,0);return b.renderOrder=6,Ue.add(b),b}),v=Math.random()*6.28,m=f?.current.clone(),g=n.clone();Je({duration:a,render(b){let x=i*(1+(o-1)*b*b),y=Math.min(1,b*8)*(1-b**3);f&&g.copy(n).add(f.current).sub(m),p.forEach((M,_)=>{let S=v+_/t*Math.PI*2+l*Math.PI*2*b,C=Math.cos(S)*x,P=Math.sin(S)*x;d?M.position.set(g.x+C,g.y+P,g.z):M.position.set(g.x+C,g.y+h*b+P*c,g.z+P),u&&(M.material.rotation=d?S+Math.PI/2:-S),M.material.opacity=y})},clear(){for(let b of p)b.removeFromParent(),b.material.dispose()}})}function Uo(n,e,t,i=!1){let a=[],r=[],s=[],o=Z(),l=Z(),c=Z(0,1,0),h=Z(),u=Math.max(...n.map(f=>f.length-1));for(let f=0;f<u;f++)for(let p of n){if(f>=p.length-1)continue;let v=p[f],m=p[f+1];l.subVectors(m,v),o.crossVectors(l,t?c:h.subVectors(Gt.position,v)).normalize().multiplyScalar(e*.5*(t?1-.55*f/u:1));let g=a.length/3;a.push(v.x-o.x,v.y-o.y,v.z-o.z,v.x+o.x,v.y+o.y,v.z+o.z,m.x-o.x,m.y-o.y,m.z-o.z,m.x+o.x,m.y+o.y,m.z+o.z),r.push(0,i?0:.5,1,i?0:.5,0,i?1:.5,1,i?1:.5),s.push(g,g+1,g+2,g+1,g+3,g+2)}let d=new Ve;return d.setAttribute("position",new De(a,3)),d.setAttribute("uv",new De(r,2)),d.setIndex(s),d}function ko(n,e){let t=new Be(n,Gl(l_,e));return t.frustumCulled=!1,t.renderOrder=6,Ue.add(t),t}function Sr(n,e,t,i,a){if(de.matches)return;let r=ko(Uo([[n,e]],i,!1,!0),t),s=ko(Uo([[n,e]],i*.38,!1,!0),16777215);Je({duration:a,render(o){let l=Math.min(1,o*9)*(1-o)**1.2*(.86+.14*Math.sin(o*70));r.material.opacity=l,s.material.opacity=Math.min(1,o*9)*(1-o)**2},clear(){for(let o of[r,s])o.removeFromParent(),o.geometry.dispose(),o.material.dispose()}})}function Eh(n,e,t,i=.28,a=2,r=!1,s=null){if(de.matches)return;let o=n.distanceTo(e),l=Ma?6:9,c=o*.075,h=Array.from({length:l+1},(m,g)=>{let b=n.clone().lerp(e,g/l);return g&&g<l&&b.add(Z((Math.random()-.5)*c*2,(Math.random()-.5)*c,(Math.random()-.5)*c)),b}),u=[h];for(let m=0;m<(Ma?Math.min(1,a):a);m++){let g=h[2+Math.floor(Math.random()*(l-3))],b=Z(Math.random()-.5,Math.random()*.5-.1,(Math.random()-.5)*.4).normalize();u.push(Array.from({length:4},(x,y)=>g.clone().addScaledVector(b,y*o*.11).add(y?Z((Math.random()-.5)*c,(Math.random()-.5)*c,0):Z())))}let d=ko(Uo(u,.2,!1),t),f=ko(Uo(u,.07,!1),16777215),p=d.geometry.index.count,v=s?.current.clone();Je({duration:i,render(m){if(s)for(let b of[d,f])b.position.copy(s.current).sub(v);let g=r?Math.min(1,m*5)*(1-m**4):(1-m)*(.55+.45*Math.sin(m*61));if(r)for(let b of[d,f])b.geometry.setDrawRange(0,Math.ceil(Xe(m*3.2)*p/6)*6);d.material.opacity=g,f.material.opacity=g},clear(){for(let m of[d,f])m.removeFromParent(),m.geometry.dispose(),m.material.dispose()}})}function _n(n,e,t,i,a=1.8){if(de.matches)return;t=Yt(t);let r=Math.random()*6.28,s=Array.from({length:t},(h,u)=>{let d=r+u/t*6.28+(Math.random()-.5)*.5,f=n.x,p=n.z;return Array.from({length:6},()=>{let v=Z(f,Et.heightAt(f,p)+.05,p),m=i/5*(.7+Math.random()*.6);return d+=(Math.random()-.5)*.95,f+=Math.cos(d)*m,p+=Math.sin(d)*m,v})}),o=ko(Uo(s,.3,!0),e),l=ko(Uo(s,.07,!0),new ve(e).lerp(Kp,.55));for(let h of[o,l])h.renderOrder=2,h.material.polygonOffset=!0,h.material.polygonOffsetFactor=-4;let c=o.geometry.index.count;Je({duration:a,render(h){let u=Math.ceil(Xe(h*a/.2)*c/6)*6,d=1-Ae((h-.2)/.8);o.geometry.setDrawRange(0,u),l.geometry.setDrawRange(0,u),o.material.opacity=d*(.86+.14*Math.sin(h*45)),l.material.opacity=d**2.5},clear(){for(let h of[o,l])h.removeFromParent(),h.geometry.dispose(),h.material.dispose()}})}function Ti(n,e,t,i,{radius:a=1,height:r=3,speed:s=1,length:o=.32}={}){if(de.matches)return;t=Yt(t);let l=Array.from({length:t},()=>{let x=Math.random()*6.28,y=Math.sqrt(Math.random())*a;return{x:n.x+Math.cos(x)*y,z:n.z+Math.sin(x)*y,phase:Math.random(),pace:.8+Math.random()*.5}}),c=new ht(new Float32Array(t*6),3),h=new ht(new Float32Array(t*3),3),u=new Ve().setAttribute("position",c),d=new Ve().setAttribute("position",h),f=new ka({color:e,transparent:!0,depthWrite:!1,blending:Pn,toneMapped:!1}),p=Ss.clone();p.color.set(e),p.size=.1;let v=new Jr(u,f),m=new qn(d,p);v.frustumCulled=m.frustumCulled=!1,Ue.add(v,m);let g=Math.max(1,i*1.5*s),b=n.y+.06;Je({duration:i,render(x){l.forEach((y,M)=>{let _=b+r*(1-(x*g*y.pace+y.phase)%1);c.setXYZ(M*2,y.x,_+o*s,y.z),c.setXYZ(M*2+1,y.x,_,y.z),h.setXYZ(M,y.x,_,y.z)}),c.needsUpdate=h.needsUpdate=!0,f.opacity=p.opacity=Math.min(1,x*6)*(1-x**3)},clear(){v.removeFromParent(),m.removeFromParent(),u.dispose(),d.dispose(),f.dispose(),p.dispose()}})}function mi(n,e,t,i,{radius:a=.8,height:r=1.6,turns:s=2,inward:o=!1,size:l=.1,flare:c=1.5}={}){if(de.matches)return;t=Yt(t);let h=Array.from({length:t},()=>({turn:Math.random()*6.28,level:Math.random(),far:.5+Math.random()*.5})),u=new ht(new Float32Array(t*3),3),d=new Ve().setAttribute("position",u),f=Ss.clone();f.color.set(e),f.size=l;let p=new qn(d,f);p.frustumCulled=!1,Ue.add(p),Je({duration:i,render(v){h.forEach((m,g)=>{let b=o?m.level:(m.level+v*1.3)%1,x=o?a*m.far*(1-v)**1.4+.04:a*m.far*(.3+(c-.3)*b),y=m.turn+s*6.28*(o?v*(1+v):v+b*.5);u.setXYZ(g,n.x+Math.cos(y)*x,n.y+r*b*(o?1-v*.7:1),n.z+Math.sin(y)*x)}),u.needsUpdate=!0,f.opacity=Math.min(1,v*8)*(o?1-v**6:1-v**3)},clear(){p.removeFromParent(),d.dispose(),f.dispose()}})}var u_=new Ve().setAttribute("position",new De([0,.17,0,-.05,-.08,0,.065,-.06,0],3));function Rh(n,e,t,i,a=1.6){if(de.matches)return;t=Yt(t);let r=new Ot({color:e,side:Xn,transparent:!0,depthWrite:!1,blending:Pn,toneMapped:!1}),s=new Di(u_,r,t);s.frustumCulled=!1,Ue.add(s);let o=Array.from({length:t},()=>({fly:Z((Math.random()-.5)*2,.2+Math.random()*1.3,(Math.random()-.5)*2).multiplyScalar(a*(.5+Math.random()*.6)),axis:Z(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),spin:6+Math.random()*10,size:.8+Math.random()*1.3})),l=new Pe,c=new kt,h=Z(),u=Z();Je({duration:i,render(d){let f=d*i;o.forEach((p,v)=>{u.copy(n).addScaledVector(p.fly,f),u.y=Math.max(.07,u.y-2.6*f*f),c.setFromAxisAngle(p.axis,p.spin*f),h.setScalar(p.size*(1-d*.5)),s.setMatrixAt(v,l.compose(u,c,h))}),s.instanceMatrix.needsUpdate=!0,r.opacity=(1-d)**.8},clear(){s.removeFromParent(),r.dispose(),s.dispose()}})}var Gh=new tn(1,1,14,4);Gh.translate(0,.5,0);for(let n=0,e=Gh.attributes.position;n<e.count;n++)e.setZ(n,-1.15*e.getX(n)**2+.26*e.getY(n)**2);function xp(n,e,t,i,a=1.8){if(de.matches)return;let r=new Be(Gh,Gl(ws("wave"),t)),s=new Be(Gh,Gl(ws("wave"),16777215)),o=Math.atan2(e.x-n.x,e.z-n.z),l=i+.28;for(let c of[r,s])c.rotation.y=o,c.renderOrder=5,Ue.add(c);Je({duration:l,render(c){let h=c*l,u=Xe(h/i),d=Ae(h/(i*.45)),f=Ae((h-i)/.28),p=n.x+(e.x-n.x)*u,v=n.z+(e.z-n.z)*u,m=Et.heightAt(p,v),g=a*.78*d*(1-f)*(1+.06*Math.sin(h*14));r.position.set(p,m,v),s.position.set(p,m+.02,v),r.scale.set(a*1.5*(1+.3*f),Math.max(.001,g),1),s.scale.set(a*1.38*(1+.3*f),Math.max(.001,g*.86),1),r.material.opacity=.9*d*(1-f),s.material.opacity=.42*d*(1-f)},clear(){for(let c of[r,s])c.removeFromParent(),c.material.dispose()}})}function n1(n,e,t=1.6,i=1){if(de.matches)return;let a=new wt({color:3811864,emissive:e,emissiveIntensity:.32,roughness:.85,flatShading:!0}),r=new He,s=Ma?4:7,o=Math.random()*6.28;r.position.set(n.x,Et.heightAt(n.x,n.z)-.02,n.z);let l=Array.from({length:s},(c,h)=>{let u=o+h/s*6.28,d=u+.9,f=.62*i,p=(1.35+Math.random()*.25)*i,v=new ta([Z(Math.cos(u)*f,0,Math.sin(u)*f),Z(Math.cos(u+.25)*f*1.22,p*.38,Math.sin(u+.25)*f*1.22),Z(Math.cos(d)*f*.82,p*.78,Math.sin(d)*f*.82),Z(Math.cos(d+.5)*f*.16,p,Math.sin(d+.5)*f*.16)]),m=new fi(v,12,(.085+Math.random()*.03)*i,5,!1);for(let b=0,x=m.attributes.position,y=Z();b<=12;b++){v.getPointAt(b/12,y);let M=1-.82*b/12;for(let _=0;_<=5;_++){let S=b*6+_;x.setXYZ(S,y.x+(x.getX(S)-y.x)*M,y.y+(x.getY(S)-y.y)*M,y.z+(x.getZ(S)-y.z)*M)}}let g=new Be(m,a);return g.castShadow=!1,r.add(g),{geometry:m,wait:h*.03}});Ue.add(r),Je({duration:t,render(c){let h=c*t;for(let{geometry:u,wait:d}of l)u.setDrawRange(0,Math.ceil(Xe((h-d)/.2)**.7*12)*30);r.scale.y=Math.max(.001,1-Ae((c-.72)/.28))},clear(){r.removeFromParent(),a.dispose();for(let{geometry:c}of l)c.dispose()}})}function d_(n,e,t,i){if(de.matches)return;let a=bt(Nn,e,t*2.3,0),r=bt(Up,16777215,t*1.07,0),s=bt(ws("disc"),328458,t,0);s.material.blending=of,a.renderOrder=6,r.renderOrder=7,s.renderOrder=8;for(let o of[a,r,s])o.position.copy(n),Ue.add(o);Je({duration:i,render(o){let l=1-(1-Xe(o/.28))**3,c=1-Ae((o-.78)/.22);a.scale.setScalar(t*(1.5+.9*l)*(1+.05*Math.sin(o*30))),r.scale.setScalar(t*1.07*(.6+.4*l)),s.scale.setScalar(t*(.6+.4*l)),a.material.opacity=.85*l*c,r.material.opacity=l*c,s.material.opacity=Math.min(1,l*1.5)*c},clear(){for(let o of[a,r,s])o.removeFromParent(),o.material.dispose()}})}var f_=new Oa(1,24,10,0,Math.PI*2,0,Math.PI/2);function yp(n,e,t,i){if(de.matches)return;let a=new Be(f_,Gl(c_,e));a.position.set(n.x,Et.heightAt(n.x,n.z),n.z),a.renderOrder=5,Ue.add(a),Je({duration:i,render(r){let s=1-(1-Xe(r/.22))**3;a.scale.setScalar(t*(.3+.7*s)*(1+.06*Math.sin(s*Math.PI))),a.rotation.y=r*i*.7,a.material.opacity=.7*s*(1-Ae((r-.7)/.3))*(.82+.18*Math.sin(r*38))},clear(){a.removeFromParent(),a.material.dispose()}})}var T1=new Bn(.47,.3,.62,4);T1.rotateY(Math.PI/4);function i1(n,e,t=1,i=5403276){if(de.matches)return;let a=new wt({color:1909803,emissive:i,emissiveIntensity:.035,roughness:.95,flatShading:!0}),r=new Be(T1,a),s=bt(Nn,i,t*1.2,0),o=Et.heightAt(n.x,n.z)+.31*t,l=e+.24;r.castShadow=!0,Ue.add(r,s),Je({duration:l,render(c){let h=c*l,u=Xe(h/e),d=Math.max(0,h-e),f=1-.16*Math.exp(-d*11)*Math.cos(d*26)*(u>=1?1:0),p=Ae((d-.04)/.18);r.position.set(n.x,o+5.2*(1-u*u)-.3*t*p,n.z),r.rotation.y=(1-u)*2.4,r.scale.set(t*(2-f)*(1-p),Math.max(.001,t*f*(1-p)),t*(2-f)*(1-p)),s.position.copy(r.position).add(Z(0,.5*t,0)),s.scale.set(t*.8,t*(1+2.4*u),1),s.material.opacity=.75*Math.min(1,u*4)*(u>=1?Math.max(0,1-d*6):1)},clear(){r.removeFromParent(),s.removeFromParent(),a.dispose(),s.material.dispose()}})}var A1=new Bn(.15,.21,1,8);A1.translate(0,.5,0);var E1=new Bn(.25,.19,.2,8);E1.translate(0,1.06,0);var p_=new fa(.1,.13,.1),a1=()=>Ma?4:6,R1=(n,e)=>Array.from({length:a1()},(t,i)=>vs(n,e,i/a1()*6.28+.52)),m_=(n,e)=>R1(n,e).map(t=>Z(t.x,Et.heightAt(t.x,t.z)+1.3,t.z));function g_(n,e,t,i){if(de.matches)return;let a=new wt({color:2765628,emissive:e,emissiveIntensity:.04,roughness:.95,flatShading:!0}),r=R1(n,t).map((s,o)=>{let l=new He,c=bt(Nn,e,.36,0);for(let h of[A1,E1]){let u=new Be(h,a);u.castShadow=!1,l.add(u)}for(let h=0;h<4;h++){let u=new Be(p_,a);u.castShadow=!1,u.position.set(Math.cos(h*Math.PI/2)*.2,1.22,Math.sin(h*Math.PI/2)*.2),l.add(u)}return l.position.set(s.x,Et.heightAt(s.x,s.z)-.02,s.z),l.rotation.y=o*1.3,Ue.add(l,c),{tower:l,lamp:c,wait:o*.05,tall:1+o%2*.14}});Je({duration:i,render(s){let o=s*i,l=Ae((s-.8)/.2);for(let{tower:c,lamp:h,wait:u,tall:d}of r){let f=Xe((o-u)/.16),p=d*f*(1+.16*Math.sin(f*Math.PI))*(1-l);c.scale.set(1,Math.max(.001,p),1),h.position.copy(c.position).add(Z(0,.74*p,0)),h.material.opacity=.85*f*(1-l)*(.8+.2*Math.sin(o*9+u*40))}},clear(){for(let{tower:s,lamp:o}of r)s.removeFromParent(),o.removeFromParent(),o.material.dispose();a.dispose()}})}function r1(n,e,t,i=.3){if(de.matches)return;let a=bt(ws("fangs"),e,t,0),r=bt(ws("fangs"),e,t,0);r.material.rotation=Math.PI;for(let s of[a,r])s.renderOrder=7,Ue.add(s);Je({duration:i,render(s){let o=Xe(s/.4)**3,l=t*(.6-.46*o),c=Math.min(1,s*12)*(1-Ae((s-.55)/.45));a.position.copy(n).add(Z(0,l,0)),r.position.copy(n).add(Z(0,-l,0)),a.material.opacity=r.material.opacity=c},clear(){for(let s of[a,r])s.removeFromParent(),s.material.dispose()}})}function _p(n,e,t,{size:i=.7,lean:a=Z(-1.2,4.6,-.6),rock:r=!1,delay:s=0}={}){zi(n.clone().add(a),n,e,t,{arc:0,size:i,tail:24,rock:r,delay:s})}var b_=new Set(["cast","volley","breath","erupt"]),v_={jab:.9,dash:.86,ram:.78,sweep:.94,roll:.74,dive:.76,slam:.84,blink:.86,pounce:.8,core:.88},s1=(n,e="")=>{let t=2166136261;for(let i of n+e)t=Math.imul(t^i.charCodeAt(0),16777619);return(t>>>0)/4294967296},Mp=new Map;function oa(n){if(Mp.has(n))return Mp.get(n);let e=li[n],t=an[n]??{},i=s1(n),a=s1(n,"*"),r=!!(mn[n]?.motion&&!mn[n].auto),s=t.pace??1,o=t.profile??"core";!r&&!Nl[n]&&(e.archetype==="rooted"?o="erupt":e.archetype==="serpent"&&i<.56?o="breath":e.archetype==="floater"&&o!=="dive"?o=a<.45?"volley":"cast":o==="ram"&&e.archetype==="quad"&&i<.42?o="pounce":o==="ram"&&e.archetype==="biped"&&i<.5?o="slam":e.faction==="veil"&&(o==="dash"||o==="jab")&&(o="blink"));let l=new ve(kn(n)).offsetHSL((i-.5)*.07,0,(a-.5)*.08),c={kind:o,staged:r,ranged:b_.has(o),side:i<.5?-1:1,roll:(a-.5)*2.2,combo:!r&&(o==="jab"||o==="dash")&&s>=1.28,heavy:o==="ram"||o==="slam"||o==="roll",gap:v_[o]??.88,grade:{common:1,rare:1.1,epic:1.25,legendary:1.42}[e.rarity]??1,hue:l.getHex(),echo:l.clone().lerp(Kp,.55).getHex()};return Mp.set(n,c),c}var Un=1.25,x_=(n,e)=>{let t=oa(n),i=(e?.72:.58)+(t.heavy?.06:0),a=t.ranged?.34:.14,r=e?1:.85;return{windUp:i,travel:a,after:r,seconds:(i+a+r)*Un}};function y_(n,e){let t=oa(n),i=t.ranged,a=i?.5:t.heavy?.36:.46,r=i?.74:.59,s=e.windUp+e.travel+e.after,o=e.windUp/s,l=(e.windUp+e.travel)/s;return{a:o,b:l,from:a,hitAt:r,at:c=>c<o?c/o*a:c<l?a+(c-o)/(l-o)*(r-a):r+(c-l)/(1-l)*(1-r)}}var __=(n,e)=>Vi(n)?oa(n).ranged?1.7:e?1.5:1.14:.73;var jh=.62*Un,M_=.5*Un;function Hp(n){let e=[0,1].filter(h=>n.damage[1-h]>0);if(e.length===2){let h=d=>an[n.ids[d]]?.pace??1;(n.fallen[0]!==n.fallen[1]?n.fallen[0]?0:1:h(1)>h(0)?1:0)===1&&e.reverse()}if(n.brief){let h=.3*Un,u=[],d=[],f=h;for(let p of e){let m={windUp:.26,travel:oa(n.ids[p]).ranged?.24:.12,after:.34};m.seconds=(m.windUp+m.travel+m.after)*Un,d[p]=m,u[p]=h,f=Math.max(f,h+m.seconds)}return{order:e,starts:u,beats:d,together:e.length===2,close:f,length:f+.22*Un,walk:h,back:.36*Un,brief:!0}}let t=n.fallen[0]&&n.fallen[1]&&e.length===2,i=[],a=[],r=jh+.1*Un,s=r;for(let h of e){let u=x_(n.ids[h],n.fallen[1-h]);a[h]=u,i[h]=r,s=Math.max(s,r+u.seconds),t||(r+=u.seconds)}let o=n.fallen.some(Boolean),l=n.fallen[0]!==n.fallen[1]&&n.ids.every(Vi),c=(o?l?1.4:1.1:.2)*Un;return{order:e,starts:i,beats:a,together:t,close:s,length:s+c}}function w_(n,e,t,i){n.beginPath(),n.moveTo(e,t+i*.9),n.bezierCurveTo(e-i*1.5,t-i*.05,e-i*.75,t-i*1.15,e,t-i*.42),n.bezierCurveTo(e+i*.75,t-i*1.15,e+i*1.5,t-i*.05,e,t+i*.9),n.closePath()}function S_(){let n=document.createElement("canvas");n.width=512,n.height=128;let e=new Cn(n);e.colorSpace=$e;let t=new Kr(new lr({map:e,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return t.renderOrder=40,{canvas:n,map:e,sprite:t,ink:n.getContext("2d")}}function Wp(n,e,t,i=0){let{ink:a,canvas:r}=n;a.clearRect(0,0,r.width,r.height),a.lineJoin="round";let s=(o,l,c,h,u)=>{if(w_(a,o,l,c),a.lineWidth=c*.34,a.strokeStyle="#1b0d10",a.stroke(),h){let d=a.createLinearGradient(0,l-c,0,l+c);d.addColorStop(0,"#ff8a8f"),d.addColorStop(.55,"#f0344b"),d.addColorStop(1,"#b3152f"),a.fillStyle=d,a.fill(),a.fillStyle="#ffffffcc",a.beginPath(),a.ellipse(o-c*.42,l-c*.34,c*.2,c*.13,-.6,0,Math.PI*2),a.fill()}else a.fillStyle=u?"#fff4d6":"#2b2430",a.fill()};if(e<=6){let c=r.width/2-(e-1)*74/2;for(let h=0;h<e;h++)s(c+h*74,64,30,h<t,h>=t&&h<t+i)}else s(190,64,38,t>0,i>0&&t===0),a.font="900 84px Cinzel, Georgia, serif",a.textAlign="left",a.textBaseline="middle",a.lineWidth=14,a.strokeStyle="#1b0d10",a.strokeText(String(t),250,70),a.fillStyle=i?"#fff4d6":"#ffffff",a.fillText(String(t),250,70);n.map.needsUpdate=!0}var si=null;function T_(n){if(A_(),!n||n.pieces.length!==2||de.matches)return;let e=n.hit.lifeBefore??n.pieces.map((t,i)=>(t.unit?.life??0)+n.hit.damage[i]);si={duel:n,boards:n.pieces.map((t,i)=>{let a=S_();return a.full=Math.max(1,e[i]),a.left=e[i],a.piece=t,a.pulse=-9,Wp(a,a.full,a.left),Ue.add(a.sprite),a})}}function A_(){if(si){for(let n of si.boards)n.sprite.removeFromParent(),n.map.dispose(),n.sprite.material.dispose();si=null}}function E_(){let n=No();if(n!==(si?.duel??null)&&T_(n),!si)return;let e=Le-si.duel.start,t=si.duel.start+si.duel.length-Le,i=si.duel.plan.walk??jh,a=Ae((e-i*.5)/(i*.5))*Ae(t/((si.duel.plan.brief?.18:.3)*Un));for(let r of si.boards){let s=r.piece,o=.92+.7*(s.rig?.bulk??1),l=Xe((It()-r.pulse)/.45),c=1+.32*Math.sin(l*Math.PI)*(1-l),h=s.hit?.fallen?Ae((Le-s.hit.start-.5)/.4):0;if(r.sprite.position.copy(s.current).add(Z(0,o,0)),Zt/Qn<.85&&s.side===0){let f=Z(Gt.matrixWorld.elements[0],0,Gt.matrixWorld.elements[2]).normalize();r.sprite.position.copy(s.current).addScaledVector(f,(si.duel.side??1)*(.55+.4*(s.rig?.bulk??1))).add(Z(0,.75,0))}let u=Gt.position.distanceTo(r.sprite.position),d=u*Math.tan(Ct.degToRad(Gt.fov)/2)*(Zt<700?.5:.56);r.sprite.scale.set(d*c,d*c/4,1),r.sprite.material.opacity=a*(1-h),r.crackUntil&&It()>r.crackUntil&&(r.crackUntil=0,Wp(r,r.full,r.left))}}function C1(n,e,t=!1){let i=si?.boards.find(r=>r.piece===n);if(i&&t){i.pulse=It();return}if(!i||!e)return;let a=Math.min(i.left,e);i.left-=a,i.pulse=It(),i.crackUntil=It()+.3,Wp(i,i.full,i.left,a)}function R_(n,e,t){if(!e||de.matches)return;let i=document.createElement("canvas");i.width=256,i.height=192;let a=i.getContext("2d");a.font="900 150px Cinzel, Georgia, serif",a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",a.lineWidth=26,a.strokeStyle="#2a0a08",a.strokeText("\u2212"+e,128,100);let r=a.createLinearGradient(0,30,0,170);r.addColorStop(0,"#fff6c9"),r.addColorStop(.5,t?"#ff9a3a":"#ffd25a"),r.addColorStop(1,t?"#ff4d2e":"#ff8a2e"),a.fillStyle=r,a.fillText("\u2212"+e,128,100);let s=new Cn(i);s.colorSpace=$e;let o=new Kr(new lr({map:s,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));o.renderOrder=41;let l=Zt/Qn<.85,c=n.home.clone().add(Z(0,l?.3+.2*(n.rig?.bulk??1):.55+.3*(n.rig?.bulk??1),0)),h=Z(Gt.matrixWorld.elements[0],0,Gt.matrixWorld.elements[2]).normalize().multiplyScalar((n.side?-1:1)*(si?.duel.side??1)*-.7);l&&h.set(0,0,0),Ue.add(o);let u=It(),d=Le,f=1.35;Je({duration:f*Un*1.6,render(){let p=Math.max((It()-u)/f,(Le-d)/(f*Un)),v=1-Math.pow(1-Xe(p/.16),3),m=1+.5*Math.sin(Xe(p/.22)*Math.PI)*(1-Xe(p/.22));o.position.copy(c).addScaledVector(h,v).add(Z(0,(l?.22:.5)*v+.25*Ae((p-.75)/.25),0));let g=Gt.position.distanceTo(o.position),b=g*Math.tan(Ct.degToRad(Gt.fov)/2)*(Zt<700,.3)*(t?1.15:1);o.scale.set(b*m,b*m*.75,1),o.material.opacity=Xe(p/.05)*(1-Ae((p-.8)/.2)),o.visible=p<1},clear(){o.removeFromParent(),s.dispose(),o.material.dispose()}})}function C_(n,e,t,i){let a=Ne(e),r=(1.25+i*.7)*t.grade,s=a.clone().lerp(Ne(n),t.ranged?.08:.22);switch(t.kind){case"jab":Ft(s,t.echo,Yt(12),1.5*t.grade,.26,.15),qt(s,t.hue,r*.8,t.roll+1.57,.2,.3);break;case"dash":case"blink":qt(s,t.hue,r,t.roll+.8,.24),qt(s,t.echo,r*.92,t.roll-.8,.3,-.8);break;case"pounce":for(let o of[-.16,0,.16])qt(s.clone().add(Z(0,o,0)),o?t.hue:t.echo,r*.9,t.roll+.5,.24,.5);break;case"sweep":qt(s,t.hue,r*1.35,t.roll*.25,.32,1.5*t.side),Ge(s,t.echo,r*.9,.3);break;case"ram":case"roll":Ge(s,t.hue,r*1.25,.34),Ge(s,16777215,r*.8,.24),Ie(e.home.clone().add(Z(0,.12,0)),14208960,14,.7,{spread:.7,rise:.7,gravity:2.2,size:.12});break;case"slam":case"dive":ge(e.home,t.hue,1.5*t.grade,.5),ge(e.home,16777215,2.1*t.grade,.42),Ge(s,t.echo,r,.3),St(e.home);break;case"erupt":xs(e.home,li[n.id].faction),on(e.home,t.hue,.5);break;case"cast":case"volley":case"breath":Ge(s,t.hue,r*1.1,.36),Ft(s,t.echo,Yt(14),1.6*t.grade,.32,.4);break;default:qt(s,t.hue,r,t.roll,.26)}t.grade>1.2&&(qt(s,16777215,r*1.5,t.roll+2.2,.36,-1.1),Ft(s,t.hue,Yt(16),2.2,.4,.3))}function P_(n,e,t,i){let a=li[n.id].faction,r=Ne(n).add(Z(0,.18,0)).lerp(Ne(e),.12),s=Ne(e);if(Zn(r,t.hue,.8*t.grade,.25),t.kind==="breath")return kp(r,s,t.hue,t.echo,i);if(t.kind==="erupt")return ge(n.home,t.hue,1.3,.5),Np(n.home,e.home,t.hue,i,a);let o={ember:{arc:.42},tide:{arc:.95},grove:{arc:.3,bend:.55*t.side},bastion:{arc:.7,rock:!0},lumen:{arc:.04},veil:{arc:.2,wobble:.42}}[a]??{};if(t.kind==="volley"){for(let[l,c]of[-1,1,0].entries())zi(r,s,l===2?t.hue:t.echo,i-l*.07-(2-l)*.02,{...o,bend:(o.bend??0)+c*.6,size:.34,delay:l*.07,tail:12});return}zi(r,s,t.hue,i,{...o,size:.5*t.grade}),a==="lumen"&&Xt(r,s,t.echo,.04,.03,i+.1)}function jp(n,e,t,i,a){switch(n){case"ember":Ie(e,16757575,18+Math.round(i*16),1.5,{spread:.5,rise:1.1,gravity:-.9,size:.085}),Ie(e,16734751,10,1,{spread:.9,rise:1.6,gravity:2.4,size:.12});break;case"tide":Ie(e,12578815,22+Math.round(i*14),.8,{spread:1.1,rise:2.3,gravity:7.5,size:.09}),ge(t,13169919,1.5+i*.6,.7),jt(e,9428223,3,.6,.5);break;case"grove":un(e,.8+i*.5),Ie(e,14284186,10,1.2,{spread:.6,rise:.9,gravity:.6,size:.07});break;case"bastion":St(t),jt(e.clone().setY(t.y+.25),10335432,4,.75,.9);break;case"lumen":Ft(e,16773826,9,2+i,.42,.5),on(t,a,.45);break;case"veil":jt(e,8015830,6,1,.85),Ie(e,14137599,12,1.1,{spread:.7,rise:.5,gravity:-.4,size:.075});break}}function I_(n,e,t,i,a=.3){let r=kn(n.id),s=Xe((t+(i?2:0))/5),o=Ne(e).lerp(Ne(n),a);ut(o,r,1+s*1.1,.2+s*.08),Zn(o,r,1+s*.5,.3),Ft(o,r,10+Math.round(s*10),1.1+s*.9,.3),Sn(o,r,14+Math.round(s*14),1.06,.61),ge(e.home,r,.84+s*.6,.55),s>.5&&ge(e.home,16777215,1.3+s*.5,.38),jp(li[n.id].faction,o,e.home,s,r),Yn(e.home,r,.7+s*.5)}function qp(n,e,t=!1){let i=lt.querySelector('[data-pawn="'+e+"-"+n.ids[e]+'"]');if(!i)return;let a=i.querySelector("[data-hp]");a&&(a.textContent=a.dataset.hp);let r=i.querySelector(".damage-flag");r&&(r.hidden=!1),i.classList.toggle("unit-hit",n.damage[e]>0),i.classList.toggle("unit-lost",n.fallen[e]&&!t)}function hn(n,e,t,i){!t||n.events.has(e)||(n.events.add(e),i())}function Uh(n,e,t=0,i=null,a=null){n.motion={type:e,start:Le+t,events:new Set,target:i,hit:a}}function Ne(n){return n.current.clone().add(Z(0,.67,0))}function L_(n,e,t){let i=n.side===0?1:-1,a=n.home.clone().add(Z(-.53,0,i*.94));a.y=Et.heightAt(a.x,a.z)+.025;let r=Ae((t-.16)/.65),s=a.clone().lerp(n.home,r);if(s.x+=Math.sin(r*Math.PI)*.23,s.z+=(1-r)*.14,s.y=Et.heightAt(s.x,s.z)+.023,n.card.group.position.copy(a),n.card.group.rotation.y=ai*.72+.18,n.card.group.scale.setScalar(1.1-.25*r),n.card.glowFace.material.opacity=.24+.48*Math.sin(Math.PI*t),n.card.front.material.color.setScalar(1-r*.4),n.card.group.visible=t<.935,t>.16){let o=.35+.65*Ae((t-.16)/.55),c=de.matches?0:Math.max(0,Math.sin(r*Math.PI*4))*.105;Cr(n,s,"enter",Xe((t-.16)/.76),o,.72+i*.2,c+(1-o)*.24)}hn(e,"portal",t>.11,()=>{Zn(a.clone().add(Z(0,.84,.18)),kn(n.id),1.25,.47),zt("portal",n.id)}),hn(e,"steps",t>.52,()=>zt("land",n.id)),hn(e,"land",t>.79,()=>{ge(n.home,kn(n.id),.95,.58),Sn(n.home,kn(n.id),19,.89,.64),zt("land",n.id),L1(n)})}function P1(n,e){return(n===2?-.43:.56)+(e?-.19:.06)}function I1(n){let e=P1(n.lane,n.side),t=Z(Math.sin(e),0,Math.cos(e)),i=Z(t.z,0,-t.x),a=n.home.clone().addScaledVector(t,-.97).addScaledVector(i,n.side?.46:-.36);return a.y=Et.heightAt(a.x,a.z)+.037,{angle:e,forward:t,across:i,origin:a,profile:mn[n.id]}}function D_(n,e,t){let{angle:i,forward:a,across:r,origin:s,profile:o}=e.entrance,{card:l,rig:c,home:h}=n,u=n.id==="skifer",d=n.id==="mossum",f=n.id==="tuffel"||u||o.motion==="stomp",p=o.motion;if(de.matches){l.group.visible=!1,Cr(n,h,"idle",0);return}let v=Ae(t/(u?.33:.3)),m=Ae((t-o.crossing)/(u?.58:.54)),g=Ae((t-.76)/.22),b=Ae((t-.16)/.27)*(1-Ae((t-.71)/.27));l.group.position.copy(h).lerp(s,v),l.group.rotation.set(-1.43*(1-v)+Math.sin(t*(d?13:19))*.025*(1-v),i+(d?-.35:.24)*g,(d?.085:-.04)*Math.sin(v*Math.PI)-.17*g),l.group.scale.setScalar(.85+.26*v-.91*g),l.group.visible=t<.975,l.base.visible=!1,l.gate.opening.value=b,l.gate.flow.value=Le-e.start,l.glowFace.material.opacity=.08+b*.3;let x=s.clone().add(Z(0,.92,0)).addScaledVector(a,.14),y=kn(n.id);if(t>=o.crossing){let M=s.clone().addScaledVector(a,-o.reach).lerp(h,m),_=Math.sin(m*Math.PI);M.addScaledVector(r,_*o.sway),p==="swim"&&M.addScaledVector(r,Math.sin(m*Math.PI*2)*_*.31),p==="veil"&&M.addScaledVector(r,-Math.sin(m*Math.PI*2)*_*.32),M.y=Et.heightAt(M.x,M.z)+.023;let S=s.clone().addScaledVector(a,.105-2*Ae((t-.59)/.22));c.threshold.setFromNormalAndCoplanarPoint(a,S);let C=Ae((t-.7)/.27),P=Xp(n),N=i+Math.atan2(Math.sin(P-i),Math.cos(P-i))*C,H=Math.max(0,Math.sin(m*Math.PI*(o.beats??(f?2:3))))*o.stride,G=p?_*o.bank:0,q=p==="roll"?_*.65:p==="glide"?-_*.29:_*.11*+!!p;Cr(n,M,"enter",Xe((t-o.crossing)/.63),1,N,H+_*(o.trail??0),q,G)}hn(e,"inscription",t>.11,()=>{ge(h,y,.76,.55),zt(u||d||p?"entrance-charge":"charge",n.id)}),hn(e,"split",t>.32,()=>{Zn(x,y,u?.86:.98,.44),p?s_(n,x,r,a):d?un(x,1.12):Sn(x,y,f?23:36,.91,.72),zt(u||d||p?"entrance-open":"portal",n.id)}),hn(e,"first-foot",t>(u?.66:.6),()=>{let M=n.current.clone().addScaledVector(a,.46);M.y=Et.heightAt(M.x,M.z)+.028,ge(M,y,f?.9:.63,.48),u||p==="stomp"?St(M):d||p==="root"||p==="glide"?un(M,.68,p==="glide"):Sn(M,y,f?11:17,.73,.59),(p==="hop"||p==="swim")&&ge(M,o.echo,.59,.55),zt(u||d||p?"entrance-step":"land",n.id)}),hn(e,"settled",t>.84,()=>{ge(h,y,f?1.15:.88,.58),d||p==="root"?un(h.clone().add(Z(0,.35,0)),1.02):f?St(h):Sn(h,o.accent??y,25,p==="unfurl"||p==="veil"?.74:1.15,.7),zt(u||d||p?"entrance-settle":"land",n.id),L1(n)}),t>=1&&(c.threshold.constant=1e3)}function Xp(n){if(n.row===0){let t=zl(1-n.side,n.lane);if(t){let i=No()?.hit.lane===n.lane;if(!i&&n.side===0&&n.id!=="mossum")return n.lane===2?-.91:1.04;if(i||n.side===0)return Math.atan2(t.home.x-n.home.x,t.home.z-n.home.z)}}let e=n.lane===0?.5:n.lane===2?-.51:.36;return n.side===0?e:-e}var Kp=new ve(16777215);function U_(n,e){if(n.skin||(n.skin=[],n.root.traverse(t=>{for(let i of[].concat(t.material??[]))i.emissive&&!n.skin.some(a=>a.material===i)&&n.skin.push({material:i,color:i.emissive.clone(),strength:i.emissiveIntensity})})),!(!e&&!n.glaring)){n.glaring=e>0;for(let{material:t,color:i,strength:a}of n.skin)t.emissive.copy(i).lerp(Kp,e),t.emissiveIntensity=a+e*1.5}}function Cr(n,e,t,i,a=1,r=Xp(n),s=0,o=0,l=0){let c=n.rig;if(!c)return;c.root.visible=!0,c.root.position.copy(e).add(Z(0,s,0));let[h,u,d]=n.stretch??[1,1,1],f=0;if(t==="idle"&&!de.matches){let M=Le*2.3+n.home.x*3.1+n.side*1.7,_=Math.sin(M),S=Math.sin(M*.41);u*=1+.014*_,h*=1-.007*_,d*=1-.007*_,l+=S*.018,n.row===0&&zl(1-n.side,n.lane)&&(o+=.045+.012*_)}if(n.hit&&!de.matches){let M=(Le-n.hit.start)/.5;if(M>=0&&M<1){let _=n.hit.soft?.4:1,S=Math.exp(-6*M)*Math.cos(17*M)*_;if(d*=1-.2*S,u*=1+.11*S,h*=1+.07*S,f=(1-Xe(M/.17))*_,n.hit.from){let C=e.clone().sub(n.hit.from).setY(0).normalize();c.root.position.addScaledVector(C,(n.hit.soft?.07:.18+.34*(n.hit.power??0))*Math.exp(-5.5*M)*Math.sin(Math.min(1,M*9)*Math.PI/2))}if(It()<Ms){let C=It();c.root.position.x+=Math.sin(C*211)*.022,c.root.position.z+=Math.cos(C*173)*.018}}}U_(c,f);let p=Zt<900&&Zt/Qn<.85?1+ri("stature",.5)*(1-Kn):1;c.root.scale.set(h,u,d).multiplyScalar(c.scale*.82*a*p);let v=n.heading??r,m=Math.atan2(Math.sin(r-v),Math.cos(r-v));n.heading=v+m*(de.matches?1:.22),c.root.rotation.set(o,n.heading+(n.spin??0),l,"YXZ"),n.current.copy(e).add(Z(0,s,0));let g=t==="attack"&&n.hit&&!de.matches?Math.sin(Xe((Le-n.hit.start)/.27)*Math.PI):0,b=0,x=0;if(t==="idle"&&!de.matches){let M=zl(1-n.side,n.lane)??Do()?.find(S=>S.side!==n.side);if(M&&M!==n){let S=Math.atan2(M.current.x-e.x,M.current.z-e.z);b=Ct.clamp(Math.atan2(Math.sin(S-n.heading),Math.cos(S-n.heading)),-.55,.55)}let _=Math.sin(Le*.37+n.home.x*5.3+n.side*2.1);x=_>.93?(_-.93)*2.4:0}n.look=(n.look??0)+(b-(n.look??0))*.08;let y=oa(n.id);c.pose({t:de.matches?0:Le-Vh,action:t,progress:i,recoil:g,charged:n.unit.awake,facing:n.side?-1:1,look:n.look,tilt:x,style:y.kind+(y.combo?"+":""),hand:y.side,power:n.hit?.power??.4}),n.contact.position.copy(e).add(Z(0,.016,0)),n.contact.scale.setScalar(a),n.contact.material.opacity=.75*(1-Math.min(.6,s*1.58)),n.contact.visible=!0}function k_(n,e){let{motion:t,accent:i,echo:a}=mn[n.id],r=Ne(n),s=Ne(e),o=(l,c,h,u,d,f=0,p=i)=>Xt(l,c,p,h,u,d,f);switch(t){case"hop":o(r,s,.23,.041,.44,.17),o(r,s,.46,.026,.55,-.24,a),Sn(r,a,26,.76,.47);break;case"swim":o(r,s,-.64,.073,.58,-.34),o(r,s,-.27,.028,.65,.36,a);break;case"unfurl":o(r,s,1.03,.064,.66,.54),Sn(s,a,29,.92,.72);break;case"roll":o(r,s,-.48,.093,.65),ge(n.current,a,1.27,.6),ge(e.current,i,1.49,.72);break;case"glide":o(r,s,1.15,.048,.58,-.32),o(r,s,.78,.027,.69,.32,a),un(s,.79,!0);break;case"root":o(n.current.clone(),s,-.33,.047,.69,.51),o(n.current.clone(),s,-.22,.037,.77,-.49,a),un(s,1.09);break;case"veil":o(r,s,.62,.05,.6,-.72),o(r,s,.12,.038,.66,.72,a),Zn(r,a,.65,.3);break;case"stomp":o(r,s,.58,.087,.59),ge(n.current,a,1.84,.77),St(n.current),Sn(r,i,43,1.42,.71),gt(.55);break}zt("strike-accent",n.id)}var wp={core:{pull:.17},jab:{pull:.09},dash:{pull:.14,side:.36},ram:{pull:.3,pitch:.34},sweep:{pull:.15,side:-.3,spin:!0},roll:{pull:.2,tumble:!0},dive:{pull:.12,lift:2.3,pitch:.7},blink:{pull:.1},pounce:{pull:.24,lift:1.5,pitch:.52},slam:{pull:.22,lift:2.7,pitch:.38}},Nl={kazrith(n,e,t){on(e.home,16742954,1),Ft(Ne(e),16757575,Yt(30),2.6,.6,.6),Yn(e.home,t,1.6),Ie(Ne(e),16765562,Yt(40),1.2,{rise:1.7,spread:.8})},cindervale(n,e,t){un(Ne(e),1.8,!0),Ie(Ne(e),16769162,Yt(34),1.4,{rise:1.2,gravity:1.4,spread:.9}),ge(e.home,10216314,2,.7),Pr(Ne(n),Ne(e),16769162)},aegisaur(n,e,t){Co(e.home,n.side),St(e.home),ge(e.home,t,2.2,.7),ge(e.home,16777215,1.5,.5),gt(.4)},prismane(n,e){let t=Ne(e);for(let[i,a]of[16739179,16765286,8054146,7329535,12165375].entries())Pr(t.clone().add(Z((i-2)*.5,2.4,-.3)),t,a);Zn(t,16777215,2.2,.5),Ft(t,16774084,Yt(28),2.4,.5,.2)},lunessa(n,e){let t=Ne(e);jt(t,12165375,Yt(26),1.2,1.5),ut(t,15129855,2,.55),ge(e.home,7032790,2.2,.8),on(e.home,12165375,.9)},bulo(n,e){for(let t of[1.4,2.1,2.9])ge(e.home,7329535,t,.5+t*.12);Ie(Ne(e),13234687,Yt(44),1.1,{rise:2.2,gravity:5,spread:1,size:.08}),ut(Ne(e),10479359,1.9,.45)}},vt=16742954,rn=16757575,gs=16726804,ra=16769696,Fi=5232895,_t=12578815,Sp=2068432,Vn=8058336,Mn=9429082,In=16769162,o1=4168250,kl=16751304,wn=11565823,At=15129855,Bi=7028694,Ai=16743129,bs=11125980,Wt=16762218,cn=8376575,sn=16769930,Hn=16774872,_a=16758062,Va=10475775,N_=[16739179,16765286,8054146,7329535,12165375],O_={scoriax:{wind(n){mi(ye(n.ground,.14),vt,44,n.lead+.08,{radius:1.25,height:.3,turns:1.5,inward:!0,size:.13}),_n(n.home,gs,3,1,1.4),Ln(n.at,rn,n.lead,.5),Gn(ye(n.ground,.16),vt,10,1.2,n.lead+.05,{close:.4,turns:1.2,size:.4})},hit(n){Gn(n.to,rn,9,.9,.32,{close:.1,turns:.8,size:.4}),_n(n.ground,vt,7,1.2,2.2),on(n.ground,gs,.55),Yn(n.ground,vt,1.3),Ge(n.to,vt,1.5,.3),Ie(n.to,ra,26,1.1,{rise:1.6,gravity:-.6,spread:.4})}},vulkit:{wind(n){let e=ye(n.at,.5);ut(e,vt,.9,.3),jt(e,6969938,4,.9,.5),Ie(e,rn,18,.8,{rise:2.4,spread:.3,gravity:4}),[-.55,0,.5].forEach((t,i)=>zi(e,ye(Pt(n.ground,n.across,t),.2),i===1?rn:vt,n.lead+i*.12,{arc:2.3,bend:t*.6,size:.5,tail:20}))},hit(n){[-.55,0,.5].forEach((e,t)=>ke(t*.12,()=>{let i=Pt(n.ground,n.across,e);ut(ye(i,.25),rn,1.2,.3),Yn(i,vt,.8),St(i),Ie(ye(i,.2),vt,12,.8,{rise:1.8,spread:.5,gravity:5}),gt(.12,.1)})),jt(n.to,6969938,5,1.2,.9),_n(n.ground,gs,4,.9,1.8)}},coalossus:{wind(n){Ln(ye(n.at,.2),ra,n.lead,.75),_n(n.home,vt,5,.8,1.2),Zn(ye(n.at,.2),vt,1.3,n.lead)},hit(n){_n(n.ground,vt,9,1.5,2.4),St(n.ground),Ge(n.to,ra,2,.36),gt(.25,.2),[0,1,2,3].forEach(e=>ke(e*.07,()=>{let t=Pt(n.ground,n.dir,(e-.8)*.55);on(t,e%2?rn:vt,.6),Yn(t,gs,.7)})),Ie(n.to,rn,22,1.2,{rise:1.5,spread:.7,gravity:1.5})}},ignarok:{wind(n){Gn(ye(n.at,.15),vt,12,.32,n.lead,{close:2.8,turns:.5,size:.5,upright:!0,on:n.me}),Ln(ye(n.at,.1),rn,n.lead,.6),Ft(n.at,rn,10,1.2,n.lead,.2)},hit(n){kp(n.at,n.to,vt,rn,.3),Yn(n.ground,vt,1.4),[0,1,2].forEach(e=>ke(e*.08,()=>Ge(n.at.clone().lerp(n.to,.3+e*.5),e?vt:ra,1.1+e*.75,.34))),Ie(n.to,rn,20,1,{rise:1.2,spread:.8,gravity:-.5})}},solfurn:{wind(n){mi(n.home,vt,60,n.lead+.2,{radius:.5,height:2.2,turns:2.5,size:.13}),Ie(n.at,ra,16,n.lead,{rise:2.2,gravity:-1,spread:.3,size:.07})},hit(n){qt(n.to,vt,2.7,.5,.34,-1.2),qt(n.to,rn,2.7,Math.PI-.5,.34,1.2),on(n.ground,rn,.7),ut(n.to,ra,1.6,.4),Yn(n.ground,vt,1.2),Ti(n.ground,rn,26,1.1,{radius:1.1,height:2.6})}},kazrith:{wind(n){let e=ye(n.at,.4);qt(e,vt,3.3,.55,n.lead,-.9),qt(e,vt,3.3,Math.PI-.55,n.lead,.9),Ln(ye(n.at,.25),ra,n.lead,1.1),_n(n.home,vt,8,1.3,1.8),mi(n.home,rn,50,n.lead+.2,{radius:.7,height:2.4,turns:1.5})},hit(n){kp(ye(n.at,.2),n.to,vt,ra,.4),_n(n.ground,gs,12,1.9,3),Ge(n.to,ra,2.8,.42),Ti(n.ground,rn,34,1.6,{radius:1.5,height:3}),[0,1,2,3].forEach(e=>{let t=vs(n.ground,.9,e*1.7+.4);_p(ye(t,.1),e%2?rn:vt,.34,{size:.8,delay:.1+e*.11,lean:Z(-1.4+e*.5,4.6,-.6)}),ke(.44+e*.11,()=>{ut(ye(t,.2),rn,1.3,.3),Yn(t,vt,.8),St(t),gt(.14,.1)})})}},calderon:{wind(n){let e=ye(n.at,.7);on(n.home,gs,n.lead+.3),jt(e,6969938,8,1.4,1.2),_n(n.home,vt,9,1.4,2),Ft(e,rn,18,2.2,.6,.9);for(let t=0;t<5;t++)zi(e,e.clone().add(Z((t-2)*.55,4.4,(t%2-.5)*.6)),t%2?rn:vt,n.lead*.9,{arc:0,size:.5,delay:t*.04,tail:16})},hit(n){Eh(n.to.clone().add(Z(-1.3,3.4,0)),n.to,ra,.3,2),ke(.2,()=>Eh(n.to.clone().add(Z(1.1,3.2,.2)),ye(n.ground,.1),rn,.28,2)),_n(n.ground,vt,14,2.1,3.2),Yn(n.ground,gs,2.1),Ge(n.to,ra,2.8,.42),jt(n.to,6969938,8,1.6,1.3),gt(.3,.25);for(let e=0;e<6;e++){let t=e?vs(n.ground,.75+.25*(e%2),e*1.26):n.ground.clone();_p(ye(t,.1),e%2?rn:vt,.3,{size:.9,delay:e*.1,lean:Z((e-2.5)*.3,4.8,-.4)}),ke(.3+e*.1,()=>{ut(ye(t,.2),rn,1.4,.3),Yn(t,vt,.9),St(t),Ie(ye(t,.2),vt,10,.8,{rise:1.8,spread:.5,gravity:5}),gt(.16,.12)})}}},ondeel:{wind(n){Xt(n.at,n.to,Fi,.9,.09,n.lead+.1,.8),Xt(n.at,n.to,_t,.5,.06,n.lead+.1,-.8),Ie(n.at,_t,14,n.lead,{spread:.5,rise:1.2,gravity:4,size:.07})},hit(n){qt(n.to,Fi,3,.1,.3,1.6),Ie(n.to,_t,30,.8,{spread:1.2,rise:2,gravity:7,size:.08}),ge(n.ground,Fi,1.9,.7),ke(.12,()=>{Xt(n.to,n.at,Vn,.7,.07,.5,.3),zi(n.to,n.at,Vn,.45,{arc:.6,size:.3}),zi(n.to,n.at,_t,.5,{arc:.9,bend:.4,size:.24,delay:.06})})}},pearlback:{wind(n){yp(n.home,Vn,.95,n.lead+.25),Ln(ye(n.at,.2),_t,n.lead,.8),ge(n.home,Fi,1.6,n.lead)},hit(n){Sr(ye(n.at,.15),Pt(n.to,n.dir,2.2),Vn,.5,.42),Ge(n.to,_t,2,.36),ut(n.to,_t,1.5,.35),ge(n.ground,Vn,1.9,.7),ge(n.ground,16777215,1.2,.5),Ie(n.to,_t,26,1.5,{spread:.7,rise:1.3,gravity:-1.2,size:.09})}},glacielle:{wind(n){rt("snow",n.ground,_t,2.3,n.lead+.6,{spin:.6}),Ti(n.ground,_t,22,n.lead+.3,{radius:1,height:2.4,speed:.5,length:.1}),jt(n.to,14218495,4,n.lead+.2,.7)},hit(n){xs(n.ground,"tide",1.3),Rh(n.to,15268863,22,1,1.6),Ge(n.to,16777215,2.2,.4),ut(n.to,_t,1.4,.3),Ie(n.to,15268863,18,1.6,{spread:.8,rise:.5,gravity:.3,size:.06})}},marrowave:{wind(n){xp(Pt(n.home,n.dir,-.8),Pt(n.ground,n.dir,.3),Fi,n.lead,2),ge(n.home,Fi,1.8,.6),Ie(n.at,_t,16,n.lead,{spread:.7,rise:1.6,gravity:5,size:.08})},hit(n){Ie(n.to,_t,44,1,{spread:1.4,rise:2.6,gravity:7}),ge(n.ground,_t,2.4,.8),ge(n.ground,Fi,1.6,.6),jt(n.to,9428223,5,.9,.9),Ge(n.to,_t,1.8,.3),ke(.22,()=>Ti(n.ground,_t,20,.8,{radius:1.2,height:1.8}))}},abyssoth:{wind(n){let e=ye(n.to,.75);Zn(e,Vn,.9,n.lead),Gn(e,Vn,3,.16,n.lead,{turns:1.5,size:.22}),Ln(e,Vn,n.lead,.5),jt(n.to,2051962,6,n.lead+.3,.9)},hit(n){r1(n.to,Vn,2.7,.34),ke(.15,()=>{ut(n.to,_t,1.7,.35),Ge(n.to,Vn,1.9,.34),Ie(n.to,_t,22,1.4,{spread:.6,rise:1.2,gravity:-1,size:.08}),Xt(n.to,n.at,Vn,.5,.06,.5),gt(.2,.2)})}},thalmora:{wind(n){mi(n.home,Fi,60,n.lead+.3,{radius:.6,height:2.4,turns:2}),mi(n.home,Vn,40,n.lead+.3,{radius:.9,height:1.8,turns:-1.6}),rt("rune",n.ground,Vn,2.8,n.lead+1.3,{spin:-1.2}),Ti(n.ground,_t,24,n.lead+.6,{radius:1.5,height:3})},hit(n){on(n.ground,_t,1),mi(n.ground,Fi,80,1.2,{radius:.5,height:3,turns:3,flare:2.2,size:.12}),Gn(n.to,_t,8,1.6,.4,{close:.1,turns:1,size:.36}),Ie(n.to,_t,50,1.1,{spread:1.3,rise:3,gravity:7});for(let e of[1.5,2.3,3.1])ge(n.ground,e>2?Fi:_t,e,.5+e*.12);Ge(n.to,_t,2.6,.4),ke(.3,()=>{ge(n.home,Vn,1.6,.9),Ie(n.at,Vn,14,1.2,{rise:1,gravity:-.5,spread:.4,size:.07})})}},leviarch:{wind(n){let e=ye(n.at,.9);Ln(e,_t,n.lead,.6),[0,1,2].forEach(t=>ke(t*n.lead/3.2,()=>{Ge(e,t===2?_t:Vn,2.2+t*.7,.5),ge(n.home,Fi,1.6+t*.5,.6),gt(.06,.05)})),xp(Pt(n.ground,n.dir,-2.6),n.ground,Fi,n.lead,2.3),xp(Pt(n.ground,n.dir,2.2),n.ground,Sp,n.lead,2)},hit(n){on(n.ground,_t,1.1),Ie(n.to,_t,60,1.3,{spread:1.5,rise:3.4,gravity:7});for(let e of[1.6,2.5,3.3])ge(n.ground,e>2?Sp:_t,e,.5+e*.12);Ge(n.to,_t,2.6,.4),ke(.12,()=>Ge(n.to,Vn,3.4,.5)),Yn(n.ground,Sp,1.8),jt(n.to,9428223,7,1.2,1.2),gt(.35,.3),ke(.5,()=>Ti(n.ground,_t,40,1.4,{radius:1.7,height:3.4}))}},cindervale:{wind(n){for(let e of[-.55,.55])rt("eye",ye(Pt(n.at,n.across,e),.2),In,.95,n.lead+.1,{flat:!1,spin:0,on:n.me});Gn(n.at,In,10,.3,n.lead,{close:3.2,turns:1,size:.2,on:n.me})},hit(n){mi(n.to,In,50,.9,{radius:1.3,height:1,turns:1.5,inward:!0,size:.09}),Ge(n.to,In,1.8,.36),ke(.25,()=>Ie(n.to,16774084,20,1.4,{rise:.5,gravity:.5,spread:.6,size:.06}))}},petalynx:{wind(n){mi(n.home,kl,40,n.lead+.2,{radius:.7,height:.9,turns:2,size:.11}),un(n.at,.5)},hit(n){[0,1,2].forEach(e=>ke(e*.07,()=>qt(n.to.clone().add(Z((e-1)*.22,(1-e)*.12,0)),e===1?16777215:kl,1.9,-.9+e*.25,.2,.9))),rt("rose",n.ground,kl,2.2,1.5,{spin:.5}),Ie(n.to,kl,28,1.2,{spread:.9,rise:1.4,gravity:2,size:.09}),un(n.to,1.1)}},verdantler:{wind(n){let e=ye(n.at,.45);for(let t of[-1,1])Eh(e,e.clone().add(Z(t*.8,1.3,0)),Mn,n.lead+.15,2,!0,n.me);Ie(e,In,12,n.lead,{rise:1.2,gravity:-.3,spread:.4,size:.07})},hit(n){Ft(n.to,Mn,16,2.2,.4,.1),un(n.to,1.3),Ge(n.to,In,1.8,.32),ge(n.ground,Mn,1.9,.7),[0,1,2,3].forEach(e=>ke(e*.06,()=>xs(Pt(n.ground,n.dir,(e-.5)*.5),"grove",.9)))}},oldbough:{wind(n){Np(n.home,n.ground,o1,n.lead,"grove"),Ti(n.ground,Mn,18,n.lead+.6,{radius:1.2,height:2.6,speed:.5,length:.12}),ge(n.home,o1,1.7,.7)},hit(n){n1(n.ground,3103260,1.7,1),un(n.to,1.4),ge(n.ground,Mn,2,.8),St(n.ground),Ie(n.to,In,14,1.4,{rise:.8,gravity:.4,spread:.7,size:.07})}},sylvara:{wind(n){rt("rose",n.home,In,2,n.lead+.4,{spin:.4}),Ln(ye(n.at,.4),Mn,n.lead,.7),Ie(n.at,In,12,n.lead+.2,{rise:.9,gravity:-.2,spread:.6,size:.06})},hit(n){Sr(ye(n.at,.4),Pt(n.to,n.dir,1.6),In,.26,.36),ut(n.to,In,1.5,.35),ge(n.ground,Mn,1.8,.7),un(n.to,.9,!0),[0,1,2].forEach(e=>ke(.08+e*.1,()=>{let t=vs(n.ground,.85,e*2.1+.4);rt("rose",t,e===1?kl:Mn,.95,1.3,{spin:.8}),Ie(ye(t,.1),In,6,.9,{rise:.9,gravity:.3,spread:.2,size:.06})}))}},heartwood:{wind(n){rt("rose",n.home,Mn,2.8,n.lead+.8,{spin:.3}),Ie(n.at,In,30,n.lead+.3,{rise:2,gravity:-.4,spread:.5,size:.08}),mi(n.home,Mn,40,n.lead+.2,{radius:.9,height:1.6,turns:1})},hit(n){let e=ye(n.ground,2.05);Sr(n.ground,ye(n.ground,2.2),Mn,.75,1.1),xs(n.ground,"grove",1.5),Gn(e,In,12,.3,1.1,{close:4.2,turns:.4,size:.75,tilt:.25}),Gn(e,Mn,9,.2,1.1,{close:4.4,turns:-.3,size:.6,rise:.25,tilt:.25}),un(e,2.2,!0),Ge(n.to,In,2.4,.4),ge(n.ground,Mn,2.6,.8),ke(.35,()=>Ti(n.ground,In,34,1.5,{radius:1.6,height:3,speed:.7,length:.14})),ke(.3,()=>{ge(n.home,Mn,1.8,.9),ge(n.home,16777215,1.1,.6)})}},yggrum:{wind(n){_n(n.home,Mn,10,1.4,1.8),mi(n.home,Mn,50,n.lead+.2,{radius:1,height:2,turns:1.2}),Ln(ye(n.at,.5),In,n.lead,1),un(n.at,1.2)},hit(n){_n(n.ground,Mn,12,1.8,3),St(n.ground),Ge(n.to,In,2.4,.38),xs(n.ground,"grove",1.2),un(n.to,1.5),ke(.3,()=>{gt(.5,.45),zt("slam",n.me.id),n1(n.ground,3103260,1.9,1.35),ge(n.ground,Mn,3.1,.9),ge(n.ground,16777215,2.2,.6),Ge(n.to,Mn,3.2,.45),St(n.ground),un(ye(n.to,.4),2,!0)})}},vexara:{wind(n){Xt(n.at,n.to,wn,1.2,.1,n.lead+.15,1.1),Xt(n.at,n.to,Ai,.4,.07,n.lead+.15,-1.1),jt(n.at,Bi,5,n.lead+.2,.8)},hit(n){Gn(n.to,wn,8,.8,.7,{map:zh,size:1.1,turns:1.6,face:!0,close:.55,tilt:.35}),Gn(n.to,At,5,.5,.6,{map:zh,size:.8,turns:-1.2,face:!0,tilt:-.3}),ut(n.to,At,1.6,.4),jt(n.to,Bi,6,1,.9)}},mirrow:{wind(n){let e=Pt(n.to,n.dir,-.45);rt("pane",e,At,1.8,n.lead+.03,{flat:!1,spin:0,grow:.5}),Zn(e,At,1.2,n.lead*.6)},hit(n){Rh(n.to,At,26,1,1.9),ut(n.to,16777215,1.9,.3),Ge(n.to,wn,1.7,.3),qt(n.to,At,2.2,2.2,.22),[0,1,2].forEach(e=>ke(e*.06,()=>Pr(n.to.clone().add(Z((e-1)*1.3,1.5-.3*e,.4)),n.to,e%2?Ai:At)))}},somnol:{wind(n){rt("moon",ye(n.to,1.35),At,1.1,n.lead+.9,{flat:!1,spin:0,rise:.25}),Ti(n.ground,At,16,n.lead+.8,{radius:1.1,height:2.4,speed:.35,length:.08}),jt(n.to,wn,4,n.lead+.3,.6)},hit(n){[0,1].forEach(e=>ke(e*.16,()=>Ge(n.to,e?wn:At,1.6+e*1.2,.6))),Yn(n.ground,Bi,1.5),ge(n.ground,wn,2.1,.9),rt("stars",n.ground,At,2,1.6,{spin:.3}),Ie(n.to,At,22,1.8,{rise:.7,gravity:-.3,spread:.5,size:.07}),jt(n.to,Bi,6,1.4,.9)}},revenor:{wind(n){let e=ye(n.at,.75);rt("eye",e,Ai,1.3,n.lead+.2,{flat:!1,spin:0,on:n.me}),Ge(e,wn,1.6,n.lead)},hit(n){for(let e of[-.22,.22])qt(Pt(n.to,n.across,e),At,2,Math.PI/2+e,.22,.5);ut(n.to,Ai,1.4,.3),jt(n.to,Bi,5,1,.8),ke(.14,()=>{for(let e=0;e<4;e++)zi(n.to,ye(n.at,.2),e%2?Ai:wn,.5,{arc:.5+e*.25,bend:(e-1.5)*.5,size:.26,delay:e*.05})}),ke(.7,()=>ut(ye(n.at,.2),Ai,1,.3))}},noctilus:{wind(n){Gn(n.at,At,10,1.5,n.lead+.2,{map:Bh,size:.3,turns:.6,tilt:.3}),jt(n.at,Bi,5,n.lead+.2,1)},hit(n){qt(n.to,wn,3.6,0,.32,2.2),Ft(n.to,At,14,2,.4,.1),ke(.2,()=>{qt(n.to,At,3.9,Math.PI,.34,-2.2),Ge(n.to,At,2.2,.36),Ie(n.to,At,24,1.2,{spread:1.2,rise:.8,gravity:.6,size:.08}),gt(.2,.2),zt("impact",n.me.id)})}},umbralisk:{wind(n){[-1,1,0].forEach((e,t)=>ke(t*n.lead/4,()=>rt("eye",ye(Pt(n.at,n.across,e*.7),e?.55:.95),e?wn:Ai,1,n.lead+.3,{flat:!1,spin:0,on:n.me}))),jt(n.at,Bi,8,n.lead+.3,1.2),_n(n.home,Bi,6,1.2,1.6)},hit(n){[-1,1,0].forEach((e,t)=>ke(t*.13,()=>{Pr(ye(Pt(n.at,n.across,e*.9),e?.5:1),n.to,e?wn:Ai),r1(Pt(n.to,n.across,e*.25),e?wn:Ai,e?1.7:2.7,.28),ke(.12,()=>{ut(n.to,At,e?1.2:2.1,.3),gt(e?.14:.4,e?.12:.4),e||zt("impact",n.me.id)})})),ke(.42,()=>{on(n.ground,wn,.9),Ge(n.to,wn,2.8,.42),Yn(n.ground,Bi,2),jt(n.to,Bi,8,1.4,1.2),Ie(n.to,At,24,1.4,{rise:.8,gravity:-.4,spread:.8,size:.075})})}},lunessa:{wind(n){rt("moon",ye(Pt(n.at,n.dir,-.3),.85),At,1.5,n.lead+.3,{flat:!1,spin:0,rise:.3,on:n.me}),Gn(ye(n.at,.2),Ai,8,.9,n.lead+.3,{turns:.8,size:.22,tilt:.5,on:n.me}),rt("stars",n.home,wn,2.4,n.lead+.6,{spin:.3}),zi(ye(n.at,1.7),n.to,At,n.lead,{arc:1.5,size:.8,tail:26})},hit(n){qt(n.to,At,3.4,.9,.34,1.4),rt("moon",ye(n.to,.2),At,2,.5,{flat:!1,spin:0,grow:.2}),rt("rune",n.ground,wn,2.8,1.8,{spin:-.8}),Ti(n.ground,At,30,1.4,{radius:1.5,height:3,speed:.8}),Ge(n.to,At,2.6,.42),Ie(n.to,Ai,18,1.5,{rise:.9,gravity:-.3,spread:.9,size:.08})}},nihilune:{wind(n){let e=ye(n.to,1.12);rt("eye",e,wn,2.2,n.lead+.8,{flat:!1,spin:0,grow:.5}),Ln(e,Ai,n.lead,1.2),mi(n.to,At,60,n.lead,{radius:1.8,height:1.4,turns:1.2,inward:!0,size:.08})},hit(n){let e=ye(n.to,1.12);Sr(e,n.ground,wn,.9,.55),rt("disc",n.to,525327,1.9,.5,{flat:!1,dark:!0,spin:0,grow:.6}),Yn(n.ground,Bi,2.2),jt(n.to,Bi,8,1.4,1.2),ke(.34,()=>{Ge(n.to,At,3.4,.5),Ft(n.to,wn,26,2.8,.5,.1),Rh(n.to,Ai,18,1,1.8),Zn(n.to,At,2.4,.4),gt(.45,.4),zt("impact",n.me.id)})}},tuffel:{wind(n){Co(n.home,n.dir.z<0,n.lead+.5),St(n.home),rt("keyhole",ye(n.at,.1),Wt,.8,n.lead+.1,{flat:!1,spin:0,on:n.me}),Ln(n.at,Wt,n.lead,.5)},hit(n){Co(n.ground,n.dir.z>0,1.1),Ge(n.to,bs,1.9,.32),St(n.ground),Ft(n.to,Wt,10,1.5,.35,.2),jt(ye(n.ground,.25),10335432,5,.9,.9),ke(.1,()=>St(Pt(n.ground,n.dir,.4)))}},keystone:{wind(n){i1(n.ground,n.lead,1,cn),rt("keyhole",n.ground,cn,1.7,n.lead+.6,{spin:0}),ge(n.home,cn,1.4,.6)},hit(n){St(n.ground),Ge(n.to,bs,2,.34),ge(n.ground,cn,2,.7),on(n.ground,cn,.5),jt(ye(n.ground,.25),10335432,5,.9,.9),gt(.25,.2)}},gearling:{wind(n){rt("gear",ye(Pt(n.at,n.across,.5),.25),Wt,1,n.lead+.1,{flat:!1,spin:7,on:n.me}),rt("gear",ye(Pt(n.at,n.across,-.45),.55),Wt,.7,n.lead+.1,{flat:!1,spin:-10,on:n.me}),rt("clock",n.ground,Wt,2.3,n.lead+1,{spin:5})},hit(n){rt("gear",n.to,16769704,2.2,.55,{flat:!1,spin:16,grow:.15}),Ft(n.to,Wt,14,1.9,.4,.2),[0,1,2].forEach(e=>ke(e*.09,()=>{Sn(n.to,Wt,Yt(20),1.3,.5),qt(n.to,Wt,1.6,e*2.1,.16,1.2),gt(.1,.08)}))}},wardstone:{wind(n){rt("rune",n.home,cn,2.2,n.lead+.6,{spin:.8}),yp(n.home,cn,.9,n.lead+.3)},hit(n){rt("rune",n.ground,cn,2.5,1.6,{spin:-1}),Ge(n.to,bs,2,.36),ut(n.to,cn,1.4,.3),St(n.ground),[0,1,2,3].forEach(e=>ke(e*.06,()=>on(vs(n.ground,.7,e*Math.PI/2+.6),cn,.7)))}},colossum:{wind(n){St(n.home),ge(n.home,bs,2,.6),gt(.15,.1),Ln(ye(n.at,.5),cn,n.lead,.8),_n(n.home,cn,5,1,1.4)},hit(n){_n(n.ground,cn,9,1.5,2.4),St(n.ground),Ge(n.to,bs,2,.34),Np(n.ground,Pt(n.ground,n.dir,2.2),cn,.45,"bastion"),ke(.26,()=>{gt(.4,.35),zt("slam",n.me.id),ge(n.ground,16777215,2.6,.6),ge(n.ground,cn,3.2,.8),Ge(n.to,cn,2.8,.4),St(Pt(n.ground,n.dir,.5))})}},bastior:{wind(n){rt("hex",ye(Pt(n.at,n.dir,.45),.2),cn,2.1,n.lead+.05,{flat:!1,spin:0,grow:.6}),yp(n.home,cn,1.15,n.lead+.3);for(let e of[-.9,.9])on(Pt(n.home,n.across,e),Wt,n.lead+.5)},hit(n){rt("hex",n.to,16777215,3.4,.4,{flat:!1,spin:0,grow:.25}),Ge(n.to,cn,2.8,.4),ke(.1,()=>Ge(n.to,bs,3.6,.45)),Ft(n.to,cn,24,2.6,.5,.15),Co(n.ground,n.dir.z>0,1.2),St(n.ground),_n(n.ground,cn,8,1.5,2.2),ke(.2,()=>{ge(n.home,Wt,2,.9),ge(n.home,16777215,1.2,.6)})}},aegisaur:{wind(n){rt("keyhole",ye(n.at,.45),Wt,1.5,n.lead+.2,{flat:!1,spin:0,on:n.me}),_n(n.home,Wt,8,1.3,1.8),Ln(ye(n.at,.3),Wt,n.lead,1)},hit(n){for(let e of[-.5,0,.5])Sr(ye(Pt(n.at,n.across,e),.3),Pt(n.to,n.dir,1.2),e?cn:Wt,.2,.4);rt("keyhole",n.ground,Wt,2.8,1.8,{spin:-1.5}),xs(n.ground,"bastion",1.3),Ge(n.to,Wt,2.6,.4),ke(.25,()=>{ge(n.ground,Wt,2.6,.7),St(n.ground)})}},citadrel:{wind(n){g_(n.ground,Wt,1.25,n.lead+1.7),i1(n.ground,n.lead,1.3,Wt),_n(n.home,Wt,6,1.1,1.6)},hit(n){St(n.ground),_n(n.ground,Wt,12,1.9,3),Ge(n.to,bs,3,.42),jt(ye(n.ground,.3),10335432,8,1.2,1.3),gt(.3,.25),m_(n.ground,1.25).forEach((e,t)=>{zi(e,n.to,Wt,.24,{arc:.5,size:.3,rock:!0,delay:t*.05,tail:10}),ke(.24+t*.05,()=>{ut(n.to,Wt,.9,.25),Sn(n.to,Wt,Yt(10),1,.4),gt(.08,.06)})})}},solette:{wind(n){let e=ye(n.at,.1);Ie(e,sn,26,n.lead+.3,{rise:1.6,gravity:-.5,spread:.35,size:.08}),Ln(e,Hn,n.lead,.6),Zn(e,_a,1.2,n.lead)},hit(n){rt("sun",n.to,sn,2.3,.55,{flat:!1,spin:1.5}),Gn(n.to,Hn,12,.2,.6,{close:7,turns:.3,size:.26}),on(n.ground,sn,.6),ut(n.to,Hn,1.7,.35),Ie(n.to,sn,20,1.3,{rise:1.2,gravity:2.2,spread:.9,size:.08})}},auroram:{wind(n){for(let[e,t,i]of[[8058304,1.9,.9],[7329535,2.3,0],[12165375,2,-.9]])Xt(n.home,n.ground,e,t,.16,n.lead+.6,i);Ie(n.at,8058304,12,n.lead+.2,{rise:1.4,gravity:-.3,spread:.5,size:.07})},hit(n){mi(n.to,Va,44,.7,{radius:.9,height:.2,turns:2,inward:!0}),Ti(n.ground,8058304,22,1.2,{radius:1.2,height:3,speed:.8,length:.6}),Ti(n.ground,12165375,16,1.2,{radius:1.4,height:3,speed:.6,length:.6}),Ge(n.to,Va,2,.36),ge(n.ground,8058304,2,.8),ut(n.to,Hn,1.4,.3)}},prismane:{wind(n){let e=ye(n.at,.5);Ln(e,16777215,n.lead,1),Sr(ye(n.at,3.4),e,16777215,.22,n.lead+.05)},hit(n){N_.forEach((e,t)=>{ke(t*.05,()=>Ge(n.to,e,1.2+t*.45,.4)),ge(n.ground,e,1.2+t*.35,.7)}),Rh(n.to,16777215,20,.9,1.7)}},heliora:{wind(n){let e=ye(n.at,.3);rt("sun",Pt(e,n.dir,-.3),_a,2,n.lead+.3,{flat:!1,spin:.8});for(let t=0;t<7;t++)zi(e,n.to,t%2?sn:_a,n.lead,{arc:.5+Math.abs(t-3)*.12,bend:(t-3)*.42,size:.26,tail:12})},hit(n){for(let e=0;e<7;e++)ke(e*.02,()=>ut(n.to.clone().add(Z((e-3)*.1,(e%3-1)*.14,0)),e%2?sn:Hn,.8,.25));Ft(n.to,sn,12,1.8,.4,.3),un(n.to,1,!0),ke(.25,()=>{ge(n.home,_a,1.7,.9),Ie(n.at,sn,14,1.2,{rise:.9,gravity:-.4,spread:.4,size:.07})})}},zenithar:{wind(n){let e=ye(n.to,1.02);d_(e,_a,1.05,n.lead+.6),Ft(e,sn,10,1.3,n.lead,0)},hit(n){Sr(ye(n.to,1.02),n.ground,sn,.4,.36),qt(n.to,Hn,2.6,.8,.24,1.1),qt(n.to,sn,2.6,Math.PI-.8,.24,-1.1),Ft(n.to,sn,18,2.2,.45,.2),Ge(n.to,_a,2,.34),Yn(n.ground,_a,1.2)}},astralon:{wind(n){rt("stars",ye(Pt(n.at,n.dir,-.4),1.1),Va,2.8,n.lead+.4,{flat:!1,spin:.15,grow:.7,on:n.me}),Gn(ye(n.at,.3),sn,3,.75,n.lead+.2,{turns:1.2,size:.34,tilt:.4,on:n.me}),Gn(ye(n.at,.3),Va,2,1.05,n.lead+.2,{turns:-.9,size:.24,tilt:-.3,on:n.me}),Ln(ye(n.at,.3),Va,n.lead,.9)},hit(n){let e=ye(n.ground,.5);mi(e,Va,90,1.1,{radius:1.9,height:.15,turns:1.3,inward:!0,size:.09}),mi(e,12165375,50,1.1,{radius:1.5,height:.1,turns:1.6,inward:!0}),rt("stars",n.ground,Va,3,1.8,{spin:.6}),ut(n.to,Hn,2.2,.45),Ge(n.to,sn,2.8,.42),[0,1,2].forEach(t=>{let i=vs(n.ground,.7,t*2.1);_p(ye(i,.2),t?Va:sn,.3,{size:.6,delay:.08+t*.12,lean:Z(-1+t,4.6,-.5)}),ke(.38+t*.12,()=>{ut(ye(i,.3),Hn,1.4,.3),Ge(ye(i,.3),Va,1.4,.3),gt(.14,.1)})})}},solarch:{wind(n){rt("sun",n.home,_a,3,n.lead+.8,{spin:1.2}),rt("sun",ye(n.to,.85),sn,1.3,n.lead+.2,{flat:!1,spin:.6,rise:.45,grow:.8}),Gn(ye(n.at,.1),sn,10,.4,n.lead,{close:2.5,upright:!0,size:.3,turns:.3,on:n.me})},hit(n){Sr(ye(n.to,3.2),n.ground,sn,1.3,.7),rt("sun",n.ground,sn,3.2,1.6,{spin:2}),_n(n.ground,_a,12,1.8,2.6),on(n.ground,Hn,.9),Ft(n.to,sn,28,2.8,.5,.4),Gn(n.to,Hn,14,.3,.6,{close:7,size:.3,turns:.2}),Yn(n.ground,_a,1.9)}},novaryn:{wind(n){let e=ye(n.at,.35);Ge(ye(n.at,.75),Hn,1.5,n.lead),qt(e,Hn,3,.5,n.lead,-.8),qt(e,Hn,3,Math.PI-.5,n.lead,.8),Ie(n.at,Hn,24,n.lead+.3,{rise:1.8,gravity:-.6,spread:.6,size:.07})},hit(n){[0,1,2,3].forEach(e=>ke(e*.09,()=>{let t=e===3,i=t?n.ground:vs(n.ground,.8,e*2.1+.5);Eh(ye(i,4).add(Z((e-1.5)*.5,0,0)),ye(i,.1),t?16777215:sn,.26,t?3:1),ut(ye(i,.25),Hn,t?2.2:1,.3),gt(t?.35:.1,t?.3:.08)})),ke(.3,()=>{Zn(n.to,Hn,3,.5),[0,1,2].forEach(e=>ke(e*.07,()=>Ge(n.to,e%2?sn:16777215,2+e,.45))),Ft(n.to,Hn,30,3,.55,.2),Ti(n.ground,sn,30,1.3,{radius:1.7,height:3.2})})}}};function l1(n,e,t,i){let a=Z(e.home.x-n.home.x,0,e.home.z-n.home.z).normalize();return{me:n,foe:e,hue:t,lead:i,at:Ne(n),to:Ne(e),home:n.home.clone(),ground:e.home.clone(),dir:a,across:Z(a.z,0,-a.x)}}function L1(n){let e=li[n.id].rarity,t=kn(n.id);e==="legendary"?(de.matches||(lt.dataset.awakening="",_s=It()+1.1),So(.3,.35),gt(.5,.6),on(n.home,t,1.2),ut(Ne(n),t,2.3,.5),Ft(Ne(n),t,Yt(24),2.2,.55),ge(n.home,16777215,2.2,.55),jp(li[n.id].faction,Ne(n),n.home,1,t)):e==="epic"?(gt(.25,.3),on(n.home,t,.9),ge(n.home,t,1.7,.6),Ft(Ne(n),t,Yt(12),1.5,.45)):e==="rare"&&ge(n.home,t,1.35,.55)}function F_(n,e,t){let i=e.target,a=n.id,r=oa(a),s=kn(a),o=r.ranged&&!!n.rig,l=o?.74:.59,c=Math.max(.01,n.home.distanceTo(i.home)),h=Math.max(0,(n.rig?.nose??.5)-.5)*.8+Math.max(0,(i.rig?.nose??.5)-.5)*.5,u=o?.07:e.close?1-(r.gap*(r.staged?1.12:1)+(an[a]?.scale??1)*.12+h)/c:a==="ombi"?.4:a==="tuffel"?.11:(an[a]?.reach??.24)*.81,d=wp[r.kind]??wp[an[a]?.profile]??wp.core,f=o?.4:r.heavy?.36:.46,p=Ae(t/.3),v=Xe((t-f)/(l-.59+.59-f)),m=v*v*(3-2*v)*v;if(r.combo&&e.close&&!e.brief){let K=Ae((t-.33)/.09),re=Ae((t-.43)/.06),ie=Ae((t-.5)/.09);m=K*.95-re*.15+ie*.2}let g=Math.sin(Xe((t-l)/.09)*Math.PI),b=Ae((t-l-.09)/.3),x=(m*(1+.06*g)-d.pull*p*(1-m))*(1-b),y=de.matches?0:u*x*(e.together?.52:1),M=Math.sin(v*Math.PI);n.stretch=de.matches?null:[1+.07*p*(1-v)-.09*M+.05*g,1-.12*p*(1-v)-.07*M+.07*g,1+.05*p*(1-v)+.24*M-.15*g];let _=n.home.clone().lerp(i.home,y),S=Math.atan2(i.home.x-n.home.x,i.home.z-n.home.z);if(a==="ombi"&&!de.matches&&(_.x+=Math.cos(S)*x*.27,_.z-=Math.sin(S)*x*.27),d.side&&!de.matches){let K=Math.sin(Xe((t-.4)/.22)*Math.PI)*d.side*(r.staged?n.side?-1:1:r.side);_.x+=Math.cos(S)*K,_.z-=Math.sin(S)*K}let C=1,P=S;if(r.kind==="blink"&&e.close&&!de.matches){let K=Ae((t-.28)/.1)*(1-Ae((t-.46)/.07)),re=Ae((t-.7)/.08)*(1-Ae((t-.84)/.09));C=Math.max(.001,1-Math.max(K,re)),t>.4&&t<.8?(_.copy(n.home).lerp(i.home,u),_.x+=Math.cos(S)*.42*r.side,_.z-=Math.sin(S)*.42*r.side,P=Math.atan2(i.home.x-_.x,i.home.z-_.z)):_.copy(n.home)}_.y=Et.heightAt(_.x,_.z)+.023;let N=Xp(n),H=Ae(t/.3)*(1-Ae((t-l-.08)/.33)),G=Math.atan2(Math.sin(P-N),Math.cos(P-N)),q=N+G*H;if(n.rig){let K=o?t<.5?t*1.18:.59+(t-.5)*.82:t,re=o?.22*Ae(t/.42)*(1-Ae((t-.5)/.12)):0,ie=de.matches?0:re+(o?0:Math.sin(Xe((t-.43)/.24)*Math.PI)*Math.max(an[a].leap,d.lift?.16:0)*(d.lift??1)),ae=Ae(v);n.spin=de.matches||!d.spin||o?0:Math.PI*2*ae*(r.staged?n.side?-1:1:r.side);let he=de.matches?0:o?-.16*Ae(t/.4)*(1-Ae((t-.47)/.06))+.2*Math.sin(Xe((t-.47)/.2)*Math.PI):(d.pitch??0)*M-.1*p*(1-v)+(d.tumble?Math.PI*2*ae:0);Cr(n,_,"attack",K,C,q,ie,he)}else n.card.group.position.copy(_),n.card.group.rotation.x=.03+x*.46*(n.side?1:-1);hn(e,"gather",e.close&&!!n.rig&&t>=.03,()=>zt("charge",a)),hn(e,"swing",t>=(e.warp&&!o?e.warp.from-.03:.24),()=>{n.rig&&zt("swing",a),a!=="tuffel"&&a!=="skifer"&&!e.close&&Pr(Ne(n),Ne(i),s),o&&Ln(Ne(n).add(Z(0,.2,0)),r.hue,e.beats?e.beats.windUp*.5*Un:(.5-.24)*e.seconds)}),hn(e,"loose",o&&t>=.5,()=>{P_(n,i,r,e.beats?e.beats.travel*Un:(l-.5)*e.seconds),zt("strike-accent",a)}),hn(e,"vanish",r.kind==="blink"&&e.close&&t>=.3,()=>{jt(Ne(n),r.hue,5,.6,.6),ut(Ne(n),r.echo,.9,.25)}),hn(e,"appear",r.kind==="blink"&&e.close&&t>=.46,()=>{ut(Ne(n),r.hue,1.1,.25),Ie(Ne(n),r.echo,14,.6,{spread:.5,rise:.6,gravity:-.4,size:.08})}),hn(e,"touch",r.combo&&e.close&&!e.brief&&t>=.41,()=>{i.hit={start:Le,fallen:!1,from:n.home.clone(),soft:!0},qt(Ne(i).lerp(Ne(n),.25),r.echo,.9*r.grade,r.roll-1.2,.18,.5),H0(.03),zt("swing",a)}),hn(e,"slam",t>=.56&&a==="tuffel",()=>{ge(_,s,1.77,.63),ge(_,12642047,2.12,.7),Sn(_,s,31,1.52,.72),St(_),gt(.55),zt("slam",a)}),hn(e,"shale",t>=.53&&a==="skifer",()=>{ge(_,s,1.22,.45),St(_),zt("slam",a)}),hn(e,"branches",t>=.42&&a==="mossum",()=>{let K=_.clone().lerp(i.current,.45).add(Z(0,.64,0));un(K,1.04)}),hn(e,"signature",t>=.49&&r.staged&&!e.brief,()=>k_(n,i));let B=de.matches||e.brief?null:O_[a],$=li[a].rarity==="legendary";hn(e,"grand",t>=.3&&!e.brief&&!!(B||Nl[a]&&n.rig),()=>{if(So(B&&$?.52:.34,B&&$?.3:.4),(!B||Nl[a])&&on(n.home,s,.9),ge(n.home,s,B&&$?1.9:1.5,.6),!B)return;$&&!de.matches&&(lt.dataset.awakening="",_s=It()+1.05,gt(.1,.5),ge(n.home,16777215,1.3,.45));let K=n.rig?e.seconds??(e.close?1.5:1.14):.73,re=Ct.clamp(((e.warp?e.warp.b:l)-Xe((Le-e.start)/K))*K,.2,1.3);B.wind(l1(n,i,s,re))}),hn(e,"contact",t>=l,()=>{let K=e.hit.damage[i.side],re=Xe((K+(e.hit.fallen[i.side]?2:0))/5),ie=e.close&&i.motion?.type==="attack"&&i.motion.target===n&&!i.motion.events.has("contact"),ae=e.hit.fallen[i.side]&&!ie;i.hit={start:Le,fallen:ae,from:n.home.clone(),power:Xe(K/4)},e.hit.fallen[i.side]&&ie&&(i.doomed={from:n.home.clone(),hit:e.hit}),Nl[a]&&n.rig&&!e.brief&&(Nl[a](n,i,s),gt(.45,.5)),B&&(B.hit(l1(n,i,s,0)),gt($?.5:.3,$?.6:.35),$&&(Zn(Ne(i),s,2.6,.45),e.finale||So(.42,.34))),e.finale&&(So(.95,.18),gt(.9,1),ut(Ne(i),16777215,2.2,.45),Ft(Ne(i),s,Yt(26),2.4,.55),ge(i.home,16777215,2.6,.6)),H0(e.close?ae?.25:K>=3?.17:.12:ae?.13:K>=3?.09:.06),e.close&&ae&&!e.finale&&So(.25+.32,.3),gt(ae?.8:.22+K*.13,ae?.9:.25+K*.12),I_(n,i,K,ae,o?.08:.3),n.rig&&!de.matches&&C_(n,i,r,re),window.Animyth.soundscape?.impactLayer?.(Xe((K+(ae?2:0))/5)),d.lift>2.5&&(gt(.35),St(i.home)),n.rig&&zt(r.heavy||r.kind==="erupt"?"slam":"impact",a),i.rig&&ae&&zt("fall",i.id),e.hit.fallen[i.side]&&!e.hit.fallen[n.side]&&(n.cheer=Le+(e.beats?.55*Un:(1-l)*(e.seconds??1.5)+.12)),qp(e.hit,i.side,ie),e.close&&(C1(i,K),R_(i,K,e.hit.fallen[i.side]||K>=3))})}function B_(n,e,t){let i=kn(n.id);if(n.rig?Cr(n,n.home,"wake",t):n.card.glowFace.material.opacity=.1+Math.sin(Math.PI*t)*.52,hn(e,"charge",t>.11,()=>{ge(n.home,i,1.17,.73),n.rig&&zt("charge",n.id)}),hn(e,"dim",t>.05,()=>{de.matches||(lt.dataset.awakening="",_s=It()+1.25)}),!de.matches&&t>.11&&t<.53){let a=Ae((t-.11)/.42);n.stretch=[1+.05*a,1-.07*a,1+.05*a],Cr(n,n.home.clone().add(Z(Math.sin(Le*83)*.012*a,0,0)),"wake",t)}else if(!de.matches&&t>=.53){let a=Math.exp(-7*(t-.53))*Math.cos(28*(t-.53));n.stretch=[1-.1*a,1+.22*a,1-.1*a],Cr(n,n.home,"wake",t)}hn(e,"awake",t>.53,()=>{let a=Ne(n);So(.42,.22),gt(.7,1),ut(a,i,2.6,.5),on(n.home,i,1.1),Ft(a,i,22,2.2,.5),jp(li[n.id].faction,a,n.home,1,i),ge(n.home,16777215,2.3,.5),ge(n.home,i,1.65,.69),Zn(a,i,1.75,.65),Sn(a,i,37,1.36,.74),n.id==="tuffel"&&Co(n.home,n.side),n.id==="mossum"&&un(Ne(n),1.42),n.rig&&zt("awake",n.id);for(let r of e.neighbours??[])Pr(Ne(n),Ne(r),i)})}function z_(n){n.home.lerp(n.wanted,de.matches?1:.22),n.stride=0;let e=n.stance;if(e&&!de.matches){let u=Ae((Le-e.start)/e.walk),d=Ae((Le-e.out)/e.back),f=u*(1-d);n.home.copy(n.wanted).lerp(e.mark,f),n.home.y=Et.heightAt(n.home.x,n.home.z)+.018;let p=u<1?u:d>0&&d<1?d:0;n.stride=p?Math.abs(Math.sin(p*Math.PI*3))*Math.sin(p*Math.PI):0,d>=1&&(n.stance=null)}else e&&(n.stance=null);n.current.copy(n.home),n.stretch=null,n.spin=0;let{card:t,contact:i,rig:a,motion:r,unit:s}=n;if(t.group.position.copy(n.home),t.group.scale.setScalar(a?1:.7),t.group.rotation.set(.025,n.side===0?.1:-.095,0),t.glowFace.material.opacity=s.awake?.22:.057,t.front.material.color.setScalar(1),t.group.visible=!a,a?.threshold&&!r?.entrance&&(a.threshold.constant=1e3),a&&r?.type==="enter")t.group.visible=Le>=r.start,a.root.visible=!1,i.visible=!1;else if(a){let u=n.hit?Xe((Le-n.hit.start)/.48):0,d=n.hit?.fallen?Ae((Le-n.hit.start)/(n.stance?1.05:.47)):0,f=n.cheer&&!n.hit?.fallen&&!n.doomed&&!de.matches?(Le-n.cheer)/1:-1,p=f>0&&f<1&&!(u>0&&u<1),v=n.hit?.fallen?"fall":u>0&&u<1?"hit":p?"cheer":"idle",m=v==="fall"&&!de.matches?Ae((d-.45)/.55):0;if(m>0&&!n.hit.released){n.hit.released=!0;let b=kn(n.id),x=Ne(n);ut(x,b,1.5,.42),Ie(x,b,34,1.25,{spread:.55,rise:1.5,gravity:-.5}),Ie(x,16777215,12,.9,{spread:.3,rise:2.1,gravity:-.8,size:.07}),n.stance&&i_(n,x,b)}let g=v==="idle"?Q_(n):null;if(Cr(n,n.home,g?.action??v,g?g.at:v==="fall"?d:p?f:u,1-m,g?.direction,m*.5+n.stride*.11+(p?Math.abs(Math.sin(f*Math.PI*2))*.34*(1-f*.45):0)+(g?.leap??0),g?.lean??0),p&&!n.cheered){n.cheered=!0;let b=oa(n.id).hue;ge(n.home,b,1.4,.6),Ie(Ne(n),oa(n.id).echo,26,1.1,{spread:.7,rise:1.8,gravity:2.2,size:.09}),Ft(Ne(n),b,Yt(10),1.4,.4,.6),zt("awake",n.id),n.stance&&(window.Animyth.soundscape?.cry?.(n.id,{volume:.7}),C1(n,0,!0))}}else i.position.copy(n.home).add(Z(0,.013,0)),i.scale.setScalar(.77),i.visible=!0;if(!r||Le<r.start)return;let o=Le-r.start,l=r.type==="enter"?r.entrance?r.entrance.profile.seconds:1.63:r.type==="attack"?a?r.seconds??(r.close?1.5:1.14):.73:a?1.28:.7,c=de.matches?1:Xe(o/l),h=r.warp&&c<1?r.warp.at(c):c;r.entrance?D_(n,r,h):r.type==="enter"&&L_(n,r,h),r.type==="attack"&&F_(n,r,h),r.type==="wake"&&B_(n,r,h),h>=1&&(n.motion=null,n.doomed&&(n.hit={start:Le,fallen:!0,from:n.doomed.from,power:1},qp(n.doomed.hit,n.side),n.rig&&zt("fall",n.id),n.doomed=null))}function G_(n,e){let t=null,i=null,a=[],r=[];if(Rr(""),n.name==="reveal"){let o=m1(n);for(let l of n.events.filter(c=>c.type==="play")){let c=Kt.get(l.side+"-"+l.id);if(c)if(c.rig){let h=o.find(u=>u.event===l);Uh(c,"enter",de.matches?0:h?.offset??l.side*.09),h&&(c.motion.entrance=I1(c),r.push({piece:c,entrance:c.motion.entrance,start:c.motion.start})),(!t||c.lane===Lo)&&(t=c)}else ge(c.home,kn(c.id),.68,.54),Sn(Ne(c),kn(c.id),12,.59,.55)}t&&Rr(Dn("stepsOut",{card:li[r[0]?.piece.id??t.id].name}));for(let l of n.events.filter(c=>c.type==="ability")){let c=Kt.get(l.side+"-"+l.id);if(c){if(l.id==="tuffel"){let h=c.motion?.entrance,u=h?c.motion.start-Le+2.1:.89;Je({duration:u,render(){},clear(){let d=h?c.home.clone().addScaledVector(h.across,1.04):c.home;Co(d,c.side,.72),zt("guard",c.id)}})}if(l.id==="bulo"&&ge(c.home,kn(c.id),1.22,.72),l.id==="brontik"&&ge(c.home,kn(c.id),1.25,.78),l.id==="rillik"||l.id==="cindervale"){let h=Kt.get(l.side+"-"+l.target);h&&Je({duration:1.17,render(){},clear(){let u=kn(c.id);Pr(Ne(c),Ne(h),u),ge(h.home,u,1.16,.65)}})}}}}else if(n.name==="awaken"){for(let o of n.events.filter(l=>l.type==="wake")){let l=Kt.get(o.side+"-"+o.id);l&&(Uh(l,"wake",.025),l.motion.neighbours=n.events.filter(c=>c.id===o.id&&c.side===o.side&&c.target).map(c=>Kt.get(o.side+"-"+c.target)).filter(Boolean),l.rig&&(!t||l.lane===Lo)&&(t=l))}t&&Rr(li[t.id].name+" \xB7 "+Ap(t.id,"wake"))}else if(n.name==="call")for(let[o,l]of n.events.entries()){let c=l.kind==="gale"?1-l.side:l.side;for(let h of l.ids??[]){let u=Kt.get(c+"-"+h);if(u)for(let[d,f]of[[1.1,1.1],[1.7,1.6],[2.3,2.1]])ge(u.home,Ny[l.kind],d,f+o*2.3)}}else if(n.name==="clash"){let o=Le;Pp=0,X_(n),a=(de.matches?[]:Vp(n)).map(c=>{let h=Hp(c),u={hit:c,plan:h,start:o,length:h.length,pieces:c.ids.map((d,f)=>Kt.get(f+"-"+d)).filter(Boolean)};if(o+=h.length,u.pieces.length===2){let[d,f]=u.pieces.map(g=>g.wanted),p=d.clone().lerp(f,.5),v=f.clone().sub(d).setY(0).normalize(),m=.92+((an[c.ids[0]]?.scale??1)+(an[c.ids[1]]?.scale??1))*.2;u.middle=p,u.pieces.forEach((g,b)=>{if(g.rig&&!g.rig.bulk){let y=new Nt().setFromObject(g.rig.root).getSize(Z(0,0,0));g.rig.bulk=Ct.clamp(Math.max(y.x,y.y,y.z)/1.25,1,2.2)||1}let x=p.clone().addScaledVector(v,(b?1:-1)*m);g.stance={mark:x,start:u.start,walk:h.walk??jh,out:u.start+h.length-.15*Un,back:h.back??M_}}),u.middle.y=Et.heightAt(p.x,p.z)}return u});let l=a[0]?.hit??n.events.find(c=>c.ids.some(Vi));l&&(i=l.lane,Rr(l.ids.filter(Vi).map(c=>Ap(c,"strike")).join(" \xB7 ")));for(let c of n.events){let h=c.ids.map((u,d)=>Kt.get(d+"-"+u));for(let[u,d]of h.entries()){let f=h[1-u];if((de.matches||!c.damage[1-u])&&qp(c,1-u),!d||!f||!c.damage[1-u])continue;let p=a.find(m=>m.hit===c),v=de.matches?0:(p?p.start-Le+p.plan.starts[u]:0)+(d.rig&&d.id==="ombi"?.04:0);Uh(d,"attack",v,f,c),d.motion.close=!!p,d.motion.seconds=p?p.plan.beats[u].seconds:__(d.id,!1),d.motion.warp=p&&d.rig?y_(d.id,p.plan.beats[u]):null,d.motion.beats=p?p.plan.beats[u]:null,d.motion.together=!!p?.plan.together,d.motion.brief=!!p?.plan.brief,d.doomed=null,d.cheer=null,d.cheered=!1,d.motion.finale=zp&&!!p&&p===a.at(-1)&&u===p.plan.order.at(-1)}}}else if(n.name==="score")for(let[o,l]of(e?.lanes??[]).entries()){let c=lp[o];l.winner&&ge(Z(c,Et.heightAt(c,0)+.04,0),Ah[l.winner===1?0:1],1.28,.63)}r=r.sort((o,l)=>o.start-l.start);let s=i===null?0:(Dl(0,i,0).z+Dl(1,i,0).z)*.5;a.length&&!de.matches?M1(a[0].hit):r.length||delete lt.dataset.shot,Vt=t||i!==null?{lane:t?.lane??i,depth:t?t.home.z+(n.name==="reveal"?t.side?-.31:.31:0):s,phase:n.name,duels:a,arrivals:r,began:Le,until:a.length?a.at(-1).start+a.at(-1).length+.25:Le+Dp(n)/1e3*Fl-.2}:null}function V_(n){if(mp.has(n))return mp.get(n);let e=document.createElement("canvas");e.width=200,e.height=300;let t=e.getContext("2d"),i=Oh[li[n].faction].color,a=t.createLinearGradient(0,0,180,270);a.addColorStop(0,"#705a3c"),a.addColorStop(.24,"#171b21"),a.addColorStop(.74,"#131822"),a.addColorStop(1,"#695137"),t.fillStyle=a,t.fillRect(0,0,200,300);for(let[s,o,l]of[[4,7,"#705130"],[10,3,"#f1bc72"],[20,2,i]])t.lineWidth=o,t.strokeStyle=l,t.beginPath(),t.roundRect(s,s,200-s*2,300-s*2,9),t.stroke();t.save(),t.translate(100,150);for(let s of[0,Math.PI/4])t.save(),t.rotate(s),t.strokeStyle=i,t.lineWidth=2,t.strokeRect(-33,-33,66,66),t.restore();t.strokeStyle="#ffdda3",t.lineWidth=4,t.beginPath(),t.moveTo(0,-29),t.quadraticCurveTo(22,-6,0,26),t.quadraticCurveTo(-30,9,0,-29),t.moveTo(0,-10),t.quadraticCurveTo(10,4,0,21),t.quadraticCurveTo(-12,10,0,-10),t.stroke(),t.restore();let r=new Cn(e);return r.colorSpace=$e,mp.set(n,r),r}function H_(n,e){if(aa&&(aa.removeFromParent(),aa.traverse(m=>{m.geometry?.dispose(),m.material?.map!==Nn&&!m.userData.sharedMap&&m.material?.map?.dispose(),m.material?.dispose()}),aa=null),!e||!mn[e.id]&&e.id!=="bulo")return;let{id:t,lane:i}=e,a=w1(i,n.sides[0].board[i].length),r=2617853;aa=new He,Ue.add(aa);let s=(m,g)=>new Ot({color:m,opacity:g,transparent:!0,side:Xn,depthWrite:!1,toneMapped:!1});if(mn[t]){let m=et(aa,new Ot({map:V_(t),toneMapped:!1}),new tn(.69,1.04),a.x,a.y+.011,a.z,!1);m.rotation.set(-Math.PI/2,0,P1(i,0)),m.userData.sharedMap=!0}if(t!=="bulo")return;let o=document.createElement("canvas");o.width=o.height=96;let l=o.getContext("2d");l.strokeStyle="#9ffff4",l.lineWidth=6,l.lineCap="round",l.beginPath(),l.moveTo(10,55),l.bezierCurveTo(32,61,24,24,50,24),l.bezierCurveTo(70,24,62,54,86,52),l.moveTo(10,71),l.bezierCurveTo(30,77,30,58,47,63),l.bezierCurveTo(63,68,70,78,87,68),l.stroke();let c=new Cn(o);c.colorSpace=$e;let h=et(aa,new Ot({map:c,transparent:!0,depthWrite:!1,toneMapped:!1}),new tn(.79,.71),a.x,a.y+.057,a.z,!1);h.rotation.x=-Math.PI/2;let u=Animyth.battle.waveDestination(n.sides[1].board,i,n.sides[0].board);if(u===void 0)return;let d=Gi(1,i,0).add(Z(0,.62,0)),f=Gi(1,u,0).add(Z(0,.15,0)),p=new hr(d,d.clone().lerp(f,.5).add(Z(0,1.08,-.35)),f);et(aa,s(r,.21),new fi(p,32,.057,6,!1),0,0,0,!1),et(aa,s(r,.89),new fi(p,32,.021,6,!1),0,0,0,!1),et(aa,s(r,.87),new ur(.115,.3,4),f.x,f.y,f.z,!1).quaternion.setFromUnitVectors(Z(0,1,0),p.getTangent(1))}function Po(n,e,t,i=null){if(Jn={view:n,phase:e,score:t,planned:i},zp=n.round>=(n.rounds??6),n.round<K0&&wo.clear(),K0=n.round,n.outcome===null&&!e&&(oi=null),!st)return;Le=Er();let a=new Set;for(let[r,s]of n.sides.entries())for(let[o,l]of s.board.entries())for(let[c,h]of l.entries()){let u=r+"-"+h.id;if(a.add(u),!Kt.has(u)){let f=t_(h.id,r);f.home.copy(Gi(r,o,c)),f.rig&&(f.rig.root.visible=!1),Kt.set(u,f),!f.rig&&Object.hasOwn(an,h.id)&&bo([h.id]).then(function p(){let v=Kt.get(u);if(!v||v.rig||v!==f)return;if(v.motion||Jn.phase){setTimeout(p,900);return}$0(v),Kt.delete(u),Po(Jn.view,Jn.phase,Jn.score,Jn.planned);let m=Kt.get(u);m?.rig&&(Uh(m,"enter",.1),mn[m.id]&&(m.motion.entrance=I1(m)))}).catch(()=>{})}let d=Kt.get(u);d.unit=h,d.lane=o,d.row=c,d.wanted.copy(Gi(r,o,c))}for(let[r,s]of Kt)a.has(r)||($0(s),Kt.delete(r));Lp=[...lt.querySelectorAll("[data-anchor]")].map(r=>{let[s,o,l,c]=r.dataset.anchor.split("-"),h=s==="drop",u=h?w1(Number(o),Number(l)):s==="seat"?Gi(Number(o),Number(l),Number(c)).add(Z(0,.05,o==="0"?.43:.37)):U0(Number(o),[-.02,.12,.46][Number(o)]);return s==="lane"&&(u.y=Et.heightAt(u.x,u.z)+.065),{element:r,point:u,clearance:h?61:s==="lane"?27:o==="0"?79:0,kind:s,far:s==="seat"&&o!=="0",dropLane:h?Number(o):null,piece:Kt.get(r.dataset.pawn),gutter:r.offsetWidth/2+8,half:r.offsetHeight/2,own:s==="seat"&&o==="0"?Number(l):s==="lane"?Number(o):null,rank:s==="lane"?-1:Number(c)}}),Gp.sync(Lp),lt.dataset.phase=e?.name??"idle",lt.dataset.legends=[...Kt.values()].filter(r=>r.rig).map(r=>r.side+"-"+r.id).join(" "),Io.disabled=!!e||n.outcome!==null||!Do(),Io.disabled&&Vl(),lt.toggleAttribute("data-plan",!!i),(!e||e.name==="score")&&(Rr(""),delete lt.dataset.shot),e&&e!==Z0&&G_(e,t),Z0=e,H_(n,i),Yp()}function kh(){let n=lt.getBoundingClientRect();!n.width||!n.height||(Zt=n.width,Qn=n.height,st.setSize(Zt,Qn,!1),Ar.setSize(Zt,Qn),D1(),Yp())}function D1(){x1=h1.getBoundingClientRect().top}function U1(){if(qa>=0)return Do()?.[0].lane;if(!Vt||Le>=Vt.until||de.matches)return;let n=No();return n?n.hit.lane:Vt.arrivals.findLast(e=>Le>=e.start)?.piece.lane}function Yp(n=U1()){let e=[];for(let t of Lp){let{element:i,point:a,clearance:r,piece:s,gutter:o}=t,l=No()??(n===void 0&&lt.dataset.phase==="clash"&&!de.matches?Vt?.duels.at(-1):null),c=!s||(l?l.pieces.includes(s):n===void 0||s.lane===n);if(i.toggleAttribute("data-off-camera",!c),!c)continue;sa.copy(a),n!==void 0&&s?.rig&&sa.copy(s.current).add(Z(0,.05,.33));let h=l&&s?.rig&&n!==void 0&&Zt/Qn<.85,u=0;if(h){let g=-(l.side??1),b=s.rig.bulk??1,x=Z(Gt.matrixWorld.elements[0],0,Gt.matrixWorld.elements[2]).normalize();sa.copy(s.current).addScaledVector(x,g*(.3+.22*b)).add(Z(0,.42,0)),u=g*(o-4)}sa.project(Gt);let d=Ct.clamp((sa.x+1)*Zt*.5+u,o,Zt-o),p=n===void 0&&Zt<900&&Zt/Qn<.85?t.kind==="lane"?ri("label",70):t.kind==="seat"?t.far?ri("farplate",24):ri("plate",30):0:0,v=(1-sa.y)*Qn*.5+p,m=r&&n===void 0?Math.min(v,x1-r):v;e.push({entry:t,x:d,y:m})}if(n===void 0)for(let t of[0,1,2]){let i=e.filter(r=>r.entry.own===t&&r.entry.half).sort((r,s)=>r.entry.rank<0?-1:s.entry.rank<0?1:s.entry.rank-r.entry.rank),a=1/0;for(let r of i)r.entry.rank>=0&&(r.y=Math.min(r.y,a-r.entry.half-3)),a=Math.min(a,r.y-r.entry.half)}for(let{entry:t,x:i,y:a}of e)t.element.style.setProperty("--pin-x",i.toFixed(1)+"px"),t.element.style.setProperty("--pin-y",a.toFixed(1)+"px")}var c1=new URLSearchParams(location.search),ri=(n,e)=>c1.has(n)?Number(c1.get(n)):e,Op=0,Ch=new as;function W_(n,e,t,i){if(n.side)return n.side;let a=new Set(n.pieces.flatMap(c=>[c.rig?.root,c.card.group,c.contact]).filter(Boolean)),r=c=>{for(let h=c;h;h=h.parent)if(a.has(h))return!0;return!1},s=c=>{let h=Z(n.middle.x+Math.sin(e*c)*t,n.middle.y+i,n.middle.z+Math.cos(e*c)*t),u=0;for(let d of n.pieces)for(let f of[.25,.9]){let p=d.stance.mark.clone().add(Z(0,f,0)),v=p.clone().sub(h);Ch.set(h,v.clone().normalize()),Ch.far=v.length()-.35,Ch.camera=Gt,u+=Ch.intersectObjects(Ue.children,!0).filter(m=>m.object.isMesh&&m.object.visible&&!m.object.material?.transparent&&!r(m.object)).length?1:0}return u},o=n.hit.lane===0?-1:1,l=o;try{let c=s(o);c&&s(-o)<c&&(l=-o)}catch{}return n.side=l}function j_(){let n=Zt/Qn,e=Zt<900||n<.85,t=qa<0?null:Do(),i=!de.matches&&Vt&&Vt.until>Le,a=i&&Vt.arrivals.findLast(ce=>Le>=ce.start),r=No(),s=t||r,o=!t&&r?r.pieces:[],l=r?.hit.lane===1,c=a&&(a.piece.lane===1||a.piece.id==="kazrith"),h=i?Le-(r?.start??Vt.began):0,u=t?t[0].lane:a?a.piece.lane:r?.hit.lane??Vt?.lane,d=i?1:0,f=It(),p=Ct.clamp((f-Op)*60,.25,12);Op=f;let v=de.matches?1:a?.15:e?.13:.092,m=1-Math.pow(1-v,p),g=oi?It()-oi.real:0,b=oi&&!de.matches&&!t&&!r&&!a?Ae(g/1.8):0,x=Ip&&!de.matches&&!t&&!r&&!a?Math.sin(Math.PI*Xe((It()-Ip)/2.4)):0;if(Kn+=((t?1:Math.max(d,.5*b))-Kn)*m,a){let ce="entry-"+a.piece.id;lt.dataset.shot!==ce&&(lt.dataset.shot=ce,Rr(Dn("stepsOut",{card:li[a.piece.id].name})))}r&&M1(r.hit);let y=a?a.entrance.origin.clone().lerp(a.piece.home,.52+.29*Ae((Le-a.start-.97)/.69)):null,M=null,_=o.find(ce=>ce.cheer&&!ce.hit?.fallen&&!ce.doomed&&Le>=ce.cheer-.2)??null,S=_?Ae((Le-_.cheer+.2)/.5):0,C=o.length===2&&r.middle?r.middle.clone():null;C&&_&&C.lerp(_.current,.45*S).setY(r.middle.y);let P=C?Ae((Le-r.start)/((r.plan.walk??jh)*1.15)):1,N=y?.x??C?.x??(t||i?lp[u]*(e?.99:.94):0);gp+=(N-gp)*m;let H=e&&n<.85,G=Xe((n-1)/.8),q=ri("dyaw",H?.36:.7+.28*G),B=C?Math.max(1,...o.map(ce=>ce.rig?.bulk??1)):1,$=ri("drise",H?6.6:5-.75*G)*(.75+.25*B),K=ri("dreach",H?8.4:9)*(.75+.25*B),re=s&&!t?Ae(h/(r?.length??2.62)):0,ie=t?Hh:a?a.entrance.angle-.25+.3*Ae((Le-a.start)/1.9):C?q*W_(r,q,K,$):s?l?-1.39-.16*re:u===2?-1.01-.32*re:.8+.69*re:i&&Vt.phase==="clash"?u===2?-.53:.58:i?.56:y1+b*(.24+.028*Math.min(14,g))+x*.42;ai+=Math.atan2(Math.sin(ie-ai),Math.cos(ie-ai))*m;let ae=It(),he=Math.min(.1,ae-q0);q0=ae,To=Math.max(0,To-he*1.7),Ao=Math.max(0,Ao-he*3.4);let ee=de.matches?0:To*To;bp+=((t?.02:y?.z??C?.z??(i?Vt.depth:(e?n<.85?ri("z",.6):.6:zn.lookDepth)*(1-.4*b)+Dl(0,1,0).z*.4*b))-bp)*m;let le=e?0:Xe((1.72-n)/.36),fe=(e?n<.85?ri("w",15.1):13.45:n>2.05?16.3:zn.fieldWidth)*(1+.3*le),me=0,xe=C&&!M?o[0].current.clone().sub(o[1].current):null,A=xe?Math.abs(xe.x*Math.cos(ai)-xe.z*Math.sin(ai)):0,E=0;if(C)for(let ce of Kt.values()){if(ce.lane!==r.hit.lane)continue;let Me=ce.current??ce.home;E=Math.max(E,Math.abs((Me.x-C.x)*Math.cos(ai)-(Me.z-C.z)*Math.sin(ai)))}let F=Math.max(e?5.85-2.25*me:6.75-2.3*me,A+(e?2.3:3),(1-me)*(E*2+(e?1.5:1.9))),O=C?Math.max(ri("dw",H?3.1:4),ri("dh",H?2.6:3.9-.6*G)*n)*(.62+.38*B)*(1+.42*(1-P))*(1-.16*S):0,w=(fe-Kn*(fe-(a?e?4.65:5.5:C?O:s?F:e?6.7:8)))*(1-.055*Ao*Ao)*(1-.1*x)/n,D=de.matches?0:Math.sin((Le-Vh)*.29)*.09,V=gp,k=bp,I=e?n<.85?ri("h",15.5):9.75:zn.elevation,W=(e?9.75:zn.elevation)-(a?e?6:2.74:s?e?5.15+me*.48:2.08+me*1:e?3.45:1.98),Y=I+Kn*((C?C.y+$:W)-I),z=C?K+(1-Kn)*(zn.distance-K):l?6.12+(1-Kn)*5.68:zn.distance;Gt.position.set(V+Math.sin(ai)*z+D+(Math.sin(ae*61)+Math.sin(ae*97.3+1.3))*.05*ee,Y+(l&&!C?.35*Kn:0)+(Math.sin(ae*73+2.1)+Math.sin(ae*113.7))*.055*ee,k+Math.cos(ai)*z),ia.set(V,C?(e?.58:zn.lookHeight)*(1-Kn)+Kn*(C.y+ri("dlook",.9)):(e?.58:zn.lookHeight)+Kn*(c?.9:a?.61:.48),k),Gt.aspect=n,Gt.fov=Ct.radToDeg(2*Math.atan(w/(2*Gt.position.distanceTo(ia)))),Gt.lookAt(ia);let j=e?0:1-Kn,te=e&&n<.85?ri("lift",.035)*(1-Kn):0;Gt.setViewOffset(Zt,Qn,Zt*zn.shiftX*j,Qn*(zn.shiftY*j+te),Zt,Qn),Gt.updateMatrixWorld();let pe=ai+.4,be=ia.x;Eo.position.set(be+Math.sin(pe)*3.7,3.8,ia.z+Math.cos(pe)*4.4),Eo.target.position.set(be,.93,ia.z+.18),Eo.intensity=24+60*Kn,Ol.position.set(be-Math.sin(pe)*3.3,3.4,ia.z-Math.cos(pe)*3.4),Ol.target.position.set(be,1.12,ia.z-.28),Ol.intensity=8+30*Kn;let Te=Xe(.5-.5*(Math.sin(ai)*-.863+Math.cos(ai)*.505));Tr.position.set(ia.x+Math.sin(ai)*8,6.5,ia.z+Math.cos(ai)*8),Tr.target.position.copy(ia),Tr.intensity=Kn*ri("fill",2.1)*Te;let Re=oi&&!de.matches?Ae(g/.9):0;if(Tr.color.setHex(16771535),Re){let ce=oi.outcome===1,Me=oi.outcome===-1;Eo.intensity+=Re*(ce?46:Me?14:26),Tr.color.lerp(Fy.setHex(ce?16761466:Me?14930943:16769192),Re),Tr.intensity+=Re*(ce?1.7:Me?.8:1.1)}st.toneMappingExposure=(1.28+Re*(oi?.outcome===1?.14:oi?.outcome===-1?-.05:.06))*(fs[Et.place]?.expose??1)}function k1(n){Dh=requestAnimationFrame(k1),Nh(n)}function Nh(n){if(!st||wa||document.hidden&&!Lh||document.body.classList.contains("world-open"))return;ky(n),Fh=n,Le=Er(),_s&&It()>_s&&(_s=0,delete lt.dataset.awakening),j_(),E_();let e=U1();for(let t of Kt.values())z_(t),e===void 0||t.lane===e||No()||(t.rig&&(t.rig.root.visible=!1),t.contact.visible=!1,t.card.group.visible=!1);for(let t=Ih.length-1;t>=0;t--){let i=Ih[t],a=Xe((Le-i.start)/i.duration);i.render(a),a>=1&&(Ih.splice(t,1),i.clear())}Gp.update(Le,de.matches,Animyth.placement?.aimedLane()??null),Et.update(Le-Vh,de.matches),Yp(e),st.info.reset(),Zt<790||de.matches?st.render(Ue,Gt):Ar.render(),lt.dataset.live||(lt.dataset.live="1")}async function q_(){try{let n=await O0();st=new lo({canvas:Ha,antialias:!0,alpha:!1,powerPreference:"high-performance"}),st.setPixelRatio(Ei),st.localClippingEnabled=!0,st.info.autoReset=!1,st.toneMapping=uo,st.toneMappingExposure=1.28,st.shadowMap.enabled=!0,st.shadowMap.type=_g;let e=Math.min(4,st.capabilities.maxSamples??0),t=st.getDrawingBufferSize(new oe);Ar=new mh(st,new Rn(t.x,t.y,{type:wi,samples:e})),Ar.setPixelRatio(Ei),lt.dataset.sharpness=Ei.toFixed(2),Ar.addPass(new gh(Ue,Gt)),Ar.addPass(new po(new oe(320,180),.29,.5,.92)),Ar.addPass(new bh),Et=G0(Ue,Nn,n),Et.setPlace(v1??window.Animyth.place??"ember"),Fp(),window.Animyth.bodies&&setTimeout(()=>{window.Animyth.arena.warm(window.Animyth.bodies)},0),document.body.classList.add("battle-live"),lt.dataset.renderer="ready",Ha.addEventListener("webglcontextlost",i=>{i.preventDefault(),wa=!0,delete lt.dataset.renderer,document.body.classList.remove("battle-live"),Io.disabled=!0,Vl(),cp.textContent=Dn("flatBoard")}),Ha.addEventListener("webglcontextrestored",()=>{wa=!1,document.body.classList.add("battle-live"),lt.dataset.renderer="ready",cp.textContent=Dn("frontFight"),Jn&&Po(Jn.view,void 0,Jn.score,Jn.planned),kh()}),new ResizeObserver(kh).observe(lt),new ResizeObserver(D1).observe(h1),kh(),Jn&&Po(Jn.view,Jn.phase,Jn.score,Jn.planned);try{let i=Z(0,-60,0),a=Z(1.5,-60,0);ge(i,16777215,1,.1),Zn(i,16777215,1,.1),Sn(i,16777215,4,1,.1),ut(i,16777215,1,.1),Ft(i,16777215,4,1,.1),Ie(i,16777215,4,.1),on(i,16777215,.1),Xt(i,a,16777215,.2,.04,.1),qt(i,16777215,1,0,.1),Ge(i,16777215,1,.1),Ln(i,16777215,.1),zi(i,a,16777215,.1,{rock:!0}),xs(i,"grove",.1),St(i),un(i,.5),Pr(i,a,16777215),st.compile(Ue,Gt)}catch(i){console.warn("Effects could not be prepared ahead.",i)}Dh=requestAnimationFrame(k1)}catch(n){st=void 0,Dh&&cancelAnimationFrame(Dh),cp.textContent=Dn("flatBoard"),console.warn("The 3D arena could not start.",n)}}function X_(n){let e=Jn?.view?.round??0;e<=X0&&wo.clear(),X0=e;for(let t of n.events){let i=t.lane+":"+t.ids.join("|"),a=t.damage.some(Boolean);t.brief===void 0&&(t.brief=!zp&&a&&!t.fallen.some(Boolean)&&wo.has(i)&&wo.get(i)<e),a&&!wo.has(i)&&wo.set(i,e)}}function K_(){if(de.matches||!Vt?.duels.length)return!1;let n=Er();if(n>=Vt.until)return!1;Pp+=1;let e=Vt.duels.findLast(i=>n>=i.start)??Vt.duels[0],t=Pp===1&&e!==Vt.duels.at(-1);return Rp=t?e.start+e.length:Vt.until,ja=t?7:12,Ms=0,Bl=0,!0}function Y_(n,e){let t=lt.getBoundingClientRect();if(n&&st&&!wa&&Zt>1&&(sa.copy(n).project(Gt),Math.abs(sa.x)<=1.2&&Math.abs(sa.y)<=1.2))return{x:t.left+(sa.x+1)*Zt*.5,y:t.top+(1-sa.y)*Qn*.5};let i=lt.querySelector('[data-anchor^="lane-'+e+'"]')?.getBoundingClientRect();return i?.width?{x:i.left+i.width/2,y:i.top-20}:{x:t.left+t.width*(.25+.25*e),y:t.top+t.height*.5}}function Tp(n,e,t,i=1.3){let a=document.createElement("div");return a.className=n,a.setAttribute("aria-hidden","true"),a.innerHTML=e,a.style.left=t.x.toFixed(1)+"px",a.style.top=t.y.toFixed(1)+"px",document.body.append(a),setTimeout(()=>a.remove(),i*1e3),a}function J_({lanes:n=[],before:e=[0,0],after:t=e,taken:i=[]}={}){let a=[...e],r=[document.getElementById("playerScore"),document.getElementById("botScore")],s=()=>r.forEach((x,y)=>{x&&(x.textContent=a[y])}),o=window.Animyth.soundscape,l=[],c=[],h=[],u=!1,d,f=new Promise(x=>{d=x}),p=()=>{u||(u=!0,l.forEach(clearTimeout),c.forEach(x=>x.remove()),h.forEach(x=>x.remove()),a.splice(0,2,...t),s(),d())};if(s(),de.matches||!n.length)return a.splice(0,2,...t),s(),l.push(setTimeout(p,de.matches?420:0)),{done:f,finish:p};let v=400,m=640,g=x=>{let y=r[x];if(!y)return;y.classList.remove("score-bump"),y.offsetWidth,y.classList.add("score-bump"),y.dataset.bumpSide=x;let M=y.getBoundingClientRect();h.push(Tp("score-burst","<i></i><i></i>",{x:M.left+M.width/2,y:M.top+M.height/2},.8))},b=n.map((x,y)=>({outcome:x,lane:y})).filter(({outcome:x})=>x.winner||x.totals?.some(Boolean));return b.forEach(({outcome:x,lane:y},M)=>l.push(setTimeout(()=>{let _=x.winner===1?0:x.winner===-1?1:null,S=(y-1)*.5,C=!!(st&&!wa&&Et),P=C?_===null?Gi(0,y,0).lerp(Gi(1,y,0),.5):Gi(_,y,0):null,N=Y_(P?.clone().add(Z(0,.7,0)),y);if(_===null){C&&(ge(P,15984328,1.1,.6),Ie(P.clone().add(Z(0,.3,0)),15984328,10,.8,{spread:.4,rise:.7,gravity:.4,size:.07})),h.push(Tp("lane-tie",Dn("laneTiedPop"),N,1.2)),o?.laneScore?.("tie",S);return}let H=Ah[_];if(C&&(on(P,H,1),ge(P,16777215,1.6,.5),ge(P,H,1.25,.8),Ie(P.clone().add(Z(0,.5,0)),H,22,1.1,{spread:.5,rise:2.2,gravity:2.6,size:.09})),i[y]){let ie=Tp("lane-taken",`<b>${Dn("laneTaken")}</b>`,{x:N.x,y:N.y-72},1.4);ie.dataset.side=_,h.push(ie),o?.laneScore?.("taken",S),C&&(Ge(P.clone().add(Z(0,.2,0)),H,2.2,.45),Ft(P.clone().add(Z(0,.6,0)),H,Yt(14),1.6,.45))}o?.laneScore?.(_===0?"win":"lose",S);let G=r[_]?.getBoundingClientRect(),q=G?{x:G.left+G.width/2,y:G.top+G.height/2}:{x:N.x,y:30},B=document.createElement("div");B.className="score-token",B.dataset.side=_,B.setAttribute("aria-hidden","true"),B.innerHTML=`<b>+${x.value}</b>`,B.style.left=B.style.top="0px",document.body.append(B),c.push(B);let $={x:N.x+(q.x-N.x)*.3,y:Math.min(N.y,q.y)-Math.max(60,Math.abs(q.x-N.x)*.18)},K=[];for(let ie=0;ie<=14;ie++){let ae=ie/14,he=ae*ae*(3-2*ae)*.35+ae*ae*.65,ee=1-he,le=ee*ee*N.x+2*ee*he*$.x+he*he*q.x,fe=ee*ee*N.y+2*ee*he*$.y+he*he*q.y,me=ae<.16?.4+ae/.16*.95:1.35-(ae-.16)/.84*.75;K.push({transform:`translate(${le.toFixed(1)}px,${fe.toFixed(1)}px) translate(-50%,-50%) scale(${me.toFixed(3)})`,opacity:ae>.94?.4:1})}let re=B.animate(K,{duration:m,easing:"linear",fill:"forwards"});re.onfinish=()=>{B.remove(),!u&&(a[_]+=x.value,s(),g(_),o?.tally?.(_))}},120+M*v))),l.push(setTimeout(p,b.length?120+(b.length-1)*v+m+380:260)),{done:f,finish:p}}function Z_({round:n=1,rounds:e=6,worth:t=1,lead:i=0}={}){document.querySelector(".round-call")?.remove();let a=n>=e,r=document.createElement("div");if(r.className="round-call",r.setAttribute("role","status"),a&&(r.dataset.final=""),r.innerHTML=a?`<small>${Dn("finalRoundKicker")}</small><strong>${Dn("finalRoundWorth",{value:t})}</strong><em>${i<0?-i+1>t*3?Dn("finalBrave"):Dn(-i+1===1?"finalNeedOne":"finalNeed",{points:-i+1}):i>0?Dn("finalHold"):Dn("finalEven")}</em>`:`<small>${Dn("roundCallKicker",{round:n,count:e})}</small><strong>${Dn("roundCallWorth",{value:t})}</strong>`,document.body.append(r),setTimeout(()=>r.remove(),de.matches?2200:a?3300:2100),a){if(Ip=It(),window.Animyth.soundscape?.finalRound?.(),st&&!wa&&!de.matches)for(let s of[0,1,2])ke(.15+s*.12,()=>{let o=Gi(0,s,0).lerp(Gi(1,s,0),.5);ge(o,16765562,2,.9),ge(o,16777215,1.3,.5)})}else window.Animyth.soundscape?.roundCue?.(n)}function Q_(n){if(!oi||de.matches||!n.rig)return null;let e=Le-oi.at-((n.lane??0)*.14+(n.row??0)*.22);if(e<0)return null;let t=Math.atan2(Gt.position.x-n.home.x,Gt.position.z-n.home.z);if(oi.outcome===1&&n.side===0){let i=e/1.15;if(i>=3)return{action:"idle",at:0,direction:t,lean:-.06};let a=Xe(i%1/.88);return{action:a<1?"cheer":"idle",at:a,direction:t,leap:Math.abs(Math.sin(a*Math.PI*2))*.3*(1-a*.45)}}if(oi.outcome===-1&&n.side===0){let i=Ae(e/1.4);return{action:"idle",at:0,direction:t,lean:.34*i,leap:-.025*i}}return oi.outcome===0?{action:"idle",at:0,lean:.24*(Ae(e/1.1)*(1-Ae((e-2.6)/1.2)))}:null}function $_(n){oi={outcome:n,at:Le,real:It()};let e=new Promise(a=>setTimeout(a,de.matches?300:1500));if(!st||wa||de.matches)return e;Rr(""),delete lt.dataset.shot;let t=[...Kt.values()].filter(a=>a.side===0&&a.home),i=t.length?t.map(a=>a.home.clone()):[0,1,2].map(a=>Gi(0,a,0));if(n===1){t.forEach((a,r)=>ke(.12+r*.14,()=>{let s=kn(a.id);on(a.home,16765562,1.5),ge(a.home,16765562,1.9,.9),ge(a.home,s,1.35,.75),ut(Ne(a),16770992,1.4,.35),Ie(Ne(a),16769696,30,2.2,{spread:.8,rise:3.2,gravity:2.6,size:.1}),r===0&&window.Animyth.soundscape?.cry?.(a.id,{volume:.75})}));for(let a=0;a<5;a++)ke(.35+a*.6,()=>{for(let r of i){let s=r.clone().add(Z((Math.random()-.5)*.9,2.7+Math.random()*.6,(Math.random()-.5)*.9));for(let o of[16765562,16751181,16774102,Ah[0]])Ie(s,o,10,2.8,{spread:1.2,rise:.5,gravity:.9,size:.16})}for(let r of i)Ie(r.clone().add(Z(0,.2,0)),16757596,10,2.2,{spread:.7,rise:.9,gravity:-.35,size:.1})});gt(.15,.35)}else if(n===-1){t.forEach((a,r)=>ke(.5+r*.22,()=>{ge(a.home,14930943,1.15,1.5),Ie(Ne(a),16767400,12,3.4,{spread:.45,rise:.45,gravity:-.22,size:.07})}));for(let a=0;a<3;a++)ke(1.2+a*.9,()=>{for(let r of i)Ie(r.clone().add(Z(0,.3,0)),16179906,5,3.2,{spread:.6,rise:.35,gravity:-.2,size:.06})})}else[...Kt.values()].filter(a=>a.home).forEach((a,r)=>ke(.2+r*.08,()=>{ge(a.home,16769192,1.4,1.1),Ie(Ne(a),16769192,12,2.4,{spread:.5,rise:1.2,gravity:-.1,size:.08})}));return e}window.Animyth.arena={sync:Po,skip(){Vt?.phase==="clash"&&Vt.duels.length&&Er()<Vt.until||(Wa+=1.6,Bl=0,Ms=0,_s=0,delete lt.dataset.awakening)},hurry:K_,scoreMoment:J_,roundCall:Z_,finale:$_,resetOrbit:Vl,preferLane:qy,placeAt(n){let e=Gp.land(n,Er());!st||!e||de.matches||(Sn(e.clone().add(Z(0,.09,0)),16761708,24,1.05,.59),Zn(e.clone().add(Z(0,.075,0)),16760167,1.47,.38))},async prepare(n){let e=await Promise.allSettled([...new Set(n.filter(Boolean))].map(t=>bo([t])));for(let t of e)t.status==="rejected"&&console.warn("Could not load a combat model.",t.reason)},duration:n=>st&&!wa?Dp(n):d1[n.name],async rehearse(n,e,{lane:t=1,damage:i=[2,2],fallen:a=[!1,!1]}={}){await this.prepare([n,e]);let r=l=>[0,1,2].map(c=>c===t?[{id:l,awake:!1,life:3,power:2}]:[]),s={round:1,rounds:4,outcome:null,sides:[{board:r(n)},{board:r(e)}]};Po(s),await new Promise(l=>setTimeout(l,700));let o={name:"clash",events:[{lane:t,ids:[n,e],damage:i,fallen:a}]};return Po(s,o),{seconds:Dp(o)/1e3,plan:Hp(o.events[0]),styles:[n,e].map(l=>oa(l).kind)}},style:n=>oa(n),async poses(n,e=["attack","hit","fall","cheer","idle"],{frames:t=8,classic:i=!1,turn:a=Math.PI/2,from:r=0,to:s=1}={}){await this.prepare([n]);let o=Rl(n,{classic:i}),l=new qr;l.background=new ve(2764602),l.add(new pr(16777215,9080729,6));let c=new Mi(16777215,7);c.position.set(2,4,3),l.add(c),l.add(o.root),o.root.rotation.y=a;let h=new pa(-1.5,1.5,1.55,-.45,.1,30);h.position.set(0,.6,8),h.lookAt(0,.6,0);let u=240,d=document.createElement("canvas");d.width=u*t,d.height=u*e.length;let f=d.getContext("2d"),p=oa(n),v=p.kind+(p.combo?"+":""),m=new Rn(u*2,u*2),g=new Uint8Array(u*u*16),b=f.createImageData(u*2,u*2),x=document.createElement("canvas");x.width=x.height=u*2;for(let[M,_]of e.entries())for(let S=0;S<t;S++){let C=_==="idle"?0:r+(s-r)*S/(t-1);o.pose({t:_==="idle"?S*.9:1,action:_,progress:C,charged:!1,facing:1,style:v,hand:p.side,power:.7}),st.setRenderTarget(m),st.render(l,h),st.readRenderTargetPixels(m,0,0,u*2,u*2,g),st.setRenderTarget(null);for(let P=0;P<u*2;P++)b.data.set(g.subarray((u*2-1-P)*u*8,(u*2-P)*u*8),P*u*8);x.getContext("2d").putImageData(b,0,0),f.drawImage(x,S*u,M*u,u,u),f.fillStyle="#fff",f.font="12px sans-serif",f.fillText(_+" "+C.toFixed(2),S*u+5,M*u+14)}m.dispose(),document.getElementById("filmSheet")?.remove();let y=new Image;return y.id="filmSheet",y.src=d.toDataURL("image/jpeg",.9),y.style.cssText="position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:99999",y.onclick=()=>y.remove(),document.body.append(y),{kind:v,bones:!!o.bones,about:o.about}},async film(n,e,{frames:t=12,cols:i=4,from:a=.3,to:r=null,crop:s=1,...o}={}){let l=await this.rehearse(n,e,o),c=Er(),h=r??l.plan.length+.5,u=[Math.round(Zt/i),Math.round(Qn/i)],d=document.createElement("canvas");d.width=u[0]*i,d.height=u[1]*Math.ceil(t/i);let f=d.getContext("2d");Ep=!0;try{for(let v=0;v<t;v++){let m=a+(h-a)*v/(t-1);for(let g=0;g<5;g++)Wa=c+m-(4-g)*.004,Op=It()-.1,Nh(performance.now());f.drawImage(Ha,Ha.width*(1-s)/2,Ha.height*(1-s)*.62,Ha.width*s,Ha.height*s,v%i*u[0],Math.floor(v/i)*u[1],u[0],u[1]),f.fillStyle="#fff",f.font="14px sans-serif",f.fillText(m.toFixed(2),v%i*u[0]+6,Math.floor(v/i)*u[1]+16)}}finally{Ep=!1,Ph=It()}document.getElementById("filmSheet")?.remove();let p=new Image;return p.id="filmSheet",p.src=d.toDataURL("image/jpeg",.85),p.style.cssText="position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:99999",p.onclick=()=>p.remove(),document.body.append(p),l},setSpeed(n){Fl=1.25*n},snap(n=240){Nh(performance.now());let e=document.createElement("canvas");return e.width=n,e.height=Math.round(n*Qn/Zt),e.getContext("2d").drawImage(Ha,0,0,e.width,e.height),e.toDataURL("image/jpeg",.7)},drive(n=!0){return clearInterval(Lh),Lh=n?setInterval(()=>Nh(performance.now()),16):0,!!Lh},settled(){return new Promise(n=>{let e=()=>!Vt?.duels.length||Er()>=Vt.until?n():setTimeout(e,50);e()})},tier:()=>Ma?"light":"full",stats:()=>st?{calls:st.info.render.calls,triangles:st.info.render.triangles,textures:st.info.memory.textures,geometries:st.info.memory.geometries,tier:Ma?"light":"full"}:null,bloom(n=12185738){if(st&&!wa)for(let e of Kt.values())e.home&&(ge(e.home,n,1.25,.9),ge(e.home,16777215,.7,.5))},setPlace(n){return v1=n,Et?.setPlace(n),fs[n]?.name??fs.ember.name},rest(n){p0(n)},async warm(n){let e=V0=Symbol("warm");await Dy;for(let t of new Set(n)){if(e!==V0)return;try{await bo([t]),window.Animyth.trail?.mark("model",t)}catch(i){console.warn("Could not load a combat model.",i),window.Animyth.trail?.mark("model-failed",t)}}},census(){let n={};return Ue?.traverseVisible(e=>{if(!e.isMesh&&!e.isPoints&&!e.isSprite&&!e.isLine)return;let t=e;for(;t.parent&&t.parent!==Ue;)t=t.parent;let i=e,a=[];for(;i&&i!==Ue&&a.length<3;)i.name&&a.unshift(i.name),i=i.parent;let r=(t.name||t.type)+" / "+(a[0]??""),s=n[r]??={meshes:0,shadow:0,tris:0,materials:new Set,geometries:new Set,instanced:0},o=e.geometry,l=o?(o.index?o.index.count:o.attributes.position?.count??0)/3:0;s.meshes++,e.castShadow&&s.shadow++,s.tris+=l*(e.isInstancedMesh?e.count:1),e.isInstancedMesh&&s.instanced++;for(let c of[].concat(e.material??[]))s.materials.add(c.uuid);o&&s.geometries.add(o.uuid)}),Object.entries(n).map(([e,t])=>({name:e,meshes:t.meshes,shadow:t.shadow,tris:Math.round(t.tris),materials:t.materials.size,geometries:t.geometries.size,instanced:t.instanced})).sort((e,t)=>t.meshes-e.meshes)},audio:Xy};q_();})();
